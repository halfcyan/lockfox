import client from "../client.ts";
import { Events } from "discord.js";

const mentionedResponses = [
  "yip?",
  "hewwo~",
  "oww, that was loud >_<",
  "your friendly keyholder fox, at your service :3",
  "*jingles keys*",
  "huh?",
  "no, you can't have the key~",
  "*hides the key in my tail*",
  "how's the cage treating you? :3",
  "hai!",
  "*ears perk up*",
  "beep!",
  "boop!",
  "you rang? ;3",
  "hiiiiii",
];

client.on(Events.MessageCreate, async (message) => {
  if (message.author.id === message.client.user.id) return;
  if (message.reference) return;
  const me = client.user?.id;
  if (!me || !message.mentions.has(me)) {
    return;
  }
  await message.reply(
    mentionedResponses[Math.floor(Math.random() * mentionedResponses.length)],
  );
});
