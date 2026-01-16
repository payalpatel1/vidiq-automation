const puppeteer = require("puppeteer");
require("dotenv").config();

async function scrapeVidIQ(url, keyword) {
  const browser = await puppeteer.launch({
    headless: false
  });

  const page = await browser.newPage();

  await page.goto("https://vidiq.com/login", { waitUntil: "networkidle2" });

  await page.type("#email", process.env.VIDIQ_EMAIL);
  await page.type("#password", process.env.VIDIQ_PASSWORD);
  await page.click("button[type=submit]");
  await page.waitForNavigation();

  await page.goto(url, { waitUntil: "networkidle2" });

  const data = await page.evaluate(() => {
    return {
      volume: document.querySelector(".search-volume")?.innerText || "NA",
      competition: document.querySelector(".competition")?.innerText || "NA",
      score: document.querySelector(".overall-score")?.innerText || "NA"
    };
  });

  await browser.close();
  return data;
}

module.exports = { scrapeVidIQ };
