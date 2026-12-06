package com.cryptopricetrail.selenium.pages;

import com.cryptopricetrail.selenium.constants.Routes;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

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

    public void verifyDownload(String format) {
        awaitTextContains(byTestId("download-success"), "portfolio." + format + " downloaded");
    }

    public void uploadLogo(java.nio.file.Path path) {
        wait.until(d -> d.findElements(By.cssSelector("[data-testid='upload-coin'] option")).size() > 1);
        new org.openqa.selenium.support.ui.Select(awaitVisible(byTestId("upload-coin"))).selectByIndex(1);
        driver.findElement(byTestId("upload-input")).sendKeys(path.toAbsolutePath().toString());
        awaitVisible(byTestId("upload-preview"));
        click(byTestId("upload-submit"));
    }

    public void verifyLogoUpload() {
        awaitTextContains(byTestId("upload-success"), "Logo uploaded for");
    }
}
