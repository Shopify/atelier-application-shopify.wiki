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
          alt="Image"
          source="https://media.giphy.com/media/1URYTNvDM2LJoMIdxE/giphy.gif"
        />
      </Layout.Section>
    </Layout>
  </Page>
);

export default Index;
