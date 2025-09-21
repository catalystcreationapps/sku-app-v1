import { Card, ChoiceList, InlineGrid, Select, Text, TextField } from "@shopify/polaris";

export default function ChooseProducts() {
    return (
        <Card roundedAbove="lg">
            <Text variant="headingMd" fontWeight="medium">Choose Products</Text>
            <div style={{ marginBottom: "10px" }} />
            <Text variant="bodyXs" tone="subdued" >Select which products to generate SKUs for</Text>
            <div style={{ marginBottom: "20px" }} />

            <ChoiceList
                choices={[
                    { label: 'All Products', value: 'all_products' },
                    { label: 'Products Without SKUs Only', value: 'products_without_sku' },
                    { label: 'Select Products Manually', value: 'products_manually' }
                ]}
                selected=""
                onChange=""
            />

            {/* <div style={{ marginBottom: "20px" }} /> */}
        </Card>
    );
}