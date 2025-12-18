const { connectRabbitMQ, QUEUE } = require("./rabbitmq");
const { indexNews } = require("./elastic");
const logger = require("./logger");

async function start() {
  let channel;

  while (!channel) {
    try {
      channel = await connectRabbitMQ();
      logger.info("RabbitMQ connected");
    } catch (err) {
      logger.error("RabbitMQ retrying...", err.message);
      await new Promise(r => setTimeout(r, 5000));
    }
  }

  channel.consume(QUEUE, async (msg) => {
    if (!msg) return;

    try {
      const news = JSON.parse(msg.content.toString());
      await indexNews(news);
      channel.ack(msg);
      logger.info(`Indexed news id=${news.id}`);
    } catch (err) {
      logger.error("Index failed, retry later", err.message);
      channel.nack(msg, false, true); // retry
    }
  });
}

start();
