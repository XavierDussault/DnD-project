import { TOOLS_2014 } from "~dtos/constants/equipment/tool";
import { WEAPON_GROUPS } from "~dtos/constants/equipment/weapon-group";
import { AbilityScores, Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { ClassName } from "~dtos/enums/class-name";
import { DamageType } from "~dtos/enums/damage-type";
import { FeatName } from "~dtos/enums/feat-name";
import { CHOOSABLE_LANGUAGES } from "~dtos/enums/languages/languages";
import { SkillName } from "~dtos/enums/skill-name";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { Feat } from "~dtos/types/feats.type";
import { createUnorderedListDescription } from "~dtos/utils/descriptionsUtils";
import {
  filterPreciseLevelsSpells,
  filterSpellClass,
} from "~dtos/utils/spellsUtils";
import { SKILLS } from "./skills";
import { ALL_SPELLS } from "./spells/spell";
import { mapManeuver } from "./subClasses/Fighter/fighterHelper";

 function getBaseAbilityScore(
  ability: Ability,
  abilityScores?: AbilityScores,
): number {
  if (!abilityScores) {
    return 0;
  }
  const { baseScore, bonus, overrideScore, scoreModifier } =
    abilityScores[ability];
  if (overrideScore) {
    return Math.min(overrideScore + bonus, 30);
  }
  return Math.min(
    baseScore ? Math.max(baseScore + bonus + (scoreModifier ?? 0), 1) : 0,
    30,
  );
}

const meetAbilityScoreMinimum = (character: Character, ability: Ability) =>
  getBaseAbilityScore(ability, character.abilityScores) >= 13;

const meetRitualCasterMinimum = (character: Character) =>
  meetAbilityScoreMinimum(character, Ability.INTELLIGENCE) ||
  meetAbilityScoreMinimum(character, Ability.WISDOM);

const canCastSpellPrerequiite = {
  en: "The ability to cast at least one spell",
  fr: "La capacité à lancer au moins un sort",
  condition: (character: Character) => character.spells.length > 0,
};

const ACTOR: Feat = {
  name: FeatName.ACTOR,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  abilityIncrease: [{ abilities: [Ability.CHARISMA], score: 1 }],
  skillAdvantage: [
    {
      name: SkillName.DECEPTION,
      en: "when trying to pass yourself off as a different person",
      fr: "lorsque vous tentez de vous faire passer pour quelqu'un d'autre",
    },
    {
      name: SkillName.PERFORMANCE,
      en: "when trying to pass yourself off as a different person",
      fr: "lorsque vous tentez de vous faire passer pour quelqu'un d'autre",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Skilled at mimicry and dramatics, you gain the following benefits:",
          createUnorderedListDescription([
            "Increase your Charisma score by 1, to a maximum of 20.",
            "You have an advantage on Charisma (Deception) and Charisma (Performance) checks when trying to pass yourself off as a different person.",
            "You can mimic the speech of another person or the sounds made by other creatures. You must have heard the person speaking, or heard the creature make the sound, for at least 1 minute. A successful Wisdom (Insight) check contested by your Charisma (Deception) check allows a listener to determine that the effect is faked.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Doué pour les imitations et la comédie, vous bénéficiez des avantages suivants.",
          createUnorderedListDescription([
            "Augmente votre valeur de Charisme de 1, jusqu'à un maximum de 20.",
            "Vous êtes avantagé lors des tests de Charisme (Tromperie) et de Charisme (Performance) quand vous tentez de vous faire passer pour quelqu'un d'autre.",
            "Vous pouvez imiter la façon de parler d'une personne ou les sons produits par d'autres créatures. Vous devez avoir entendu cette personne parler ou les sons produits par la créature pendant 1 minute au moins. La réussite d'un test de Sagesse (Intuition) opposé à votre test de Charisme (Tromperie) permet à un auditeur de détecter la supercherie.",
          ]),
        ],
      },
    ],
  },
};

// TODO initiative +5
const ALERT: Feat = {
  name: FeatName.ALERT,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Always on the lookout for danger, you gain the following benefits:",
          createUnorderedListDescription([
            "You can't be surprised while you are conscious.",
            "You gain a +5 bonus to initiative.",
            "Other creatures don't gain advantage on attack rolls against you as a result of being unseen by you.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Toujours à l'affût du danger, vous bénéficiez des avantages suivants :",
          createUnorderedListDescription([
            "Vous ne pouvez pas être surpris lorsque vous êtes conscient.",
            "Vous obtenez un bonus de +5 à l'initiative.",
            "Les autres créatures ne bénéficient pas d'avantage lors des jets d'attaque contre vous parce qu'elles ne sont pas vues par vous.",
          ]),
        ],
      },
    ],
  },
};

const ATHLETE: Feat = {
  name: FeatName.ATHLETE,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  options: [
    {
      isInfinite: true,
      section: "species",
      type: "abilityScores",
      options: [Ability.STRENGTH, Ability.DEXTERITY].map((ability) => ({
        text: ability,
        value: ability,
      })),
      upgrades: { times: 1 },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have undergone extensive physical training to gain the following benefits:",
          createUnorderedListDescription([
            "Increase your Strength or Dexterity score by 1, to a maximum of 20.",
            "When you are prone, standing up uses only 5 feet of your movement.",
            "Climbing doesn't cost you extra movement.",
            "You can make a running long jump or a running high jump after moving only 5 feet on foot, rather than 10 feet.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez suivi un entraînement physique intensif pour bénéficier des avantages suivants :",
          createUnorderedListDescription([
            "Augmente votre score de Force ou de Dextérité de 1, jusqu'à un maximum de 20.",
            "Lorsque vous êtes allongé, vous lever n'utilise que 5 pieds de votre mouvement.",
            "Escalader ne vous coûte pas de mouvement supplémentaire.",
            "Vous pouvez effectuer un saut en longueur ou un saut en hauteur en courant après avoir parcouru seulement 5 pieds à pied, plutôt que 10 pieds.",
          ]),
        ],
      },
    ],
  },
};

const CHARGER: Feat = {
  name: FeatName.CHARGER,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you use your action to Dash, you can use a bonus action to make one melee weapon attack or to shove a creature. If you move at least 10 feet in a straight line immediately before taking this bonus action, you either gain a +5 bonus to the attack’s damage roll (if you chose to make a melee attack and hit) or push the target up to 10 feet away from you (if you chose to shove and you succeed).",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous utilisez votre action pour vous précipiter, vous pouvez utiliser une action bonus pour effectuer une attaque au corps à corps ou pour pousser une créature. Si vous vous déplacez d'au moins 10 pieds en ligne droite juste avant d'effectuer cette action bonus, vous gagnez soit un bonus de +5 aux dégâts de l'attaque (si vous choisissez d'effectuer une attaque au corps à corps et de toucher), soit vous repoussez la cible jusqu'à 10 pieds de vous (si vous choisissez de pousser et que vous réussissez).",
        ],
      },
    ],
  },
};

const CROSSBOW_EXPERT: Feat = {
  name: FeatName.CROSSBOW_EXPERT,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Thanks to extensive practice with the crossbow, you gain the following benefits:",
          createUnorderedListDescription([
            "You ignore the loading quality of crossbows with which you are proficient.",
            "Being within 5 feet of a hostile creature doesn’t impose disadvantage on your ranged attack rolls.",
            "When you use the Attack action and attack with a one handed weapon, you can use a bonus action to attack with a hand crossbow you are holding.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Votre entraînement intensif au maniement des arbalètes vous confère les avantages suivants:",
          createUnorderedListDescription([
            "Vous ignorez la qualité de chargement des arbalètes que vous maîtrisez.",
            "Être à moins de 5 pieds d'une créature hostile n'impose pas de désavantage sur vos jets d'attaque à distance.",
            "Lorsque vous utilisez l'action Attaquer et attaquez avec une arme à une main, vous pouvez utiliser une action bonus pour attaquer avec une arbalète à main que vous tenez.",
          ]),
        ],
      },
    ],
  },
};

const DEFENSIVE_DUELIST: Feat = {
  name: FeatName.DEFENSIVE_DUELIST,
  prerequesite: {
    en: "Dexterity 13 or higher",
    fr: "13 ou plus en Dextérité",
    condition: (character) =>
      meetAbilityScoreMinimum(character, Ability.DEXTERITY),
  },
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you are wielding a finesse weapon with which you are proficient and another creature hits you with a melee attack, you can use your reaction to add your proficiency bonus to your AC for that attack, potentially causing the attack to miss you.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous maniez une arme de finesse avec laquelle vous êtes compétent et qu'une autre créature vous frappe avec une attaque de mêlée, vous pouvez utiliser votre réaction pour ajouter votre bonus de maîtrise à votre CA pour cette attaque, ce qui peut potentiellement faire en sorte que l'attaque vous rate.",
        ],
      },
    ],
  },
};

const DUAL_WIELDER: Feat = {
  name: FeatName.DUAL_WIELDER,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You master fighting with two weapons, gaining the following benefits:",
          createUnorderedListDescription([
            "You gain a +1 bonus to AC while you are wielding a separate melee weapon in each hand.",
            "You can use two-weapon fighting even when the one-handed melee weapons you are wielding aren't light.",
            "You can draw or stow two one-handed weapons when you would normally be able to draw or stow only one.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous maîtrisez le combat avec deux armes et bénéficiez des avantages suivants :",
          createUnorderedListDescription([
            "Vous obtenez un bonus de +1 à la CA lorsque vous utilisez une arme de mêlée distincte dans chaque main.",
            "Vous pouvez utiliser le combat à deux armes même lorsque les armes de mêlée à une main que vous utilisez ne sont pas légères.",
            "Vous pouvez dégainer ou ranger deux armes à une main alors que vous ne pourriez normalement en dégainer ou en ranger qu'une seule.",
          ]),
        ],
      },
    ],
  },
};

const DUNGEON_DELVER: Feat = {
  name: FeatName.DUNGEON_DELVER,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  skillAdvantage: [
    {
      name: SkillName.PERCEPTION,
      en: "checks made to detect the presence of secret doors",
      fr: "pour détecter la présence de portes secrètes",
    },
    {
      name: SkillName.INVESTIGATION,
      en: "checks made to detect the presence of secret doors",
      fr: "pour détecter la présence de portes secrètes",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Alert to the hidden traps and secret doors found in many dungeons, you gain the following benefits:",
          createUnorderedListDescription([
            "You have advantage on Wisdom (Perception) and Intelligence (Investigation) checks made to detect the presence of secret doors.",
            "You have advantage on saving throws made to avoid or resist traps.",
            "You have resistance to the damage dealt by traps.",
            "Travelling at a fast pace doesn't impose the normal -5 penalty on your passive Wisdom (Perception) score.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Toujours à l'affût des pièges dissimulés et des portes secrètes dont sont truffés les donjons, vous bénéficiez des avantages suivants:",
          createUnorderedListDescription([
            "Vous avez un avantage sur les tests de Sagesse (Perception) et d'Intelligence (Investigation) effectués pour détecter la présence de portes secrètes.",
            "Vous avez un avantage sur les jets de sauvegarde effectués pour éviter ou résister aux pièges.",
            "Vous avez une résistance aux dégâts infligés par les pièges.",
            "Voyager à un rythme rapide n'impose pas la pénalité normale de -5 sur votre score passif de Sagesse (Perception).",
          ]),
        ],
      },
    ],
  },
};

