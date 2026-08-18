import CombatActionText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CombatActionText";
import { CombatActionsKey } from "@/pages/dashboard/Characters/utils/enum/combat-actions-keys";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";

export const CombatActionTextEn: CombatActionText = {
  [CombatActionsKey.ATTACK]: {
    title: "Attack",
    header: "Attack with a weapon or an Unarmed Strike.",
    description: {
      paragraphs: [
        {
          content: [
            "When you take the Attack action, you can make one attack roll with a weapon or an Unarmed Strike.",
            "<strong>Equipping and Unequipping Weapons.</strong> You can either equip or unequip one weapon when you make an attack as part of this action. You do so either before or after the attack. If you equip a weapon before an attack, you don't need to use it for that attack. Equipping a weapon includes drawing it from a sheath or picking it up. Unequipping a weapon includes sheathing, stowing, or dropping it.",
            "<strong>Moving between Attacks.</strong> If you move on your turn and have a feature, such as Extra Attack, that gives you more than one attack as part of the Attack action, you can use some or all of that movement to move between those attacks.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.DASH]: {
    title: "Dash",
    header:
      "For the rest of the turn, give yourself extra movement equal to your Speed.",
    description: {
      paragraphs: [
        {
          content: [
            "When you take the Dash action, you gain extra movement for the current turn. The increase equals your Speed after applying any modifiers. With a Speed of 30 feet, for example, you can move up to 60 feet on your turn if you Dash. If your Speed of 30 feet is reduced to 15 feet, you can move up to 30 feet this turn if you Dash.",
            "If you have a special speed, such as a Fly Speed or Swim Speed, you can use that speed instead of your Speed when you take this action. You choose which speed to use each time you take it.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.DISENGAGE]: {
    title: "Disengage",
    header:
      "Your movement doesn't provoke Opportunity Attacks for the rest of the turn.",
    description: {
      paragraphs: [
        {
          content: [
            "If you take the Disengage action, your movement doesn't provoke Opportunity Attacks for the rest of the current turn.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.DODGE]: {
    title: "Dodge",
    header:
      "Until the start of your next turn, attack rolls against you have Disadvantage, and you make Dexterity saving throws with Advantage.",
    description: {
      paragraphs: [
        {
          content: [
            "If you take the Dodge action, you gain the following benefits: until the start of your next turn, any attack roll made against you has Disadvantage if you can see the attacker, and you make Dexterity saving throws with Advantage.",
            "You lose these benefits if you have the Incapacitated condition or if your Speed is 0.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.GRAPPLE]: {
    title: "Grapple",
    description: {
      paragraphs: [
        {
          content: [
            "A creature can grapple another creature. Characters typically grapple by using an Unarmed Strike. Many monsters have special attacks that allow them to quickly grapple prey. However a grapple is initiated, it follows these rules.",
            "<strong>Grapple.</strong> The target must succeed on a Strength or Dexterity saving throw (it chooses which), or it has the Grappled condition. The DC for the saving throw and any escape attempts equals 8 plus your Strength modifier and Proficiency Bonus. This grapple is possible only if the target is no more than one size larger than you and if you have a hand free to grab it.",
            "<strong>Grappled Condition.</strong> Successfully grappling a creature gives it the Grappled condition.",
            "<strong>One Grapple per Hand.</strong> A creature must have a hand free to grapple another creature. Some stat blocks and game effects allow a creature to grapple using a tentacle, a maw, or another body part. Whatever part a grappler uses, it can grapple only one creature at a time with that part, and the grappler can't use that part to target another creature unless it ends the grapple.",
            "<strong>Escaping a Grapple.</strong> A Grappled creature can use its action to make a Strength (Athletics) or Dexterity (Acrobatics) check against the grapple's escape DC, ending the condition on itself on a success. The condition also ends if the grappler has the Incapacitated condition or if the distance between the Grappled target and the grappler exceeds the grapple's range.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.HELP]: {
    title: "Help",
    header:
      "Help another creature's ability check or attack roll, or administer first aid.",
    description: {
      paragraphs: [
        {
          content: [
            "When you take the Help action, you do one of the following.",
            "<strong>Assist an Ability Check.</strong> Choose one of your skill or tool proficiencies and one ally who is near enough for you to assist verbally or physically when they make an ability check. That ally has Advantage on the next ability check they make with the chosen skill or tool. This benefit expires if the ally doesn't use it before the start of your next turn. The DM has final say on whether your assistance is possible.",
            "<strong>Assist an Attack Roll.</strong> You momentarily distract an enemy within 5 feet of you, giving Advantage to the next attack roll by one of your allies against that enemy. This benefit expires at the start of your next turn.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.HIDE]: {
    title: "Hide",
    header: "Make a Dexterity (Stealth) check.",
    description: {
      paragraphs: [
        {
          content: [
            "With the Hide action, you try to conceal yourself. To do so, you must succeed on a DC 15 Dexterity (Stealth) check while you're Heavily Obscured or behind Three-Quarters Cover or Total Cover, and you must be out of any enemy's line of sight; if you can see a creature, you can discern whether it can see you.",
            "On a successful check, you have the Invisible condition. Make note of your check's total, which is the DC for a creature to find you with a Wisdom (Perception) check.",
            "The condition ends on you immediately after any of the following occurs: you make a sound louder than a whisper, an enemy finds you, you make an attack roll, or you cast a spell with a Verbal component.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.IMPROVISE]: {
    title: "Improvise",
    description: {
      paragraphs: [
        {
          content: [
            "Player characters and monsters can also do things not covered by these actions. Many class features and other abilities provide additional action options, and you can improvise other actions. When you describe an action not detailed elsewhere in the rules, the Dungeon Master tells you whether that action is possible and what kind of D20 Test you need to make, if any.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.INFLUENCE]: {
    title: "Influence",
    header:
      "Make a Charisma (Deception, Intimidation, Performance, or Persuasion) or Wisdom (Animal Handling) check to alter a creature's attitude.",
    description: {
      paragraphs: [
        {
          content: [
            "With the Influence action, you urge a monster to do something. Describe or roleplay how you're communicating with the monster. Are you trying to deceive, intimidate, amuse, or gently persuade? The DM then determines whether the monster feels willing, unwilling, or hesitant due to your interaction; this determination establishes whether an ability check is necessary, as explained below.",
            "<strong>Willing.</strong> If your urging aligns with the monster's desires, no ability check is necessary; the monster fulfills your request in a way it prefers.",
            "<strong>Unwilling.</strong> If your urging is repugnant to the monster or counter to its alignment, no ability check is necessary; it doesn't comply.",
            "<strong>Hesitant.</strong> If you urge the monster to do something that it is hesitant to do, you must make an ability check, which is affected by the monster's attitude: Indifferent, Friendly, or Hostile. The Influence Checks table suggests which ability check to make based on how you're interacting with the monster. The DM chooses the check, which has a default DC equal to 15 or the monster's Intelligence score, whichever is higher. On a successful check, the monster does as urged. On a failed check, you must wait 24 hours (or a duration set by the DM) before urging it in the same way again.",
          ],
        },
        {
          title: "Influence Checks",
          content: [
            createDescriptionTable(
              ["Ability Check", "Interaction"],
              [
                [
                  "Charisma (Deception)",
                  "Deceiving a monster that understands you",
                ],
                ["Charisma (Intimidation)", "Intimidating a monster"],
                ["Charisma (Performance)", "Amusing a monster"],
                [
                  "Charisma (Persuasion)",
                  "Persuading a monster that understands you",
                ],
                [
                  "Wisdom (Animal Handling)",
                  "Gently coaxing a Beast or Monstrosity",
                ],
              ],
            ),
          ],
        },
      ],
    },
  },
  [CombatActionsKey.MAGIC]: {
    title: "Magic",
    header: "Cast a spell, use a magic item, or use a magical feature.",
    description: {
      paragraphs: [
        {
          content: [
            "When you take the Magic action, you cast a spell that has a casting time of an action or use a feature or magic item that requires a Magic action to be activated.",
            "If you cast a spell that has a casting time of 1 minute or longer, you must take the Magic action on each turn of that casting, and you must maintain Concentration while you do so. If your Concentration is broken, the spell fails, but you don't expend a spell slot.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.READY]: {
    title: "Ready",
    header: "Prepare to take an action in response to a trigger you define.",
    description: {
      paragraphs: [
        {
          content: [
            "You take the Ready action to wait for a particular circumstance before you act. To do so, you take this action on your turn, which lets you act by taking a Reaction before the start of your next turn.",
            "First, you decide what perceivable circumstance will trigger your Reaction. Then, you choose the action you will take in response to that trigger, or you choose to move up to your Speed in response to it. Examples include “If the cultist steps on the trapdoor, I'll pull the lever that opens it,” and “If the zombie steps next to me, I move away.”",
            "When the trigger occurs, you can either take your Reaction right after the trigger finishes or ignore the trigger.",
            "When you Ready a spell, you cast it as normal (expending any resources used to cast it) but hold its energy, which you release with your Reaction when the trigger occurs. To be readied, a spell must have a casting time of an action, and holding on to the spell's magic requires Concentration, which you can maintain up to the start of your next turn. If your Concentration is broken, the spell dissipates without taking effect.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.SEARCH]: {
    title: "Search",
    header: "Make a Wisdom (Insight, Medicine, Perception, or Survival) check.",
    description: {
      paragraphs: [
        {
          content: [
            "When you take the Search action, you make a Wisdom check to discern something that isn't obvious. The Search table suggests which skills are applicable when you take this action, depending on what you're trying to detect.",
          ],
        },
        {
          title: "Search Checks",
          content: [
            createDescriptionTable(
              ["Skill", "Things to Detect"],
              [
                ["Insight", "Creature's state of mind"],
                ["Medicine", "Creature's ailment or cause of death"],
                ["Perception", "Concealed creature or object"],
                ["Survival", "Tracks or food"],
              ],
            ),
          ],
        },
      ],
    },
  },
  [CombatActionsKey.SHOVE]: {
    title: "Shove",
    description: {
      paragraphs: [
        {
          content: [
            "The target must succeed on a Strength or Dexterity saving throw (it chooses which), or you either push it 5 feet away or cause it to have the Prone condition. The DC for the saving throw equals 8 plus your Strength modifier and Proficiency Bonus. This shove is possible only if the target is no more than one size larger than you.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.STUDY]: {
    title: "Study",
    header:
      "Make an Intelligence (Arcana, History, Investigation, Nature, or Religion) check.",
    description: {
      paragraphs: [
        {
          content: [
            "When you take the Study action, you make an Intelligence check to study your memory, a book, a clue, or another source of knowledge and call to mind an important piece of information about it.",
            "The Areas of Knowledge table suggests which skills are applicable when you take this action, depending on the area of knowledge the Intelligence check is about.",
          ],
        },
        {
          title: "Areas of Knowledge",
          content: [
            createDescriptionTable(
              ["Skill", "Areas"],
              [
                [
                  "Arcana",
                  "Spells, magic items, eldritch symbols, magical traditions, planes of existence, and certain creatures (Aberrations, Constructs, Elementals, Fey, and Monstrosities)",
                ],
                [
                  "History",
                  "Historic events and people, ancient civilizations, wars, and certain creatures (Giants and Humanoids)",
                ],
                ["Investigation", "Traps, ciphers, riddles, and gadgetry"],
                [
                  "Nature",
                  "Terrain, flora, weather, and certain creatures (Beasts, Dragons, Oozes, and Plants)",
                ],
                [
                  "Religion",
                  "Deities, religious hierarchies and rites, holy symbols, cults, and certain creatures (Celestials, Fiends, and Undead)",
                ],
              ],
            ),
          ],
        },
      ],
    },
  },
  [CombatActionsKey.UTILIZE]: {
    title: "Utilize",
    header: "Use a nonmagical object.",
    description: {
      paragraphs: [
        {
          content: [
            "You normally interact with an object while doing something else, such as when you draw a sword as part of the Attack action. When an object requires an action for its use, you take the Utilize action.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.TWO_WEAPON_FIGHTING]: {
    title: "Two-Weapon Fighting",
    description: {
      paragraphs: [
        {
          content: [
            "When you take the Attack action on your turn and attack with a Light weapon, you can make one extra attack as a Bonus Action later on the same turn. That extra attack must be made with a different Light weapon, and you don't add your ability modifier to the extra attack's damage unless that modifier is negative. For example, you can attack with a Shortsword in one hand and a Dagger in the other using the Attack action and a Bonus Action, but you don't add your Strength or Dexterity modifier to the damage roll of the Bonus Action unless that modifier is negative.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.OPPORTUNITY_ATTACK]: {
    title: "Opportunity Attack",
    description: {
      paragraphs: [
        {
          content: [
            "You can make an Opportunity Attack when a creature that you can see leaves your reach using its action, its Bonus Action, its Reaction, or one of its speeds. To make the Opportunity Attack, take a Reaction to make one melee attack with a weapon or an Unarmed Strike against the provoking creature. The attack occurs right before the creature leaves your reach.",
            "<strong>Avoiding Opportunity Attack.</strong> You can avoid provoking an Opportunity Attack by taking the Disengage action. You also don't provoke an Opportunity Attack when you Teleport or when you are moved without using your movement, action, Bonus Action, or Reaction. For example, you don't provoke an Opportunity Attack if an explosion hurls you out of a foe's reach or if you fall past an enemy.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.INTERACT_WITH_OBJECT]: {
    title: "Interact with Object",
    description: {
      paragraphs: [
        {
          content: [
            "You can interact with one object or feature of the environment for free, during either your move or action. For example, you could open a door during your move as you stride toward a foe.",
            "If you want to interact with a second object, you need to take the Utilize action. Some magic items and other special objects always require an action to use, as stated in their descriptions.",
            "The DM might require you to use an action for any of these activities when it needs special care or when it presents an unusual obstacle. For instance, the DM might require you to take the Utilize action to open a stuck door or turn a crank to lower a drawbridge.",
          ],
        },
      ],
    },
  },
};
