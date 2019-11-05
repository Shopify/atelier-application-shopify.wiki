# Configuration et utilisation de Apollo

### Configuration

Afin d'utiliser l'API GraphQL de Shopify dans votre application, vous devez utiliser la librairie [`Apollo`](https://www.apollographql.com/docs/react/get-started/). Cette librairie fera le lien entre GraphQL et React. De plus, elle vous offrira un système de cache et plusieurs autre outils très puissants.

Ouvrez `pages/_app.tsx` et ajouter ces différents imports.
``` diff
...
import Cookies from 'js-cookie';
+import ApolloClient from 'apollo-boost';
+import {ApolloProvider} from 'react-apollo';
import {AppProvider} from '@shopify/polaris';
...
```

Puis créez un nouveau Apollo `client` comme ceci.
```diff
...
import translations from '@shopify/polaris/locales/fr.json';

+const client = new ApolloClient({
+  fetchOptions: {
+    credentials: 'include'
+  },
+});
...
```

Ce nouveau client devra être injecté dans le `ApolloProvider` via la prop `client` afin que votre application est accès au nouveau ApolloClient partout.

```diff
+<ApolloProvider client={client}>
  <Provider config={config}>
    <AppProvider i18n={translations}>
      <Component {...pageProps} />
    </AppProvider>
  </Provider>
+</ApolloProvider>
```

Maintenant que Apollo est configuré dans votre application, vous pouvez effectuer des requêtes et mutations GraphQL.

<details>
  <summary>Solution</summary>
  
  ```tsx
  /* global API_KEY */
  import React from 'react';
  import Head from 'next/head';
  import Cookies from 'js-cookie';
  import ApolloClient from 'apollo-boost';
  import {ApolloProvider} from 'react-apollo';
  import {AppProvider} from '@shopify/polaris';
  import {Provider} from '@shopify/app-bridge-react';

  import '@shopify/polaris/styles.css';
  import translations from '@shopify/polaris/locales/fr.json';

  const client = new ApolloClient({
    fetchOptions: {
      credentials: 'include',
    },
  });

  function App({Component, pageProps}) {
    const config = {
      apiKey: API_KEY,
      forceRedirect: true,
      shopOrigin: Cookies.get('shopOrigin'),
    };
    return (
      <>
        <Head>
          <title>Example d'application</title>
          <meta charSet="utf-8" />
        </Head>
        <ApolloProvider client={client}>
          <Provider config={config}>
            <AppProvider i18n={translations}>
              <Component {...pageProps} />
            </AppProvider>
          </Provider>
        </ApolloProvider>
      </>
    );
  }

  export default App;
  ```
</details>

### Implémentation de la première requête.

Vous devez ajouter une nouvelle page à votre application. L'URL de cette page doit être `/admin/apps/<votre application>/products/<ID>`. Dans la [documentation de Next.JS](https://nextjs.org/docs#dynamic-routing), vous trouverez que vous devez ajouter un nouveau fichier `pages/products/[id].tsx` (Les crochets sont importantes ici) pour activer cette route.

Ce nouveau fichier devra contenir un composant contenant la structure d'une page.

1. Page
2. TitleBar
3. Layout

Reproduisez cette image. Pour visualiser votre composant, modifiez votre URL comme ceci: `/admin/apps/<votre application>/products/1`

| Champs | Contenu |
| --- | --- |
| Titre | Appliquer un rabais sur un produit |
| Contenu | Future formulaire de rabais |

![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step9-new-page.png)

<details>
  <summary>Solution</summary>
  
  ```tsx
  import React from 'react';

  import {TitleBar} from '@shopify/app-bridge-react';
  import {Page, Layout} from '@shopify/polaris';

  const EditProduct = () => {
    return (
      <Page>
        <TitleBar title="Appliquer un rabais sur un produit" />
        <Layout>Future formulaire de rabais</Layout>
      </Page>
    );
  };

  export default EditProduct;
  ```
</details>


Une fois que vous avez mis en place la nouvelle page, implémentez votre première requête GraphQL. Pour ce faire, veuillez réouvrir l'application GraphiQL. Tentez de récupérer les champs suivant d'un produit de votre boutique via son ID.

1. Son ID
1. Son titre
1. Sa description HTML
1. La source et le texte alternatif de sa première image
1. Le prix et le ID de sa première variante.

Afin de tester votre requête, vous devez avoir l'ID d'un produit valide. Vous pouvez exécuter l'une des requêtes que vous avez implémenté lors de l'étape 8 pour récupérer un ID valide.

<details>
  <summary>Solution</summary>
  
  ```graphql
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
  ```

Les variables. Vous pouvez trouver un ID via une des requêtes de l'étape 8.
  ```
  {
    "id": "gid://shopify/Product/<ID>"
  }
  ```
</details>

Maintenant que vous avez votre nouvelle requête, il est temps de l'introduire dans votre application.

Importez la librairie [`graphql-tag`](https://github.com/apollographql/graphql-tag) dans le haut du fichier `pages/products/[id].tsx`. Cette librairie vous permettera d'utiliser votre requête GraphQL dans un composant React. Introduisez votre requête comme ceci.

```tsx 
const GET_PRODUCT = gql`
  query getProduct($id: ID!) {
    ...
  }
`
```

Maintenant que vous avez introduit votre requête dans le composant, vous pouvez utiliser le hook [`useQuery`](https://www.apollographql.com/docs/react/api/react-hooks/#usequery) de `react-apollo`.

Veuillez importer `useQuery` et `composeGid` dans la page `pages/products/[id].tsx` comme ceci

```diff
...
import gql from 'graphql-tag';
+import {useQuery} from 'react-apollo';
+import {composeGid} from '@shopify/admin-graphql-api-utilities';
import {TitleBar} from '@shopify/app-bridge-react';
...
```

Puis, utilisez `useQuery` afin de récupérer les informations de votre produit. Remplacez `<ID>` par l'ID de votre produit.

```diff
...
const EditProduct = () => {
+ const {loading, error, data} = useQuery(GET_PRODUCT, {
+   variables: {id: composeGid('Product', <ID>)},
+ });

  return (
    <Page>
      <TitleBar title="Appliquer un rabais sur un produit" />
...   
```

Vous avez accès a `loading`, `erreur` et `data`.
- Ajoutez un [`Spinner`](https://polaris.shopify.com/components/feedback-indicators/spinner) lorsque `loading` est vrai. 
- Affichez les messages d'erreur dans la console du navigateur lorsque la variable `erreur` n'est pas `null`.
- Affichez le contenu `Future formulaire de rabais` lorsque `loading` et faux, `error` est `null`, `data` n'est pas `null` et que `data.product` n'est pas `null`. 
- Affichez les information du produit dans la console du navigateur lorsque `data` n'est pas `null`.

| Champs | Contenu |
| --- | --- |
| Le label du Spinner | Chargement du produit |

Le résultat final devrait ressembler à cette animation.
![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step9-loading.gif)

<details>
  <summary>Solution</summary>
  
  ```tsx
  import React from 'react';
  import gql from 'graphql-tag';
  import {useQuery} from '@apollo/react-hooks';
  import {composeGid} from '@shopify/admin-graphql-api-utilities';

  import {Page, Layout, Spinner} from '@shopify/polaris';
  import {TitleBar} from '@shopify/app-bridge-react';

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
      !loading && error == null && data != null && data.product != null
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

  ```
</details>

Super, bien que vous ayez implémenté votre première requête, il serait intéressant que l'ID du produit proviennent de l'URL et non d'une valeur prédéfinie comme présentement. Next.JS vous fourni cette valeur via un [hook `useRouter`](https://nextjs.org/docs#dynamic-routing).

Modifiez votre requête afin qu'elle utilise l'ID du produit fourni par l'URL.
```diff
...
+import {useRouter} from 'next/router';
...
const EditProduct = () => {
+ const {
+   query: {id},
+ } = useRouter();
  const {loading, error, data} = useQuery(GET_PRODUCT, {
-    variables: {id: composeGid('Product', <ID>)},
+    variables: {id: composeGid('Product', Number(id))},
  });
...
```
Vous pouvez mettre l'ID de votre produit dans l'URL (`/products/<ID>`) et vous assurez que la requête du produit fonctionne toujours.

<details>
  <summary>Solution</summary>
  
  ```tsx
  import React from 'react';
  import gql from 'graphql-tag';
  import {useRouter} from 'next/router';
  import {useQuery} from '@apollo/react-hooks';
  import {composeGid} from '@shopify/admin-graphql-api-utilities';

  import {Page, Layout, Spinner} from '@shopify/polaris';
  import {TitleBar} from '@shopify/app-bridge-react';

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

    const loadingMarkup = loading ? (
      <Spinner
        color="teal"
        size="large"
        accessibilityLabel="Chargement du produit"
      />
    ) : null;

    const formMarkup =
      !loading && error == null && data != null && data.product != null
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
  ```
</details>

Il est temps de mettre à jour le sélecteur de produit afin qu'il redirige vers le formulaire de rabais lorsqu'un produit est sélectionné. Pour ce faire, modifiez le fichier `pages/index.tsx`.

Vous aurez besoin de `Redirect` qui est fournis par AppBridge, de `parseGid` pour déterminer l'ID du produit sélectionné et de `useContext` et du `Context` de AppBridge. Référez-vous à la [documentation de React](https://fr.reactjs.org/docs/context.html) pour en savoir plus sur les contextes.

```diff
+import React, {useState, useContext} from 'react';
-import React, {useState} from 'react';
import {Page, Layout, EmptyState} from '@shopify/polaris';
+import {parseGid} from '@shopify/admin-graphql-api-utilities';
+import {Redirect} from '@shopify/app-bridge/actions';
+import {TitleBar, ResourcePicker, Context} from '@shopify/app-bridge-react';
-import {TitleBar, ResourcePicker} from '@shopify/app-bridge-react';
```

Une fois les nouveaux imports ajouté, consomez le Contexte de AppBridge.
```diff
+const app = useContext(Context);
const [open, setOpen] = useState(false);

const handleOnSelection = (resources) => {
...
```

Il est finalement temps de modifier la fonction de rappel `handleOnSelection`. Déterminez l'ID du produit sélectionné à l'aide de `parseGid` et redirigez l'utilisateur vers la page `/products/<ID>` à l'aide de [`Redirect`](https://help.shopify.com/en/api/embedded-apps/app-bridge/actions/navigation/redirect).


<details>
  <summary>Solution</summary>
  
  ```diff
  ...
  const handleOnSelection = (resources) => {
  - console.log(resources)
  + const productID = parseGid(resources.selection[0].id);
  + Redirect.create(app).dispatch(
  +   Redirect.Action.APP,
  +   `/products/${productID}`,
  + );
    setOpen(false);
  };
  ...
  ```
</details>

Voilà, le sélecteur de produit redirige maintenant l'utilisateur vers la page du formulaire de rabais 🎉