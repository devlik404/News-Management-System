const amqp = require("amqplib");

const QUEUE = "news.index.queue";
let channel;

async function connectRabbitMQ() {
  const conn = await amqp.connect(process.env.RABBITMQ_URL);
  channel = await conn.createChannel();
  await channel.assertQueue(QUEUE, { durable: true });
  return channel;
}

module.exports = { connectRabbitMQ, QUEUE };
