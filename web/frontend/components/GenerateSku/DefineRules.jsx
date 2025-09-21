import { Card, ChoiceList, InlineGrid, Select, Text, TextField } from "@shopify/polaris";

export default function DefineRules() {
    return (
        <Card roundedAbove="lg">
            <Text variant="headingMd" fontWeight="medium"  >Define SKU Rules</Text>
            <div style={{ marginBottom: "10px" }} />
            <Text variant="bodyXs" tone="subdued" >Set up your SKU format and structure</Text>
            <div style={{ marginBottom: "20px" }} />
            <InlineGrid columns={3} gap={"400"}>
                <TextField label={<Text variant="bodyXs" tone="subdued">Prefix</Text>} />
                <TextField label={<Text variant="bodyXs" tone="subdued" >Suffix</Text>} />
                <Select
                    label={<Text variant="bodyXs" tone="subdued" >Separator</Text>}
                    options={[
                        { label: 'None', value: '' },
                        { label: 'Hyphen (-)', value: '-' },
                        { label: 'Underscore (_)', value: '_' },
                        { label: 'Period (.)', value: '.' },
                    ]}
                    onChange=""
                    value=""
                />
            </InlineGrid>
            <div style={{ marginBottom: "20px" }} />
            <ChoiceList
                title={<><Text variant="bodyXs" tone="subdued" >Case Options</Text><div style={{ marginBottom: '5px' }} /></>}
                choices={[
                    { label: 'Keep Original Case', value: 'none' },
                    { label: 'Uppercase (ABC-123)', value: 'uppercase' },
                    { label: 'Lowercase (abc-123)', value: 'lowercase' },
                ]}
                selected=""
                onChange=""
            />

            <div style={{ marginBottom: "20px" }} />
            <ChoiceList
                title={<><Text variant="bodyXs" tone="subdued" >Include in SKU</Text><div style={{ marginBottom: '5px' }} /></>}
                allowMultiple
                choices={[
                    {
                        label: 'Include Product Type',
                        value: 'product_type',
                    },
                    {
                        label: 'Include Vendor',
                        value: 'vendor',
                    },
                    {
                        label: 'Include Product Name',
                        value: 'product_type',
                    },
                    {
                        label: 'Include Product Variant Name (title)',
                        value: 'vendor',
                    },
                ]}
                selected=""
                onChange=""
            />
        </Card>
    );
}