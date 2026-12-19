import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import Layout from './Layout.vue';
import Picture from './components/Picture.vue';
import FeatureBlock from './components/FeatureBlock.vue';
import DownloadList from './components/DownloadList.vue';
import CreditsList from './components/CreditsList.vue';
import PrivacySchema from './components/PrivacySchema.vue';
import NextPage from './components/NextPage.vue';
import AuthorPage from './components/AuthorPage.vue';
import './tokens.css';
import './type.css';

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('Picture', Picture);
    app.component('FeatureBlock', FeatureBlock);
    app.component('DownloadList', DownloadList);
    app.component('CreditsList', CreditsList);
    app.component('PrivacySchema', PrivacySchema);
    app.component('NextPage', NextPage);
    app.component('AuthorPage', AuthorPage);
  },
} satisfies Theme;

