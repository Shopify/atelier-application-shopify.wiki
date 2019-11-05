import React from 'react';
import gql from 'graphql-tag';
import {useRouter} from 'next/router';
import {useQuery, useMutation} from '@apollo/react-hooks';
import {composeGid} from '@shopify/admin-graphql-api-utilities';

import {Page, Layout, Spinner} from '@shopify/polaris';
import {TitleBar} from '@shopify/app-bridge-react';

import DiscountFrom from '../../components/DiscountForm';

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

const UPDATE_VARIANT = gql`
  mutation productVariantUpdate($variant: ProductVariantInput!) {
    productVariantUpdate(variant: $variant) {
      product {
        id
        variants(first: 1) {
          edges {
            node {
              id
              price
            }
          }
        }
      }
      productVariant {
        id
        price
      }
    }
  }
`;

const EditProduct = () => {
  const {
    query: {id},
  } = useRouter();
  const {loading, error, data} = useQuery(GET_PRODUCT, {
    variables: {id: composeGid('Product', Number(id))},
  });
  const [updateVariant] = useMutation(UPDATE_VARIANT);

  const handleOnSubmit = (variant) => {
    updateVariant({variables: {variant}});
  };

  const loadingMarkup = loading ? (
    <Spinner
      color="teal"
      size="large"
      accessibilityLabel="Chargement du produit"
    />
  ) : null;

  const formMarkup =
    !loading && error == null && data != null && data.product != null ? (
      <DiscountFrom product={data.product} onSubmit={handleOnSubmit} />
    ) : null;

  if (error != null) {
    console.error(error);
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
