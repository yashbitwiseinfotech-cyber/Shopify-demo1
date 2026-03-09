 import {
  ProgressBar,
  Button,
  Card,
  Page,
  Box,
  InlineStack,
  BlockStack,
  Text,
  Badge,
} from "@shopify/polaris";
import { useNavigate } from "react-router";
import {ButtonGroup, } from '@shopify/polaris';

 

const Dashboard2 = () => {
  const navigate = useNavigate();

  return (
    <Page primaryAction={{ content: "Exit onboarding",destructive: true, }}>
      <BlockStack gap="500">
        
        <ProgressBar progress={60} size="small" />

        <Card>
          <Box padding="600">
            <InlineStack align="space-between" blockAlign="center">
              
               <BlockStack gap="200">
                <InlineStack gap="200" align="start">
                  <Text variant="headingMd" as="h2">
                    Theme extension
                  </Text>
                  <Badge tone="critical">Inactive</Badge>
                </InlineStack>

                <Text   tone="subdued">
                  Please activate the STKY theme app extension in your stores theme editor now.
                </Text>

                <InlineStack gap="200">
                  <ButtonGroup>
      <Button>Enable App embedded</Button>
      <Button  >Need Help?</Button>
    </ButtonGroup>
                </InlineStack>
              </BlockStack>

               <img
                src=" https://thumbs.dreamstime.com/b/demo-text-businessman-dark-vintage-background-108609906.jpg"  
                alt="Theme extension"
                style={{ width: "140px" }}
              />

            </InlineStack>
          </Box>

           <Box padding="600">
            <InlineStack gap="300" align="center">
              <Button
                onClick={() => navigate("/app")}
                tone="critical"
                variant="primary"
              >
                Back
              </Button>

              <Button
                onClick={() => navigate("/app/dashboard3")}
                tone="success"
                variant="primary"
              >
                Next
              </Button>
            </InlineStack>
          </Box>
        </Card>

        

      </BlockStack>
    </Page>
  );
};

export default Dashboard2;