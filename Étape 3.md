# Mise en place et utilisation de Polaris

Shopify a développé une librairie de composants qui se nomme Polaris. Polaris a été conçue pour aider les développeurs à créer rapidement la meilleure expérience pour les marchands Shopify. La librairie a été développée en React/Typescript. Avant de pouvoir utiliser Polaris, vous devez préparer votre application.

Shopify offre [une documentation très détaillée](https://polaris.shopify.com/components/get-started) des composants Polaris.

### Mise en place de Polaris dans votre application

Veuillez ouvrir le fichier `pages/_app.tsx` dans CodeSandbox. Ce fichier contient le coeur de votre application. Puisque nous souhaitons utiliser Polaris partout dans l'application, nous ajouterons le `AppProvider` de Polaris dans ce fichier.

Polaris fournit les traductions des composants dans [plus de 20 langues](https://github.com/Shopify/polaris-react/tree/master/locales). 

Veuillez importer le `AppProvider` fourni par Polaris, les styles CSS de base et les traductions dans la langue voulu.

``` diff
/* global API_KEY */
import React from 'react';
import Head from 'next/head';
+import {AppProvider} from '@shopify/polaris';
+
+import '@shopify/polaris/styles.css';
+import translations from '@shopify/polaris/locales/fr.json';

...
```

Par la suite, vous devez ajouter le composant `AppProvider` comme parent du composant principal de votre application. Ceci complétera la mise en place de Polaris dans votre application.

``` diff
...
<>
  <Head>
    <title>Example d'application</title>
    <meta charSet="utf-8" />
  </Head>
+ <AppProvider i18n={translations}>
    <Component {...pageProps} />
+ </AppProvider>
</>
...
```

### Utilisation de Polaris

Maintenant que la librairie est prête à être utilisée, familiarisez-vous avec les différents composants disponibles. Ouvrez le fichier `pages/index.tsx` et adaptez votre code avec des composants Polaris.

![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step3-exercice.png)

Vous aurez besoin de ces composants: 
- [Page](https://polaris.shopify.com/components/structure/page)
- [Layout](https://polaris.shopify.com/components/structure/layout)
- [List](https://polaris.shopify.com/components/lists-and-tables/list)
- [Link](https://polaris.shopify.com/components/navigation/link)
- [Image](https://github.com/Shopify/polaris-react/blob/master/src/components/Image/Image.tsx)


<details>
  <summary>Solution</summary>
  
  ```tsx
  import React from 'react';

  import {Page, Layout, List, Link, Image} from '@shopify/polaris';

  const Index = () => (
    <Page
      separator
      title="Exemple d'application utilisant React / Typescript et Next.js"
    >
      <Layout>
        <Layout.Section>
          <List type="number">
            <List.Item>
              <Link
                url="https://github.com/Shopify/atelier-application-shopify/wiki/%C3%89tape-1"
                external
              >
                Initialisation du corps de l'application
              </Link>
            </List.Item>
            <List.Item>
              <Link
                url="https://github.com/Shopify/atelier-application-shopify/wiki/%C3%89tape-2"
                external
              >
                Création et initialisation de votre application Shopify
              </Link>
            </List.Item>
          </List>
        </Layout.Section>
        <Layout.Section>
          <Image
            source="https://media.giphy.com/media/ka6TLFOKvuZ8RSDSos/giphy.gif"
            alt="Image"
          />
        </Layout.Section>
      </Layout>
    </Page>
  );

  export default Index;
  ```
</details>

***

Une fois que vous avez réussi à répliquer l'exemple ci-dessus, vous pouvez commencer l'implémentation de votre application. Comme vous l'avez vu dans la démonstration lors de la présentation, la page d'accueil de votre application doit contenir un visuel lorsqu'aucun produit n'est sélectionné. Pour ce faire, Polaris contient un composant qui se nomme [`EmptyState`](https://polaris.shopify.com/components/structure/empty-state). Veuillez répliquer l'image ci-dessous dans le fichier `pages/index.tsx`.

| Champs | Contenu | 
| --- | --- |
| Titre | Réduction temporaire du prix de vos produits |
| Action | Sélectionner un produit |
| Contenu | Sélectionnez des produits pour modifier leur prix temporairement. |

![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step3-exercice2.png)

<details>
  <summary>Solution</summary>
  
  ```tsx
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
  ```
</details>