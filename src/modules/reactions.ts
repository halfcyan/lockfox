import client from "../client.ts";
import { Events } from "discord.js";
import { containsWord } from "../util.ts";

client.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) return;
  if (
    message.content.toLowerCase() == "skull" ||
    containsWord(message, "skull\\s+emoji")
  ) {
    await message.react("💀");
  }
  if (containsWord(message, "good\\s+(bot|fox)")) {
    await message.reply("*happy tail wags* thank you~");
  }
  if (containsWord(message, "(can|may) i (please )?(be unlocked|cum)")) {
    await message.reply("no :3");
  }
});
