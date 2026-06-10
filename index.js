require("dotenv").config();
const { App } = require("@slack/bolt");
const axios = require("axios"); 

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command("/dsb-ping", async ({ command, ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({ text: `Pong!\nLatency: ${latency}ms` });
});

app.command("/dsb-help", async ({ ack, respond }) => {
  await ack();
  await respond({
    text: `Available Commands:\n/dsb-ping - Check bot latency\n/dsb-catfact - Get a cat fact\n/dsb-joke - Get a random joke`
  });
});

app.command("/dsb-catfact", async ({ ack, respond }) => {
  await ack();
  try {
    const response = await axios.get("https://catfact.ninja/fact");
    await respond({ text: `🐱 *Cat Fact:*\n${response.data.fact}` });
  } catch (err) {
    await respond({ text: "Failed to fetch a cat fact." });
  }
});

app.command("/dsb-joke", async ({ ack, respond }) => {
    await ack();
    try {
        const response = await axios.get("https://official-joke-api.appspot.com/random_joke");
        await respond({
            text: `😂 *Joke:*\n${response.data.setup}\n\n_...${response.data.punchline}_`
        });
    } catch (err) {
        await respond({ text: "Failed to fetch a joke." });
    }
});

(async () => {
  await app.start();
  console.log("bot is running!");
})();