const { Client } = require("@elastic/elasticsearch");

const client = new Client({
  node: process.env.ELASTICSEARCH_NODE,
});

async function indexNews(news) {
  await client.index({
    index: "news",
    id: news.id, // idempotent
    document: news,
  });
}

module.exports = { indexNews };
