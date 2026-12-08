import { defineConfig, devices } from '@playwright/test'

const PORT = 4173

// Placeholder values so the production build can run without real secrets.
// The smoke test only checks that the app boots; it never talks to a chain.
const buildEnv = {
  VITE_WALLETCONNECT_PROJECT_ID: process.env.VITE_WALLETCONNECT_PROJECT_ID ?? 'smoke-test-project-id',
  VITE_ALCHEMY_API_KEY: process.env.VITE_ALCHEMY_API_KEY ?? 'smoke-test-key',
  VITE_ENTRYPOINT_ADDRESS:
    process.env.VITE_ENTRYPOINT_ADDRESS ?? '0x0000000071727De22E5E9d8BAf0edAc6f37da032',
  VITE_MESSAGE_VAULT_ADDRESS:
    process.env.VITE_MESSAGE_VAULT_ADDRESS ?? '0x0000000000000000000000000000000000000001',
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: 'list',
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `npm run build && npx vite preview --host 127.0.0.1 --port ${PORT} --strictPort`,
    url: `http://127.0.0.1:${PORT}`,
    timeout: 300_000,
    reuseExistingServer: false,
    env: buildEnv,
  },
})
