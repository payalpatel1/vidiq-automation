require("dotenv").config();
const { readSheet, writeSheet } = require("./sheets");
const { appendToDoc } = require("./docs");
const { scrapeVidIQ } = require("./vidiqScraper");

async function run() {
  const rows = await readSheet();

  for (let i = 0; i < rows.length; i++) {
    const [keyword, vidiqUrl, docUrl] = rows[i];
    const docId = docUrl.split("/d/")[1].split("/")[0];

    console.log("Processing:", keyword);

    const data = await scrapeVidIQ(vidiqUrl, keyword);

    await writeSheet(i + 2, data);
    await appendToDoc(docId, keyword, data);

    console.log("Done:", keyword);
  }
}

run();
