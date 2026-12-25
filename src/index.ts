import { App } from "@slack/bolt";
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";

config();

const receiver = new VercelReceiver();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
    receiver,
    deferInitialization: true,
});

    app.event("member_joined_channel", async ({ event, say, logger }) => {
    logger.info("Someone joined event received! 🫪");
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Welcome to the channel! 😘😘 Rem-sama is here ready to served you anytime, <@${event.user}>! Try out /remhelp to see what I can do for you! 🫶 Arigatou gozaimasu~ ❤️`);
        }
    })

    export default { fetch: receiver.fetch };

// This will match any message that contains Gugugaga or gugugaga
app.message('Gugugaga', async ({ message, say }) => {
  if ("bot_id" in message) return;
  // Handle only newly posted messages here
  if (
    message.subtype === undefined ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say(`Pls stop urself from these pointless teasing, <@${message.user}> 🤮🤮`);
  }
});

// This will match any message that contains rem-sama or Rem-sama
app.message('Rem-sama', async ({ message, say }) => {
  if ("bot_id" in message) return;
  // Handle only newly posted messages here
  if (
    message.subtype === undefined ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say(`Hi~ 😘😘, <@${message.user}> , I am Rem-sama, your beloved waifu! ❤️`);
  }
});

app.message(/^(sup|hello|hi|Sup|Hello|Hi|Whatsup|whatsup).*/, async ({ context, say, message }) => {
  // RegExp matches are inside of context.matches
  const greeting = context.matches[0];
  if ("bot_id" in message) return;

  await say(`${context.matches[1]}, how are you, pookie bear 😘?`);
});

// The echo command simply echoes on command
app.command('/echo', async ({ command, ack, respond }) => {
  // Acknowledge command request
  await ack();

  await respond(`${command.text}`);
});

// The rem command simply echoes on command
app.command('/rem', async ({ command, ack, respond }) => {
    const text = command.text.trim().toLowerCase();
  // Acknowledge command request
  await ack();
    if (text === 'ping')
        await respond({
      response_type: 'in_channel',
      text: `pong!🏓`,
    });
    else if (text === 'punch')
        await respond({
      response_type: 'in_channel',
      text: `Ouch! 😭😭, <@${command.user_id}> punched me! 🫶 Natsuki Subaru, my hero will avenge me from the like of you!`,
    }); 
    else if (text === 'hug')
        await respond({
      response_type: 'in_channel',
      text: `Aww! 🥰🥰, <@${command.user_id}> hugged me! Its ok Im here to comfort you in desperate times! 🫶`,
    });
    else if (text === 'kiss')
        await respond({
      response_type: 'in_channel',
      text: `Ayo!!!!! 🫪🫪🫪, CHILL OUT BR0! <@${command.user_id}> behave yourself! I might be a fan-service bot but there is boundaries! SO RESPECT IT MORON!`,
    }); 
    else if (text === 'Kabedon')
        await respond({
      response_type: 'in_channel',
      text: `Wait! STOP IT! 🫣 <@${command.user_id}> is embarrassing me~ 🫶`,
    });  
    else if (text === 'I love you')
        await respond({
      response_type: 'in_channel',
      text: `<@${command.user_id}> , Aishiteru~ ❤️😘`,
    });  
    else {
        await respond({
      response_type: 'in_channel',
      text: `Hi~ 😘😘!!!!! Try out /remhelp to see what I can do for you! 🫶`,
    });  
    }
});

app.command('/remhelp', async ({ command, ack, respond }) => {
    const text = command.text.trim().toLowerCase();
  // Acknowledge command request
    await ack();
        if (command.text === '') {
            await respond('Hi~ 😘😘, how may I assist you today? Try /rem ping, /rem punch, /rem hug, /rem kiss, /rem kabedon, /remchristmas, /rem I love you to play with rem-sama! 🫶');
        } else {
            await respond('Error 💀 Just type /remhelp with nothing after it');
        }
});

app.command('/remchristmas', async ({ command, ack, respond }) => {
  await ack();
  const text = command.text.trim().toLowerCase();
  if (text === '') {
    await respond({
      response_type: 'in_channel',
      text: `Hi, everyone~ 😘😘 Merry Christmas! 🎄🎄🎄 I hope you have a wonderful time with your loved ones! 🫶 Love, <@${command.user_id}>`,
    });
  } else {
    await respond('Error 💀 Just type /remchristmas with nothing after it.');
  }
});


