import React from 'react';
import gql from 'graphql-tag';
import {useQuery} from '@apollo/react-hooks';
import {composeGid} from '@shopify/admin-graphql-api-utilities';

import {TitleBar} from '@shopify/app-bridge-react';
import {Page, Layout, Spinner} from '@shopify/polaris';

const GET_PRODUCT = gql`
  query getProduct($id: ID!) {
    product(id: $id) {
      id
      title
      descriptionHtml
      images(first: 1) {
        edges {
          node {
            originalSrc
            altText
          }
        }
      }
      variants(first: 1) {
        edges {
          node {
            price
            id
          }
        }
      }
    }
  }
`;

const EditProduct = () => {
  const {loading, error, data} = useQuery(GET_PRODUCT, {
    variables: {id: composeGid('Product', '4369976459344')},
  });

  const loadingMarkup = loading ? (
    <Spinner
      color="teal"
      size="large"
      accessibilityLabel="Chargement du produit"
    />
  ) : null;

  const formMarkup =
    !loading && error == null && data != null
      ? 'Future formulaire de rabais'
      : null;

  if (error != null) {
    console.error(error);
  }

  if (data != null) {
    console.log(data);
  }

  return (
    <Page>
      <TitleBar title="Produits" />
      <Layout>
        {loadingMarkup}
        {formMarkup}
      </Layout>
    </Page>
  );
};

export default EditProduct;
