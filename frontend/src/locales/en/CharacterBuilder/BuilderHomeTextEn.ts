import BuilderSettingsText from "@/locales/interfaces/CharacterBuilder/BuilderHomeText";
import { AdvancementType } from "~dtos/enums/advancement-type";
import { HitPointsManagement } from "~dtos/enums/hit-points-management";

export const BuilderSettingsTextEn: BuilderSettingsText = {
  title: "Character Preferences",
  advancement: {
    label: "Advancement Type",
    description:
      "Story-based character progression / XP-based character progression",
    XP: AdvancementType.XP,
    Milestone: AdvancementType.MILESTONE,
  },
  hitPoints: {
    label: "Hit Point Type",
    description:
      "When leveling up, increase hit points by the fixed value for your chosen class or manually enter a rolled value",
    Fixed: HitPointsManagement.FIXED,
    Manual: HitPointsManagement.MANUAL,
  },
  encumbrance: {
    label: "Encumbrance Type",
    description:
      "Use the standard encumbrance rules / Disable the encumbrance display / Use the more detailed rules for encumbrance",
    Use: "Use Encumbrance",
    Ignore: "No Encumbrance",
    Variant: "Variant Encumbrance",
  },
  coinWeight: {
    label: "Ignore Coin Weight",
    description:
      "Coins do not count against your total weight carried (50 coins weigh 1 lb.)",
  },
  updateSuccess: "Settings updated",
  explanations: [
    {
      title: "Creating a Character",
      paragraphs: [
        {
          content: [
            "Your first step in playing an adventure in the Dungeons & Dragons game is to imagine and create a character of your own. Your character is a combination of game statistics, roleplaying hooks, and your imagination.",
          ],
        },
        {
          content: [
            "You choose a class (such as Fighter or Wizard), a background (such as Artisan or Soldier), and a species (such as Human or Halfling). You also invent the personality, appearance, and backstory of your character. Once completed, your character serves as your representative in the game, your avatar in the Dungeons & Dragons multiverse.",
          ],
        },
        {
          content: [
            "Before you dive into the character builder, think about the kind of adventurer you want to play. You might be a courageous Fighter, a skulking Rogue, a fervent Cleric, or a flamboyant Wizard. Or you might be more interested in an unconventional character, such as a brawny Rogue who likes hand-to-hand combat, or a sharpshooter who picks off enemies from afar. Do you like fantasy fiction featuring Dwarves or Elves? Try building a character of one of those species. Do you want your character to be the toughest adventurer at the table? Consider a class like Barbarian or Paladin. Once you have a character in mind, follow the steps in this builder in order, making decisions that reflect the character you want. Your conception of your character might evolve with each choice you make. What’s important is that you come to the table with a character you’re excited to play.",
          ],
        },
      ],
    },
    {
      title: "Character Level",
      paragraphs: [
        {
          content: [
            "Typically, your character begins play at 1st level. In the next step, adjust your level if you’re playing in a higher-powered campaign.",
          ],
        },
        {
          content: [
            "As your character goes on adventures and overcomes challenges, they gain experience, represented by Experience Points (XP). Once you reach a specified XP total, you gain a new level. Adjusting your character level will change your XP total and vice versa.",
          ],
        },
      ],
    },
    {
      title: "Preferences",
      paragraphs: [
        {
          content: [
            "The next step also includes various preferences for your character. You can proceed with the default options or make changes if desired.",
          ],
        },
      ],
    },
  ],
};
