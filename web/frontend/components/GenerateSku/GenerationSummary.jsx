import { Banner, Card, InlineStack, Pagination, Select, Text, TextField } from "@shopify/polaris";

export default function GenerationSummary() {


    return (
        <Card roundedAbove="lg">
            <Text variant="headingMd" fontWeight="medium">Generation Summary</Text>
            <div style={{ marginBottom: "10px" }} />
            <div style={{ marginBottom: "20px" }} />

            <div style={{ padding: '8px' }} >
                <InlineStack align="space-between" blockAlign="center">
                    <Text variant="bodySm">Total Products Selected:</Text>
                    <div style={{ marginRight: "20px" }}><Text>77</Text></div>
                    <div style={{ height: "1px", width: "100%", backgroundColor: "#ebebeb", margin: "10px 0px" }} />
                </InlineStack>

                <InlineStack align="space-between" blockAlign="center">
                    <Text variant="bodySm">SKUs to be Generated:</Text>
                    <div style={{ marginRight: "20px" }}><Text>50</Text></div>
                    <div style={{ height: "1px", width: "100%", backgroundColor: "#ebebeb", margin: "10px 0px" }} />
                </InlineStack>

                <InlineStack align="space-between" blockAlign="center">
                    <Text variant="bodySm">Products Missing SKUs:</Text>
                    <div style={{ marginRight: "20px" }}><Text>27</Text></div>
                </InlineStack>
            </div>

            <div style={{ marginBottom: "20px" }} />

            <Banner stopAnnouncements tone="info"  >
                <Text variant="bodySm">Preview Mode</Text>
                <div style={{ marginBottom: "8px" }} />
                <Text variant="bodyXs" >This is a preview of how your SKUs will be generated. Click "Generate SKUs Now" to apply changes to your products.</Text>
                <div style={{ marginBottom: "7px" }} />
            </Banner>


        </Card>
    );
}