const DURABLE: Feat = {
  name: FeatName.DURABLE,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  abilityIncrease: [
    {
      abilities: [Ability.CONSTITUTION],
      score: 1,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Hardy and resilient, you gain the following benefits:",
          createUnorderedListDescription([
            "Increase your Constitution score by 1, to a maximum of 20.",
            "When you roll a Hit Die to regain hit points, the minimum number of hit points you regain from the roll equals twice your Constitution modifier (minimum of 2).",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Robuste et résilient, vous bénéficiez des avantages suivants:",
          createUnorderedListDescription([
            "Augmente votre score de Constitution de 1, jusqu'à un maximum de 20.",
            "Lorsque vous lancez un dé de vie pour regagner des points de vie, le nombre minimum de points de vie que vous récupérez grâce au jet est égal au double de votre modificateur de Constitution (minimum de 2).",
          ]),
        ],
      },
    ],
  },
};

const ELEMENTAL_ADEPT: Feat = {
  name: FeatName.ELEMENTAL_ADEPT,
  options: [
    {
      isInfinite: false,
      section: "species",
      type: "damageType",
      options: [
        DamageType.ACID,
        DamageType.COLD,
        DamageType.FIRE,
        DamageType.LIGHTNING,
        DamageType.THUNDER,
      ].map((damage) => ({ text: damage, value: damage })),
      upgrades: { times: 1 },
    },
  ],
  prerequesite: canCastSpellPrerequiite,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          createUnorderedListDescription([
            "When you gain this feat, choose one of the following damage types: acid, cold, fire, lightning, or thunder.",
            "Spells you cast ignore resistance to damage of the chosen type. In addition, when you roll damage for a spell you cast that deals damage of that type, you can treat any 1 on a damage die as a 2.",
            "You can select this feat multiple times. Each time you do so, you must choose a different damage type.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          createUnorderedListDescription([
            "Lorsque vous obtenez cet exploit, choisissez l'un des types de dégâts suivants : acide, froid, feu, foudre ou tonnerre.",
            "Les sorts que vous lancez ignorent la résistance aux dégâts du type choisi. De plus, lorsque vous lancez un sort infligeant des dégâts de ce type, vous pouvez considérer tout 1 sur un dé de dégâts comme un 2.",
            "Vous pouvez sélectionner cet exploit plusieurs fois. À chaque fois, vous devez choisir un type de dégâts différent.",
          ]),
        ],
      },
    ],
  },
};

const GRAPPLER: Feat = {
  name: FeatName.GRAPPLER,
  prerequesite: {
    en: "Strength 13 or higher",
    fr: "13 ou plus en Force",
    condition: (character) =>
      meetAbilityScoreMinimum(character, Ability.STRENGTH),
  },
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You've developed the skills necessary to hold your own in close-quarters grappling. You gain the following benefits:",
          createUnorderedListDescription([
            "You have advantage on attack rolls against a creature you are grappling.",
            "You can use your action to try to pin a creature grappled by you. To do so, make another grapple check. If you succeed, you and the creature are both restrained until the grapple ends.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez développé les compétences nécessaires pour vous défendre en combat rapproché. Vous bénéficiez des avantages suivants :",
          createUnorderedListDescription([
            "Vous avez un avantage sur les jets d'attaque contre une créature que vous agrippez.",
            "Vous pouvez utiliser votre action pour tenter d'immobiliser une créature que vous agrippez. Pour ce faire, effectuez un autre test de lutte. En cas de réussite, vous et la créature êtes immobilisés jusqu'à la fin de la lutte.",
          ]),
        ],
      },
    ],
  },
};

const GREAT_WEAPON_MASTER: Feat = {
  name: FeatName.GREAT_WEAPON_MASTER,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You've learned to put the weight of a weapon to your advantage, letting its momentum empower your strikes. You gain the following benefits:",
          createUnorderedListDescription([
            "On your turn, when you score a critical hit with a melee weapon or reduce a creature to 0 hit points with one, you can make one melee weapon attack as a bonus action.",
            "Before you make a melee attack with a heavy weapon that you are proficient with, you can choose to take a -5 penalty to the attack roll. If the attack hits, you add +10 to the attack's damage.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez appris à exploiter le poids d'une arme, en laissant son élan renforcer vos frappes. Vous bénéficiez des avantages suivants :",
          createUnorderedListDescription([
            "À votre tour, lorsque vous réussissez un coup critique avec une arme de mêlée ou réduisez une créature à 0 point de vie avec une arme de mêlée, vous pouvez effectuer une attaque avec une arme de mêlée en tant qu'action bonus.",
            "Avant d'effectuer une attaque au corps à corps avec une arme lourde que vous maîtrisez, vous pouvez choisir de subir un malus de -5 à votre jet d'attaque. Si l'attaque touche, vous ajoutez +10 aux dégâts de l'attaque.",
          ]),
        ],
      },
    ],
  },
};

const HEALER: Feat = {
  name: FeatName.HEALER,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You are an able physician, allowing you to mend wounds quickly and get your allies back in the fight. You gain the following benefits:",
          createUnorderedListDescription([
            "When you use a healer's kit to stabilize a dying creature, that creature also regains 1 hit point.",
            "As an action, you can spend one use of a healer's kit to tend to a creature and restore 1d6 + 4 hit points to it, plus additional hit points equal to the creature's maximum number of Hit Dice. The creature can't regain hit points from this feat again until it finishes a short or long rest.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous êtes un médecin compétent, ce qui vous permet de soigner rapidement les blessures et de remettre vos alliés au combat. Vous bénéficiez des avantages suivants :",
          createUnorderedListDescription([
            "Lorsque vous utilisez un kit de guérisseur pour stabiliser une créature mourante, cette créature récupère également 1 point de vie.",
            "Comme action, vous pouvez dépenser une utilisation de votre trousse de soin pour soigner une créature et lui rendre 1d6 + 4 points de vie, plus un nombre de points de vie supplémentaire égal à son nombre maximal de dés de vie. La créature ne peut pas récupérer de points de vie grâce à ce don avant d'avoir terminé un court repos  ou long.",
          ]),
        ],
      },
    ],
  },
};

const HEAVILY_ARMORED: Feat = {
  name: FeatName.HEAVILY_ARMORED,
  prerequesite: {
    en: "Proficiency with medium armor",
    fr: "Maîtrise des armures moyennes",
    condition: (character) =>
      character.proficiencies.armor.includes(ArmorType.MEDIUM),
  },
  armor: [ArmorType.HEAVY],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  abilityIncrease: [
    {
      abilities: [Ability.STRENGTH],
      score: 1,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have trained to master the use of heavy armor, gaining the following benefits:",
          createUnorderedListDescription([
            "Increase your Strength score by 1, to a maximum of 20.",
            "You gain proficiency with heavy armor.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous vous êtes entraîné à maîtriser l'utilisation d'une armure lourde, obtenant les avantages suivants :",
          createUnorderedListDescription([
            "Augmente votre score de Force de 1, jusqu'à un maximum de 20.",
            "Vous gagnez en compétence avec les armures lourdes.",
          ]),
        ],
      },
    ],
  },
};

const HEAVY_ARMOR_MASTER: Feat = {
  name: FeatName.HEAVY_ARMOR_MASTER,
  prerequesite: {
    en: "Proficiency with heavy armor",
    fr: "Maîtrise des armures lourdes",
    condition: (character) =>
      character.proficiencies.armor.includes(ArmorType.HEAVY),
  },
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  abilityIncrease: [
    {
      abilities: [Ability.STRENGTH],
      score: 1,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can use your armor to deflect strikes that would kill others. You gain the following benefits:",
          createUnorderedListDescription([
            "Increase your Strength score by 1, to a maximum of 20.",
            "While you are wearing heavy armor, bludgeoning, piercing, and slashing damage that you take from nonmagical attacks is reduced by 3.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez utiliser votre armure pour dévier les attaques mortelles. Vous bénéficiez des avantages suivants :",
          createUnorderedListDescription([
            "Augmente votre score de Force de 1, jusqu'à un maximum de 20.",
            "Lorsque vous portez une armure lourde, les dégâts contondants, perforants et tranchants que vous subissez lors d'attaques non magiques sont réduits de 3.",
          ]),
        ],
      },
    ],
  },
};

const INSPIRING_LEADER: Feat = {
  name: FeatName.INSPIRING_LEADER,
  prerequesite: {
    en: "Charisma 13 or higher",
    fr: "13 ou plus en Charisme",
    condition: (character) =>
      meetAbilityScoreMinimum(character, Ability.CHARISMA),
  },
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can spend 10 minutes inspiring your companions, shoring up their resolve to fight. When you do so, choose up to six friendly creatures (which can include yourself) within 30 feet of you who can see or hear you and who can understand you. Each creature can gain temporary hit points equal to your level + your Charisma modifier. A creature can't gain temporary hit points from this feat again until it has finished a short or long rest.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez consacrer 10 minutes à inspirer vos compagnons et à renforcer leur détermination au combat. Ce faisant, choisissez jusqu'à six créatures alliées (vous y compris) dans un rayon de 30pieds autour de vous, qui peuvent vous voir, vous entendre et vous comprendre. Chaque créature peut gagner un nombre de points de vie temporaires égal à votre niveau + votre modificateur de Charisme. Une créature ne peut pas gagner de points de vie temporaires grâce à ce don avant d'avoir terminé un court repos  ou long.",
        ],
      },
    ],
  },
};

const KEEN_MIND: Feat = {
  name: FeatName.KEEN_MIND,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  abilityIncrease: [
    {
      abilities: [Ability.INTELLIGENCE],
      score: 1,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have a mind that can track time, direction, and detail with uncanny precision. You gain the following benefits.",
          createUnorderedListDescription([
            "Increase your Intelligence score by 1, to a maximum of 20.",
            "You always know which way is north.",
            "You always know the number of hours left before the next sunrise or sunset.",
            "You can accurately recall anything you have seen or heard within the past month.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Votre esprit est capable de suivre le temps, la direction et les détails avec une précision étonnante. Vous bénéficiez des avantages suivants :",
          createUnorderedListDescription([
            "Augmente votre score d'intelligence de 1, jusqu'à un maximum de 20.",
            "Vous savez toujours où se trouve le nord.",
            "Vous connaissez toujours le nombre d'heures restantes avant le prochain lever ou coucher de soleil.",
            "Vous pouvez vous souvenir avec précision de tout ce que vous avez vu ou entendu au cours du mois dernier.",
          ]),
        ],
      },
    ],
  },
};

