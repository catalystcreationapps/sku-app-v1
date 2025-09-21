import { Button, Card, ChoiceList, DataTable, InlineGrid, InlineStack, LegacyCard, Pagination, Select, Text, TextField } from "@shopify/polaris";

export default function LiveSkuPreview() {

    const rows = [
        ['Emerald Silk Gown', '$122,500.00'],
        ['Mauve Cashmere Scarf', '$19,090.00'],
        ['Navy Merino Wool Blazer with khaki chinos and yellow belt', '$14,240.00'],
        ['Emerald Silk Gown', '$122,500.00'],
        ['Mauve Cashmere Scarf', '$19,090.00'],
        ['Navy Merino Wool Blazer with khaki chinos and yellow belt', '$14,240.00'],
        ['Mauve Cashmere Scarf', '$19,090.00'],
        // ['Navy Merino Wool Blazer with khaki chinos and yellow belt', '$14,240.00'],
    ];

    return (
        <Card roundedAbove="lg">
            <InlineStack align="space-between" blockAlign="center">
                <div>
                    <Text variant="headingMd" fontWeight="medium">Live SKU Preview</Text>
                    <div style={{ marginBottom: "10px" }} />
                    <Text variant="bodyXs" tone="subdued" >See how your SKUs will look</Text>
                </div>
                <div>
                    <Button primary>Refresh Preview</Button>
                </div>
            </InlineStack>
            <div style={{ marginBottom: "20px" }} />

            <Card padding={"0"} >
                <DataTable
                    columnContentTypes={[
                        'text',
                        'text',
                    ]}
                    headings={[
                        <Text variant="bodySm" tone="subdued">Product Title</Text>,
                        <Text variant="bodySm" tone="subdued">Generated SKU</Text>,
                    ]}
                    rows={rows}
                />
            </Card>

            <div style={{ marginBottom: "10px" }} />
            <InlineStack align="space-between" blockAlign="center">
                <div>
                    <Text variant="bodySm" tone="subdued" >Showing 8 of 27 products</Text>
                </div>
                <div>
                    <Pagination
                        hasPrevious
                        onPrevious={() => {
                            console.log('Previous');
                        }}
                        hasNext
                        onNext={() => {
                            console.log('Next');
                        }}
                    />
                </div>
            </InlineStack>
        </Card>
    );
}