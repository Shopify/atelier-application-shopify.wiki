# Création et initialisation de votre application Shopify

Afin de créer une application Shopify, vous devez vous connecter au [portail du programme partenaire Shopify](https://partners.shopify.com/organizations). Une fois connecté, veuillez créer une nouvelle application.

À titre indicatif, voici les valeurs utilisées lors de la création de cette application. L'URL de l'application est celui que vous venez de générer avec CodeSandbox. L'URL de redirection est celui généré en ajoutant `auth/callback` à la fin.

| Champs | Valeurs |
|   ---: |:---    |
| Nom de l'application | `Exemple d'application` |
| URL de l'application | `https://1wxt0.sse.codesandbox.io/`
| URL de redirection sur liste blanche | `https://1wxt0.sse.codesandbox.io/auth/callback`|

![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step2-app.png)

Une fois l'application créée, le portail vous génère des clés d'API publiques et secrètes. Veuillez noter ces valeurs, vous allez en avoir besoin dans les prochaines étapes.

![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step2-app-keys.png)

*** 

## Intégration de votre application Shopify

De retour à l'éditeur CodeSandbox avec votre application ouverte. Veuillez renommer le fichier `.env.example` pour `.env` puis mettre les informations nécessaires.

- La valeur de `HOST` est celle du domaine CodeSandbox sans le `https://`.
- Les valeurs de `SHOPIFY_API_KEY` et `SHOPIFY_API_SECRET_KEY` ont été générées par le portail lors de la création de l'application Shopify. Notez que vous ne devez **JAMAIS** partager la valeur de `SHOPIFY_API_SECRET_KEY`. C'est pour cette raison que le fichier `.env` ne doit pas être présent dans GitHub.


| Champs | Valeurs |
|   ---: |:---    |
| HOST | `1wxt0.sse.codesandbox.io` |
| SHOPIFY_API_KEY | `9d911870327f3bbc53ac8f32202d20a5` |
| SHOPIFY_API_SECRET_KEY | `********************************` |

**Les valeurs ci-dessus sont à titre indicatif. La valeur de `SHOPIFY_API_SECRET_KEY` n'est pas des `*` mais bien la valeur de votre clé.**

Ne pas oublier de sauvegarder vos changements. Pour sauvegarder, vous devez faire `ctrl + S` ou `command + s` selon votre système d'exploitation.

![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step2-app-env.png)

Une fois les variables d'environnement mises en place, nous pouvons démarrer le serveur personnalisé NextJS. Le serveur fera le rendu de l'application et assurera l'authentification de votre application avec Shopify. Il utilisera donc les clés d'API public et privé que vous venez de mettre en place. Pour activer le serveur, veuillez modifier le fichier `package.json`.

``` diff
...
"scripts": {
- "dev": "next dev",
+ "dev": "ts-node --project tsconfig.server.json server.ts",
  "build": "next build",
  "start": "next start",
  "type-check": "tsc"
},
...
```

🎉 Votre application devrait redémarrer et elle sera maintenant prête à être intégrée dans une boutique.

Vous verrez le message ci-dessous dans l'aperçu.

> Expected a valid shop query parameter

*Il est possible que vous deviez redémarrer le serveur manuellement.*

 ***

## Création d'une boutique de développement

Le portail pour partenaire Shopify offre la possibilité de créer une boutique de développement gratuitement. Pour ce faire, veuillez vous rendre dans [le portail](https://partners.shopify.com/organizations) sous l'onglet `Boutique` et créez une nouvelle boutique.

Assurez-vous de créer une boutique de type `Boutique de développement`
![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step2-store1.png)

L'objectif de la boutique est de `Tester une application ou un thème`.
![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step2-store2.png)

Finalement, une fois la boutique enregistrée et créée, vous aurez accès à l'administration de votre boutique. 😎
![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step2-store3.png)

## Installation de votre application Shopify

Via [le portail pour partenaire Shopify](https://partners.shopify.com/organizations), il est possible d'installer les applications non publiées sur vos boutiques de développement. Pour ce faire, veuillez sélectionner votre application dans la liste des applications.

Vous trouverez un bouton `Actions de l'application` qui vous permettra d'installer votre application sur votre boutique de développement. 

![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step2-app-install.png)

Veuillez sélectionner votre boutique dans le sélecteur.
![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step2-app-install2.png)

Le portail devrait vous rediriger vers votre boutique et vous afficher la page d'installation de votre application. Comme vous pouvez le remarquer, cette page indique les permissions que l'application aura après l'installation. Veuillez installer votre application.
![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step2-app-install3.png)

🤯 Une fois votre application installée, vous verrez votre application intégrée dans votre boutique!
![](https://raw.githubusercontent.com/wiki/Shopify/atelier-application-shopify/imgs/step2-app-install4.png)
