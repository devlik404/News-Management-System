const amqp = require("amqplib");
const config = require("../config/rabbitmq");

let channel;

async function connectRabbitMQ() {
  const connection = await amqp.connect(config.url);
  channel = await connection.createChannel();
  await channel.assertQueue(config.queue, { durable: true });
}

async function publishNews(news) {
  if (!channel) await connectRabbitMQ();
  channel.sendToQueue(
    config.queue,
    Buffer.from(JSON.stringify(news)),
    { persistent: true }
  );
}

module.exports = { publishNews };
