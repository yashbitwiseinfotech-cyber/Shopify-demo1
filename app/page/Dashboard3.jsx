import {
  ProgressBar,
  InlineStack,
  Page,
  Button,
  Banner,
  BlockStack,
} from "@shopify/polaris";
import { Text } from "@shopify/polaris";
import { useNavigate } from "react-router";

const Dashboard3 = () => {
  const navigate = useNavigate();
  return (
    <>
      <Page
        primaryAction={{
          content: "Exit onboarding",
          variant: "primary",
          tone: "critical",
        }}
      >
        <BlockStack gap="600">
          <ProgressBar progress={100} size="small" />
          <br />

          <Text as="p" variant="heading2xl" tone="caution">
            <Text as="span" fontWeight="bold">
              {" "}
              Choose prefences for your Sticky add to cart bar
            </Text>
          </Text>

          <Banner
            title="
What is Sticky add to cart bar/button?"
          >
            <p className="text-xl">
              Sticky add to cart bar is the top bar that becomes visible when
              the customer scrolls beyond your Buy button. The bar contains the
              Buy button so user can quickly add your product to the cart
              without scrolling back up. You can also enable the Skip to
              Checkout feature and send customers directly to checkout.
            </p>
          </Banner>

          <InlineStack gap="300" align="center">
            <Button variant="secondary" onClick={() => navigate("/app")}>
              Skip
            </Button>
            <Button
              variant="primary"
              tone="success"
              onClick={() => navigate("/app/dashboard")}
            >
              Start Setup
            </Button>
          </InlineStack>
        </BlockStack>
      </Page>
    </>
  );
};

export default Dashboard3;
