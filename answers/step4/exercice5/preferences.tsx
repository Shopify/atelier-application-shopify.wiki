import React, {useState} from 'react';
import {
  Page,
  Layout,
  Card,
  Form,
  FormLayout,
  TextField,
  Stack,
  Button,
  SettingToggle,
  TextStyle,
} from '@shopify/polaris';
import store from 'store';

const defaultPreferenceValue = {discount: '10', active: true};
function Preferences() {
  const preferences = store.get('preferences', defaultPreferenceValue);
  const [active, setActive] = useState(preferences.active);
  const [discount, setDiscount] = useState(preferences.discount);

  const handleSubmit = () =>
    store.set('preferences', {...preferences, discount});
  const handleToggle = () =>
    setActive((value) => {
      const active = !value;
      store.set('preferences', {...preferences, active});
      return active;
    });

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
                  <Button primary submit>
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
}

export default Preferences;
