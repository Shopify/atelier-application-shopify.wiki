# Mise en place et utilisation de AppBridge

Shopify à développé une librairie permettant d'intéragir avec l'administration de Shopify. Cette librarie ce nomme [AppBridge](https://help.shopify.com/en/api/embedded-apps/app-bridge). Avant de pouvoir utiliser AppBridge, vous devez préparer votre application.

### Mise en place de AppBridge dans votre application

Veuillez ouvrir le fichier `pages/_app.tsx`. Puisque AppBridge sera utilisée partout dans l'application, ajoutez le `Provider` de AppBridge dans ce fichier.

Veuillez importer le `Provider` fournis par AppBridge.
```diff
...
import {AppProvider} from '@shopify/polaris';
+import {Provider} from '@shopify/app-bridge-react';

import '@shopify/polaris/styles.css';
import translations from '@shopify/polaris/locales/fr.json';
...
```

Veuillez importer `Cookies` fournit par [`js-cookie`](https://github.com/js-cookie/js-cookie/tree/latest#readme) une librairie qui permettera de lire les cookies du navigateur.
```diff
...
+import Cookies from 'js-cookie';
import {AppProvider} from '@shopify/polaris';
import {Provider} from '@shopify/app-bridge-react';

import '@shopify/polaris/styles.css';
import translations from '@shopify/polaris/locales/fr.json';
...
```

Le `Provider` de AppBridge nécéssite un objet contenant les configurations de l'application. Pour ce faire, créez un objet `config`.
```diff
...
function App({Component, pageProps}) {
+ const config = {
+   apiKey: API_KEY,
+   forceRedirect: true,
+   shopOrigin: Cookies.get('shopOrigin'),
+ };
  ...
```

Finalement, ajoutez le `Provide` autour du `AppProvider` de Polaris.
```diff
...
<>
  <Head>
    <title>Example d'application</title>
    <meta charSet="utf-8" />
  </Head>
+ <Provider config={config}>
    <AppProvider i18n={translations}>
      <Component {...pageProps} />
    </AppProvider>
+ </Provider>
</>
  ...
```

La librarie AppBridge est maintenant prête à être utilisée partout dans votre application.

<details>
  <summary>Solution</summary>
  
  ```tsx
  /* global API_KEY */
  import React from 'react';
  import Head from 'next/head';
  import Cookies from 'js-cookie';
  import {AppProvider} from '@shopify/polaris';
  import {Provider} from '@shopify/app-bridge-react';

  import '@shopify/polaris/styles.css';
  import translations from '@shopify/polaris/locales/fr.json';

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
        <Provider config={config}>
          <AppProvider i18n={translations}>
            <Component {...pageProps} />
          </AppProvider>
        </Provider>
      </>
    );
  }

  export default App;
  ```
</details>

### Utilisation de AppBridge


#### TitleBar

`AppBridge` vient avec plusieurs composant React comme `Toast`, `TitleBar`, `Modal`, `ResourcePicker`, `Loading`, etc. Dans la page préférence, vous devez utiliser deux composants de cette liste, soit le `TitleBar` et le `Toast`.

Veuillez ouvrir le fichier `pages/preferences.tsx`. Dans ce fichier, importez le composant `TitleBar` provenant de AppBridge.

```diff
import store from 'store';
+import {TitleBar} from '@shopify/app-bridge-react';
...
```

Puis, ajoutez le composant `TitleBar` comme enfant du composant `Page`.

```diff
<Page title="Préférences">
+ <TitleBar title="Préférences" />
  ...
</Page>
```

Vous verrez un changement au haut de votre application.
![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step6-titlebar.png)

<details>
  <summary>Solution</summary>
  
  ```tsx
  import React, {useState} from 'react';
  import {
    Page,
    Layout,
    Card,
    Form,
    FormLayout,
    TextField,
    Button,
    Stack,
    SettingToggle,
    TextStyle,
  } from '@shopify/polaris';
  import store from 'store';
  import {TitleBar} from '@shopify/app-bridge-react';

  const defaultPreferenceValue = {discount: '10', active: true};
  const Preferences = () => {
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
        <TitleBar title="Préférences" />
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
                    <Button submit primary>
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
  };

  export default Preferences;
  ```
</details>

#### Toast

Maintenant, ajoutez une notification lorsque l'utilisateur sauvegarde ses changements. Pour ce faire, importez le composant `Toast` de `@shopify/app-bridge-react`.

Le composant `Toast` doit être rendu lorsque l'utilisateur clique sur le bouton de sauvegarde ou lorsqu'il active/déactive la mise à jour de prix.

Vous devez:

1. Créer un état local (vrai/faux) pour le rendu du composant `Toast`.
1. Modifier les fonctions `handleSubmit` et `handleToggle`.
3. Implémenter le composant `Toast`.

Référez-vous à la documentation de [AppBridge](https://help.shopify.com/en/api/embedded-apps/app-bridge/react-components/toast) pour plus de détails.

| Props | Valeurs |
|   ---: |:---    |
| `content` | `Changements sauvegardés` |
| `onDismiss` | Fonction de rappel à déterminer |

Le résultat final devrait ressembler à cette animation.
![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step6-toast.gif)
Ceci complète la page Préférences.


<details>
  <summary>Solution</summary>
  
  ```tsx
  import React, {useState} from 'react';
  import {
    Page,
    Layout,
    Card,
    Form,
    FormLayout,
    TextField,
    Button,
    Stack,
    SettingToggle,
    TextStyle,
  } from '@shopify/polaris';
  import store from 'store';
  import {TitleBar, Toast} from '@shopify/app-bridge-react';

  const defaultPreferenceValue = {discount: '10', active: true};
  const Preferences = () => {
    const preferences = store.get('preferences', defaultPreferenceValue);
    const [showToast, setShowToast] = useState(false);
    const [active, setActive] = useState(preferences.active);
    const [discount, setDiscount] = useState(preferences.discount);
    const handleSubmit = () => {
      store.set('preferences', {...preferences, discount});
      setShowToast(true);
    };

    const handleToggle = () => {
      setActive((value) => {
        const active = !value;
        store.set('preferences', {...preferences, active});
        return active;
      });
      setShowToast(true);
    };

    const contentStatus = active ? 'Déactiver' : 'Activer';
    const textStatus = active ? 'activé' : 'déactivé';

    const toastMarkup = showToast ? (
      <Toast
        content="Changements sauvegardés"
        onDismiss={() => setShowToast(false)}
      />
    ) : null;

    return (
      <Page title="Préférences">
        {toastMarkup}
        <TitleBar title="Préférences" />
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
                    <Button submit primary>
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
  };

  export default Preferences;
  ```
</details>