import { authStates } from '../src/constants/auth'
import { users } from '../src/constants/users'
import { action_saveAuthState } from '../src/fixtures/auth-state'
import { test as setup } from '../src/fixtures/fixtures'

setup('authenticate as standard user', async ({ page, api }) => {
  await action_saveAuthState(page, api, users.standard, authStates.standard)
})

setup('authenticate as admin', async ({ page, api }) => {
  await action_saveAuthState(page, api, users.admin, authStates.admin)
})
