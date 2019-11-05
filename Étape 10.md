# Implémentation d'une mutation GraphQL

### Intégration du nouveau formulaire

Premièrement, afin de sauver du temps, veuillez créer un nouveau fichier `components/DiscountForm.tsx`. Le fichier devra contenir ce composant.

<details>
  <summary>DiscountForm.tsx</summary>

  ```tsx
  import React, {useState, useEffect} from 'react';

  import {
    Stack,
    Thumbnail,
    Layout,
    DisplayText,
    Form,
    Card,
    FormLayout,
    TextField,
    PageActions,
  } from '@shopify/polaris';
  import store from 'store';
  import {nodesFromEdges} from '@shopify/admin-graphql-api-utilities';

  interface Image {
    originalSrc: string;
    altText: string;
  }

  interface Variant {
    id: string;
    price: string;
  }

  interface Props {
    product: {
      id: string;
      title: string;
      images: {
        edges: {
          node: Image;
        }[];
      };
      variants: {
        edges: {
          node: Variant;
        }[];
      };
    };
    onSubmit(variant: Variant): void;
  }

  function getDiscountValue(price: string) {
    const preferences = store.get('preferences', defaultPreferenceValue);
    return `${Number(price) -
      Number(price) * (Number(preferences.discount) / 100)}`;
  }

  const defaultPreferenceValue = {discount: '10', active: true};
  const DiscountForm = ({product, onSubmit}: Props) => {
    const {title, images, variants} = product;
    const image = nodesFromEdges<Image>(images.edges)[0];
    const variant = nodesFromEdges<Variant>(variants.edges)[0];

    useEffect(() => {
      setDiscount(getDiscountValue(variant.price));
    }, [variant]);

    const [discount, setDiscount] = useState(getDiscountValue(variant.price));

    const handleOnSubmit = () => {
      onSubmit({
        id: variant.id,
        price: discount,
      });
    };

    return (
      <>
        <Layout.Section>
          <Stack alignment="center">
            <Thumbnail source={image.originalSrc} alt={image.altText} />
            <DisplayText size="large">{title}</DisplayText>
          </Stack>
        </Layout.Section>
        <Layout.Section>
          <Form onSubmit={handleOnSubmit}>
            <Card sectioned>
              <FormLayout>
                <FormLayout.Group>
                  <TextField
                    prefix="$"
                    value={variant.price}
                    disabled
                    label="Prix original"
                    type="number"
                  />
                  <TextField
                    prefix="$"
                    value={discount}
                    onChange={setDiscount}
                    label="Prix réduit"
                    type="number"
                  />
                </FormLayout.Group>
              </FormLayout>
            </Card>
            <PageActions
              primaryAction={{
                content: 'Sauvegarder',
                onAction: handleOnSubmit,
              }}
            />
          </Form>
        </Layout.Section>
      </>
    );
  };

  export default DiscountForm;
  ```
</details>

Une fois ce nouveau composant en place, modifiez le fichier `pages/products/[id].tsx` afin d'intégrer ce nouveau composant. Veuillez importer le nouveau composant et l'utiliser. Ce composant dois recevoir certaines `props`.

| Props | Valeurs | Types |
| --- | --- | --- |
| `product` | Provient du data | `Product` |
| `onSubmit` | Fonction de rappel | `(variant: Variant) => void` |

Remplacez `'Future formulaire de rabais'` par ce composant. La fonction `onSubmit` doit afficher dans la console du navigateur la variante du produit avec son nouveau prix. De plus, supprimez l'affichage du produit en console.

Pour importer un composant inclus dans le dossier composant, veuillez utiliser `../../` comme ci-dessous.

```diff
...
import {Page, Layout, Spinner} from '@shopify/polaris';

+import DiscountFrom from '../../components/DiscountForm';
...
```

Vous devriez être en mesure de voir le nouveau prix de la variante du produit comme dans l'animation ci-dessous.
![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step10-save-console.gif)

<details>
  <summary>DiscountForm.tsx</summary>

  ```tsx
  import React from 'react';
  import gql from 'graphql-tag';
  import {useRouter} from 'next/router';
  import {useQuery} from '@apollo/react-hooks';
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

  const EditProduct = () => {
    const {
      query: {id},
    } = useRouter();
    const {loading, error, data} = useQuery(GET_PRODUCT, {
      variables: {id: composeGid('Product', Number(id))},
    });

    const handleOnSubmit = (variant) => {
      console.log(variant);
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
  ```
</details>

***

### Intégration de la mutation

Veuillez ouvrir `GraphiQLL` afin de créer la mutation qui permettra de modifier le prix d'une variante. La mutation devra récupérer: 

1. Le ID du produit
1. Le ID de la première variante
1. Le prix de la première variante

