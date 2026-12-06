import { expect } from '@playwright/test'
import { BasePage } from '../base-page'

export class NavigationPage extends BasePage {
  open(path: string) {
    return this.goto(path)
  }
  verifyUrl(pattern: RegExp) {
    return expect(this.page).toHaveURL(pattern)
  }
}
