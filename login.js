const puppeteer = require('puppeteer');

(async () => {
    // 1. Launch the browser
    // Set headless: false to see the browser UI
    const browser = await puppeteer.launch({
        headless: false,
        executablePath: '/usr/bin/google-chrome', // Use the actual Chrome installed on the system
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-blink-features=AutomationControlled' // Helps hide automation from Google
        ],
        ignoreDefaultArgs: ['--enable-automation'] // Removes the "Chrome is being controlled by automated test software" infobar
    });
    const page = await browser.newPage();

    try {
        // 2. Navigate to Gmail login page
        await page.goto('https://mail.google.com/');

        // 3. Wait for email input and enter email
        // Using the user-provided XPath/class selector ID
        await page.waitForSelector('#identifierId');
        await page.type('#identifierId', 'superrole301usdc@gmail.com');

        // 4. Press Enter to submit the email
        await page.keyboard.press('Enter');

        // 5. Wait for the password field to appear and become interactable
        // The user tried to put their password into the selector. Fix it to type it properly into the field.
        await page.waitForSelector('input[type="password"]', { visible: true });

        // Wait a short amount of time for the animation to finish
        await new Promise(resolve => setTimeout(resolve, 1000));

        await page.type('input[type="password"]', 'Admin@123usdc$');

        // 6. Press Enter to submit the password
        await page.keyboard.press('Enter');

        // 7. Wait for 30 seconds as requested
        console.log('Credentials entered. Waiting for 30 seconds...');
        await new Promise(resolve => setTimeout(resolve, 30000));

    } catch (error) {
        console.error('An error occurred during automation:', error);
    } finally {
        // 7. Close the browser
        await browser.close();
        console.log('Browser closed.');
    }
})();








const puppeteer = require("puppeteer");

(async () => {
  const browser = await puppeteer.launch({
    headless: false,              // show Chrome window
    executablePath: '/usr/bin/google-chrome',
    // Extra flags to work around Linux sandbox restrictions
    args: [
      "--start-maximized",
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
    ],
     ignoreDefaultArgs: ['--enable-automation']
  });

  const page = await browser.newPage();

  // Go to Gmail
  await page.goto("https://mail.google.com/", { waitUntil: "networkidle2" });

  // Type email
  await page.waitForSelector('input[type="email"]', { visible: true });
  await page.type('input[type="email"]', "superrole301usdc@gmail.com", { delay: 50 });

  // Click Next after email
 await page.keyboard.press('Enter');

  // Type password (REPLACE WITH YOUR REAL PASSWORD)
  const PASSWORD = "Admin@123usdc$"; // <-- put your real password here, but NEVER commit it

  await page.waitForSelector('input[type="password"]', { visible: true });
  await page.type('input[type="password"]', PASSWORD, { delay: 50 });

  // Click Next after password
  await page.click("#passwordNext button, #passwordNext");
  await page.waitForNavigation({ waitUntil: "networkidle2" }).catch(() => {});

  // Wait 30 seconds
  await page.waitForTimeout(30000);

  // Close browser
  await browser.close();
})();