<details>
  <summary>Solution</summary>
  
  ```graphql
  mutation productVariantUpdate($variant: ProductVariantInput!) {
    productVariantUpdate(input: $variant) {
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
  ```

  Les variables
  ```json
  {
    "variant": {
      "id": "<VarianteID>",
      "price": "<NouveauPrix>"
    }
  }
  ```
</details>

Une fois que vous avez votre requête, intégrer cette nouvelle mutation dans une constante comme vous l'avez fait pour la requête du produit. Créez une nouvelle variable juste en dessous de cette dernière. Puis, utilisez le hook `useMutation` [fournis par `react-apollo`](https://www.apollographql.com/docs/react/data/mutations/#executing-a-mutation). Finalement, veuillez modifier la fonction de rappel afin qu'elle utilise la fonction `updateVariant` founis par la mutation. Référez-vous à la documentation pous savoir comment l'utiliser.

Vous devriez voir les prix ce mettre à jours comme dans l'animation ci-dessous.
![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step10-save-mutation.gif)

<details>
  <summary>Solution</summary>
  
  ```tsx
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
      productVariantUpdate(input: $variant) {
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
  ```
</details>


Ajoutez un `Toast` lorsque l'utilisateur sauvegarde. Référez-vous à la page préférence pour plus d'information.

| Champs | Contenu |
| --- | --- |
| Contenu | Changements sauvegardés |

![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step10-save-toast.gif)

<details>
  <summary>Solution</summary>
  
  ```tsx
  import React, {useState} from 'react';
  import gql from 'graphql-tag';
  import {useRouter} from 'next/router';
  import {useQuery, useMutation} from '@apollo/react-hooks';
  import {composeGid} from '@shopify/admin-graphql-api-utilities';

  import {Page, Layout, Spinner} from '@shopify/polaris';
  import {TitleBar, Toast} from '@shopify/app-bridge-react';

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
      productVariantUpdate(input: $variant) {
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
    const [showToast, setShowToast] = useState(false);
    const {loading, error, data} = useQuery(GET_PRODUCT, {
      variables: {id: composeGid('Product', Number(id))},
    });
    const [updateVariant] = useMutation(UPDATE_VARIANT);

    const handleOnSubmit = (variant) => {
      updateVariant({variables: {variant}});
      setShowToast(true);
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

    const toastMarkup = showToast ? (
      <Toast
        content="Changements sauvegardés"
        onDismiss={() => setShowToast(false)}
      />
    ) : null;

    if (error != null) {
      console.error(error);
    }

    return (
      <Page>
        <TitleBar title="Produits" />
        <Layout>
          {toastMarkup}
          {loadingMarkup}
          {formMarkup}
        </Layout>
      </Page>
    );
  };

  export default EditProduct;
  ```
</details>

***

Finalement, veuillez seulement mettre à jour le produit si la valeur `active` dans les préférences est vrai ou `null`. Vous devez lire la valeur dans le stockage du navigateur avec la librairie `store`. Référez-vous à la page préférence pour plus d'information.

Lorsque `active` est faux, le contenu du toast doit être modifié pour `Changements sauvegardés - (Test)`

<details>
  <summary>Solution</summary>
  
  ```tsx
  import React, {useState} from 'react';

  import store from 'store';
  import gql from 'graphql-tag';
  import {useRouter} from 'next/router';
  import {useQuery, useMutation} from '@apollo/react-hooks';
  import {composeGid} from '@shopify/admin-graphql-api-utilities';

  import {Page, Layout, Spinner} from '@shopify/polaris';
  import {TitleBar, Toast} from '@shopify/app-bridge-react';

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
      productVariantUpdate(input: $variant) {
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
    const preferences = store.get('preferences');
    const [showToast, setShowToast] = useState(false);
    const {loading, error, data} = useQuery(GET_PRODUCT, {
      variables: {id: composeGid('Product', Number(id))},
    });
    const [updateVariant] = useMutation(UPDATE_VARIANT);

    const shouldUpdate = preferences == null || preferences.active !== false;

    const handleOnSubmit = (variant) => {
      if (shouldUpdate) {
        updateVariant({variables: {variant}});
      }
      setShowToast(true);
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

    const toastContent = shouldUpdate
      ? 'Changements sauvegardés'
      : 'Changements sauvegardés - (Test)';

    const toastMarkup = showToast ? (
      <Toast content={toastContent} onDismiss={() => setShowToast(false)} />
    ) : null;

    if (error != null) {
      console.error(error);
    }

    return (
      <Page>
        <TitleBar title="Produits" />
        <Layout>
          {toastMarkup}
          {loadingMarkup}
          {formMarkup}
        </Layout>
      </Page>
    );
  };

  export default EditProduct;
  ```
</details>

Félicitation, vous avez complèté votre première application Shopify! 🎉😎