import { expect, test } from '@playwright/test'

test('/healthz répond sans cache', async ({ request }) => {
  const response = await request.get('/healthz')

  expect(response.status()).toBe(200)
  expect(await response.text()).toBe('ok')
  expect(response.headers()['cache-control']).toBe('no-store')
  expect(response.headers()['x-powered-by']).toBeUndefined()
})
