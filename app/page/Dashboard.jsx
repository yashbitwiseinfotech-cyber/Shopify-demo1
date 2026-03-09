  import {
  ProgressBar,
  Button,
  Card,
  Text,
  Page,
  Box,
  InlineStack,
  BlockStack,
} from "@shopify/polaris";
import { useNavigate } from "react-router";

 
const Dashboard = () => {
   const navigate = useNavigate();
  return (
    <Page  
      primaryAction={{ 
        content: "Exit onboarding",
         variant:"primary",
         tone:"critical"
        
      }}
    >
      <BlockStack gap="500">
        <ProgressBar animated="true" progress={30} size="small" />

        <Card>
          <Box padding="600">
            <BlockStack gap="400" align="center">
              <InlineStack align="center">
                <img
                  alt="Onboarding illustration"
                  width="200"
                  height="200"
                  style={{ objectFit: "cover", borderRadius: "8px" }}
                  src="https://images.pexels.com/photos/162173/panthera-tigris-altaica-tiger-siberian-amurtiger-162173.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
                />
              </InlineStack>
 
              <Text variant="bodyLg" as="p" alignment="center">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. <br />
                Magnam blanditiis sequi reiciendis.
              </Text>

              <InlineStack gap="300" align="center">
                <Button variant="secondary" onClick={() => navigate("/app")}>Skip</Button>
                 <Button variant="primary" tone="success" onClick={() => navigate("/app/dashboard2")} >Start Setup</Button>
              </InlineStack>
            </BlockStack>
          </Box>
        </Card>
      </BlockStack>
    </Page>
  );
};

export default Dashboard;