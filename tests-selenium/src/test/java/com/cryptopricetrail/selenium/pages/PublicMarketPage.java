package com.cryptopricetrail.selenium.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.Select;

import java.util.List;

public class PublicMarketPage extends BasePage {
    private String searchedHeadline;

    public PublicMarketPage(WebDriver driver) {
        super(driver);
    }

    public void openAsset(String symbol) {
        openPath("/");
        click(byTestId("select-" + symbol));
    }

    public void reloadAsset(String symbol) {
        awaitPath("/asset/" + symbol);
        driver.navigate().refresh();
    }

    public void verifyAssetDetail(String symbol, String name) {
        awaitPath("/asset/" + symbol);
        awaitTextContains(By.tagName("h1"), name);
    }

    public void openFixtureMarket() {
        openPath("/");
        awaitTextContains(By.cssSelector(".quotes tbody tr:has([data-testid='select-BTC'])"), "$64,000");
    }

    public void filterEthereum() {
        verifyMarketOrder(List.of("ETH", "SOL", "BTC"));
        selectByValue(byTestId("market-sort"), "price");
        verifyMarketOrder(List.of("BTC", "ETH", "SOL"));
        selectByVisibleText("market-category", "Smart contracts");
        verifyMarketOrder(List.of("ETH", "SOL"));
        type(byTestId("asset-search"), "eth");
    }

    public void verifyOnlyEthereum() {
        verifyMarketOrder(List.of("ETH"));
    }

    private void verifyMarketOrder(List<String> symbols) {
        By rows = By.cssSelector(".quotes tbody [data-testid^='select-']");
        var expected = symbols.stream().map(s -> "select-" + s).toList();
        wait.until(d -> d.findElements(rows).stream().map(a -> a.getDomAttribute("data-testid"))
                .toList().equals(expected));
    }

    public void openFilteredEthereum() {
        click(byTestId("select-ETH"));
    }

    public void saveBitcoinInWatchlist() {
        click(byTestId("star-BTC"));
        awaitPressed("star-BTC");
        driver.navigate().refresh();
        click(byTestId("tab-Watchlist"));
    }

    public void verifyBitcoinWatchlist() {
        awaitVisible(byTestId("select-BTC"));
        awaitPressed("star-BTC");
    }

    public void compareBitcoinAndEthereum() {
        click(byTestId("tab-Compare"));
        selectByValue(byTestId("primary"), "BTC");
        selectByValue(byTestId("peer"), "ETH");
    }

    public void verifyComparison() {
        By headers = By.cssSelector(".comparison-table thead th");
        By prices = By.cssSelector(".comparison-table tbody tr:first-child td");
        wait.until(d -> d.findElements(headers).stream().map(WebElement::getText)
                .toList().equals(List.of("Metric", "Bitcoin", "Ethereum")));
        wait.until(d -> d.findElements(prices).stream().map(WebElement::getText)
                .toList().equals(List.of("$64,000.00", "$3,500.00")));
    }

    public void saveHolding() {
        click(byTestId("tab-Holdings"));
        selectByValue(byTestId("primary"), "BTC");
        type(byTestId("units"), "2");
        click(byTestId("save-units"));
        type(byTestId("cost-price"), "60000");
        type(byTestId("cost-fees"), "10");
        click(byTestId("save-cost"));
    }

    public void revisitHoldings() {
        driver.navigate().refresh();
        awaitTextContains(By.cssSelector(".quotes tbody tr:has([data-testid='select-BTC'])"), "$64,000");
        click(byTestId("tab-Holdings"));
    }

    public void verifyHoldingProfit() {
        wait.until(ExpectedConditions.textToBe(byTestId("portfolio-profit"), "$7,990.00"));
    }

    public void convertTwoBitcoin() {
        click(byTestId("header-converter"));
        selectByValue(By.cssSelector(".converter label:nth-of-type(2) select"), "BTC");
        By amount = By.cssSelector(".converter input");
        awaitVisible(amount).sendKeys(Keys.chord(Keys.CONTROL, "a"), "2");
        wait.until(ExpectedConditions.domPropertyToBe(awaitVisible(amount), "value", "2"));
    }

    public void verifyUsdConversion() {
        wait.until(ExpectedConditions.textToBe(By.cssSelector(".converter output"), "128,000 USD"));
    }

    public void openMovers() {
        click(byTestId("header-movers"));
    }

    public void verifyMoversAndOpenBrief() {
        awaitTextContains(By.cssSelector(".rank-columns article:first-child"), "Bitcoin");
        click(byTestId("header-briefing"));
    }

    public void verifyBrief() {
        awaitTextContains(By.cssSelector(".reading article"), "2 advanced");
    }

    public void filterNews() {
        openPath("/news");
        selectByVisibleText("news-source", "Bitcoin Optech");
        By links = By.cssSelector(".news-list li a");
        wait.until(d -> d.findElements(links).size() > 1);
        searchedHeadline = awaitVisible(links).getText().strip().replaceFirst("\\s*↗$", "");
        type(byTestId("news-search"), searchedHeadline);
    }

    public void verifyNews() {
        By items = By.cssSelector(".news-list li");
        wait.until(d -> {
            List<WebElement> articles = d.findElements(items);
            return articles.size() == 1 && articles.stream().allMatch(article -> {
                WebElement link = article.findElement(By.tagName("a"));
                return article.getText().contains("Bitcoin Optech")
                        && link.getText().strip().replaceFirst("\\s*↗$", "").equals(searchedHeadline)
                        && link.getDomAttribute("href").startsWith("https://bitcoinops.org/");
            });
        });
    }

    public void exploreGuide() {
        openPath("/guide");
        type(byTestId("glossary-search"), "self-custody");
        click(byTestId("faq-3"));
    }

    public void verifyGuide() {
        By terms = By.cssSelector(".glossary-grid h3");
        wait.until(d -> d.findElements(terms).stream().map(WebElement::getText)
                .toList().equals(List.of("Self-custody")));
        awaitVisible(By.xpath("//*[@data-testid='faq-3']/../p"));
    }

    public void selectChartPeriod(String period) {
        click(byTestId("chart-" + period));
    }

    public void verifyChartPeriod(String period) {
        awaitPressed("chart-" + period);
        awaitVisible(byTestId("load-chart"));
        wait.until(d -> d.findElements(By.cssSelector(".chart-host script, .chart-host iframe")).isEmpty());
    }

    private void selectByVisibleText(String id, String label) {
        new Select(awaitVisible(byTestId(id))).selectByVisibleText(label);
    }

    private void awaitPressed(String id) {
        wait.until(ExpectedConditions.attributeToBe(byTestId(id), "aria-pressed", "true"));
    }
}
