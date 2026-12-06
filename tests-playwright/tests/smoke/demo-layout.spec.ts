import { test } from '../../src/fixtures/fixtures'
import {
  action_setMobileViewport,
  check_demoRoutesFit,
} from '../../src/keywords/demo-layout.keywords'

test('Demo navigation and forms fit a narrow phone', async ({ demoLayout }) => {
  await action_setMobileViewport(demoLayout)
  await check_demoRoutesFit(demoLayout)
})
