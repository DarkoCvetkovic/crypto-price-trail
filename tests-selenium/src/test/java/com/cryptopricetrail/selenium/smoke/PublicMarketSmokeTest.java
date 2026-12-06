package com.cryptopricetrail.selenium.smoke;

import com.cryptopricetrail.selenium.core.BaseTest;
import com.cryptopricetrail.selenium.keywords.PublicMarketKeywords;
import org.junit.jupiter.api.Test;

public class PublicMarketSmokeTest extends BaseTest {
    @Test
    void opensAssetDetailWithoutLoggingIn() {
        PublicMarketKeywords market = new PublicMarketKeywords(driver);
        market.actionOpenAsset("BTC");
        market.actionReloadAsset("BTC");
        market.checkAssetDetail("BTC", "Bitcoin");
    }

    @Test
    void filtersMarketAndOpensAssetResearch() {
        PublicMarketKeywords market = new PublicMarketKeywords(driver);
        market.actionOpenFixtureMarket();
        market.actionFilterEthereum();
        market.checkOnlyEthereum();
        market.actionOpenFilteredEthereum();
        market.checkAssetDetail("ETH", "Ethereum");
    }

    @Test
    void keepsGuestFavoriteOnWatchlistOnReload() {
        PublicMarketKeywords market = new PublicMarketKeywords(driver);
        market.actionOpenFixtureMarket();
        market.actionSaveBitcoinInWatchlist();
        market.checkBitcoinWatchlist();
    }

    @Test
    void comparesTwoAssetsWithFixtureQuotes() {
        PublicMarketKeywords market = new PublicMarketKeywords(driver);
        market.actionOpenFixtureMarket();
        market.actionCompareBitcoinAndEthereum();
        market.checkComparison();
    }

    @Test
    void keepsHoldingAndCalculatedProfitOnReload() {
        PublicMarketKeywords market = new PublicMarketKeywords(driver);
        market.actionOpenFixtureMarket();
        market.actionSaveHolding();
        market.checkHoldingProfit();
        market.actionRevisitHoldings();
        market.checkHoldingProfit();
    }

    @Test
    void convertsTwoBitcoinToUsd() {
        PublicMarketKeywords market = new PublicMarketKeywords(driver);
        market.actionOpenFixtureMarket();
        market.actionConvertTwoBitcoin();
        market.checkUsdConversion();
    }

    @Test
    void readsMoversAndMarketBreadth() {
        PublicMarketKeywords market = new PublicMarketKeywords(driver);
        market.actionOpenFixtureMarket();
        market.actionOpenMovers();
        market.checkMoversAndOpenBrief();
        market.checkBrief();
    }

    @Test
    void filtersNewsByPublisherAndHeadline() {
        PublicMarketKeywords market = new PublicMarketKeywords(driver);
        market.actionFilterNews();
        market.checkNews();
    }

    @Test
    void looksUpGlossaryAndExpandsFaq() {
        PublicMarketKeywords market = new PublicMarketKeywords(driver);
        market.actionExploreGuide();
        market.checkGuide();
    }

    @Test
    void changesHistoricalChartPeriodWithoutExternalOptIn() {
        PublicMarketKeywords market = new PublicMarketKeywords(driver);
        market.actionOpenAsset("BTC");
        market.actionSelectChartPeriod("1M");
        market.checkChartPeriod("1M");
    }
}
