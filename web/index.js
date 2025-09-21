// @ts-check
import { join } from "path";
import { readFileSync } from "fs";
import express from "express";
import serveStatic from "serve-static";

import shopify from "./shopify.js";
import productCreator from "./product-creator.js";
import PrivacyWebhookHandlers from "./privacy.js";
import shopifyErrorHandler from "./helpers/error-handler.js";

const PORT = parseInt(
  process.env.BACKEND_PORT || process.env.PORT || "3000",
  10
);

const STATIC_PATH =
  process.env.NODE_ENV === "production"
    ? `${process.cwd()}/frontend/dist`
    : `${process.cwd()}/frontend/`;

const app = express();

// Set up Shopify authentication and webhook handling
app.get(shopify.config.auth.path, shopify.auth.begin());
app.get(
  shopify.config.auth.callbackPath,
  shopify.auth.callback(),
  shopify.redirectToShopifyOrAppRoot()
);
app.post(
  shopify.config.webhooks.path,
  shopify.processWebhooks({ webhookHandlers: PrivacyWebhookHandlers })
);

// If you are adding routes outside of the /api path, remember to
// also add a proxy rule for them in web/frontend/vite.config.js

app.use("/api/*", shopify.validateAuthenticatedSession());

app.use(express.json());

// app.get("/api/get-overview-info", async (_req, res) => {
//   const client = new shopify.api.clients.Graphql({
//     session: res.locals.shopify.session,
//   });

//   const productCountData = await client.request(`
//     query shopifyProductCount {
//       productsCount {
//         count
//       }
//     }
//   `);

//   const variantCountData = await client.request(`
//     query ProductVariantsCount {
//       productVariantsCount {
//         count
//       }
//     }
//   `);

//   res.status(200).send({ productCountData: productCountData.data.productsCount.count, variantCountData: variantCountData.data.productsCount.count });
// });

app.get("/api/getdetails", async (req, res) => {
  try {
    const client = new shopify.api.clients.Rest({
      session: res.locals.shopify.session,
    });
    const response = await client.get({ path: "shop" });
    res.json({ shop: response.body.shop });
  } catch (error) {
    console.log(error);
  }
});

app.get("/api/get-overview-info", async (_req, res) => {
  console.log("view")
  try {
    const client = new shopify.api.clients.Graphql({
      session: res.locals.shopify.session,
    });

    // 1. Get quick counts
    const countsData = await client.request(`
      query {
        productsCount {
          count
        }
        productVariantsCount {
          count
        }
      }
    `);

    const totalProducts = countsData.data.productsCount.count;
    const totalVariants = countsData.data.productVariantsCount.count;

    let hasNextPage = true;
    let cursor = null;

    let variantsWithSku = 0;
    let variantsMissingSku = 0;
    let productsWithAllSkus = 0;
    let productsMissingSku = 0;

    while (hasNextPage) {
      // Construct query with optional after
      const query = cursor
        ? `
      query {
        products(first: 50, after: "${cursor}") {
          pageInfo { hasNextPage endCursor }
          edges {
            node {
              variants(first: 100) {
                edges { node { sku } }
              }
            }
          }
        }
      }
    `
        : `
      query {
        products(first: 50) {
          pageInfo { hasNextPage endCursor }
          edges {
            node {
              variants(first: 100) {
                edges { node { sku } }
              }
            }
          }
        }
      }
    `;

      const data = await shopifyErrorHandler(() => client.request(query));

      const products = data.data.products.edges;

      for (const product of products) {
        const variants = product.node.variants.edges.map(v => v.node);

        const withSku = variants.filter(v => v.sku && v.sku.trim() !== "").length;
        const missingSku = variants.length - withSku;

        variantsWithSku += withSku;
        variantsMissingSku += missingSku;

        if (missingSku === 0) {
          productsWithAllSkus++;
        } else {
          productsMissingSku++;
        }
      }

      hasNextPage = data.data.products.pageInfo.hasNextPage;
      cursor = data.data.products.pageInfo.endCursor;
    }

    // console.log("totalProducts", totalProducts, totalVariants, productsWithAllSkus, productsMissingSku, variantsWithSku, variantsMissingSku)


    res.status(200).send({
      totalProducts,
      totalVariants,
      productsWithAllSkus,
      productsMissingSku,
      variantsWithSku,
      variantsMissingSku,
    });
  } catch (error) {
    console.error("Error fetching overview info:", error);
    res.status(500).send({ error: "Failed to fetch overview info" });
  }
});

app.use(shopify.cspHeaders());
app.use(serveStatic(STATIC_PATH, { index: false }));

app.use("/*", shopify.ensureInstalledOnShop(), async (_req, res, _next) => {
  return res
    .status(200)
    .set("Content-Type", "text/html")
    .send(
      readFileSync(join(STATIC_PATH, "index.html"))
        .toString()
        .replace("%VITE_SHOPIFY_API_KEY%", process.env.SHOPIFY_API_KEY || "")
    );
});

app.listen(PORT);
