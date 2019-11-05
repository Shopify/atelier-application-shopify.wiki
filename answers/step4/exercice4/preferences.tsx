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
  SettingToggle,
  TextStyle,
} from '@shopify/polaris';

const Preferences = () => {
  const [active, setActive] = useState(true);
  const [discount, setDiscount] = useState('10');
  const handleSubmit = () => console.log(discount);
  const handleToggle = () => setActive((active) => !active);

  const contentStatus = active ? 'Déactiver' : 'Activer';
  const textStatus = active ? 'activé' : 'déactivé';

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
        <Layout.AnnotatedSection
          title="Mises à jour de prix"
          description="Désactiver temporairement toutes les mises à jour de prix"
        >
          <SettingToggle
            action={{
              content: contentStatus,
              onAction: handleToggle,
            }}
            enabled={active}
          >
            Ce réglage est{' '}
            <TextStyle variation="strong">{textStatus}</TextStyle>.
          </SettingToggle>
        </Layout.AnnotatedSection>
      </Layout>
    </Page>
  );
};

export default Preferences;
