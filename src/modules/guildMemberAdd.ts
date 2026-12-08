import client from "../client.ts";
import {
  EmbedBuilder,
  Events,
  GuildMember,
  time,
  TimestampStyles,
} from "discord.js";
import { getGeneralChannel, getLoggingChannel, userURL } from "../util.ts";

const minimumAccountAgeMs = 7 * 24 * 60 * 60 * 1000;

const isAccountTooNew = (member: GuildMember): boolean =>
  Date.now() - member.user.createdTimestamp < minimumAccountAgeMs;

const kickNewAccount = async (member: GuildMember): Promise<void> => {
  const canJoinAt = new Date(
    member.user.createdTimestamp + minimumAccountAgeMs,
  );

  // DMs fail if the user has them closed, and that shouldn't stop the kick
  await member
    .send(
      `Sorry, your Discord account is too new to join **${member.guild.name}**. Accounts need to be at least a week old. Feel free to come back ${
        time(canJoinAt, TimestampStyles.RelativeTime)
      }~`,
    )
    .catch(() => {});

  await member.kick("Account is less than a week old");

  const loggingChannel = await getLoggingChannel();
  if (!loggingChannel.isSendable()) {
    throw new Error("Logging channel is not a text channel.");
  }

  const embed = new EmbedBuilder()
    .setTitle("New Account Kicked")
    .setAuthor({
      name: member.displayName,
      iconURL: member.displayAvatarURL(),
      url: userURL(member.user.id),
    })
    .setColor("#ff8800")
    .addFields({
      name: "Discord User Since",
      value: time(member.user.createdAt, TimestampStyles.ShortDateTime),
    })
    .setFooter({
      text: `User ID: ${member.user.id}`,
    }).data;

  await loggingChannel.send({ embeds: [embed] });
};

client.on(Events.GuildMemberAdd, async (member) => {
  if (!member.user.bot && isAccountTooNew(member)) {
    await kickNewAccount(member);
    return;
  }

  const generalChannel = await getGeneralChannel();

  if (!generalChannel.isSendable()) {
    throw new Error("General channel is not a text channel.");
  }

  await member.roles.add(process.env.MEMBER_ROLE_ID!);
  await generalChannel.send(
    `Welcome to the den, ${member}~ make yourself comfy :3`,
  );
});
