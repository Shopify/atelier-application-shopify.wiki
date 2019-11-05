import React from 'react';

import gql from 'graphql-tag';
import {useQuery} from 'react-apollo';
import {composeGid} from '@shopify/admin-graphql-api-utilities';
import {TitleBar} from '@shopify/app-bridge-react';
import {Page, Layout, Spinner} from '@shopify/polaris';

const GET_PRODUCT = gql`
  query getProduct($id: ID!) {
    product(id: $id) {
      id
      title
      handle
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
    variables: {id: composeGid('Product', 4369976229968)},
  });

  if (error) {
    console.error("Gestion de l'erreur");
  }

  console.log(data);

  return (
    <Page>
      <TitleBar title="Appliquer un rabais sur un produit" />
      <Layout>
        {loading ? (
          <Spinner
            color="teal"
            size="large"
            accessibilityLabel="Spinner example"
          />
        ) : (
          'Future formulaire de rabais'
        )}
      </Layout>
    </Page>
  );
};

export default EditProduct;
