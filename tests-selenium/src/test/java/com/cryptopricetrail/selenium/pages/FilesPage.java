package com.cryptopricetrail.selenium.pages;

import com.cryptopricetrail.selenium.constants.Routes;
import io.restassured.path.json.JsonPath;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * Files page object; selectors mirror the Cypress files page object.
 */
public class FilesPage extends BasePage {

    private static final By PAGE = byTestId("files-page");
    private static final By UPLOAD_CARD = byTestId("upload-card");
    private static final By DOWNLOAD_CARD = byTestId("download-card");
    private static final By DOWNLOAD_CSV = byTestId("download-csv");

    public FilesPage(WebDriver driver) {
        super(driver);
    }

    public void open() {
        openPath(Routes.FILES);
        awaitVisible(PAGE);
    }

    public void verifyShellReady() {
        awaitVisible(UPLOAD_CARD);
        awaitVisible(DOWNLOAD_CARD);
        awaitVisible(DOWNLOAD_CSV);
    }

    public void downloadPortfolio(String format) {
        click(byTestId("download-" + format));
    }

    public void verifyDownload(Path downloads, String format) throws IOException {
        Path artifact = downloads.resolve("portfolio." + format);
        wait.until(d -> Files.isRegularFile(artifact));
        String contents = Files.readString(artifact);
        if ("csv".equals(format)) {
            var lines = contents.lines().toList();
            assertTrue(!lines.isEmpty() && lines.getFirst().equals("id,coin,symbol,type,amount,price,date,note"),
                    "CSV contains the complete export header");
            assertTrue(lines.stream().anyMatch(line -> line.startsWith("1,Bitcoin,BTC,buy,")
                    && line.endsWith("First DCA buy of the year")), "CSV contains the seeded BTC purchase");
        } else {
            var symbols = JsonPath.from(contents).getList("coin.symbol", String.class);
            var notes = JsonPath.from(contents).getList("note", String.class);
            assertTrue(symbols.contains("BTC") && notes.contains("First DCA buy of the year"),
                    "JSON contains the seeded BTC purchase");
        }
        awaitTextContains(byTestId("download-success"), "portfolio." + format + " downloaded");
    }

    public void uploadLogo(java.nio.file.Path path) {
        wait.until(d -> d.findElements(By.cssSelector("[data-testid='upload-coin'] option")).size() > 1);
        selectByValue(byTestId("upload-coin"), "1");
        driver.findElement(byTestId("upload-input")).sendKeys(path.toAbsolutePath().toString());
        awaitVisible(byTestId("upload-preview"));
        click(byTestId("upload-submit"));
    }

    public void verifyLogoUpload() {
        awaitTextContains(byTestId("upload-success"), "Logo uploaded for Bitcoin");
    }
}
