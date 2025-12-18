const db = require("../config/db");

async function insertNews(data) {
  const [result] = await db.execute(
    `INSERT INTO news (title, content, author, source)
     VALUES (?, ?, ?, ?)`,
    [data.title, data.content, data.author, data.source]
  );
  return result.insertId;
}

async function getNews(page, limit) {
  const offset = (page - 1) * limit;

  const [rows] = await db.execute(
    `SELECT * FROM news
     ORDER BY created_at DESC
     LIMIT ? OFFSET ?`,
    [limit, offset]
  );

  const [[count]] = await db.execute(
    `SELECT COUNT(*) AS total FROM news`
  );

  return { rows, total: count.total };
}

module.exports = { insertNews, getNews };
