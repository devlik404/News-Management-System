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
  const pageNum = Number(page) || 1;
  const limitNum = Number(limit) || 10;
  const offset = (pageNum - 1) * limitNum;

  const [rows] = await db.query(
    `
    SELECT *
    FROM news
    ORDER BY created_at DESC
    LIMIT ? OFFSET ?
    `,
    [limitNum, offset]
  );

  const [[count]] = await db.query(
    `SELECT COUNT(*) AS total FROM news`
  );

  return {
    rows,
    total: count.total,
  };
}

module.exports = { insertNews, getNews };
