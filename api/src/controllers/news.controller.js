const repo = require("../repositories/news.repository");
const { publishNews } = require("../services/rabbitmq.service");
const { searchNews } = require("../services/elasticsearch.service");

exports.search = async (req, res) => {
  const q = req.query.q;
  if (!q) return res.json([]);

  const data = await searchNews(q);
  res.json(data);
};


exports.createNews = async (req, res) => {
  try {
    const { title, content, author, source } = req.body;

    if (!title || !content || !author || !source) {
      return res.status(400).json({
        status: "error",
        message: "Validation error",
      });
    }

    const id = await repo.insertNews({ title, content, author, source });

    await publishNews({
      id,
      title,
      content,
      author,
      source,
      created_at: new Date(),
    });

    res.json({
      status: "ok",
      message: "News stored and queued",
      id,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
};

exports.getNews = async (req, res) => {
  const page = parseInt(req.query.page || 1);
  const limit = parseInt(req.query.limit || 10);

  const { rows, total } = await repo.getNews(page, limit);

  res.json({
    page,
    limit,
    total,
    data: rows,
  });
};
