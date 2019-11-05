# Création et mise en place d'une page de préférence

Votre application contiendra une page de préférence. Pour ce faire, ajoutez un fichier qui se nomme `preferences.tsx` dans le dossier `pages`. Dans ce nouveau fichier, créez un nouveau composant React.

``` diff
+import React from 'react';
+import {Page} from '@shopify/polaris';
+
+const Preferences = () => {
+  return <Page title="Préférences" />;
+}
+
+export default Preferences;
```

Une fois votre nouveau composant en place, visualisez-le en ajoutant `/preferences` à l'URL dans la barre d'adresse.

![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step4-new-page.png)

Cette nouvelle page contiendra deux réglages. Le premier sera le pourcentage de rabais par défaut appliqué sur un produit. Polaris offre un composant qui facilite le positionnement de réglage avec une description. 

Ajoutez ce nouveau réglage à votre page préférence en plusieurs étapes.

Tentez de reproduire cette page en utilisant les composants: 

- [Page](https://polaris.shopify.com/components/structure/page)
- [Layout](https://polaris.shopify.com/components/structure/layout)
- [Card](https://polaris.shopify.com/components/structure/card)

| Champs | Contenu |
| --- | --- |
| Titre | Pourcentage de rabais par défaut |
| Description | Ajouter un produit dans votre application, il sera automatiquement réduit. |
| Contenu | Réglage |

![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step4-layout.png)

<details>
  <summary>Solution</summary>
  
  ```tsx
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
  ```
</details>

***

👏🏼 Maintenant, ajoutez un formulaire qui servira à changer le pourcentage de rabais par défaut appliqué sur les produits. Le réglage devra être un champ texte de type `number` et sa valeur sera un pourcentage.

Plusieurs nouveaux concepts seront introduits dans cette étape. Premièrement, vous devez savoir ce qu'est "l'état local" (state) d'un composant React et [comment en créer un](https://fr.reactjs.org/docs/hooks-state.html).

L'état local de votre composant `Preferences` devra contenir la valeur de pourcentage de rabais par défaut. Cette valeur sera `10`.

```ts
const [discount, setDiscount] = useState('10');
```

*Note: `useState` provient de la librairie `react`. Vous pouvez l'importer comme ceci*

```diff
-import React from 'react';
+import React, {useState} from 'react';
```

Ensuite, lorsque l'utilisateur sauvegardera, affichez la valeur du pourcentage de rabais dans la console du navigateur.

```ts
const handleSubmit = () => console.log(discount);
```

Tentez d'intégrer ce nouveau réglage en utilisant les composants Polaris suivants:

- [Form](https://polaris.shopify.com/components/forms/form)
- [FormLayout](https://polaris.shopify.com/components/forms/form-layout)
- [TextField](https://polaris.shopify.com/components/forms/text-field)
- [Stack](https://polaris.shopify.com/components/structure/stack)
- [Button](https://polaris.shopify.com/components/actions/button)

| Champs | Contenu |
| --- | --- |
| Suffixe du champ texte | `%` |
| Label du champ texte | Pourcentage de rabais |
| Texte du bouton | Sauvegarder |

![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step4-discount-setting.png)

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
  } from '@shopify/polaris';

  const Preferences = () => {
    const [discount, setDiscount] = useState('10');
    const handleSubmit = () => console.log(discount);

    return (
      <Page title="Préférences">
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
          </Layout.AnnotatedSection>s
        </Layout>
      </Page>
    );
  };

  export default Preferences;

  ```
</details>

***

🎉 Étape #2, ajouter un réglage qui désactive temporairement toutes les mises à jour de prix. Pour ce faire, utilisez un réglage de type bascule ou deux valeurs sont possibles, `activé` ou `déactivé`. Polaris offre un composant `SettingToggle` qui facilite ce type de réglage.

Pour ce nouveau réglage, vous avez besoin d'un nouvel état local dont la valeur par défaut sera `true`.

```ts
const [active, setActive] = useState(true);
```

De plus, vous avez besoin d'un gestionnaire qui permettra de changer la valeur de vrai à faux et de faux à vrai.

```ts
const handleToggle = () => setActive((active) => !active);
```

Vous remarquerez que `setActive` ici reçoit une fonction de rappel comme valeur. Puisque les états locaux d'un composant peuvent être changés de façon asynchrone, lorsque vous définissez une nouvelle valeur d'état basée sur la valeur présente de ce même état, vous devez utiliser une fonction. La fonction reçoit la valeur courante de l'état comme premier argument, puis assigne la valeur retournée par la fonction au nouvel état.

Tentez d'intégrer ce réglage en utilisant les composants Polaris suivants:

- [SettingToggle](https://polaris.shopify.com/components/actions/setting-toggle)
- [TextStyle](https://polaris.shopify.com/components/titles-and-text/text-style)
- [Layout](https://polaris.shopify.com/components/structure/layout)

| Champs | Contenu |
| --- | --- |
| Titre | Mises à jour de prix |
| Description | Désactiver temporairement toutes les mises à jour de prix |
| Contenu | Ce réglage est activé/déactivé |
| Bouton | Déactiver/Activer |

![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step4-active-toggle-setting.png)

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

  const Preferences = () => {
    const [active, setActive] = useState(true);
    const [discount, setDiscount] = useState('10');
    const handleSubmit = () => console.log(discount);
    const handleToggle = () => setActive((active) => !active);

    const contentStatus = active ? 'Déactiver' : 'Activer';
    const textStatus = active ? 'activé' : 'déactivé';

    return (
      <Page title="Préférences">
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

***

Bien que vous ayez intégré tous les réglages dans la page préférence, les valeurs ne sont pas sauvegardées. Puisque vous n'avez pas accès à une base de données et pour faciliter cet atelier, vous allez sauvegarder les valeurs des réglages dans le stockage du navigateur. Vous utiliserez la librairie [`store`](https://github.com/marcuswestin/store.js).


Importez la nouvelle librairie dans le fichier `pages/preferences.tsx`.
```diff
...
} from '@shopify/polaris';
+import store from 'store';

function Preferences() {
  ...
```

Par la suite, définissez un objet contenant les valeurs par défaut des réglages à l'extérieur du composant.
```diff
+const defaultPreferenceValue = {discount: '10', active: true};
function Preferences() {
  ...
```

Maintenant, utilisez la fonction `store.get` afin de lire les valeurs dans le stockage du navigateur. Si les valeurs n'existent pas, utilisez `defaultPreferenceValue`.
```diff
const defaultPreferenceValue = {discount: '10', active: true};
function Preferences() {
+ const preferences = store.get('preferences', defaultPreferenceValue);
...
```

Ensuite, utilisez les valeurs lues dans le stockage du navigateur pour initialiser les états locaux.
```diff
  const preferences = store.get('preferences', defaultPreferenceValue);
- const [active, setActive] = useState(true);
+ const [active, setActive] = useState(preferences.active);
- const [discount, setDiscount] = useState('10');
+ const [discount, setDiscount] = useState(preferences.discount);
```

Maintenant que vous initialisez les états locaux avec les valeurs sauvegardées dans le stockage du navigateur, vous devez implémenter les fonctions qui sauvegarderont les valeurs dans le stockage. Pour ce faire, utilisez la fonction `store.set` de la librairie.

```diff
-const handleSubmit = () => console.log(discount);
+const handleSubmit = () => store.set('preferences', {...preferences, discount});
```
> Note: Ici vous pouvez remarquer que nous utilisons la [syntaxe de décomposition](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Op%C3%A9rateurs/Syntaxe_d%C3%A9composition) afin de simplifier le code.

Finalement, modifiez la fonction `handleToggle` puisque ce réglage sauvegarde automatiquement lorsque sa valeur est modifiée.
```diff
-const handleToggle = () => setActive((active) => !active);
+const handleToggle = () => setActive((value) => {
+  const active = !value;
+  store.set('preferences', {...preferences, active})
+  return active;
+});
```

> Note: Nous devons assigner la valeur dans la fonction à l'intérieur du `setActive` afin de s'assurer que la valeur de `active` est à jour.

![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step4-storage.png)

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