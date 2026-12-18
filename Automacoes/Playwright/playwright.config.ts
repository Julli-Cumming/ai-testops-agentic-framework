import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Carrega variáveis de ambiente do .env se existir
dotenv.config({ path: path.resolve(__dirname, '..', 'Automacao', '.env') });
dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html', { open: 'never' }],
    ['list']
  ],
  use: {
    baseURL: process.env.BASE_URL?.trim() || 'https://fidelidade.qa.sofist.com.br',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'Desktop Chrome',
      use: { ...devices['Desktop Chrome'] },
    },
    // Emulação dos dispositivos oficiais do padrão TestOps QA:
    {
      name: 'Mobile Safari (iPhone SE)',
      use: { ...devices['iPhone SE'] },
    },
    {
      name: 'Mobile Chrome (Android Moto/Pixel)',
      use: { ...devices['Pixel 7'] },
    },
  ],
});
