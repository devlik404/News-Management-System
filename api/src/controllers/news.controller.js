const repo = require("../repositories/news.repository");
const { publishNews } = require("../services/rabbitmq.service");
const { searchNews } = require("../services/elasticsearch.service");

exports.search = async (req, res) => {
  const q = req.query.q;
  if (!q){
    return res.status(400).json({
    message: "query parameter 'q' is required"
  });
  }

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
  try {
    const page = req.query.page;
    const limit = req.query.limit;

    const result = await repo.getNews(page, limit);

    res.json({
      page: Number(page) || 1,
      limit: Number(limit) || 10,
      total: result.total,
      data: result.rows,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
