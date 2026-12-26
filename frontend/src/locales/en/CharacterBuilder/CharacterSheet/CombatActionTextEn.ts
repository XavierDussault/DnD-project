import CombatActionText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CombatActionText";
import { CombatActionsKey } from "@/pages/dashboard/Characters/utils/enum/combat-actions-keys";

export const CombatActionTextEn: CombatActionText = {
  [CombatActionsKey.ATTACK]: {
    title: "Attack",
    header: "Attack with a weapon or an unarmed strike.",
    description: {
      paragraphs: [
        {
          content: [
            "With this action, you make one melee or ranged attack.",
            "Certain features, such as the Extra Attack feature of the fighter, allow you to make more than one attack with this action.",
            "<strong>Moving between Attacks.</strong> If you take an action that includes more than one weapon attack, you can break up your movement even further by moving between those attacks.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.DASH]: {
    title: "Dash",
    header:
      "For the rest of the turn, gain extra movement equal to your speed.",
    description: {
      paragraphs: [
        {
          content: [
            "When you take the Dash action, you gain extra movement for the current turn. The increase equals your speed, after applying any modifiers. With a speed of 30 feet, for example, you can move up to 60 feet on your turn if you dash.",
            "Any increase or decrease to your speed changes this additional movement by the same amount. If your speed of 30 feet is reduced to 15 feet, for instance, you can move up to 30 feet this turn if you dash.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.DISENGAGE]: {
    title: "Disengage",
    header:
      "Your movement doesn't provoke opportunity attacks for the rest of the turn.",
    description: {
      paragraphs: [
        {
          content: [
            "If you take the Disengage action, your movement doesn't provoke opportunity attacks for the rest of the turn.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.DODGE]: {
    title: "Dodge",
    header:
      "Until the start of your next turn, attack rolls against you have disadvantage, and you make Dexterity saving throws with advantage.",
    description: {
      paragraphs: [
        {
          content: [
            "When you take the Dodge action, you focus entirely on avoiding attacks. Until the start of your next turn, any attack roll made against you has disadvantage if you can see the attacker, and you make Dexterity saving throws with advantage.",
            "You lose this benefit if you are incapacitated or if your speed drops to 0.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.GRAPPLE]: {
    title: "Grapple",
    header:
      "Replace one attack with a Strength (Athletics) check to grab a creature.",
    description: {
      paragraphs: [
        {
          content: [
            "When you want to grab a creature or wrestle with it, you can use the Attack action to make a special melee attack, a grapple. If you're able to make multiple attacks with the Attack action, this attack replaces one of them.",
            "The target of your grapple must be no more than one size larger than you and must be within your reach. Using at least one free hand, you try to seize the target by making a Strength (Athletics) check contested by the target's Strength (Athletics) or Dexterity (Acrobatics) check (the target chooses the ability to use). If you succeed, you subject the target to the grappled condition. You can release the target whenever you like (no action required).",
            "<strong>Escaping a Grapple.</strong> A grappled creature can use its action to escape. To do so, it must succeed on a Strength (Athletics) or Dexterity (Acrobatics) check contested by your Strength (Athletics) check.",
            "<strong>Moving a Grappled Creature.</strong> When you move, you can drag or carry the grappled creature with you, but your speed is halved, unless the creature is two or more sizes smaller than you.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.HELP]: {
    title: "Help",
    header: "Aid another creature in the completion of a task or in an attack.",
    description: {
      paragraphs: [
        {
          content: [
            "You can lend your aid to another creature in the completion of a task. The creature you aid gains advantage on the next ability check it makes to perform the task you are helping with, provided that it makes the check before the start of your next turn.",
            "Alternatively, you can aid a friendly creature in attacking a creature within 5 feet of you. You feint, distract the target, or in some other way team up to make your ally's attack more effective. If your ally attacks the target before your next turn, the first attack roll is made with advantage.",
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
            "When you take the Hide action, you make a Dexterity (Stealth) check in an attempt to hide. Until you are discovered or you stop hiding, that check's total is contested by the Wisdom (Perception) check of any creature that actively searches for signs of your presence, or compared with the passive Wisdom (Perception) score of creatures that aren't searching.",
            "You can't hide from a creature that can see you clearly, and you give away your position if you make noise. If you succeed, you gain the benefits of being an unseen attacker: you have advantage on attack rolls against creatures that can't see you, and you give away your location when the attack hits or misses.",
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
            "Your character can do things not covered by the actions described here, such as breaking down doors, intimidating enemies, sensing weaknesses in magical defenses, or calling for a parley with a foe. The only limits to the actions you can attempt are your imagination and your character's ability scores.",
            "When you describe an action not detailed elsewhere in the rules, the DM tells you whether that action is possible and what kind of roll you need to make, if any, to determine success or failure.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.CAST_A_SPELL]: {
    title: "Cast a Spell",
    header: "Cast a spell with a casting time of 1 action.",
    description: {
      paragraphs: [
        {
          content: [
            "Each spell has a casting time, which specifies whether the caster must use an action, a reaction, minutes, or even hours to cast the spell. Casting a spell is, therefore, not necessarily an action. Most spells do have a casting time of 1 action, so a spellcaster often uses their action in combat to cast such a spell.",
            "If a spell is cast as a bonus action, you can't cast another spell during the same turn, except for a cantrip with a casting time of 1 action.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.READY]: {
    title: "Ready",
    header: "Prepare to act in response to a trigger you define.",
    description: {
      paragraphs: [
        {
          content: [
            "Sometimes you want to get the jump on a foe or wait for a particular circumstance before you act. To do so, you can take the Ready action on your turn, which lets you act using your reaction before the start of your next turn.",
            "First, you decide what perceivable circumstance will trigger your reaction. Then, you choose the action you will take in response to that trigger, or you choose to move up to your speed in response to it. Examples include “If the cultist steps on the trapdoor, I'll pull the lever that opens it,” and “If the goblin steps next to me, I move away.”",
            "When the trigger occurs, you can either take your reaction right after the trigger finishes or ignore the trigger. You can take only one reaction per round.",
            "When you ready a spell, you cast it as normal but hold its energy, which you release with your reaction when the trigger occurs. To be readied, a spell must have a casting time of 1 action, and holding onto the spell's magic requires concentration. If your concentration is broken, the spell dissipates without taking effect.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.SEARCH]: {
    title: "Search",
    header:
      "Make a Wisdom (Perception) or an Intelligence (Investigation) check.",
    description: {
      paragraphs: [
        {
          content: [
            "When you take the Search action, you devote your attention to finding something. Depending on the nature of your search, the DM might have you make a Wisdom (Perception) check or an Intelligence (Investigation) check.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.SHOVE]: {
    title: "Shove",
    header:
      "Replace one attack with a Strength (Athletics) check to knock a creature prone or push it 5 feet away.",
    description: {
      paragraphs: [
        {
          content: [
            "Using the Attack action, you can make a special melee attack to shove a creature, either to knock it prone or push it away from you. If you're able to make multiple attacks with the Attack action, this attack replaces one of them.",
            "The target must be no more than one size larger than you and must be within your reach. Instead of making an attack roll, you make a Strength (Athletics) check contested by the target's Strength (Athletics) or Dexterity (Acrobatics) check (the target chooses the ability to use). If you win the contest, you either knock the target prone or push it 5 feet away from you.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.USE_AN_OBJECT]: {
    title: "Use an Object",
    header:
      "Use an object that requires your action, or a second object on your turn.",
    description: {
      paragraphs: [
        {
          content: [
            "You normally interact with an object while doing something else, such as when you draw a sword as part of an attack. When an object requires your action for its use, you take the Use an Object action. This action is also useful when you want to interact with more than one object on your turn.",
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
            "When you take the Attack action and attack with a light melee weapon that you're holding in one hand, you can use a bonus action to attack with a different light melee weapon that you're holding in the other hand. You don't add your ability modifier to the damage of the bonus attack, unless that modifier is negative.",
            "If either weapon has the thrown property, you can throw the weapon, instead of making a melee attack with it.",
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
            "You can make an opportunity attack when a hostile creature that you can see moves out of your reach. To make the opportunity attack, you use your reaction to make one melee attack against the provoking creature. The attack occurs right before the creature leaves your reach.",
            "<strong>Avoiding Opportunity Attacks.</strong> You can avoid provoking an opportunity attack by taking the Disengage action. You also don't provoke an opportunity attack when you teleport or when someone or something moves you without using your movement, action, or reaction. For example, you don't provoke an opportunity attack if an explosion hurls you out of a foe's reach or if gravity causes you to fall past an enemy.",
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
            "You can interact with one object or feature of the environment for free, during either your move or your action. For example, you could open a door during your move as you stride toward a foe, or you could draw your weapon as part of the same action you use to attack.",
            "If you want to interact with a second object, you need to use your action. Some magic items and other special objects always require an action to use, as stated in their descriptions.",
            "The DM might require you to use an action for any of these activities when it needs special care or when it presents an unusual obstacle. For instance, the DM could reasonably expect you to use an action to open a stuck door or turn a crank to lower a drawbridge.",
          ],
        },
      ],
    },
  },
};
