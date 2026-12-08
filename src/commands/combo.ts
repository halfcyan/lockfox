import Crypto from "crypto";
import {
  CommandContext,
  CommandOptionType,
  SlashCommand,
  SlashCreator,
} from "slash-create";

const generateCombination = (digits: number): string =>
  Array.from({ length: digits }, () => Crypto.randomInt(0, 10)).join("");

export class Combo extends SlashCommand {
  public constructor(creator: SlashCreator) {
    super(creator, {
      name: "combo",
      description: "Generate a random combination for a combo lock or lockbox",
      deferEphemeral: true,
      options: [
        {
          type: CommandOptionType.INTEGER,
          name: "digits",
          description: "How many digits the combination has (default 4)",
          required: false,
          min_value: 3,
          max_value: 12,
        },
      ],
    });
  }

  public override async run(ctx: CommandContext): Promise<void> {
    const combination = generateCombination(ctx.options.digits ?? 4);

    await ctx.sendFollowUp(
      `Here's your new combo, hidden so you can set it without looking~\n||\`${combination}\`||\nset your lock, hand it to your keyholder, and *don't peek* :3`,
    );
  }
}