const LIGHTLY_ARMORED: Feat = {
  name: FeatName.LIGHTLY_ARMORED,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  armor: [ArmorType.LIGHT],
  options: [
    {
      isInfinite: true,
      section: "species",
      type: "abilityScores",
      options: [Ability.STRENGTH, Ability.DEXTERITY].map((ability) => ({
        text: ability,
        value: ability,
      })),
      upgrades: { times: 1 },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have trained to master the use of light armor, gaining the following benefits.",
          createUnorderedListDescription([
            "Increase your Strength or Dexterity score by 1, to a maximum of 20.",
            "You gain proficiency with light armor.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous vous êtes entraîné à maîtriser l'utilisation d'une armure légère, obtenant les avantages suivants.",
          createUnorderedListDescription([
            "Augmente votre score de Force ou de Dextérité de 1, jusqu'à un maximum de 20.",
            "Vous gagnez en compétence avec les armures légères.",
          ]),
        ],
      },
    ],
  },
};

const LINGUIST: Feat = {
  name: FeatName.LINGUIST,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  options: [
    {
      isInfinite: false,
      section: "species",
      type: "languages",
      options: CHOOSABLE_LANGUAGES.map((language) => ({
        text: language.name,
        value: language.name,
      })),
      upgrades: { times: 3 },
    },
  ],
  abilityIncrease: [
    {
      abilities: [Ability.INTELLIGENCE],
      score: 1,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have studied languages and codes, gaining the following benefits:",
          createUnorderedListDescription([
            "Increase your Intelligence score by 1, to a maximum of 20.",
            "You learn three languages of your choice.",
            "You can ably create written ciphers. Others can't decipher a code you create unless you teach them, they succeed on an Intelligence check (DC equal to your Intelligence score + your proficiency bonus), or they use magic to decipher it.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez étudié les langues et les codes, ce qui vous a valu les avantages suivants :",
          createUnorderedListDescription([
            "Augmente votre score d'intelligence de 1, jusqu'à un maximum de 20.",
            "Vous apprenez trois langues de votre choix.",
            "Vous pouvez créer des codes écrits avec brio. Les autres ne peuvent déchiffrer un code que vous créez que si vous le leur apprenez, s'ils réussissent un test d'Intelligence (DC égal à votre score d'Intelligence + votre bonus de maîtrise) ou s'ils utilisent la magie pour le déchiffrer.",
          ]),
        ],
      },
    ],
  },
};

const LUCKY: Feat = {
  name: FeatName.LUCKY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  uses: { amount: 3, recharge: SlotRecharge.LONG_REST, rechargeAmount: "all" },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have inexplicable luck that seems to kick in at just the right moment.",
          "You have 3 luck points. Whenever you make an attack roll, an ability check, or a saving throw, you can spend one luck point to roll an additional d20. You can choose to spend one of your luck points after you roll the die, but before the outcome is determined. You choose which of the d20s is used for the attack roll, ability check, or saving throw.",
          "You can also spend one luck point when an attack roll is made against you. Roll a d20 and then choose whether the attack uses the attacker's roll or yours.",
          "If more than one creature spends a luck point to influence the outcome of a roll, the points cancel each other out; no additional dice are rolled.",
          "You regain your expended luck points when you finish a long rest.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez une chance inexplicable qui semble survenir au bon moment.",
          "Vous disposez de 3 points de chance. À chaque jet d'attaque, de caractéristique ou de sauvegarde, vous pouvez dépenser un point de chance pour lancer un d20 supplémentaire. Vous pouvez choisir de dépenser un de vos points de chance après avoir lancé le dé, mais avant que le résultat ne soit déterminé. Vous choisissez lequel des d20 utiliser pour le jet d'attaque, le test de caractéristique ou le jet de sauvegarde.",
          "Vous pouvez également dépenser un point de chance lors d'un jet d'attaque contre vous. Lancez un d20, puis choisissez si l'attaque utilise le jet de l'attaquant ou le vôtre.",
          "Si plusieurs créatures dépensent un point de chance pour influencer le résultat d'un jet, les points s'annulent ; aucun dé supplémentaire n'est lancé.",
          "Vous récupérez vos points de chance dépensés lorsque vous terminez un long repos.",
        ],
      },
    ],
  },
};

const MAGE_SLAYER: Feat = {
  name: FeatName.MAGE_SLAYER,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have practiced techniques in melee combat against spellcasters, gaining the following benefits.",
          createUnorderedListDescription([
            "When a creature within 5 feet of you casts a spell, you can use your reaction to make a melee weapon attack against that creature.",
            "When you damage a creature that is concentrating on a spell, that creature has disadvantage on the saving throw it makes to maintain its concentration.",
            "You have advantage on saving throws against spells cast by creatures within 5 feet of you.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez pratiqué des techniques de combat au corps à corps contre des lanceurs de sorts, obtenant les avantages suivants:",
          createUnorderedListDescription([
            "Lorsqu'une créature à moins de 5 pieds de vous lance un sort, vous pouvez utiliser votre réaction pour effectuer une attaque d'arme de mêlée contre cette créature.",
            "Lorsque vous blessez une créature qui se concentre sur un sort, cette créature subit un désavantage sur le jet de sauvegarde qu'elle effectue pour maintenir sa concentration.",
            "Vous avez un avantage aux jets de sauvegarde contre les sorts lancés par des créatures situées à moins de 5 pieds de vous.",
          ]),
        ],
      },
    ],
  },
};

