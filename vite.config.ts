/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import path from 'path';

// https://vite.dev/config/
import { fileURLToPath } from 'node:url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
const dirname = typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
  plugins: [
    react(),
    svgr({
      include: '**/*.svg?react',
    }),
  ],
  server: {
    fs: {
      // Разрешаем доступ к соседней папке монорепозитория (crm-ui)
      allow: ['..']
    },
    watch: {
      // Следим за изменениями внутри symlink пакета
      followSymlinks: true
    }
  },
  resolve: {
    alias: [
    // Алиас для удобного импорта
    {
      find: '@',
      replacement: path.resolve(__dirname, 'src')
    },
    // Более агрессивные алиасы для полного переопределения React
    {
      find: /^react$/,
      replacement: path.resolve(process.cwd(), 'node_modules/react/index.js')
    }, {
      find: /^react-dom$/,
      replacement: path.resolve(process.cwd(), 'node_modules/react-dom/index.js')
    }, {
      find: /^react\/jsx-runtime$/,
      replacement: path.resolve(process.cwd(), 'node_modules/react/jsx-runtime.js')
    }, {
      find: /^react\/jsx-dev-runtime$/,
      replacement: path.resolve(process.cwd(), 'node_modules/react/jsx-dev-runtime.js')
    }, {
      find: /^react-dom\/client$/,
      replacement: path.resolve(process.cwd(), 'node_modules/react-dom/client.js')
    }],
    // Дедупликация React модулей
    dedupe: ['react', 'react-dom', 'crm-ui']
  },
  optimizeDeps: {
    // Исключаем связанную библиотеку, чтобы получать «сырой» код в dev (облегчает hot reload)
    exclude: ['crm-ui'],
    include: ['react', 'react-dom']
  },
  test: {
    projects: [{
      extends: true,
      plugins: [
      // The plugin will run tests for the stories defined in your Storybook config
      // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
      storybookTest({
        configDir: path.join(dirname, '.storybook')
      })],
      test: {
        name: 'storybook',
        browser: {
          enabled: true,
          headless: true,
          provider: playwright({}),
          instances: [{
            browser: 'chromium'
          }]
        },
        setupFiles: ['.storybook/vitest.setup.ts']
      }
    }]
  }
});