import { BlockStack, Button, Card, InlineGrid, Text } from "@shopify/polaris";

export default function KeyFeatures() {
    return (
        <>
            <Text variant="headingLg" fontWeight="semibold" alignment="center">Key Features</Text>
            <div style={{ marginBottom: "20px" }} />
            {/* <div style={{ marginBottom: "25px" }} /> */}
            <InlineGrid columns={3} gap={"500"}>
                <Card padding={"500"} >
                    <BlockStack align="space-between" gap={"400"} >
                        <svg style={{ width: "40px", height: "40px", backgroundColor: "#ededed", padding: "10px", borderRadius: "7px" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M13 10V3L4 14h7v7l9-11h-7z"
                            />
                        </svg>
                        <Text variant="headingMd" fontWeight="semibold" >Generate SKUs Automatically</Text>
                        <Text variant="bodyMd" >Create unique product identifiers instantly with our smart generation system.</Text>
                    </BlockStack>
                </Card>
                <Card padding={"500"} >
                    <BlockStack align="space-between" gap={"400"} >
                        <svg style={{ width: "40px", height: "40px", backgroundColor: "#ededed", padding: "10px", borderRadius: "7px" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                        </svg>
                        <Text variant="headingMd" fontWeight="semibold" >Custom Rules</Text>
                        <Text variant="bodyMd" >Set up custom naming conventions and rules that match your business needs.</Text>
                    </BlockStack>
                </Card>
                <Card padding={"500"} >
                    <BlockStack align="space-between" gap={"400"} >
                        <svg style={{ width: "40px", height: "40px", backgroundColor: "#ededed", padding: "10px", borderRadius: "7px" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"
                            />
                        </svg>
                        <Text variant="headingMd" fontWeight="semibold" >Bulk Operations</Text>
                        <Text variant="bodyMd" >Process hundreds of products at once with our efficient bulk generation tools.</Text>
                    </BlockStack>
                </Card>
            </InlineGrid>
            <div style={{ marginBottom: "30px" }} />
        </>
    );
}