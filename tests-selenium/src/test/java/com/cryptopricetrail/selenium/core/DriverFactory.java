package com.cryptopricetrail.selenium.core;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.chromium.ChromiumDriver;
import org.openqa.selenium.edge.EdgeDriver;
import org.openqa.selenium.edge.EdgeOptions;
import org.openqa.selenium.firefox.FirefoxDriver;
import org.openqa.selenium.firefox.FirefoxOptions;

import java.nio.file.Path;
import java.util.List;
import java.util.Map;

/**
 * Creates WebDriver instances for the configured browser; Selenium Manager
 * downloads and caches the matching driver binary on first use.
 */
public final class DriverFactory {

    private static final List<String> CHROMIUM_ARGS = List.of("--window-size=1400,1000");
    private static final List<String> CHROMIUM_HEADLESS_ARGS =
            List.of("--headless=new", "--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu");

    private DriverFactory() {
    }

    public static WebDriver create(Path downloads) {
        var chromePrefs = Map.<String, Object>of(
                "download.default_directory", downloads.toAbsolutePath().toString(),
                "download.prompt_for_download", false,
                "download.directory_upgrade", true);
        String browser = Config.browser();
        boolean headless = Config.headless();
        return switch (browser) {
            case "edge" -> {
                EdgeOptions options = new EdgeOptions();
                options.setExperimentalOption("prefs", chromePrefs);
                options.addArguments(CHROMIUM_ARGS);
                if (headless) {
                    options.addArguments(CHROMIUM_HEADLESS_ARGS);
                }
                yield configureHeadlessDownloads(new EdgeDriver(options), downloads, headless);
            }
            case "chrome" -> {
                ChromeOptions options = new ChromeOptions();
                options.setExperimentalOption("prefs", chromePrefs);
                options.addArguments(CHROMIUM_ARGS);
                if (headless) {
                    options.addArguments(CHROMIUM_HEADLESS_ARGS);
                }
                yield configureHeadlessDownloads(new ChromeDriver(options), downloads, headless);
            }
            case "firefox" -> {
                FirefoxOptions options = new FirefoxOptions();
                options.addPreference("browser.download.folderList", 2);
                options.addPreference("browser.download.dir", downloads.toAbsolutePath().toString());
                options.addPreference("browser.helperApps.neverAsk.saveToDisk", "text/csv,application/json");
                if (headless) {
                    options.addArguments("-headless");
                }
                yield new FirefoxDriver(options);
            }
            default -> throw new IllegalArgumentException("Unsupported browser: " + browser);
        };
    }
    private static ChromiumDriver configureHeadlessDownloads(ChromiumDriver driver, Path downloads, boolean headless) {
        if (headless) {
            try {
                driver.executeCdpCommand("Browser.setDownloadBehavior", Map.of(
                        "behavior", "allow", "downloadPath", downloads.toAbsolutePath().toString()));
            } catch (RuntimeException error) {
                driver.quit();
                throw error;
            }
        }
        return driver;
    }

}
