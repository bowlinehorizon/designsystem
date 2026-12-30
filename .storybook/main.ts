import type { StorybookConfig } from '@storybook/react-vite';
import { mergeConfig } from 'vite';

const config: StorybookConfig = {
  stories: ['../stories/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-essentials'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  viteFinal: async (viteConfig) =>
    mergeConfig(viteConfig, {
      resolve: {
        alias: {
          'react-native': 'react-native-web',
        },
        extensions: ['.web.tsx', '.web.ts', '.web.jsx', '.web.js', '.tsx', '.ts', '.jsx', '.js'],
      },
      define: {
        __DEV__: JSON.stringify(true),
        global: 'window',
      },
      optimizeDeps: {
        esbuildOptions: {
          resolveExtensions: ['.web.js', '.js', '.web.ts', '.ts', '.web.tsx', '.tsx', '.jsx'],
          loader: { '.js': 'jsx' },
        },
        include: ['react-native-web'],
      },
    }),
};

export default config;
