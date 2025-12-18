const express = require("express");
const controller = require("../controllers/news.controller");

const router = express.Router();

router.post("/news", controller.createNews);
router.get("/news", controller.getNews);
router.get("/search", controller.search);


module.exports = router;
