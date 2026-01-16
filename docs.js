const { google } = require("googleapis");
require("dotenv").config();

const auth = new google.auth.JWT(
  process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
  null,
  process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
  ["https://www.googleapis.com/auth/documents"]
);

const docs = google.docs({ version: "v1", auth });

async function appendToDoc(docId, keyword, data) {
  await docs.documents.batchUpdate({
    documentId: docId,
    requestBody: {
      requests: [
        {
          insertText: {
            location: { index: 1 },
            text:
`\nKeyword: ${keyword}
Search Volume: ${data.volume}
Competition: ${data.competition}
Overall Score: ${data.score}
----------------------\n`
          }
        }
      ]
    }
  });
}

module.exports = { appendToDoc };
