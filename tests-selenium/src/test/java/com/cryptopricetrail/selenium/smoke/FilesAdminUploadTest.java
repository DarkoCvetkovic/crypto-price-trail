package com.cryptopricetrail.selenium.smoke;

import com.cryptopricetrail.selenium.api.ApiClient;
import com.cryptopricetrail.selenium.constants.Users;
import com.cryptopricetrail.selenium.core.BaseTest;
import com.cryptopricetrail.selenium.keywords.FilesKeywords;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

import java.nio.file.Files;
import java.nio.file.Path;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;

class FilesAdminUploadTest extends BaseTest {
    @Test
    void uploadsAValidLogo(@TempDir Path dir) throws java.io.IOException {
        loginViaApi(Users.admin());
        Path logo = Files.writeString(dir.resolve("coin.svg"),
                "<svg xmlns='http://www.w3.org/2000/svg' width='10' height='10'><circle cx='5' cy='5' r='4'/></svg>");
        FilesKeywords files = new FilesKeywords(driver);
        files.actionOpenFiles();
        files.actionUploadLogo(logo);
        files.checkLogoUpload();
        assertArrayEquals(Files.readAllBytes(logo), ApiClient.getCoinLogo(1),
                "Uploaded logo is served back for the selected coin");
    }
}
