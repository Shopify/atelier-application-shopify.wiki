import React from 'react';
import {Page, Layout, Card} from '@shopify/polaris';

const Preferences = () => {
  return (
    <Page title="Préférences">
      <Layout>
        <Layout.AnnotatedSection
          title="Pourcentage de rabais par défaut"
          description="Ajouter un produit dans votre application, il sera automatiquement réduit."
        >
          <Card sectioned>Réglage</Card>
        </Layout.AnnotatedSection>
      </Layout>
    </Page>
  );
}

export default Preferences;
