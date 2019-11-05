import React from 'react';

const img = 'https://media.giphy.com/media/1URYTNvDM2LJoMIdxE/giphy.gif';

const Index = () => (
  <div>
    <h1>Exemple d'application utilisant React / Typescript et Next.js</h1>
    <ol>
      <li>
        <a href="https://github.com/Shopify/atelier-application-shopify/wiki/%C3%89tape-1">
          Initialisation du corps de l'application
        </a>
      </li>
      <li>
        <a href="https://github.com/Shopify/atelier-application-shopify/wiki/%C3%89tape-2">
          Création et initialisation de votre application Shopify
        </a>
      </li>
    </ol>

    <img src={img} alt="Try to find a better GIF 😎" />
  </div>
);

export default Index;
