import { expect } from '@playwright/test'
import { BasePage } from '../base-page'

export class DemoLayoutPage extends BasePage {
  async setMobileViewport() {
    await this.page.setViewportSize({ width: 360, height: 800 })
  }

  async demoRoutesFit() {
    for (const path of [
      '/dashboard',
      '/markets',
      '/trade',
      '/compare',
      '/api-explorer',
      '/files',
      '/dynamic',
    ]) {
      await this.page.goto(path)
      await expect(this.page.getByTestId('main-nav')).toBeVisible()
      await expect(this.page.locator('h1')).toBeVisible()
      expect(
        await this.page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(360)
    }
  }
}