const MAGIC_INITIATE_BARD: Feat = {
  name: FeatName.MAGIC_INITIATE_BARD,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  options: [
    {
      section: "species",
      type: "spell",
      isInfinite: false,
      options: ALL_SPELLS.filter(
        (spell) =>
          filterPreciseLevelsSpells(spell, [0]) &&
          filterSpellClass(spell, ClassName.BARD),
      ).map((spell) => ({
        text: spell.name,
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
      upgrades: {
        times: 2,
      },
    },
    {
      section: "species",
      type: "spell",
      isInfinite: false,
      options: ALL_SPELLS.filter(
        (spell) =>
          filterPreciseLevelsSpells(spell, [1]) &&
          filterSpellClass(spell, ClassName.BARD),
      ).map((spell) => ({
        text: spell.name,
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
      upgrades: {
        times: 1,
      },
      uses: {
        amount: 1,
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You gain the following benefits:",
          createUnorderedListDescription([
            "You learn two cantrips of your choice from that class's spell list.",
            "In addition, choose one 1st-level spell to learn from that same list. Using this feat, you can cast the spell once at its lowest level, and you must finish a long rest before you can cast it in this way again.",
            "Charisma is your spellcasting ability for these spells.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous obtenez les avantages suivants:",
          createUnorderedListDescription([
            "Vous apprendrez deux tours de magie de votre choix parmi la liste de sorts de cette classe.",
            "De plus, choisissez un sort de niveau 1 à apprendre dans cette même liste. Grâce à ce don, vous pouvez lancer le sort une fois à son niveau le plus bas, et vous devez terminer un long repos avant de pouvoir le lancer à nouveau de cette manière.",
            "Le Charisme est votre capacité à lancer ces sorts.",
          ]),
        ],
      },
    ],
  },
};

const MAGIC_INITIATE_CLERIC: Feat = {
  name: FeatName.MAGIC_INITIATE_CLERIC,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  options: [
    {
      section: "species",
      type: "spell",
      isInfinite: false,
      options: ALL_SPELLS.filter(
        (spell) =>
          filterPreciseLevelsSpells(spell, [0]) &&
          filterSpellClass(spell, ClassName.CLERIC),
      ).map((spell) => ({
        text: spell.name,
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
      upgrades: {
        times: 2,
      },
    },
    {
      section: "species",
      type: "spell",
      isInfinite: false,
      options: ALL_SPELLS.filter(
        (spell) =>
          filterPreciseLevelsSpells(spell, [1]) &&
          filterSpellClass(spell, ClassName.CLERIC),
      ).map((spell) => ({
        text: spell.name,
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
      upgrades: {
        times: 1,
      },
      uses: {
        amount: 1,
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You gain the following benefits:",
          createUnorderedListDescription([
            "You learn two cantrips of your choice from that class's spell list.",
            "In addition, choose one 1st-level spell to learn from that same list. Using this feat, you can cast the spell once at its lowest level, and you must finish a long rest before you can cast it in this way again.",
            "Wisdom is your spellcasting ability for these spells.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous obtenez les avantages suivants:",
          createUnorderedListDescription([
            "Vous apprendrez deux tours de magie de votre choix parmi la liste de sorts de cette classe.",
            "De plus, choisissez un sort de niveau 1 à apprendre dans cette même liste. Grâce à ce don, vous pouvez lancer le sort une fois à son niveau le plus bas, et vous devez terminer un long repos avant de pouvoir le lancer à nouveau de cette manière.",
            "La Sagesse est votre capacité à lancer ces sorts.",
          ]),
        ],
      },
    ],
  },
};

const MAGIC_INITIATE_DRUID: Feat = {
  name: FeatName.MAGIC_INITIATE_DRUID,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  options: [
    {
      section: "species",
      type: "spell",
      isInfinite: false,
      options: ALL_SPELLS.filter(
        (spell) =>
          filterPreciseLevelsSpells(spell, [0]) &&
          filterSpellClass(spell, ClassName.DRUID),
      ).map((spell) => ({
        text: spell.name,
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
      upgrades: {
        times: 2,
      },
    },
    {
      section: "species",
      type: "spell",
      isInfinite: false,
      options: ALL_SPELLS.filter(
        (spell) =>
          filterPreciseLevelsSpells(spell, [1]) &&
          filterSpellClass(spell, ClassName.DRUID),
      ).map((spell) => ({
        text: spell.name,
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
      upgrades: {
        times: 1,
      },
      uses: {
        amount: 1,
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You gain the following benefits:",
          createUnorderedListDescription([
            "You learn two cantrips of your choice from that class's spell list.",
            "In addition, choose one 1st-level spell to learn from that same list. Using this feat, you can cast the spell once at its lowest level, and you must finish a long rest before you can cast it in this way again.",
            "Wisdom is your spellcasting ability for these spells.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous obtenez les avantages suivants:",
          createUnorderedListDescription([
            "Vous apprendrez deux tours de magie de votre choix parmi la liste de sorts de cette classe.",
            "De plus, choisissez un sort de niveau 1 à apprendre dans cette même liste. Grâce à ce don, vous pouvez lancer le sort une fois à son niveau le plus bas, et vous devez terminer un long repos avant de pouvoir le lancer à nouveau de cette manière.",
            "La Sagesse est votre capacité à lancer ces sorts.",
          ]),
        ],
      },
    ],
  },
};

const MAGIC_INITIATE_SORCERER: Feat = {
  name: FeatName.MAGIC_INITIATE_SORCERER,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  options: [
    {
      section: "species",
      type: "spell",
      isInfinite: false,
      options: ALL_SPELLS.filter(
        (spell) =>
          filterPreciseLevelsSpells(spell, [0]) &&
          filterSpellClass(spell, ClassName.SORCERER),
      ).map((spell) => ({
        text: spell.name,
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
      upgrades: {
        times: 2,
      },
    },
    {
      section: "species",
      type: "spell",
      isInfinite: false,
      options: ALL_SPELLS.filter(
        (spell) =>
          filterPreciseLevelsSpells(spell, [1]) &&
          filterSpellClass(spell, ClassName.SORCERER),
      ).map((spell) => ({
        text: spell.name,
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
      upgrades: {
        times: 1,
      },
      uses: {
        amount: 1,
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You gain the following benefits:",
          createUnorderedListDescription([
            "You learn two cantrips of your choice from that class's spell list.",
            "In addition, choose one 1st-level spell to learn from that same list. Using this feat, you can cast the spell once at its lowest level, and you must finish a long rest before you can cast it in this way again.",
            "Charisma is your spellcasting ability for these spells.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous obtenez les avantages suivants:",
          createUnorderedListDescription([
            "Vous apprendrez deux tours de magie de votre choix parmi la liste de sorts de cette classe.",
            "De plus, choisissez un sort de niveau 1 à apprendre dans cette même liste. Grâce à ce don, vous pouvez lancer le sort une fois à son niveau le plus bas, et vous devez terminer un long repos avant de pouvoir le lancer à nouveau de cette manière.",
            "Le Charisme est votre capacité à lancer ces sorts.",
          ]),
        ],
      },
    ],
  },
};

const MAGIC_INITIATE_WARLOCK: Feat = {
  name: FeatName.MAGIC_INITIATE_WARLOCK,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  options: [
    {
      section: "species",
      type: "spell",
      isInfinite: false,
      options: ALL_SPELLS.filter(
        (spell) =>
          filterPreciseLevelsSpells(spell, [0]) &&
          filterSpellClass(spell, ClassName.WARLOCK),
      ).map((spell) => ({
        text: spell.name,
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
      upgrades: {
        times: 2,
      },
    },
    {
      section: "species",
      type: "spell",
      isInfinite: false,
      options: ALL_SPELLS.filter(
        (spell) =>
          filterPreciseLevelsSpells(spell, [1]) &&
          filterSpellClass(spell, ClassName.WARLOCK),
      ).map((spell) => ({
        text: spell.name,
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
      upgrades: {
        times: 1,
      },
      uses: {
        amount: 1,
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You gain the following benefits:",
          createUnorderedListDescription([
            "You learn two cantrips of your choice from that class's spell list.",
            "In addition, choose one 1st-level spell to learn from that same list. Using this feat, you can cast the spell once at its lowest level, and you must finish a long rest before you can cast it in this way again.",
            "Charisma is your spellcasting ability for these spells.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous obtenez les avantages suivants:",
          createUnorderedListDescription([
            "Vous apprendrez deux tours de magie de votre choix parmi la liste de sorts de cette classe.",
            "De plus, choisissez un sort de niveau 1 à apprendre dans cette même liste. Grâce à ce don, vous pouvez lancer le sort une fois à son niveau le plus bas, et vous devez terminer un long repos avant de pouvoir le lancer à nouveau de cette manière.",
            "Le Charisme est votre capacité à lancer ces sorts.",
          ]),
        ],
      },
    ],
  },
};

const MAGIC_INITIATE_WIZARD: Feat = {
  name: FeatName.MAGIC_INITIATE_WIZARD,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  options: [
    {
      section: "species",
      type: "spell",
      isInfinite: false,
      options: ALL_SPELLS.filter(
        (spell) =>
          filterPreciseLevelsSpells(spell, [0]) &&
          filterSpellClass(spell, ClassName.WIZARD),
      ).map((spell) => ({
        text: spell.name,
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
      upgrades: {
        times: 2,
      },
    },
    {
      section: "species",
      type: "spell",
      isInfinite: false,
      options: ALL_SPELLS.filter(
        (spell) =>
          filterPreciseLevelsSpells(spell, [1]) &&
          filterSpellClass(spell, ClassName.WIZARD),
      ).map((spell) => ({
        text: spell.name,
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
      upgrades: {
        times: 1,
      },
      uses: {
        amount: 1,
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You gain the following benefits:",
          createUnorderedListDescription([
            "You learn two cantrips of your choice from that class's spell list.",
            "In addition, choose one 1st-level spell to learn from that same list. Using this feat, you can cast the spell once at its lowest level, and you must finish a long rest before you can cast it in this way again.",
            "Intelligence is your spellcasting ability for these spells.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous obtenez les avantages suivants:",
          createUnorderedListDescription([
            "Vous apprendrez deux tours de magie de votre choix parmi la liste de sorts de cette classe.",
            "De plus, choisissez un sort de niveau 1 à apprendre dans cette même liste. Grâce à ce don, vous pouvez lancer le sort une fois à son niveau le plus bas, et vous devez terminer un long repos avant de pouvoir le lancer à nouveau de cette manière.",
            "L'Intelligence est votre capacité à lancer ces sorts.",
          ]),
        ],
      },
    ],
  },
};

const MARTIAL_ADEPT: Feat = {
  name: FeatName.MARTIAL_ADEPT,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  options: [
    {
      section: "species",
      type: "maneuver",
      isInfinite: false,
      upgrades: { times: 2 },
      options: mapManeuver(),
    },
  ],
  uses: {
    amount: 1,
    recharge: SlotRecharge.SHORT_REST,
    rechargeAmount: "all",
  },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have martial training that allows you to perform special combat maneuvers. You gain the following benefits.",
          createUnorderedListDescription([
            "You learn two maneuvers of your choice from among those available to the Battle Master archetype in the fighter class. If a maneuver you use requires your target to make a saving throw to resist the maneuver's effects, the saving throw DC equals 8 + your proficiency bonus + your Strength or Dexterity modifier (your choice).",
            "You gain one superiority die, which is a d6 (this die is added to any superiority dice you have from another source). This die is used to fuel your maneuvers. A superiority die is expended when you use it. You regain your expended superiority dice when you finish a short or long rest.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Votre entraînement martial vous permet d'effectuer des manœuvres de combat spéciales. Vous bénéficiez des avantages suivants :",
          createUnorderedListDescription([
            "Vous apprenez deux manœuvres de votre choix parmi celles disponibles pour l'archétype Maître de guerre dans la classe du guerrier. Si une manœuvre que vous utilisez nécessite un jet de sauvegarde de votre cible pour résister à ses effets, le DC du jet de sauvegarde est égal à 8 + votre bonus de maîtrise + votre modificateur de Force ou de Dextérité (au choix).",
            "Vous gagnez un dé de supériorité, soit un d6 (ce dé s'ajoute à tous vos dés de supériorité provenant d'une autre source). Ce dé sert à alimenter vos manœuvres. Un dé de supériorité est dépensé lorsque vous l'utilisez. Vous récupérez vos dés de supériorité dépensés à la fin d'un repos court  ou long.",
          ]),
        ],
      },
    ],
  },
};

const MEDIUM_ARMOR_MASTER: Feat = {
  name: FeatName.MEDIUM_ARMOR_MASTER,
  prerequesite: {
    en: "Proficiency with medium armor",
    fr: "Maîtrise des armures moyennes",
    condition: (character) =>
      character.proficiencies.armor.includes(ArmorType.MEDIUM),
  },
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have practiced moving in medium armor to gain the following benefits:",
          createUnorderedListDescription([
            "Wearing medium armor doesn't impose disadvantage on your Dexterity (Stealth) checks.",
            "When you wear medium armor, you can add 3, rather than 2, to your AC if you have a Dexterity of 16 or higher.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez pratiqué le déplacement en armure moyenne pour obtenir les avantages suivants :",
          createUnorderedListDescription([
            "Porter une armure moyenne n'impose pas de désavantage à vos tests de Dextérité (Discrétion).",
            "Lorsque vous portez une armure moyenne, vous pouvez ajouter 3, au lieu de 2, à votre CA si vous avez une Dextérité de 16 ou plus.",
          ]),
        ],
      },
    ],
  },
};

const MOBILE: Feat = {
  name: FeatName.MOBILE,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You are exceptionally speedy and agile. You gain the following benefits:",
          createUnorderedListDescription([
            "Your speed increases by 10 feet.",
            "When you use the Dash action, difficult terrain doesn't cost you extra movement on that turn.",
            "When you make a melee attack against a creature, you don't provoke opportunity attacks from that creature for the rest of the turn, whether you hit or not.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous êtes exceptionnellement rapide et agile. Vous bénéficiez des avantages suivants :",
          createUnorderedListDescription([
            "Votre vitesse augmente de 10 pieds.",
            "Lorsque vous utilisez l'action Dash, les terrains difficiles ne vous coûtent pas de mouvement supplémentaire lors de ce tour.",
            "Lorsque vous effectuez une attaque au corps à corps contre une créature, vous ne provoquez pas d'attaques d'opportunité de la part de cette créature pendant le reste du tour, que vous touchiez ou non.",
          ]),
        ],
      },
    ],
  },
};

const MODERATELY_ARMORED: Feat = {
  name: FeatName.MODERATELY_ARMORED,
  prerequesite: {
    en: "Proficiency with light armor",
    fr: "Maîtrise des armures légères",
    condition: (character) =>
      character.proficiencies.armor.includes(ArmorType.LIGHT),
  },
  armor: [ArmorType.MEDIUM, ArmorType.SHIELDS],
  options: [
    {
      isInfinite: true,
      section: "species",
      type: "abilityScores",
      options: [Ability.STRENGTH, Ability.DEXTERITY].map((ability) => ({
        text: ability,
        value: ability,
      })),
      upgrades: { times: 1 },
    },
  ],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have trained to master the use of medium armor and shields, gaining the following benefits:",
          createUnorderedListDescription([
            "Increase your Strength or Dexterity score by 1, to a maximum of 20.",
            "You gain proficiency with medium armor and shields.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous vous êtes entraîné à maîtriser l'utilisation d'armures et de boucliers moyens, obtenant les avantages suivants :",
          createUnorderedListDescription([
            "Augmente votre score de Force ou de Dextérité de 1, jusqu'à un maximum de 20.",
            "Vous gagnez en compétence avec les armures moyennes et les boucliers.",
          ]),
        ],
      },
    ],
  },
};

const MOUNTED_COMBATANT: Feat = {
  name: FeatName.MOUNTED_COMBATANT,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You are a dangerous foe to face while mounted. While you are mounted and aren't incapacitated, you gain the following benefits:",
          createUnorderedListDescription([
            "You have advantage on melee attack rolls against any unmounted creature that is smaller than your mount.",
            "You can force an attack targeted at your mount to target you instead.",
            "If your mount is subjected to an effect that allows it to make Dexterity saving throw to take only half damage, it instead takes no damage if it succeeds on the saving throw, and only half damage if it fails.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous devenez un adversaire redoutable lorsque vous chevauchez une monture. Tant que vous chevauchez une monture et que vous n'êtes pas neutralisé, vous bénéficiez des avantages suivants:",
          createUnorderedListDescription([
            "Vous avez un avantage sur les jets d'attaque au corps à corps contre toute créature non montée plus petite que votre monture.",
            "Vous pouvez forcer une attaque ciblant votre monture à vous cibler à la place.",
            "Si votre monture est soumise à un effet qui lui permet d'effectuer un jet de sauvegarde de Dextérité pour ne subir que la moitié des dégâts, elle ne subit aucun dégât si elle réussit le jet de sauvegarde, et seulement la moitié des dégâts si elle échoue.",
          ]),
        ],
      },
    ],
  },
};

const OBSERVANT: Feat = {
  name: FeatName.OBSERVANT,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  options: [
    {
      isInfinite: true,
      section: "species",
      type: "abilityScores",
      options: [Ability.INTELLIGENCE, Ability.WISDOM].map((ability) => ({
        text: ability,
        value: ability,
      })),
      upgrades: { times: 1 },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Quick to notice details of your environment, you gain the following benefits:",
          createUnorderedListDescription([
            "Increase your Intelligence or Wisdom score by 1, to a maximum of 20.",
            "If you can see a creature's mouth while it is speaking a language you understand, you can interpret what it's saying by reading its lips.",
            "You have a +5 bonus to your passive Wisdom (Perception) and passive Intelligence (Investigation) scores.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Rapide à remarquer les détails de votre environnement, vous bénéficiez des avantages suivants :",
          createUnorderedListDescription([
            "Augmente votre score d'Intelligence ou de Sagesse de 1, jusqu'à un maximum de 20.",
            "Si vous pouvez voir la bouche d’une créature pendant qu’elle parle une langue que vous comprenez, vous pouvez interpréter ce qu’elle dit en lisant sur ses lèvres.",
            "Vous avez un bonus de +5 à vos scores passifs de Sagesse (Perception) et d'Intelligence passive (Investigation).",
          ]),
        ],
      },
    ],
  },
};

const POLEARM_MASTER: Feat = {
  name: FeatName.POLEARM_MASTER,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You gain the following benefits:",
          createUnorderedListDescription([
            "When you take the Attack action and attack with only a glaive, halberd, quarterstaff, or spear, you can use a bonus action to make a melee attack with the opposite end of the weapon. This attack uses the same ability modifier as the primary attack. The weapon's damage die for this attack is a d4, and it deals bludgeoning damage.",
            "While you are wielding a glaive, halberd, pike, quarterstaff, or spear, other creatures provoke an opportunity attack from you when they enter the reach you have with that weapon.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous bénéficiez des avantages suivants :",
          createUnorderedListDescription([
            "Lorsque vous effectuez l'action Attaquer et attaquez avec seulement une coutille, une hallebarde, un bâton ou une lance, vous pouvez utiliser une action bonus pour effectuer une attaque au corps à corps avec l'extrémité opposée de l'arme. Cette attaque utilise le même modificateur de caractéristique que l'attaque principale. Le dé de dégâts de l'arme pour cette attaque est un d4 et inflige des dégâts contondants.",
            "Lorsque vous maniez une coutille, une hallebarde, un pique, un bâton ou une lance, d'autres créatures provoquent une attaque d'opportunité de votre part lorsqu'elles entrent dans la portée de votre arme.",
          ]),
        ],
      },
    ],
  },
};

const RESILIENT: Feat = {
  name: FeatName.RESILIENT,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  options: [
    {
      isInfinite: false,
      section: "species",
      type: "Resilient",
      options: Object.values(Ability).map((ability) => ({
        text: ability,
        value: ability,
      })),
      upgrades: { times: 1 },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Choose one ability score. You gain the following benefits:",
          createUnorderedListDescription([
            "Increase the chosen ability score by 1, to a maximum of 20.",
            "You gain proficiency in saving throws using the chosen ability.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Choisissez une caractéristique. Vous bénéficiez des avantages suivants :",
          createUnorderedListDescription([
            "Augmente le score de capacité choisi de 1, jusqu'à un maximum de 20.",
            "Vous gagnez la maîtrise des jets de sauvegarde en utilisant la capacité choisie.",
          ]),
        ],
      },
    ],
  },
};

const RITUAL_CASTER_BARD: Feat = {
  name: FeatName.RITUAL_CASTER_BARD,
  prerequesite: {
    en: "Intelligence or Wisdom of 13 or higher",
    fr: "13 ou plus en Intelligence ou Sagesse",
    condition: meetRitualCasterMinimum,
  },
  options: [
    {
      isInfinite: false,
      section: "species",
      type: "spell",
      options: ALL_SPELLS.filter(
        (spell) =>
          filterPreciseLevelsSpells(spell, [1]) &&
          filterSpellClass(spell, ClassName.BARD) &&
          spell.ritual,
      ).map((spell) => ({
        text: spell.name,
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
      upgrades: { times: 2 },
    },
  ],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have learned a number of spells that you can cast as rituals. These spells are written in a ritual book, which you must have in hand while casting one of them.",
          "When you choose this feat, you acquire a ritual book holding two 1st-level spells of your choice. You must choose your spells from that class's spell list, and the spells you choose must have the ritual tag. The class you choose also must have the ritual tag. Charisma is your spellcasting ability for these spells",
          "If you come across a spell in written form, such as a magical spell scroll or a wizard's spellbook, you might be able to add it to your ritual book. The spell must be on the spell list for the class you chose, the spell's level can be no higher than half your level (rounded up), and it must have the ritual tag. The process of copying the spell into your ritual book takes 2 hours per level of the spell, and costs 50 gp per level. The cost represents the material components you expend as you experiment with the spell to master it, as well as the fine inks you need to record it.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez appris plusieurs sorts que vous pouvez lancer sous forme de rituels. Ces sorts sont consignés dans un livre de rituels, que vous devez avoir en main lorsque vous lancez l'un d'eux.",
          "En choisissant ce don, vous obtenez un livre de rituels contenant deux sorts de niveau 1 de votre choix. Vous devez choisir vos sorts dans la liste de cette classe, et ceux-ci doivent porter l'étiquette « rituel ». La classe choisie doit également porter l'étiquette « rituel ». Le Charisme est votre capacité à lancer ces sorts.",
          "Si vous tombez sur un sort écrit, comme un parchemin magique ou un grimoire de magicien, vous pourrez peut-être l'ajouter à votre livre de rituels. Le sort doit figurer dans la liste de sorts de la classe choisie, son niveau ne doit pas dépasser la moitié de votre niveau (arrondi au supérieur) et il doit porter l'étiquette rituelle. Copier le sort dans votre livre de rituels prend deux heures par niveau et coûte 50 po par niveau. Ce coût représente les matériaux que vous dépensez pour maîtriser le sort, ainsi que les encres fines nécessaires à son enregistrement.",
        ],
      },
    ],
  },
};

const RITUAL_CASTER_CLERIC: Feat = {
  name: FeatName.RITUAL_CASTER_CLERIC,
  prerequesite: {
    en: "Intelligence or Wisdom of 13 or higher",
    fr: "13 ou plus en Intelligence ou Sagesse",
    condition: meetRitualCasterMinimum,
  },
  options: [
    {
      isInfinite: false,
      section: "species",
      type: "spell",
      options: ALL_SPELLS.filter(
        (spell) =>
          filterPreciseLevelsSpells(spell, [1]) &&
          filterSpellClass(spell, ClassName.CLERIC) &&
          spell.ritual,
      ).map((spell) => ({
        text: spell.name,
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
      upgrades: { times: 2 },
    },
  ],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have learned a number of spells that you can cast as rituals. These spells are written in a ritual book, which you must have in hand while casting one of them.",
          "When you choose this feat, you acquire a ritual book holding two 1st-level spells of your choice. You must choose your spells from that class's spell list, and the spells you choose must have the ritual tag. The class you choose also must have the ritual tag. Wisdom is your spellcasting ability for these spells",
          "If you come across a spell in written form, such as a magical spell scroll or a wizard's spellbook, you might be able to add it to your ritual book. The spell must be on the spell list for the class you chose, the spell's level can be no higher than half your level (rounded up), and it must have the ritual tag. The process of copying the spell into your ritual book takes 2 hours per level of the spell, and costs 50 gp per level. The cost represents the material components you expend as you experiment with the spell to master it, as well as the fine inks you need to record it.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez appris plusieurs sorts que vous pouvez lancer sous forme de rituels. Ces sorts sont consignés dans un livre de rituels, que vous devez avoir en main lorsque vous lancez l'un d'eux.",
          "En choisissant ce don, vous obtenez un livre de rituels contenant deux sorts de niveau 1 de votre choix. Vous devez choisir vos sorts dans la liste de cette classe, et ceux-ci doivent porter l'étiquette « rituel ». La classe choisie doit également porter l'étiquette « rituel ». La Sagesse est votre capacité à lancer ces sorts.",
          "Si vous tombez sur un sort écrit, comme un parchemin magique ou un grimoire de magicien, vous pourrez peut-être l'ajouter à votre livre de rituels. Le sort doit figurer dans la liste de sorts de la classe choisie, son niveau ne doit pas dépasser la moitié de votre niveau (arrondi au supérieur) et il doit porter l'étiquette rituelle. Copier le sort dans votre livre de rituels prend deux heures par niveau et coûte 50 po par niveau. Ce coût représente les matériaux que vous dépensez pour maîtriser le sort, ainsi que les encres fines nécessaires à son enregistrement.",
        ],
      },
    ],
  },
};

const RITUAL_CASTER_DRUID: Feat = {
  name: FeatName.RITUAL_CASTER_DRUID,
  prerequesite: {
    en: "Intelligence or Wisdom of 13 or higher",
    fr: "13 ou plus en Intelligence ou Sagesse",
    condition: meetRitualCasterMinimum,
  },
  options: [
    {
      isInfinite: false,
      section: "species",
      type: "spell",
      options: ALL_SPELLS.filter(
        (spell) =>
          filterPreciseLevelsSpells(spell, [1]) &&
          filterSpellClass(spell, ClassName.DRUID) &&
          spell.ritual,
      ).map((spell) => ({
        text: spell.name,
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
      upgrades: { times: 2 },
    },
  ],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have learned a number of spells that you can cast as rituals. These spells are written in a ritual book, which you must have in hand while casting one of them.",
          "When you choose this feat, you acquire a ritual book holding two 1st-level spells of your choice. You must choose your spells from that class's spell list, and the spells you choose must have the ritual tag. The class you choose also must have the ritual tag. Wisdom is your spellcasting ability for these spells",
          "If you come across a spell in written form, such as a magical spell scroll or a wizard's spellbook, you might be able to add it to your ritual book. The spell must be on the spell list for the class you chose, the spell's level can be no higher than half your level (rounded up), and it must have the ritual tag. The process of copying the spell into your ritual book takes 2 hours per level of the spell, and costs 50 gp per level. The cost represents the material components you expend as you experiment with the spell to master it, as well as the fine inks you need to record it.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez appris plusieurs sorts que vous pouvez lancer sous forme de rituels. Ces sorts sont consignés dans un livre de rituels, que vous devez avoir en main lorsque vous lancez l'un d'eux.",
          "En choisissant ce don, vous obtenez un livre de rituels contenant deux sorts de niveau 1 de votre choix. Vous devez choisir vos sorts dans la liste de cette classe, et ceux-ci doivent porter l'étiquette « rituel ». La classe choisie doit également porter l'étiquette « rituel ». La Sagesse est votre capacité à lancer ces sorts.",
          "Si vous tombez sur un sort écrit, comme un parchemin magique ou un grimoire de magicien, vous pourrez peut-être l'ajouter à votre livre de rituels. Le sort doit figurer dans la liste de sorts de la classe choisie, son niveau ne doit pas dépasser la moitié de votre niveau (arrondi au supérieur) et il doit porter l'étiquette rituelle. Copier le sort dans votre livre de rituels prend deux heures par niveau et coûte 50 po par niveau. Ce coût représente les matériaux que vous dépensez pour maîtriser le sort, ainsi que les encres fines nécessaires à son enregistrement.",
        ],
      },
    ],
  },
};

const RITUAL_CASTER_SORCERER: Feat = {
  name: FeatName.RITUAL_CASTER_SORCERER,
  prerequesite: {
    en: "Intelligence or Wisdom of 13 or higher",
    fr: "13 ou plus en Intelligence ou Sagesse",
    condition: meetRitualCasterMinimum,
  },
  options: [
    {
      isInfinite: false,
      section: "species",
      type: "spell",
      options: ALL_SPELLS.filter(
        (spell) =>
          filterPreciseLevelsSpells(spell, [1]) &&
          filterSpellClass(spell, ClassName.SORCERER) &&
          spell.ritual,
      ).map((spell) => ({
        text: spell.name,
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
      upgrades: { times: 2 },
    },
  ],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have learned a number of spells that you can cast as rituals. These spells are written in a ritual book, which you must have in hand while casting one of them.",
          "When you choose this feat, you acquire a ritual book holding two 1st-level spells of your choice. You must choose your spells from that class's spell list, and the spells you choose must have the ritual tag. The class you choose also must have the ritual tag. Charisma is your spellcasting ability for these spells",
          "If you come across a spell in written form, such as a magical spell scroll or a wizard's spellbook, you might be able to add it to your ritual book. The spell must be on the spell list for the class you chose, the spell's level can be no higher than half your level (rounded up), and it must have the ritual tag. The process of copying the spell into your ritual book takes 2 hours per level of the spell, and costs 50 gp per level. The cost represents the material components you expend as you experiment with the spell to master it, as well as the fine inks you need to record it.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez appris plusieurs sorts que vous pouvez lancer sous forme de rituels. Ces sorts sont consignés dans un livre de rituels, que vous devez avoir en main lorsque vous lancez l'un d'eux.",
          "En choisissant ce don, vous obtenez un livre de rituels contenant deux sorts de niveau 1 de votre choix. Vous devez choisir vos sorts dans la liste de cette classe, et ceux-ci doivent porter l'étiquette « rituel ». La classe choisie doit également porter l'étiquette « rituel ». Le Charisme est votre capacité à lancer ces sorts.",
          "Si vous tombez sur un sort écrit, comme un parchemin magique ou un grimoire de magicien, vous pourrez peut-être l'ajouter à votre livre de rituels. Le sort doit figurer dans la liste de sorts de la classe choisie, son niveau ne doit pas dépasser la moitié de votre niveau (arrondi au supérieur) et il doit porter l'étiquette rituelle. Copier le sort dans votre livre de rituels prend deux heures par niveau et coûte 50 po par niveau. Ce coût représente les matériaux que vous dépensez pour maîtriser le sort, ainsi que les encres fines nécessaires à son enregistrement.",
        ],
      },
    ],
  },
};

const RITUAL_CASTER_WARLOCK: Feat = {
  name: FeatName.RITUAL_CASTER_WARLOCK,
  prerequesite: {
    en: "Intelligence or Wisdom of 13 or higher",
    fr: "13 ou plus en Intelligence ou Sagesse",
    condition: meetRitualCasterMinimum,
  },
  options: [
    {
      isInfinite: false,
      section: "species",
      type: "spell",
      options: ALL_SPELLS.filter(
        (spell) =>
          filterPreciseLevelsSpells(spell, [1]) &&
          filterSpellClass(spell, ClassName.WARLOCK) &&
          spell.ritual,
      ).map((spell) => ({
        text: spell.name,
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
      upgrades: { times: 2 },
    },
  ],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have learned a number of spells that you can cast as rituals. These spells are written in a ritual book, which you must have in hand while casting one of them.",
          "When you choose this feat, you acquire a ritual book holding two 1st-level spells of your choice. You must choose your spells from that class's spell list, and the spells you choose must have the ritual tag. The class you choose also must have the ritual tag. Charisma is your spellcasting ability for these spells",
          "If you come across a spell in written form, such as a magical spell scroll or a wizard's spellbook, you might be able to add it to your ritual book. The spell must be on the spell list for the class you chose, the spell's level can be no higher than half your level (rounded up), and it must have the ritual tag. The process of copying the spell into your ritual book takes 2 hours per level of the spell, and costs 50 gp per level. The cost represents the material components you expend as you experiment with the spell to master it, as well as the fine inks you need to record it.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez appris plusieurs sorts que vous pouvez lancer sous forme de rituels. Ces sorts sont consignés dans un livre de rituels, que vous devez avoir en main lorsque vous lancez l'un d'eux.",
          "En choisissant ce don, vous obtenez un livre de rituels contenant deux sorts de niveau 1 de votre choix. Vous devez choisir vos sorts dans la liste de cette classe, et ceux-ci doivent porter l'étiquette « rituel ». La classe choisie doit également porter l'étiquette « rituel ». Le Charisme est votre capacité à lancer ces sorts.",
          "Si vous tombez sur un sort écrit, comme un parchemin magique ou un grimoire de magicien, vous pourrez peut-être l'ajouter à votre livre de rituels. Le sort doit figurer dans la liste de sorts de la classe choisie, son niveau ne doit pas dépasser la moitié de votre niveau (arrondi au supérieur) et il doit porter l'étiquette rituelle. Copier le sort dans votre livre de rituels prend deux heures par niveau et coûte 50 po par niveau. Ce coût représente les matériaux que vous dépensez pour maîtriser le sort, ainsi que les encres fines nécessaires à son enregistrement.",
        ],
      },
    ],
  },
};

const RITUAL_CASTER_WIZARD: Feat = {
  name: FeatName.RITUAL_CASTER_WIZARD,
  prerequesite: {
    en: "Intelligence or Wisdom of 13 or higher",
    fr: "13 ou plus en Intelligence ou Sagesse",
    condition: meetRitualCasterMinimum,
  },
  options: [
    {
      isInfinite: false,
      section: "species",
      type: "spell",
      options: ALL_SPELLS.filter(
        (spell) =>
          filterPreciseLevelsSpells(spell, [1]) &&
          filterSpellClass(spell, ClassName.WIZARD) &&
          spell.ritual,
      ).map((spell) => ({
        text: spell.name,
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
      upgrades: { times: 2 },
    },
  ],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have learned a number of spells that you can cast as rituals. These spells are written in a ritual book, which you must have in hand while casting one of them.",
          "When you choose this feat, you acquire a ritual book holding two 1st-level spells of your choice. You must choose your spells from that class's spell list, and the spells you choose must have the ritual tag. The class you choose also must have the ritual tag. Intelligence is your spellcasting ability for these spells",
          "If you come across a spell in written form, such as a magical spell scroll or a wizard's spellbook, you might be able to add it to your ritual book. The spell must be on the spell list for the class you chose, the spell's level can be no higher than half your level (rounded up), and it must have the ritual tag. The process of copying the spell into your ritual book takes 2 hours per level of the spell, and costs 50 gp per level. The cost represents the material components you expend as you experiment with the spell to master it, as well as the fine inks you need to record it.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez appris plusieurs sorts que vous pouvez lancer sous forme de rituels. Ces sorts sont consignés dans un livre de rituels, que vous devez avoir en main lorsque vous lancez l'un d'eux.",
          "En choisissant ce don, vous obtenez un livre de rituels contenant deux sorts de niveau 1 de votre choix. Vous devez choisir vos sorts dans la liste de cette classe, et ceux-ci doivent porter l'étiquette « rituel ». La classe choisie doit également porter l'étiquette « rituel ». L'Intelligence est votre capacité à lancer ces sorts.",
          "Si vous tombez sur un sort écrit, comme un parchemin magique ou un grimoire de magicien, vous pourrez peut-être l'ajouter à votre livre de rituels. Le sort doit figurer dans la liste de sorts de la classe choisie, son niveau ne doit pas dépasser la moitié de votre niveau (arrondi au supérieur) et il doit porter l'étiquette rituelle. Copier le sort dans votre livre de rituels prend deux heures par niveau et coûte 50 po par niveau. Ce coût représente les matériaux que vous dépensez pour maîtriser le sort, ainsi que les encres fines nécessaires à son enregistrement.",
        ],
      },
    ],
  },
};

const SAVAGE_ATTACKER: Feat = {
  name: FeatName.SAVAGE_ATTACKER,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Once per turn when you roll damage for a melee weapon attack, you can reroll the weapon's damage dice and use either total.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une fois par tour, lorsque vous lancez les dégâts d'une attaque d'arme de mêlée, vous pouvez relancer les dés de dégâts de l'arme et utiliser l'un ou l'autre total.",
        ],
      },
    ],
  },
};

const SENTINEL: Feat = {
  name: FeatName.SENTINEL,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have mastered techniques to take advantage of every drop in any enemy's guard, gaining the following benefits.",
          createUnorderedListDescription([
            "When you hit a creature with an opportunity attack, the creature's speed becomes 0 for the rest of the turn.",
            "Creatures provoke opportunity attacks from you even if they take the Disengage action before leaving your reach.",
            "When a creature within 5 feet of you makes an attack against a target other than you (and that target doesn't have this feat), you can use your reaction to make a melee weapon attack against the attacking creature.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous maîtrisez des techniques pour tirer parti de chaque baisse dans la garde de n'importe quel ennemi, obtenant ainsi les avantages suivants.",
          createUnorderedListDescription([
            "Lorsque vous touchez une créature avec une attaque d'opportunité, la vitesse de la créature devient 0 pour le reste du tour.",
            "Les créatures provoquent des attaques d'opportunité de votre part même si elles effectuent l'action de désengagement avant de quitter votre portée.",
            "Lorsqu'une créature à moins de 5 pieds de vous effectue une attaque contre une cible autre que vous (et que cette cible n'a pas ce don), vous pouvez utiliser votre réaction pour effectuer une attaque d'arme de mêlée contre la créature attaquante.",
          ]),
        ],
      },
    ],
  },
};

const SHARPSHOOTER: Feat = {
  name: FeatName.SHARPSHOOTER,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have mastered ranged weapons and can make shots that others find impossible. You gain the following benefits:",
          createUnorderedListDescription([
            "Attacking at long range doesn't impose disadvantage on your ranged weapon attack rolls.",
            "Your ranged weapon attacks ignore half and three-quarters cover.",
            "Before you make an attack with a ranged weapon that you are proficient with, you can choose to take a -5 penalty to the attack roll. If that attack hits, you add +10 to the attack's damage.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous maîtrisez les armes à distance et pouvez effectuer des tirs impossibles pour les autres. Vous bénéficiez des avantages suivants :",
          createUnorderedListDescription([
            "Attaquer à longue portée n'impose pas de désavantage sur vos jets d'attaque d'armes à distance.",
            "Vos attaques d'armes à distance ignorent la moitié et les trois quarts de la couverture.",
            "Avant d'effectuer une attaque avec une arme à distance que vous maîtrisez, vous pouvez choisir de subir un malus de -5 à votre jet d'attaque. Si cette attaque touche, vous ajoutez +10 aux dégâts de l'attaque.",
          ]),
        ],
      },
    ],
  },
};

const SHIELD_MASTER: Feat = {
  name: FeatName.SHIELD_MASTER,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You use shields not just for protection but also for offense. You gain the following benefits while you are wielding a shield:",
          createUnorderedListDescription([
            "If you take the Attack action on your turn, you can use a bonus action to try to shove a creature within 5 feet of you with your shield.",
            "If you aren't incapacitated, you can add your shield's AC bonus to any Dexterity saving throw you make against a spell or other harmful effect that targets only you.",
            "If you are subjected to an effect that allows you to make a Dexterity saving throw to take only half damage, you can use your reaction to take no damage if you succeed on the saving throw, interposing your shield between yourself and the source of the effect.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les boucliers servent non seulement à se protéger, mais aussi à attaquer. Leur utilisation vous procure les avantages suivants :",
          createUnorderedListDescription([
            "Si vous effectuez l'action Attaquer pendant votre tour, vous pouvez utiliser une action bonus pour essayer de pousser une créature à moins de 5 pieds de vous avec votre bouclier.",
            "Si vous n'êtes pas incapable, vous pouvez ajouter le bonus de AC de votre bouclier à tout jet de sauvegarde de Dextérité que vous effectuez contre un sort ou un autre effet nocif qui ne cible que vous.",
            "Si vous êtes soumis à un effet qui vous permet d'effectuer un jet de sauvegarde de Dextérité pour ne subir que la moitié des dégâts, vous pouvez utiliser votre réaction pour ne subir aucun dégât si vous réussissez le jet de sauvegarde, en interposant votre bouclier entre vous et la source de l'effet.",
          ]),
        ],
      },
    ],
  },
};

const SKILLED: Feat = {
  name: FeatName.SKILLED,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  options: [
    {
      isInfinite: false,
      section: "species",
      type: "Skilled",
      options: [
        ...SKILLS.map((skill) => ({
          text: skill.name,
          value: skill.name,
          type: "skill",
        })),
        ...TOOLS_2014.map((tool) => ({
          text: tool.name,
          value: tool.name,
          type: "tool",
        })),
      ],
      upgrades: { times: 3 },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You gain proficiency in any combination of three skills or tools of your choice.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous acquérez la maîtrise de n’importe quelle combinaison de trois compétences ou outils de votre choix.",
        ],
      },
    ],
  },
};

const SKULKER: Feat = {
  name: FeatName.SKULKER,
  prerequesite: {
    en: "Dexterity 13 or higher",
    fr: "13 ou plus en Dextérité",
    condition: (character) =>
      meetAbilityScoreMinimum(character, Ability.DEXTERITY),
  },
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You are an expert at slinking through shadows. You gain the following benefits:",
          createUnorderedListDescription([
            "You can try to hide when you are lightly obscured from the creature from which you are hiding.",
            "When you are hidden from a creature and miss it with a ranged weapon attack, making the attack doesn't reveal your position.",
            "Dim light doesn't impose disadvantage on your Wisdom (Perception) checks relying on sight.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous êtes expert pour vous faufiler dans l'ombre. Vous bénéficiez des avantages suivants :",
          createUnorderedListDescription([
            "Vous pouvez essayer de vous cacher lorsque vous êtes légèrement caché de la créature dont vous vous cachez.",
            "Lorsque vous êtes caché d'une créature et que vous la ratez avec une attaque d'arme à distance, effectuer l'attaque ne révèle pas votre position.",
            "Une faible lumière n'impose pas de désavantage à vos tests de Sagesse (Perception) basés sur la vue.",
          ]),
        ],
      },
    ],
  },
};

const SPELL_SNIPER_BARD: Feat = {
  name: FeatName.SPELL_SNIPER_BARD,
  prerequesite: canCastSpellPrerequiite,
  options: [
    {
      isInfinite: false,
      section: "species",
      type: "spell",
      options: ALL_SPELLS.filter(
        (spell) =>
          filterPreciseLevelsSpells(spell, [0]) &&
          filterSpellClass(spell, ClassName.BARD) &&
          spell.attackRoll,
      ).map((spell) => ({
        text: spell.name,
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
      upgrades: { times: 1 },
    },
  ],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have learned techniques to enhance your attacks with certain kinds of spells, gaining the following benefits:",
          createUnorderedListDescription([
            "When you cast a spell that requires you to make an attack roll, the spell's range is doubled.",
            "Your ranged spell attacks ignore half cover and three-quarters cover.",
            "You learn one cantrip that requires an attack roll. Your spellcasting ability for this cantrip is Charisma.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez appris des techniques pour améliorer vos attaques avec certains types de sorts, obtenant les avantages suivants :",
          createUnorderedListDescription([
            "Lorsque vous lancez un sort qui nécessite un jet d'attaque, la portée du sort est doublée.",
            "Vos attaques de sorts à distance ignorent la demi-couverture et les trois quarts de couverture.",
            "Vous apprenez un tour de magie nécessitant un jet d'attaque. Choisissez-le dans la liste de sorts de barde, de prêtre, de druide, de sorcier, de démoniste ou de magicien. Votre capacité à lancer ce tour de magie dépend de la liste de sorts choisie : Charisme pour le barde, le sorcier et le démoniste ; Sagesse pour le prêtre ou le druide ; ou Intelligence pour le magicien.",
          ]),
        ],
      },
    ],
  },
};

const SPELL_SNIPER_CLERIC: Feat = {
  name: FeatName.SPELL_SNIPER_CLERIC,
  prerequesite: canCastSpellPrerequiite,
  options: [
    {
      isInfinite: false,
      section: "species",
      type: "spell",
      options: ALL_SPELLS.filter(
        (spell) =>
          filterPreciseLevelsSpells(spell, [0]) &&
          filterSpellClass(spell, ClassName.CLERIC) &&
          spell.attackRoll,
      ).map((spell) => ({
        text: spell.name,
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
      upgrades: { times: 1 },
    },
  ],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have learned techniques to enhance your attacks with certain kinds of spells, gaining the following benefits:",
          createUnorderedListDescription([
            "When you cast a spell that requires you to make an attack roll, the spell's range is doubled.",
            "Your ranged spell attacks ignore half cover and three-quarters cover.",
            "You learn one cantrip that requires an attack roll. Your spellcasting ability for this cantrip is Wisdom.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez appris des techniques pour améliorer vos attaques avec certains types de sorts, obtenant les avantages suivants :",
          createUnorderedListDescription([
            "Lorsque vous lancez un sort qui nécessite un jet d'attaque, la portée du sort est doublée.",
            "Vos attaques de sorts à distance ignorent la demi-couverture et les trois quarts de couverture.",
            "Vous apprenez un tour de magie nécessitant un jet d'attaque. Votre capacité à lancer ce tour de magie est la Sagesse",
          ]),
        ],
      },
    ],
  },
};

const SPELL_SNIPER_DRUID: Feat = {
  name: FeatName.SPELL_SNIPER_DRUID,
  prerequesite: canCastSpellPrerequiite,
  options: [
    {
      isInfinite: false,
      section: "species",
      type: "spell",
      options: ALL_SPELLS.filter(
        (spell) =>
          filterPreciseLevelsSpells(spell, [0]) &&
          filterSpellClass(spell, ClassName.DRUID) &&
          spell.attackRoll,
      ).map((spell) => ({
        text: spell.name,
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
      upgrades: { times: 1 },
    },
  ],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have learned techniques to enhance your attacks with certain kinds of spells, gaining the following benefits:",
          createUnorderedListDescription([
            "When you cast a spell that requires you to make an attack roll, the spell's range is doubled.",
            "Your ranged spell attacks ignore half cover and three-quarters cover.",
            "You learn one cantrip that requires an attack roll. Your spellcasting ability for this cantrip is Wisdom.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez appris des techniques pour améliorer vos attaques avec certains types de sorts, obtenant les avantages suivants :",
          createUnorderedListDescription([
            "Lorsque vous lancez un sort qui nécessite un jet d'attaque, la portée du sort est doublée.",
            "Vos attaques de sorts à distance ignorent la demi-couverture et les trois quarts de couverture.",
            "Vous apprenez un tour de magie nécessitant un jet d'attaque. Votre capacité à lancer ce tour de magie est la Sagesse",
          ]),
        ],
      },
    ],
  },
};

const SPELL_SNIPER_SORCERER: Feat = {
  name: FeatName.SPELL_SNIPER_SORCERER,
  prerequesite: canCastSpellPrerequiite,
  options: [
    {
      isInfinite: false,
      section: "species",
      type: "spell",
      options: ALL_SPELLS.filter(
        (spell) =>
          filterPreciseLevelsSpells(spell, [0]) &&
          filterSpellClass(spell, ClassName.SORCERER) &&
          spell.attackRoll,
      ).map((spell) => ({
        text: spell.name,
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
      upgrades: { times: 1 },
    },
  ],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have learned techniques to enhance your attacks with certain kinds of spells, gaining the following benefits:",
          createUnorderedListDescription([
            "When you cast a spell that requires you to make an attack roll, the spell's range is doubled.",
            "Your ranged spell attacks ignore half cover and three-quarters cover.",
            "You learn one cantrip that requires an attack roll. Your spellcasting ability for this cantrip is Charisma.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez appris des techniques pour améliorer vos attaques avec certains types de sorts, obtenant les avantages suivants :",
          createUnorderedListDescription([
            "Lorsque vous lancez un sort qui nécessite un jet d'attaque, la portée du sort est doublée.",
            "Vos attaques de sorts à distance ignorent la demi-couverture et les trois quarts de couverture.",
            "Vous apprenez un tour de magie nécessitant un jet d'attaque. Votre capacité à lancer ce tour de magie est le Charisme",
          ]),
        ],
      },
    ],
  },
};

const SPELL_SNIPER_WARLOCK: Feat = {
  name: FeatName.SPELL_SNIPER_WARLOCK,
  prerequesite: canCastSpellPrerequiite,
  options: [
    {
      isInfinite: false,
      section: "species",
      type: "spell",
      options: ALL_SPELLS.filter(
        (spell) =>
          filterPreciseLevelsSpells(spell, [0]) &&
          filterSpellClass(spell, ClassName.WARLOCK) &&
          spell.attackRoll,
      ).map((spell) => ({
        text: spell.name,
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
      upgrades: { times: 1 },
    },
  ],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have learned techniques to enhance your attacks with certain kinds of spells, gaining the following benefits:",
          createUnorderedListDescription([
            "When you cast a spell that requires you to make an attack roll, the spell's range is doubled.",
            "Your ranged spell attacks ignore half cover and three-quarters cover.",
            "You learn one cantrip that requires an attack roll. Your spellcasting ability for this cantrip is Charisma.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez appris des techniques pour améliorer vos attaques avec certains types de sorts, obtenant les avantages suivants :",
          createUnorderedListDescription([
            "Lorsque vous lancez un sort qui nécessite un jet d'attaque, la portée du sort est doublée.",
            "Vos attaques de sorts à distance ignorent la demi-couverture et les trois quarts de couverture.",
            "Vous apprenez un tour de magie nécessitant un jet d'attaque. Votre capacité à lancer ce tour de magie est le Charisme",
          ]),
        ],
      },
    ],
  },
};

const SPELL_SNIPER_WIZARD: Feat = {
  name: FeatName.SPELL_SNIPER_WIZARD,
  prerequesite: canCastSpellPrerequiite,
  options: [
    {
      isInfinite: false,
      section: "species",
      type: "spell",
      options: ALL_SPELLS.filter(
        (spell) =>
          filterPreciseLevelsSpells(spell, [0]) &&
          filterSpellClass(spell, ClassName.WIZARD) &&
          spell.attackRoll,
      ).map((spell) => ({
        text: spell.name,
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
      upgrades: { times: 1 },
    },
  ],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have learned techniques to enhance your attacks with certain kinds of spells, gaining the following benefits:",
          createUnorderedListDescription([
            "When you cast a spell that requires you to make an attack roll, the spell's range is doubled.",
            "Your ranged spell attacks ignore half cover and three-quarters cover.",
            "You learn one cantrip that requires an attack roll. Your spellcasting ability for this cantrip is Intelligence.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez appris des techniques pour améliorer vos attaques avec certains types de sorts, obtenant les avantages suivants :",
          createUnorderedListDescription([
            "Lorsque vous lancez un sort qui nécessite un jet d'attaque, la portée du sort est doublée.",
            "Vos attaques de sorts à distance ignorent la demi-couverture et les trois quarts de couverture.",
            "Vous apprenez un tour de magie nécessitant un jet d'attaque. Votre capacité à lancer ce tour de magie est l'Intelligence",
          ]),
        ],
      },
    ],
  },
};

// TODO
const TAVERN_BRAWLER: Feat = {
  name: FeatName.TAVERN_BRAWLER,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  options: [
    {
      isInfinite: true,
      section: "species",
      type: "abilityScores",
      options: [Ability.STRENGTH, Ability.CONSTITUTION].map((ability) => ({
        text: ability,
        value: ability,
      })),
      upgrades: { times: 1 },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Accustomed to the rough-and-tumble fighting using whatever weapons happen to be at hand, you gain the following benefits:",
          createUnorderedListDescription([
            "Increase your Strength or Consititution score by 1, to a maximum of 20.",
            "You are proficient with improvised weapons.",
            "Your unarmed strike uses a d4 for damage.",
            "When you hit a creature with an unarmed strike or an improvised weapon on your turn, you can use a bonus action to attempt to grapple the target.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Habitué aux combats acharnés utilisant toutes les armes à portée de main, vous bénéficiez des avantages suivants :",
          createUnorderedListDescription([
            "Augmente votre score de Force ou de Constitution de 1, jusqu'à un maximum de 20.",
            "Vous maîtrisez les armes improvisées.",
            "Votre frappe à mains nues utilise un d4 pour les dégâts.",
            "Lorsque vous frappez une créature avec une frappe à mains nues ou une arme improvisée pendant votre tour, vous pouvez utiliser une action bonus pour tenter de saisir la cible.",
          ]),
        ],
      },
    ],
  },
};

const TOUGH: Feat = {
  name: FeatName.TOUGH,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Your hit point maximum increases by an amount equal to twice your level when you gain this feat. Whenever you gain a level thereafter, your hit point maximum increases by an additional 2 hit points.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Votre maximum de points de vie augmente d'un montant égal à deux fois votre niveau lorsque vous obtenez ce don. À chaque fois que vous gagnez un niveau par la suite, votre maximum de points de vie augmente de 2 points de vie supplémentaires.",
        ],
      },
    ],
  },
};

const WAR_CASTER: Feat = {
  name: FeatName.WAR_CASTER,
  prerequesite: canCastSpellPrerequiite,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  savingThrowAdvantage: [{name: Ability.CONSTITUTION, en:"to maintain concentration", fr:"pour maintenir sa concentration"}],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have practiced casting spells in the midst of combat, learning techniques that grant you the following benefits:",
          createUnorderedListDescription([
            "You have advantage on Constitution saving throws that you make to maintain your concentration on a spell when you take damage.",
            "You can perform the somatic components of spells even when you have weapons or a shield in one or both hands.",
            "When a hostile creature's movement provokes an opportunity attack from you, you can use your reaction to cast a spell at the creature, rather than making an opportunity attack. The spell must have a casting time of 1 action and must target only that creature.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez pratiqué le lancement de sorts au milieu du combat, en apprenant des techniques qui vous confèrent les avantages suivants :",
          createUnorderedListDescription([
            "Vous avez un avantage sur les jets de sauvegarde de Constitution que vous effectuez pour maintenir votre concentration sur un sort lorsque vous subissez des dégâts.",
            "Vous pouvez exécuter les composants somatiques des sorts même lorsque vous avez des armes ou un bouclier dans une ou les deux mains.",
            "Lorsqu'un mouvement d'une créature hostile provoque une attaque d'opportunité de votre part, vous pouvez utiliser votre réaction pour lancer un sort sur la créature, plutôt que de lancer une attaque d'opportunité. Le sort doit avoir un temps d'incantation d'une action et cibler uniquement cette créature.",
          ]),
        ],
      },
    ],
  },
};

const WEAPON_MASTER: Feat = {
  name: FeatName.WEAPON_MASTER,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  options: [
    {
      isInfinite: true,
      section: "species",
      type: "abilityScores",
      options: [Ability.STRENGTH, Ability.DEXTERITY].map((ability) => ({
        text: ability,
        value: ability,
      })),
      upgrades: { times: 1 },
    },
    {
      isInfinite: false,
      section: "species",
      type: "weapons",
      options: WEAPON_GROUPS.map((weapon) => ({
        text: weapon.type,
        value: weapon.type,
      })),
      upgrades: { times: 4 },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have practiced extensively with a variety of weapons, gaining the following benefits:",
          createUnorderedListDescription([
            "Increase your Strength or Dexterity score by 1, to a maximum of 20.",
            "You gain proficiency with four weapons of your choice. Each one must be a simple or a martial weapon.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez pratiqué intensivement avec une variété d'armes, obtenant les avantages suivants :",
          createUnorderedListDescription([
            "Augmente votre score de Force ou de Dextérité de 1, jusqu'à un maximum de 20.",
            "Vous maîtrisez quatre armes de votre choix. Chaque arme doit être simple ou martiale.",
          ]),
        ],
      },
    ],
  },
};

export const FEATS_2014: Feat[] = [
  ACTOR,
  ALERT,
  ATHLETE,
  CHARGER,
  CROSSBOW_EXPERT,
  DEFENSIVE_DUELIST,
  DUAL_WIELDER,
  DUNGEON_DELVER,
  DURABLE,
  ELEMENTAL_ADEPT,
  GRAPPLER,
  GREAT_WEAPON_MASTER,
  HEALER,
  HEAVILY_ARMORED,
  HEAVY_ARMOR_MASTER,
  INSPIRING_LEADER,
  KEEN_MIND,
  LIGHTLY_ARMORED,
  LINGUIST,
  LUCKY,
  MAGE_SLAYER,
  MAGIC_INITIATE_BARD,
  MAGIC_INITIATE_CLERIC,
  MAGIC_INITIATE_DRUID,
  MAGIC_INITIATE_SORCERER,
  MAGIC_INITIATE_WARLOCK,
  MAGIC_INITIATE_WIZARD,
  MARTIAL_ADEPT,
  MEDIUM_ARMOR_MASTER,
  MOBILE,
  MODERATELY_ARMORED,
  MOUNTED_COMBATANT,
  OBSERVANT,
  POLEARM_MASTER,
  RESILIENT,
  RITUAL_CASTER_BARD,
  RITUAL_CASTER_CLERIC,
  RITUAL_CASTER_DRUID,
  RITUAL_CASTER_SORCERER,
  RITUAL_CASTER_WARLOCK,
  RITUAL_CASTER_WIZARD,
  SAVAGE_ATTACKER,
  SENTINEL,
  SHARPSHOOTER,
  SHIELD_MASTER,
  SKILLED,
  SKULKER,
  SPELL_SNIPER_BARD,
  SPELL_SNIPER_CLERIC,
  SPELL_SNIPER_DRUID,
  SPELL_SNIPER_SORCERER,
  SPELL_SNIPER_WARLOCK,
  SPELL_SNIPER_WIZARD,
  TAVERN_BRAWLER,
  TOUGH,
  WAR_CASTER,
  WEAPON_MASTER,
];
