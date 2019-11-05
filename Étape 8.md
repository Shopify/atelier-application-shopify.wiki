# API GraphQL

Shopify utilise principalement [GraphQL](https://graphql.org/) comme langage de requête pour ses APIs. Vous devez donc vous familiariser avec l'API GraphQL de Shopify. Installez l'application [`GraphiQL`](https://shopify-graphiql-app.shopifycloud.com/login) sur votre boutique.

Vous devez entrer le domaine Shopify de votre boutique. Par exemple, ici nous avous utilisé `boutique-dexemple.myshopify.com`. Par la suite, vous devez ajouter les permissions que vous souhaitez avoir via l'API. Pour l'atelier, vous aurez seulement besoin de ces trois permissions.
Vous pouvez ajouter d'autre permission si vous le souhaitez.

| Catégorie | Valeurs |
|   ---: |:---    |
| `content` | `read` |
| `products` | `read / write` |

![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step8-install-graphql-explorer.png)

Installez l'application sur votre boutique comme ceci
![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step8-install.png)

Il est important de sélectionner la version d'API que vous souhaitez utiliser. Sélectionnez la plus récente version.
![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step8-select-api.png)

***

### Récupérez les informations de votre boutique via l'API GraphQL

À l'aide de la documentation dans GraphiQL, veuillez récupérer l'information ci-dessous de votre boutique.

1. L'ID.
1. Le nom.
1. L'adresse courriel (email).
1. Le domaine Shopify.
1. Le nom du plan activé sur votre boutique.

<details>
  <summary>Solution</summary>
  
  ```graphql
  {
    shop {
      id
      name
      email
      myshopifyDomain
      plan {
        displayName
      }
    }
  }
  ```
</details>

***

### Récupérez des informations sur les produits via l'API GraphQL

Super, maintenant, récupérez l'information ci-dessous des 20 premiers produits de votre boutique.

1. L'ID.
1. Le titre
1. Le nombre total d'exemplaire en inventaire
1. Le nombre total de variantes du produits

<details>
  <summary>Solution</summary>
  
  ```graphql
  {
    products(first: 20) {
      edges {
        node {
          id
          title
          totalInventory
          totalVariants
        }
      }
    }
  }
  ```
</details>

Puisque vous êtes rendu plus familié avec GraphQL, essayez de faire cette requête plus complexe. Prenez votre temps et posez des questions.

Récupérez l'information ci-dessous des 10 premiers produits de votre boutique qui on plus de 60 exemplaire en inventaire, trié par titre en ordre alphabetique.

1. L'ID.
1. Le titre
1. Le nombre total d'exemplaire en inventaire
1. Les 5 première variants
    1. Le nom de chaque variant
    1. Le prix de chaque variant
    1. La quantité en inventaire de chaque variant.

Vous trouverez des exemples de requête avec filtre dans la [documentation de Shopify](https://help.shopify.com/en/api/getting-started/search-syntax)

<details>
  <summary>Solution</summary>
  
  ```graphql
  {
    products(first: 10, query: "inventory_total:>60", sortKey: TITLE) {
      edges {
        node {
          id
          title
          totalInventory
          variants(first: 5) {
            edges {
              node {
                displayName
                price
                inventoryQuantity
              }
            }
          }
        }
      }
    }
  }
  ```
</details>

***

### Création de produit via l'API GraphQL

Maintenant que vous êtes familiarisés avec les requêtes GraphQL, il est temps de vous familiariser avec les mutations. Les mutations permettre de modifier, créer, supprimer des resources. L'API de Shopify fournis plusieurs mutations pour la plupart des resources. Dans l'exemple qui suit, vous devez créer un nouveau produit. Ce produit devra avoir: 

1. Un titre.
1. Une description.
1. Être publié.

La mutation devra récupérer certaine information une fois le produit créer.

1. Le produit
    1. L'ID,
    1. Le titre
    1. La description
    1. Le (*handle*)
    1. La date et l'heure de publication
1. Les erreurs d'utilisateur
    1. Les champs
    1. Les messages

Vous pouvez trouver des exemples de création de produit dans la [documentation de Shopify](https://help.shopify.com/en/api/graphql-admin-api/reference/mutation/productcreate).

Validez si votre produit à bien été créé via votre application. Vous devez être en mesure de le trouver dans le sélecteur de produit.

![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step8-add-new-product.png)

<details>
  <summary>Solution</summary>
  
  ```graphql
  mutation ajouterUnProduit($input: ProductInput!) {
    productCreate(input: $input) {
      product {
        id
        title
        description
        handle
        publishedAt
      }
      userErrors {
        field
        message
      }
    }
  }
  ```

  Les variables
  ```json
  {
    "input": {
      "title": "Mon nouveau produit",
      "descriptionHtml": "La description de mon nouveau produit",
      "published": true
    }
  }
  ```
</details>