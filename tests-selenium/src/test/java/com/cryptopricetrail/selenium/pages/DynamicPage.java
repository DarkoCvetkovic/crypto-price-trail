package com.cryptopricetrail.selenium.pages;

import com.cryptopricetrail.selenium.constants.Routes;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

/**
 * Dynamic elements page object; selectors mirror the Cypress page object.
 */
public class DynamicPage extends BasePage {

    private static final By PAGE = byTestId("dynamic-page");
    private static final By TICKER_CARD = byTestId("ticker-card");
    private static final By DELAYED_BUTTON = byTestId("delayed-button");
    private static final By LAZY_LIST = byTestId("lazy-list");

    public DynamicPage(WebDriver driver) {
        super(driver);
    }

    public void open() {
        openPath(Routes.DYNAMIC);
        awaitVisible(PAGE);
    }

    public void verifyShellReady() {
        awaitVisible(TICKER_CARD);
        awaitVisible(DELAYED_BUTTON);
        awaitVisible(LAZY_LIST);
    }

    public void clickAfterDelay() {
        click(DELAYED_BUTTON);
    }

    public void verifyDelayedConfirmation() {
        awaitTextContains(byTestId("delayed-success"), "You clicked the delayed button.");
    }

    public void verifyEmbeddedWidgets() {
        driver.switchTo().frame(awaitVisible(byTestId("chart-iframe")));
        try {
            wait.until(d -> d.findElement(byTestId("iframe-title")).getText()
                    .equalsIgnoreCase("Embedded BTC chart"));
        } finally {
            driver.switchTo().defaultContent();
        }
        wait.until(d -> {
            WebElement value = d.findElement(byTestId("shadow-host")).getShadowRoot()
                    .findElement(byTestId("shadow-widget-value"));
            return value.isDisplayed() && value.getText().equals("61");
        });
    }
}
