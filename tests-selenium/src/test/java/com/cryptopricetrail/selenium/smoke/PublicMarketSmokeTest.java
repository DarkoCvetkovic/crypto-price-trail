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
}
