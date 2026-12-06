package com.cryptopricetrail.selenium.keywords;

import com.cryptopricetrail.selenium.pages.PublicMarketPage;
import io.qameta.allure.Allure;
import org.openqa.selenium.WebDriver;

public class PublicMarketKeywords {
    private final PublicMarketPage marketPage;

    public PublicMarketKeywords(WebDriver driver) {
        marketPage = new PublicMarketPage(driver);
    }

    public void actionOpenAsset(String symbol) {
        Allure.step("Open " + symbol + " from the public market", () -> marketPage.openAsset(symbol));
    }

    public void actionReloadAsset(String symbol) {
        Allure.step("Reload the guest asset page for " + symbol, () -> marketPage.reloadAsset(symbol));
    }

    public void checkAssetDetail(String symbol, String name) {
        Allure.step("Verify the guest deep link shows " + name, () -> marketPage.verifyAssetDetail(symbol, name));
    }
}
