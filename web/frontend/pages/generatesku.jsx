import { Card, Page, Layout, TextContainer, Text, Grid, InlineStack, TextField, Select, ChoiceList, BlockStack, Button, DataTable, Divider, InlineGrid } from "@shopify/polaris";
import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import DefineRules from "../components/GenerateSku/DefineRules";
import BodyNumbering from "../components/GenerateSku/BodyNumbering";
import ChooseProducts from "../components/GenerateSku/ChooseProducts";
import LiveSkuPreview from "../components/GenerateSku/LiveSkuPreview";
import GenerationSummary from "../components/GenerateSku/GenerationSummary";
import FinalizeAndApply from "../components/GenerateSku/FinalizeAndApply";

export default function GenerateSKUs() {
  const { t } = useTranslation();

  const rows = [
    ['Emerald Silk Gown', '$122,500.00'],
    ['Mauve Cashmere Scarf', '$19,090.00'],
    [
      'Navy Merino Wool Blazer with khaki chinos and yellow belt',
      '$14,240.00',
    ],
    ['Emerald Silk Gown', '$122,500.00'],
    ['Mauve Cashmere Scarf', '$19,090.00'],
    [
      'Navy Merino Wool Blazer with khaki chinos and yellow belt',
      '$14,240.00',
    ],
    ['Emerald Silk Gown', '$122,500.00'],
    ['Mauve Cashmere Scarf', '$19,090.00'],
  ];

  return (
    // <Page fullWidth >
    //   <Layout>
    //     <Layout.Section>
    //       <Text alignment="center" variant="heading3xl" as="h2">
    //         SKU Generator
    //       </Text>
    //       <Text alignment="center" variant="bodyLg" as="h2">
    //         Configure and generate SKUs for your products
    //       </Text>
    //     </Layout.Section>
    //     <Layout.Section>
    //       <Grid>
    //         <Grid.Cell columnSpan={{ xs: 6, sm: 3, md: 3, lg: 6, xl: 6 }}>
    //           <Card roundedAbove="md" sectioned>
    //             <Text variant="headingMd" as="h4">
    //               Define SKU Rules
    //             </Text>
    //             <Text variant="bodyMd" as="h4">
    //               Set up your SKU format and structure
    //             </Text>
    //             <InlineStack align="space-between">
    //               <TextField
    //                 label="Prefix"
    //                 value=""
    //                 onChange=""
    //                 autoComplete="off"
    //               />

    //               <TextField
    //                 label="Suffix"
    //                 value=""
    //                 onChange=""
    //                 autoComplete="off"
    //               />

    //               <Select
    //                 label="Separator"
    //                 options={[{ label: 'Today', value: 'today' },
    //                 { label: 'Yesterday', value: 'yesterday' },
    //                 { label: 'Last 7 days', value: 'lastWeek' }]}
    //                 onChange=""
    //                 value=""
    //               />
    //             </InlineStack>

    //             <ChoiceList
    //               title="Case Options"
    //               choices={[
    //                 { label: 'Hidden', value: 'hidden' },
    //                 { label: 'Optional', value: 'optional' },
    //                 { label: 'Required', value: 'required' },
    //               ]}
    //               selected=""
    //               onChange=""
    //             />

    //             <ChoiceList
    //               allowMultiple
    //               choices={[
    //                 {
    //                   label: 'Include Product Type',
    //                   value: 'product_type',
    //                 },
    //                 {
    //                   label: 'Include Vendor',
    //                   value: 'vendor',
    //                 },
    //                 {
    //                   label: 'Include Product Name (title)',
    //                   value: 'product_type',
    //                 },
    //                 {
    //                   label: 'Include Product Variant Name (title)',
    //                   value: 'vendor',
    //                 },
    //               ]}
    //               selected=""
    //               onChange=""
    //             />

    //             <ChoiceList
    //               title="Body Numbering"
    //               choices={[
    //                 { label: 'Use Product Variants ID', value: 'product_variant_id' },
    //                 { label: 'Use Product ID ', value: 'product_id' },
    //                 {
    //                   label: 'Use Unique Consecutive Numbers', value: 'consecutive_number', renderChildren: () => (
    //                     <InlineStack gap="200">
    //                       <TextField
    //                         label="Starting Number"
    //                         value="00001"
    //                         onChange=""
    //                         autoComplete="off"
    //                         type="number"
    //                       />

    //                       <TextField
    //                         label="Increment By"
    //                         value="1"
    //                         onChange=""
    //                         autoComplete="off"
    //                         type="number"
    //                       />
    //                     </InlineStack>
    //                   ),
    //                 },
    //               ]}
    //               selected=""
    //               onChange=""
    //             />

    //           </Card>
    //         </Grid.Cell>
    //         <Grid.Cell columnSpan={{ xs: 6, sm: 3, md: 3, lg: 6, xl: 6 }}>
    //           <Card roundedAbove="md" sectioned>
    //             <Text variant="headingMd" as="h4">
    //               Live SKU Preview
    //             </Text>
    //             <Text variant="bodyMd" as="h4">
    //               See how your SKUs will look
    //             </Text>

    //             <DataTable
    //               columnContentTypes={[
    //                 'text',
    //                 'text',
    //               ]}
    //               headings={[
    //                 'Product Title',
    //                 'SKU',
    //               ]}
    //               rows={rows}
    //               pagination={{
    //                 hasNext: true,
    //                 onNext: () => { },
    //               }}
    //             />

    //             <InlineStack align="center">
    //               <Button variant="secondary">Refresh Preview</Button>
    //             </InlineStack>
    //           </Card>
    //         </Grid.Cell>

    //         <Grid.Cell columnSpan={{ xs: 6, sm: 3, md: 3, lg: 6, xl: 6 }}>
    //           <Card roundedAbove="md" sectioned>
    //             <Text variant="headingMd" as="h4">
    //               Choose Products
    //             </Text>
    //             <Text variant="bodyMd" as="h4">
    //               Select which products to generate SKUs for
    //             </Text>

    //             <ChoiceList
    //               choices={[
    //                 { label: 'All Products', value: 'all_products' },
    //                 { label: 'Products Without SKUs Only', value: 'products_without_skus' },
    //                 { label: 'Select Products Manually', value: 'select_products_manually' },
    //               ]}
    //               selected=""
    //               onChange=""
    //             />
    //           </Card>
    //         </Grid.Cell>
    //         <Grid.Cell columnSpan={{ xs: 6, sm: 3, md: 3, lg: 6, xl: 6 }}>
    //           <Card roundedAbove="md" sectioned>
    //             <Text variant="headingMd" as="h4">
    //               Finalize & Apply
    //             </Text>
    //             <Text variant="bodyMd" as="h4">
    //               Generate SKUs for your selected products
    //             </Text>

    //             <Card background="bg-surface-tertiary" >
    //               <BlockStack>
    //                 <InlineStack align="space-between">
    //                   <Text variant="bodyMd" as="h4">
    //                     Total Products Selected:
    //                   </Text>
    //                   <Text variant="bodyMd" as="h4">
    //                     77
    //                   </Text>
    //                 </InlineStack>

    //                 <InlineStack align="space-between">
    //                   <Text variant="bodyMd" as="h4">
    //                     SKUs to be Generated:
    //                   </Text>
    //                   <Text variant="bodyMd" as="h4">
    //                     50
    //                   </Text>
    //                 </InlineStack>

    //                 <InlineStack align="space-between">
    //                   <Text variant="bodyMd" as="h4">
    //                     Products Missing SKUs:
    //                   </Text>
    //                   <Text variant="bodyMd" as="h4">
    //                     27
    //                   </Text>
    //                 </InlineStack>
    //               </BlockStack>
    //             </Card>
    //             <Button variant="primary" fullWidth>Generate SKUs Now</Button>
    //           </Card>
    //         </Grid.Cell>
    //       </Grid>
    //     </Layout.Section>
    //   </Layout>
    // </Page>

    // <Page fullWidth >
    // <DefineRules />
    // </Page>

    <div style={{ backgroundColor: "#fff" }} >
      <div style={{ padding: "10px 20px" }} >
        <InlineStack align="space-between" blockAlign="center">
          <div>
            <Text variant="headingLg" >SKU Generator</Text>
            <div style={{ marginBottom: "10px" }} />
            <Text variant="bodySm" tone="subdued">Configure and generate SKUs for your products</Text>
          </div>
          <div>
            <Button primary>Save Tempelate</Button>
            <div style={{ marginRight: "10px", display: "inline-block" }} />
            <Button>Load Template</Button>
          </div>
        </InlineStack>
      </div>
      <div style={{ height: "1px", width: "100%", backgroundColor: "#ebebeb", margin: "10px 0px" }} />
      <InlineGrid columns={2}>
        <div style={{ display: "flex", flexDirection: "column", padding: "10px", gap: "15px" }} >
          <DefineRules />
          <BodyNumbering />
          <ChooseProducts />
        </div>
        <div style={{ display: "flex", flexDirection: "column", padding: "10px", gap: "15px" }}>
          <LiveSkuPreview />
          <GenerationSummary />
          <FinalizeAndApply />
        </div>
      </InlineGrid>

    </div>
  );
}
