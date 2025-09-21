import { Page, Text, } from "@shopify/polaris";
import { useTranslation } from "react-i18next";
import KeyFeatures from "../components/HomePage/KeyFeatures";
import NeedHelp from "../components/HomePage/NeedHelp";
import Overview from "../components/HomePage/Overview";

export default function HomePage() {
  const { t } = useTranslation();
  return (
    // <Page fullWidth >
    <div style={{ backgroundColor: "#fff" }} >
      <div style={{ padding: "20px 20px" }} >
        <Text variant="headingXl" alignment="center" >SKU Generator</Text>
        <div style={{ marginBottom: "5px" }} />
        <Text variant="bodySm" tone="subdued" alignment="center">Easily generate unique SKUs for your products with custom rules.</Text>
        {/* <div style={{ marginBottom: "20px" }} />
        <Button variant="primary" >Start Generating SKUs</Button> */}
      </div>
      <div style={{ height: "1px", width: "100%", backgroundColor: "#ebebeb", margin: "10px 0px" }} />

      <div style={{ padding: "10px 20px" }} >
        <KeyFeatures />
        <Overview />
        <div style={{ marginBottom: "30px" }} />
        <NeedHelp />
      </div>

    </div>
    // </Page>
  );
}
