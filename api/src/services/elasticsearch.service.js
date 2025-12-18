const { Client } = require("@elastic/elasticsearch");

const client = new Client({
  node: process.env.ELASTICSEARCH_NODE,
});

async function searchNews(q) {
  const result = await client.search({
    index: "news",
    query: {
      multi_match: {
        query: q,
        fields: ["title", "content"],
      },
    },
  });

  return result.hits.hits.map(hit => hit._source);
}

module.exports = { searchNews };
