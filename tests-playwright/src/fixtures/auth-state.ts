import type { Page } from '@playwright/test'
import type { ApiClient } from '../api/api-client'
import { sessionStorageKey } from '../constants/auth'
import { routes } from '../constants/routes'
import type { LoginCredentials } from '../models/auth'
import { test } from './fixtures'

export async function action_saveAuthState(
  page: Page,
  api: ApiClient,
  credentials: LoginCredentials,
  statePath: string,
): Promise<void> {
  await test.step(`Prepare the authenticated session for ${credentials.username}`, async () => {
    const session = await api.login(credentials)
    await page.goto(routes.login)
    await page.evaluate(
      ([key, value]) => window.localStorage.setItem(key, value),
      [sessionStorageKey, JSON.stringify(session)],
    )
    await page.context().storageState({ path: statePath })
  })
}
