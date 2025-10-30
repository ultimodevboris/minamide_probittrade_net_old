const path = require('path');

import themeConfig from 'theme.config';

const supportedLngs = ['en', 'ja'];

export const ni18nConfig = {
  fallbackLng: [themeConfig.locale || 'en'],
  supportedLngs,
  ns: ['translation'],
  react: {
    useSuspense: false,
  },
  backend: {
    loadPath: path.resolve(`/locales/{{lng}}.json`),
  },
};
