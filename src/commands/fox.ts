import {
  CommandContext,
  CommandOptionType,
  SlashCommand,
  SlashCreator,
} from "slash-create";
import client from "../client.ts";

const headpatResponses = [
  "yip!",
  "*tail wags*",
  "*happy fox noises*",
  "ehehe, thank you~",
  "more headpats, pwease~",
  "*leans into it*",
];
const headpatFailThreshold = 0.1;

const pick = <T>(items: T[]): T =>
  items[Math.floor(Math.random() * items.length)];

export class Ping extends SlashCommand {
  public constructor(creator: SlashCreator) {
    super(creator, {
      name: "ping",
      description: "Ping me!",
    });
  }

  public override async run(ctx: CommandContext): Promise<void> {
    await ctx.sendFollowUp(
      `Pong! *jingles keys* My latency to Discord is \`${client.ws.ping}ms\`~`,
    );
  }
}

export class Headpat extends SlashCommand {
  public constructor(creator: SlashCreator) {
    super(creator, {
      name: "headpat",
      description: "Give me headpats!",
      options: [
        {
          type: CommandOptionType.USER,
          name: "user",
          description: "The user to headpat",
          required: false,
        },
      ],
    });
  }

  public override async run(ctx: CommandContext): Promise<void> {
    if (!ctx.options.user) {
      await ctx.sendFollowUp(pick(headpatResponses));
      return;
    }

    if (Math.random() < headpatFailThreshold) {
      await ctx.sendFollowUp(
        `nuh uh, <@${ctx.options.user}> has been a brat. no headpats for them~`,
      );
      return;
    }

    await ctx.send(
      `<@${ctx.options.user}>, *${
        "pat".padStart(Math.floor(Math.random() * 3) * 3, "pat")
      }*`,
    );
  }
}

export class Boop extends SlashCommand {
  public constructor(creator: SlashCreator) {
    super(creator, {
      name: "boop",
      description: "Boop someone's snoot",
      options: [
        {
          type: CommandOptionType.USER,
          name: "user",
          description: "The user to boop",
          required: true,
        },
      ],
    });
  }

  public override async run(ctx: CommandContext): Promise<void> {
    await ctx.send(`*boops <@${ctx.options.user}>'s snoot* :3`);
  }
}
