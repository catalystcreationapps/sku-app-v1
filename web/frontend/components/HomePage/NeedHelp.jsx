import { BlockStack, Button, Card, InlineGrid, Text } from "@shopify/polaris";

export default function NeedHelp() {
    return (
        <>
            <Text variant="headingLg" fontWeight="semibold" alignment="center" >Need Help?</Text>
            <div style={{ marginBottom: "20px" }} />
            <InlineGrid columns={2} gap={"500"}>
                <Card padding={"500"} >
                    <BlockStack align="space-between" gap={"400"} >

                        <svg
                            style={{ width: "40px", height: "40px", backgroundColor: "#ededed", padding: "10px", borderRadius: "7px" }}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M7 8h10M7 12h6m-6 4h10M5 4h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z"
                            />
                        </svg>
                        <Text variant="headingMd" fontWeight="medium" >Comprehensive Documentation</Text>
                        <Text variant="bodyMd" >Explore our detailed guides and FAQs to get the most out of SKU Generator.</Text>
                        <Button>Read Documentation</Button>
                    </BlockStack>
                </Card>
                <Card padding={"500"} >
                    <BlockStack align="space-between" gap={"400"} >
                        <svg style={{ width: "40px", height: "40px", backgroundColor: "#ededed", padding: "10px", borderRadius: "7px" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                            />
                        </svg>
                        <Text variant="headingMd" fontWeight="medium" >Contact Support</Text>
                        <Text variant="bodyMd" >Our support team is here to help you with any questions or issues.</Text>
                        <Button>Get Support</Button>
                    </BlockStack>
                </Card>
            </InlineGrid>
            <div style={{ marginBottom: "30px" }} />
        </>
    )
}