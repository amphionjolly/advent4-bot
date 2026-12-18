import {App} from "@slack/bolt";
import {config} from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
  app.event('member_joined_channel', async({event, say}) => {
    if (event.channel === process.env.CHANNEL_ID){
        await say(`<@${event.user}> welcome to the channel`);
    }
});

   app.message("time", async ({say})=>{
    const now = new Date();
    await say(`the current time is ${now.toLocaleTimeString()}`)
  });

  app.command("/flip-advent4", async ({ack, respond, command}) => {
    await ack();
    const result=Math.random()<0.5?"heads":"tails";
    await respond({
        response_type:"in_channel",
        text: `<@${command.user_id}> flipped a coin and got: *${result}*!`,
    });
  });

  await app.start(process.env.PORT || 3000);
  app.logger.info("ur bot is running");
})();



