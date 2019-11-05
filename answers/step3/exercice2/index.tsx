import React from 'react';
import {Page, Layout, EmptyState} from '@shopify/polaris';

const Index = () => (
  <Page>
    <Layout>
      <EmptyState
        heading="Réduction temporaire du prix de vos produits"
        action={{content: 'Sélectionner un produit'}}
        image="https://cdn.shopify.com/s/files/1/0757/9955/files/empty-state.svg"
      >
        <p>Sélectionnez des produits pour modifier leur prix temporairement.</p>
      </EmptyState>
    </Layout>
  </Page>
);

export default Index;
