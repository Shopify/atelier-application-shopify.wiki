import React, {useState} from 'react';

import {Page, Layout, EmptyState} from '@shopify/polaris';
import {TitleBar, ResourcePicker} from '@shopify/app-bridge-react';

const Index = () => {
  const [open, setOpen] = useState(false);
  const handleOnSelection = (ressources) => {
    console.log(ressources);
    setOpen(false);
  };

  return (
    <Page>
      <TitleBar
        title="Produits"
        primaryAction={{
          content: 'Sélectionner des produits',
          onAction: () => setOpen(true),
        }}
      />
      <Layout>
        <ResourcePicker
          open={open}
          resourceType="Product"
          showVariants={false}
          allowMultiple={false}
          onCancel={() => setOpen(false)}
          onSelection={handleOnSelection}
        />
        <EmptyState
          heading="Réduction temporaire du prix de vos produits"
          action={{
            content: 'Sélectionner un produit',
            onAction: () => setOpen(true),
          }}
          image="https://cdn.shopify.com/s/files/1/0757/9955/files/empty-state.svg"
        >
          <p>
            Sélectionnez des produits pour modifier leur prix temporairement.
          </p>
        </EmptyState>
      </Layout>
    </Page>
  );
};

export default Index;
