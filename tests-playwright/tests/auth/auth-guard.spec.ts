import { signedOutState } from '../../src/constants/auth'
import { routes } from '../../src/constants/routes'
import { users } from '../../src/constants/users'
import { test } from '../../src/fixtures/fixtures'
import {
  action_attemptVisit,
  action_logout,
  action_submitLoginForm,
  check_landedOn,
  check_redirectedToLogin,
} from '../../src/keywords/login.keywords'

test.describe('Auth route guard, signed out', { tag: '@auth' }, () => {
  test.use({ storageState: signedOutState })

  test('redirects an unauthenticated visitor from a protected page to the login', async ({
    navigationPage,
  }) => {
    await action_attemptVisit(navigationPage, routes.dashboard)
    await check_redirectedToLogin(navigationPage)
  })

  test('returns to the originally requested page after signing in', async ({
    navigationPage,
    loginPage,
  }) => {
    await action_attemptVisit(navigationPage, routes.markets)
    await check_redirectedToLogin(navigationPage)
    await action_submitLoginForm(loginPage, users.standard)
    await check_landedOn(navigationPage, routes.markets)
  })
})

test.describe('Auth route guard, signed in', { tag: '@auth' }, () => {
  test('keeps an authenticated user away from the login page', async ({ navigationPage }) => {
    await action_attemptVisit(navigationPage, routes.login)
    await check_landedOn(navigationPage, routes.dashboard)
  })

  test('locks the app again after logging out', async ({ navigationPage, headerPage }) => {
    await action_attemptVisit(navigationPage, routes.dashboard)
    await action_logout(headerPage)
    await check_redirectedToLogin(navigationPage)
    await action_attemptVisit(navigationPage, routes.dashboard)
    await check_redirectedToLogin(navigationPage)
  })
})
