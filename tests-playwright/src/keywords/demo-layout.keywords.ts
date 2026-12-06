import { test } from '../fixtures/fixtures'
import type { DemoLayoutPage } from '../pages/public-market/demo-layout-page'

export function action_setMobileViewport(demoLayout: DemoLayoutPage) {
  return test.step('Set mobile viewport', () => demoLayout.setMobileViewport())
}

export function check_demoRoutesFit(demoLayout: DemoLayoutPage) {
  return test.step('Verify demo routes fit', () => demoLayout.demoRoutesFit())
}
