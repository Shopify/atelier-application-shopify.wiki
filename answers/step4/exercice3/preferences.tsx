import React, {useState} from 'react';
import {
  Page,
  Layout,
  Card,
  Form,
  FormLayout,
  TextField,
  Button,
  Stack,
} from '@shopify/polaris';

const Preferences = () => {
  const [discount, setDiscount] = useState('10');
  const handleSubmit = () => console.log(discount);

  return (
    <Page title="Préférences">
      <Layout>
        <Layout.AnnotatedSection
          title="Pourcentage de rabais par défaut"
          description="Ajouter un produit dans votre application, il sera automatiquement réduit."
        >
          <Card sectioned>
            <Form onSubmit={handleSubmit}>
              <FormLayout>
                <TextField
                  suffix="%"
                  type="number"
                  value={discount}
                  onChange={setDiscount}
                  label="Pourcentage de rabais"
                />
                <Stack distribution="trailing">
                  <Button submit primary>
                    Sauvegarder
                  </Button>
                </Stack>
              </FormLayout>
            </Form>
          </Card>
        </Layout.AnnotatedSection>
      </Layout>
    </Page>
  );
};

export default Preferences;
