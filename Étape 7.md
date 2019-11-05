# Utilisation de AppBridge - Partie 2

Pour les prochaines étapes, vous devez avoir des produits dans votre boutique. Pour ce faire, vous allez importer des produits via un fichier `.csv`.

[Télécharger le fichier `.csv`](https://developers.shopify.com/csv/products_export.csv)


Cliquez sur `Produits` -> `Importer` et sélectionnez le fichier que vous venez de télécharger.
![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step7-add-products.png)


L'importation peut prendre environ 5 minutes.


***

Une fois les produits ajoutés, veuillez ouvrir le fichier `pages/index.tsx` et ajoutez le composant `TitleBar` au composant principal. Le titre de la page doit être `Produits`. Ensuite, vous devez utiliser le composant `ResourcePicker` encore une fois fourni par `AppBridge`. 

`ResourcePicker` doit être rendu dans le composant principal de la page d'accueil. Il doit recevoir plusieurs props.

| Props | Valeurs | Types |
| --- | --- | --- |
| `open` | Provient d'un état local | `boolean` |
| `resourceType` | `'Product'` | `'Product'/'ProductVariant'/'Collection'` |
| `showVariants` | `false` | `boolean` |
| `allowMultiple` | `false` | `boolean` |
| `onCancel` | Fonction de rappel à déterminer | `() => void` |
| `onSelection` | Fonction de rappel à déterminer | `(resources) => void` |

1. La fonction responsable du `onCancel` doit fermer le selecteur de produits.
1. La fonction responsable du `onSelection` doit afficher les produits sélectionnés dans la console et fermer le selecteur de produits.

Une fois le composant implémenté, modifiez l'action principal du composant `EmptyState` afin qu'il ouvre le sélecteur de produits. Vous devez ajouter une fonction de rappel à la première action via la prop `onAction`.

Finalement, vous devez ajouter une action principale au composant `TitleBar`. 
```tsx
<TitleBar
  title="Produits"
  primaryAction={{
    content: 'Sélectionner des produits',
    onAction: () => setOpen(true),
  }}
/>
```


Le résultat final ressemblera à cette animation.
![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step7-resource-picker-new.gif)


<details>
  <summary>Solution</summary>
  
  ```tsx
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
  ```
</details>
