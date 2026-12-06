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

    public void actionOpenFixtureMarket() {
        Allure.step("Open market and wait for deterministic quotes", marketPage::openFixtureMarket);
    }

    public void actionFilterEthereum() {
        Allure.step("Combine the price sort, Smart contracts category and ETH search", marketPage::filterEthereum);
    }

    public void checkOnlyEthereum() {
        Allure.step("Verify only ETH matches the market filters", marketPage::verifyOnlyEthereum);
    }

    public void actionOpenFilteredEthereum() {
        Allure.step("Open ETH research from the filtered board", marketPage::openFilteredEthereum);
    }

    public void actionSaveBitcoinInWatchlist() {
        Allure.step("Favorite BTC and open the watchlist after reload", marketPage::saveBitcoinInWatchlist);
    }

    public void checkBitcoinWatchlist() {
        Allure.step("Verify BTC remains on the watchlist", marketPage::verifyBitcoinWatchlist);
    }

    public void actionCompareBitcoinAndEthereum() {
        Allure.step("Select BTC and ETH for comparison", marketPage::compareBitcoinAndEthereum);
    }

    public void checkComparison() {
        Allure.step("Verify both assets and the quoted price in fundamentals", marketPage::verifyComparison);
    }

    public void actionSaveHolding() {
        Allure.step("Save BTC quantity and purchase costs", marketPage::saveHolding);
    }

    public void actionRevisitHoldings() {
        Allure.step("Reopen holdings after reloading", marketPage::revisitHoldings);
    }

    public void checkHoldingProfit() {
        Allure.step("Verify the calculated holding profit", marketPage::verifyHoldingProfit);
    }

    public void actionConvertTwoBitcoin() {
        Allure.step("Convert two bitcoin using the fixture quotes", marketPage::convertTwoBitcoin);
    }

    public void checkUsdConversion() {
        Allure.step("Verify the conversion in USD", marketPage::verifyUsdConversion);
    }

    public void actionOpenMovers() {
        Allure.step("Open gainers and losers", marketPage::openMovers);
    }

    public void checkMoversAndOpenBrief() {
        Allure.step("Verify Bitcoin ranks as a gainer and open market brief", marketPage::verifyMoversAndOpenBrief);
    }

    public void checkBrief() {
        Allure.step("Verify market breadth for both rising assets", marketPage::verifyBrief);
    }

    public void actionFilterNews() {
        Allure.step("Filter news by publisher and newsletter text", marketPage::filterNews);
    }

    public void checkNews() {
        Allure.step("Verify the selected publisher and original links", marketPage::verifyNews);
    }

    public void actionExploreGuide() {
        Allure.step("Find a glossary term and expand the holdings FAQ", marketPage::exploreGuide);
    }

    public void checkGuide() {
        Allure.step("Verify the filtered term and FAQ answer", marketPage::verifyGuide);
    }

    public void actionSelectChartPeriod(String period) {
        Allure.step("Select the historical chart period " + period, () -> marketPage.selectChartPeriod(period));
    }

    public void checkChartPeriod(String period) {
        Allure.step("Verify the chart period without loading the external widget",
                () -> marketPage.verifyChartPeriod(period));
    }
}
