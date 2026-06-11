require("dotenv").config();
const { App } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.logger.setLevel('debug');

// ONLY ONE COMMAND TO START
app.command("/dsb-test", async ({ command, ack, respond }) => {
  await ack();
  console.log(" ^z  HIT: /dsb-test received!");
  await respond({ text: "Fresh start works!", response_type: "ephemeral" });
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
    const res = await fetch("https://catfact.ninja/fact");
    const data = await res.json();
    await respond({ text: ` ^=^p  **Fact:** ${data.fact}`, response_type: "in_channel" });
  } catch (error) {
    console.error(error);
    await respond({ text: " ^}^l Couldn't grab a cat fact right now!", response_type: "ephemeral" });
  }
});

app.command("/dsb-joke", async ({ ack, respond }) => {
await ack();
  try {
    const res = await fetch("https://official-joke-api.appspot.com/random_joke");
    const data = await res.json();
    await respond({
      text: ` ^=^x^b **${data.setup}**\n\n*${data.punchline}*`,
      response_type: "in_channel"
    });
  } catch (error) {
    console.error(error);
    await respond({ text: " ^=^n^r Couldn't think of a joke right now.", response_type: "ephemeral" });
  }
});

app.command("/whoami", async ({ command, ack, respond }) => {
  await ack();
  await respond({
    text: ` ^=^u   ^o ^`^m ^y^b  ^o **User Report:**\n ^`  **Username:** ${command.user_name}\n ^`  **User ID:** ${command.user_id}\n ^`  **Channel:** #${co>
    response_type: "ephemeral"
  });
});

app.message("hello", async ({ message, say }) => {
  await say(` ^=^q^k Hey there <@${message.user}>! Welcome to the channel!`);
});

(async () => {
  await app.start();
  console.log(" ^z  Bot is freshly deployed and running!");
})();
