import { Button, Card, Text } from "@shopify/polaris";

export default function FinalizeAndApply() {
    return (
        <Card roundedAbove="lg">
            <Text variant="headingMd" fontWeight="medium">Finalize & Apply</Text>
            <div style={{ marginBottom: "10px" }} />
            <Text variant="bodyXs" tone="subdued" >Generate SKUs for your selected products</Text>
            <div style={{ marginBottom: "25px" }} />
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: "10px" }} >
                <div style={{ width: "90%" }}>
                    <Button fullWidth variant="primary">Generate SKUs Now</Button>
                </div>
                 <div style={{ width: "90%" }}>
                    <Button fullWidth variant="secondary">Schedule Generation</Button>
                </div>
            </div>


            {/* <div style={{ marginBottom: "20px" }} /> */}
        </Card>
    );
}