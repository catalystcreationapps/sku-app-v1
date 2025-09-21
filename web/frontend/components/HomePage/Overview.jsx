import { BlockStack, Button, Card, InlineGrid, InlineStack, SkeletonBodyText, SkeletonDisplayText, Text } from "@shopify/polaris";
import { useEffect, useState } from "react";
import useAuthContext from "../../hooks/useShopContext";

export default function Overview() {

    const [loadingOverview, setLoadingOverview] = useState(true);
    const [noOfProducts, setNoOfProducts] = useState(0);
    const [noOfProductVariants, setNoOfProductVariants] = useState(0);
    const [productsHavingSku, setProductsHavingSku] = useState(0);
    const [variantsHavingSku, setVariantsHavingSku] = useState(0);
    const [productsMissingSku, setProductsMissingSku] = useState(0);
    const [variantsMissingSku, setVariantsMissingSku] = useState(0);

    const { shop, loading } = useAuthContext();


    const getOverviewData = async () => {
        try {
            console.log("hi, all")
            const res = await fetch('/api/get-overview-info', {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
            });
            const resp = await res.json();
            setNoOfProducts(resp?.totalProducts)
            setNoOfProductVariants(resp?.totalVariants)
            setProductsHavingSku(resp?.productsWithAllSkus);
            setProductsMissingSku(resp?.productsMissingSku);
            setVariantsHavingSku(resp?.variantsWithSku);
            setVariantsMissingSku(resp?.variantsMissingSku);
        } catch (error) {
            console.log(error);
        } finally {
            setLoadingOverview(false);
        }
    };

    useEffect(() => {
        if (shop) {
            getOverviewData();
        }
    }, [shop]);


    return (
        <>
            <Text variant="headingLg" alignment="center" fontWeight="semibold">Dashboard Overview</Text>
            <div style={{ marginBottom: "20px" }} />
            <InlineGrid columns={3} gap={"500"}>
                <Card padding={"500"} >
                    {loadingOverview ? (
                        <BlockStack align="space-between" gap={"200"} >
                            <SkeletonBodyText lines={1} />
                            <InlineStack align="start" blockAlign="center" gap={"150"} >
                                <SkeletonBodyText lines={4} />
                            </InlineStack>
                        </BlockStack>
                    ) : (
                        <BlockStack align="space-between" gap={"200"} >
                            <Text variant="bodyXs" tone="subdued">TOTAL PRODUCTS</Text>
                            <InlineStack gap={"200"} blockAlign="baseline">
                                <Text variant="heading2xl" fontWeight="bold" >{noOfProducts}</Text>
                                <Text variant="bodyMd" fontWeight="medium" tone="subdued" >{`( ${noOfProductVariants} variants )`}</Text>
                            </InlineStack>
                            <InlineStack align="start" blockAlign="center" gap={"150"} >
                                <div style={{ backgroundColor: "#000", width: "6px", height: "6px", borderRadius: "50%" }} />
                                <Text variant="bodyXs" tone="subdued" >All products in store</Text>
                            </InlineStack>
                        </BlockStack>
                    )}
                </Card>
                <Card padding={"500"} >
                    {loadingOverview ? (
                        <BlockStack align="space-between" gap={"200"} >
                            <SkeletonBodyText lines={1} />
                            <InlineStack align="start" blockAlign="center" gap={"150"} >
                                <SkeletonBodyText lines={4} />
                            </InlineStack>
                        </BlockStack>
                    ) : (
                        <BlockStack align="space-between" gap={"200"}>
                            <Text variant="bodyXs" tone="subdued">SKUS GENERATED</Text>
                            <InlineStack gap={"200"} blockAlign="baseline">
                                <Text variant="heading2xl" fontWeight="bold" >{productsHavingSku}</Text>
                                <Text variant="bodyMd" fontWeight="medium" tone="subdued" >{`( ${variantsHavingSku} variants )`}</Text>
                            </InlineStack>
                            <InlineStack align="start" blockAlign="center" gap={"150"} >
                                <div style={{ backgroundColor: "#000", width: "6px", height: "6px", borderRadius: "50%" }} />
                                <Text variant="bodyXs" tone="subdued" >Successfully generated</Text>
                            </InlineStack>
                        </BlockStack>
                    )}
                </Card>
                <Card padding={"500"} >
                    {loadingOverview ? (
                        <BlockStack align="space-between" gap={"200"} >
                            <SkeletonBodyText lines={1} />
                            <InlineStack align="start" blockAlign="center" gap={"150"} >
                                <SkeletonBodyText lines={4} />
                            </InlineStack>
                        </BlockStack>
                    ) : (
                        <BlockStack align="space-between" gap={"200"} >
                            <Text variant="bodyXs" tone="subdued">PRODUCTS MISSING SKUS</Text>
                            <InlineStack gap={"200"} blockAlign="baseline">
                                <p className="Polaris-Text--root Polaris-Text--heading2xl Polaris-Text--semibold" style={{ color: "#e8000c" }}>{productsMissingSku}</p>
                                <Text variant="bodyMd" fontWeight="medium" tone="subdued" >{`( ${variantsMissingSku} variants )`}</Text>
                            </InlineStack>
                            <InlineStack align="start" blockAlign="center" gap={"150"} >
                                <div style={{ backgroundColor: "#e8000c", width: "6px", height: "6px", borderRadius: "50%" }} />
                                <Text variant="bodyXs" tone="subdued" >Need attention</Text>
                            </InlineStack>
                        </BlockStack>
                    )}
                </Card>
            </InlineGrid>
            <div style={{ marginBottom: "30px" }} />
            <Card>
                <Text variant="headingLg" fontWeight="semibold" alignment="center">Quick Actions</Text>
                <div style={{ marginBottom: "10px" }} />
                <InlineStack align="center" gap={"300"} >
                    <Button variant="primary" >Generate SKUs Now</Button>
                    <Button variant="secondary" >View Products Without SKUs</Button>
                </InlineStack>
            </Card>
        </>
    )
}