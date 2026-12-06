import AxeBuilder from '@axe-core/playwright'
import { expect } from '@playwright/test'
import { BasePage } from '../base-page'

export class MarketBoardPage extends BasePage {
  async openMarket() {
    await this.page.goto('/')
  }

  async accessibility() {
    const result = await new AxeBuilder({ page: this.page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()
    expect(result.violations.map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) }))).toEqual(
      [],
    )
  }

  async openComparison() {
    await this.page.getByTestId('tab-Compare').click()
  }

  async openHoldings() {
    await this.page.goto('/')
    await this.page.getByTestId('tab-Holdings').click()
  }

  async reloadHoldings() {
    await this.page.reload()
    await this.page.getByTestId('tab-Holdings').click()
  }

  async noHorizontalOverflow() {
    expect(await this.page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    )
  }
}
