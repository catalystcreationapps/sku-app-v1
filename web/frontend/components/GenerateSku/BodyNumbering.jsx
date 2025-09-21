import { Card, ChoiceList, InlineGrid, Select, Text, TextField } from "@shopify/polaris";

export default function BodyNumbering() {
    return (
        <Card roundedAbove="lg">
            <Text variant="headingMd" fontWeight="medium">Body Numbering</Text>
            <div style={{ marginBottom: "10px" }} />
            <Text variant="bodyXs" tone="subdued" >Configure how numbers are generated for your SKUs</Text>
            <div style={{ marginBottom: "20px" }} />

            <ChoiceList
                choices={[
                    { label: 'Use Product Variants ID', value: 'product_variant_id' },
                    { label: 'Use Product ID', value: 'product_id' },
                    { label: 'Use Random Numbers', value: 'random_numbers' },
                    { label: 'Use Unique Consecutive Numbers', value: 'consecutive_numbers' },
                ]}
                selected=""
                onChange=""
            />

            <div style={{ marginBottom: "20px" }} />
            <InlineGrid columns={2} gap={"400"}>
                <TextField label={<Text variant="bodyXs" tone="subdued" >Starting Number</Text>} />
                <TextField label={<Text variant="bodyXs" tone="subdued" >Increment By</Text>} />
            </InlineGrid>
        </Card>
    );
}