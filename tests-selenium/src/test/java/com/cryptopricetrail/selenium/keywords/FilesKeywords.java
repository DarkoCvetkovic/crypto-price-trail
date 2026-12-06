package com.cryptopricetrail.selenium.keywords;

import com.cryptopricetrail.selenium.pages.FilesPage;
import io.qameta.allure.Allure;
import org.openqa.selenium.WebDriver;

/**
 * Files keywords: specs call these, never the page object directly.
 */
public class FilesKeywords {

    private final FilesPage filesPage;

    public FilesKeywords(WebDriver driver) {
        this.filesPage = new FilesPage(driver);
    }

    public void actionOpenFiles() {
        Allure.step("Open the files page", filesPage::open);
    }

    public void checkFilesShellReady() {
        Allure.step("Verify the upload and download cards render", filesPage::verifyShellReady);
    }

    public void actionDownloadPortfolio(String format) {
        Allure.step("Download portfolio as " + format, () -> filesPage.downloadPortfolio(format));
    }

    public void checkDownloadedPortfolio(String format) {
        Allure.step("Verify the export confirmation for " + format, () -> filesPage.verifyDownload(format));
    }

    public void actionUploadLogo(java.nio.file.Path path) {
        Allure.step("Upload a valid image for the first seeded coin", () -> filesPage.uploadLogo(path));
    }

    public void checkLogoUpload() {
        Allure.step("Verify logo upload confirmation", filesPage::verifyLogoUpload);
    }
}
