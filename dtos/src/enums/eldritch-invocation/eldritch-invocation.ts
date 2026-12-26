import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { Character } from "~dtos/dto/character-dto";
import { ActionGrant } from "~dtos/types/action-grant";
import { OptionEffects, SpellGrant } from "~dtos/types/feature-effects.type";
import DescriptionText from "~dtos/utils/DescriptionText";
import { Ability } from "../ability";
import { ClassName } from "../class-name";
import { PactBoon } from "../pact-boon";
import { SightType } from "../sight-type";
import { SkillName } from "../skill-name";
import { SlotRecharge } from "../slot-recharge";
import { TimeUnit } from "../time-unit";
import { EldritchInvocationName } from "./eldritch-invocation-name";

export interface EldritchInvocation extends DescriptionText, OptionEffects {
  name: EldritchInvocationName;
  prerequisities?: (character: Character) => boolean;
  actionGrants?: ActionGrant[];
}

const atWill = (spellName: SpellName): SpellGrant => ({
  spellName,
  casting: { kind: "atWill" },
});

const withPactSlot = (spellName: SpellName): SpellGrant => ({
  spellName,
  casting: { kind: "pactSlot" },
});

const meetsEldritchBlastCondition = (character: Character) =>
  character.spells.some(
    ({ spell }) => spell.name === SpellName.ELDRITCH_BLAST,
  ) ||
  [character.choices.classSelection, character.choices.species]
    .flat()
    .some((choice) => choice.value === SpellName.ELDRITCH_BLAST);

const meetsLevelCondition = (character: Character, level: number) => {
  return (
    (character.classes.find(
      (characterClass) => characterClass.name === ClassName.WARLOCK,
    )?.level ?? 0) >= level
  );
};

const meetsPactCondition = (character: Character, pact: PactBoon) => {
  return character.choices.classSelection.some(
    (characterChoice) => characterChoice.value === pact,
  );
};

export const AGONIZING_BLAST: EldritchInvocation = {
  name: EldritchInvocationName.AGONIZING_BLAST,
  prerequisities: meetsEldritchBlastCondition,
  spellModifiers: [
    { spellName: SpellName.ELDRITCH_BLAST, damageAbility: Ability.CHARISMA },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you cast eldritch blast, add your Charisma modifier to the damage it deals on a hit.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous lancez une Explosion occulte, ajoutez votre modificateur de Charisme aux dégâts qu'elle inflige en cas de coup.",
        ],
      },
    ],
  },
};

export const ARMOR_OF_SHADOWS: EldritchInvocation = {
  name: EldritchInvocationName.ARMOR_OF_SHADOWS,
  spellGrants: [atWill(SpellName.MAGE_ARMOR)],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can cast mage armor on yourself at will, without expending a spell slot or material components.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez lancer une armure de mage sur vous-même à volonté, sans dépenser d'emplacement de sort ni de composants matériels.",
        ],
      },
    ],
  },
};

export const ASCENDANT_STEP: EldritchInvocation = {
  name: EldritchInvocationName.ASCENDANT_STEP,
  prerequisities: (character) => meetsLevelCondition(character, 9),
  spellGrants: [atWill(SpellName.LEVITATE)],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can cast levitate on yourself at will, without expending a spell slot or material components.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez lancer le sort lévitation sur vous-même à volonté, sans dépenser d'emplacement de sort ni de composants matériels.",
        ],
      },
    ],
  },
};

export const BEAST_SPEECH: EldritchInvocation = {
  name: EldritchInvocationName.BEAST_SPEECH,
  spellGrants: [atWill(SpellName.SPEAK_WITH_ANIMALS)],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can cast speak with animals at will, without expending a spell slot.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez lancer le sort Parler aux animaux à volonté, sans dépenser d'emplacement de sort.",
        ],
      },
    ],
  },
};

export const BEGUILING_INFLUENCE: EldritchInvocation = {
  name: EldritchInvocationName.BEGUILING_INFLUENCE,
  skills: [SkillName.DECEPTION, SkillName.PERSUASION],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You gain proficiency in the Deception and Persuasion skills.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous acquérez la maîtrise des habiletés de Tromperie et de Persuasion.",
        ],
      },
    ],
  },
};

export const BEWITCHING_WHISPERS: EldritchInvocation = {
  name: EldritchInvocationName.BEWITCHING_WHISPERS,
  prerequisities: (character) => meetsLevelCondition(character, 7),
  uses: { amount: 1, recharge: SlotRecharge.LONG_REST, rechargeAmount: "all" },
  spellGrants: [withPactSlot(SpellName.COMPULSION)],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can cast Compulsion once using a warlock spell slot. You can’t do so again until you finish a long rest.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez lancer Contrainte une fois en utilisant un emplacement de sort de démoniste. Vous ne pouvez pas le faire à nouveau avant d'avoir terminé un long repos.",
        ],
      },
    ],
  },
};

export const BOOK_OF_ANCIENT_SECRETS: EldritchInvocation = {
  name: EldritchInvocationName.BOOK_OF_ANCIENT_SECRETS,
  prerequisities: (character) => meetsPactCondition(character, PactBoon.TOME),
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can now inscribe magical rituals in your Book of Shadows. Choose two 1st-level spells that have the ritual tag from any class’s spell list (the two needn’t be from the same list). The spells appear in the book and don’t count against the number of spells you know. With your Book of Shadows in hand, you can cast the chosen spells as rituals. You can’t cast the spells except as rituals, unless you’ve learned them by some other means. You can also cast a warlock spell you know as a ritual if it has the ritual tag.",
          "On your adventures, you can add other ritual spells to your Book of Shadows. When you find such a spell, you can add it to the book if the spell’s level is equal to or less than half your warlock level (rounded up) and if you can spare the time to transcribe the spell. For each level of the spell, the transcription process takes 2 hours and costs 50GP for the rare inks needed to inscribe it.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez désormais inscrire des rituels magiques dans votre Livre des Ombres. Choisissez deux sorts de niveau 1 portant l'étiquette rituel dans la liste de sorts de n'importe quelle classe (les deux ne doivent pas nécessairement provenir de la même liste). Les sorts apparaissent dans le livre et ne comptent pas dans le nombre de sorts que vous connaissez. Avec votre Livre des Ombres en main, vous pouvez lancer les sorts choisis comme des rituels. Vous ne pouvez pas lancer les sorts autrement que sous forme de rituels, à moins que vous ne les ayez appris par un autre moyen. Vous pouvez également lancer un sort de démoniste que vous connaissez comme un rituel s'il porte l'étiquette rituel.",
          "Au cours de vos aventures, vous pouvez ajouter d'autres sorts rituels à votre Livre des Ombres. Lorsque vous trouvez un tel sort, vous pouvez l'ajouter au livre si le niveau du sort est égal ou inférieur à la moitié de votre niveau de démoniste (arrondi au supérieur) et si vous pouvez consacrer du temps à la transcription du sort. Pour chaque niveau du sort, le processus de transcription prend 2 heures et coûte 50GP pour les encres rares nécessaires à son inscription.",
        ],
      },
    ],
  },
};

export const CHAINS_OF_CARCERI: EldritchInvocation = {
  name: EldritchInvocationName.CHAINS_OF_CARCERI,
  prerequisities: (character) =>
    meetsLevelCondition(character, 15) &&
    meetsPactCondition(character, PactBoon.CHAIN),
  spellGrants: [atWill(SpellName.HOLD_MONSTER)],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can cast hold monster at will — targeting a celestial, fiend, or elemental — without expending a spell slot or material components. You must finish a long rest before you can use this invocation on the same creature again.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez lancer à volonté l'invocation « Emprisonnement de monstre » (ciblant un céleste, un démon ou un élémentaire) sans dépenser d'emplacement de sort ni de composants matériels. Vous devez terminer un long repos avant de pouvoir réutiliser cette invocation sur la même créature.",
        ],
      },
    ],
  },
};

export const DEVILS_SIGHT: EldritchInvocation = {
  name: EldritchInvocationName.DEVILS_SIGHT,
  sight: {
    [SightType.BLINDSIGHT]: 0,
    [SightType.DARKVISION]: 120,
    [SightType.TREMORSENSE]: 0,
    [SightType.TRUESIGHT]: 0,
  },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can see normally in darkness, both magical and nonmagical, to a distance of 120 feet.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez voir normalement dans l'obscurité, à la fois magique et non magique, jusqu'à une distance de 120 pieds.",
        ],
      },
    ],
  },
};

export const DREADFUL_WORD: EldritchInvocation = {
  name: EldritchInvocationName.DREADFUL_WORD,
  prerequisities: (character) => meetsLevelCondition(character, 7),
  uses: { amount: 1, recharge: SlotRecharge.LONG_REST, rechargeAmount: "all" },
  spellGrants: [withPactSlot(SpellName.CONFUSION)],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can cast Confusion once using a warlock spell slot. You can’t do so again until you finish a long rest.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez lancer Confusion une fois en utilisant un emplacement de sort de démoniste. Vous ne pouvez pas le faire à nouveau avant d'avoir terminé un long repos.",
        ],
      },
    ],
  },
};

export const ELDRITCH_SIGHT: EldritchInvocation = {
  name: EldritchInvocationName.ELDRITCH_SIGHT,
  spellGrants: [atWill(SpellName.DETECT_MAGIC)],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can cast Detect Magic at will, without expending a spell slot.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez lancer Détection de Magie à volonté, sans dépenser d'emplacement de sort.",
        ],
      },
    ],
  },
};

export const ELDRITCH_SPEAR: EldritchInvocation = {
  name: EldritchInvocationName.ELDRITCH_SPEAR,
  prerequisities: meetsEldritchBlastCondition,
  spellModifiers: [{ spellName: SpellName.ELDRITCH_BLAST, range: 300 }],
  descriptionEn: {
    paragraphs: [
      {
        content: ["When you cast Eldritch Blast, its range is 300 feet."],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous lancez une Explosion occulte, sa portée est de 300 pieds.",
        ],
      },
    ],
  },
};

export const EYE_OF_THE_RUNE_KEEPER: EldritchInvocation = {
  name: EldritchInvocationName.EYE_OF_THE_RUNE_KEEPER,
  descriptionEn: {
    paragraphs: [
      {
        content: ["You can read all writing."],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: ["Vous pouvez lire toutes les écritures."],
      },
    ],
  },
};

export const FIENDISH_VIGOR: EldritchInvocation = {
  name: EldritchInvocationName.FIENDISH_VIGOR,
  spellGrants: [atWill(SpellName.FALSE_LIFE)],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can cast False Life on yourself at will as a 1st-level spell, without expending a spell slot or material components.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez lancer le sort « Fausse vie » sur vous-même à volonté en tant que sort de niveau 1, sans dépenser d'emplacement de sort ni de composants matériels.",
        ],
      },
    ],
  },
};

export const GAZE_OF_TWO_MINDS: EldritchInvocation = {
  name: EldritchInvocationName.GAZE_OF_TWO_MINDS,
  actionGrants: [
    {
      kind: "action",
      nameEn: "Gaze of Two Minds",
      nameFr: "Regard de deux esprits",
      actionTime: TimeUnit.ACTION,
      shortDescriptionEn:
        "You can use your action to touch a willing humanoid and perceive through its senses until the end of your next turn. As long as the creature is on the same plane of existence as you, you can use your action on subsequent turns to maintain this connection, extending the duration until the end of your next turn. While perceiving through the other creature’s senses, you benefit from any special senses possessed by that creature, and you are blinded and deafened to your own surroundings.",
      shortDescriptionFr:
        "Vous pouvez utiliser votre action pour toucher un humanoïde consentant et percevoir grâce à ses sens jusqu'à la fin de votre prochain tour. Tant que la créature est sur le même plan d'existence que vous, vous pouvez utiliser votre action lors des tours suivants pour maintenir cette connexion, prolongeant ainsi la durée jusqu'à la fin de votre prochain tour. Pendant que vous percevez grâce aux sens de l'autre créature, vous bénéficiez de tous les sens spéciaux possédés par cette créature, et vous êtes aveuglé et assourdi par votre propre environnement.",
      isGranted: true,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can use your action to touch a willing humanoid and perceive through its senses until the end of your next turn. As long as the creature is on the same plane of existence as you, you can use your action on subsequent turns to maintain this connection, extending the duration until the end of your next turn. While perceiving through the other creature’s senses, you benefit from any special senses possessed by that creature, and you are blinded and deafened to your own surroundings.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez utiliser votre action pour toucher un humanoïde consentant et percevoir grâce à ses sens jusqu'à la fin de votre prochain tour. Tant que la créature est sur le même plan d'existence que vous, vous pouvez utiliser votre action lors des tours suivants pour maintenir cette connexion, prolongeant ainsi la durée jusqu'à la fin de votre prochain tour. Pendant que vous percevez grâce aux sens de l'autre créature, vous bénéficiez de tous les sens spéciaux possédés par cette créature, et vous êtes aveuglé et assourdi par votre propre environnement.",
        ],
      },
    ],
  },
};

export const LIFEDRINKER: EldritchInvocation = {
  name: EldritchInvocationName.LIFEDRINKER,
  prerequisities: (character) =>
    meetsLevelCondition(character, 12) &&
    meetsPactCondition(character, PactBoon.BLADE),
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you hit a creature with your pact weapon, the creature takes extra necrotic damage equal to your Charisma modifier (minimum 1).",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous frappez une créature avec votre arme de pacte, la créature subit des dégâts nécrotiques supplémentaires égaux à votre modificateur de Charisme (minimum 1).",
        ],
      },
    ],
  },
};

export const MASK_OF_MANY_FACES: EldritchInvocation = {
  name: EldritchInvocationName.MASK_OF_MANY_FACES,
  spellGrants: [atWill(SpellName.DISGUISE_SELF)],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can cast Disguise Self at will, without expending a spell slot.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez lancer Déguisement à volonté, sans dépenser d'emplacement de sort.",
        ],
      },
    ],
  },
};

export const MASTER_OF_MYRIAD_FORMS: EldritchInvocation = {
  name: EldritchInvocationName.MASTER_OF_MYRIAD_FORMS,
  prerequisities: (character) => meetsLevelCondition(character, 15),
  spellGrants: [atWill(SpellName.ALTER_SELF)],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can cast Alter Self at will, without expending a spell slot.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez lancer un sort d'altération personnelle à volonté, sans dépenser d'emplacement de sort.",
        ],
      },
    ],
  },
};

export const MINIONS_OF_CHAOS: EldritchInvocation = {
  name: EldritchInvocationName.MINIONS_OF_CHAOS,
  prerequisities: (character) => meetsLevelCondition(character, 9),
  uses: { amount: 1, recharge: SlotRecharge.LONG_REST, rechargeAmount: "all" },
  spellGrants: [withPactSlot(SpellName.CONJURE_ELEMENTAL)],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can cast Conjure Elemental once using a warlock spell slot. You can’t do so again until you finish a long rest.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez lancer Invocation élémentaire une fois en utilisant un emplacement de sort de démoniste. Vous ne pouvez pas le faire à nouveau avant d'avoir terminé un long repos.",
        ],
      },
    ],
  },
};

export const MIRE_THE_MIND: EldritchInvocation = {
  name: EldritchInvocationName.MIRE_THE_MIND,
  prerequisities: (character) => meetsLevelCondition(character, 5),
  uses: { amount: 1, recharge: SlotRecharge.LONG_REST, rechargeAmount: "all" },
  spellGrants: [withPactSlot(SpellName.SLOW)],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can cast Slow once using a warlock spell slot. You can’t do so again until you finish a long rest.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez lancer Lenteur une fois en utilisant un emplacement de sort de démoniste. Vous ne pouvez pas le faire à nouveau avant d'avoir terminé un long repos.",
        ],
      },
    ],
  },
};

export const MISTY_VISION: EldritchInvocation = {
  name: EldritchInvocationName.MISTY_VISION,
  spellGrants: [atWill(SpellName.SILENT_IMAGE)],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can cast Silent Image at will, without expending a spell slot or material components.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez lancer Image silencieuse à volonté, sans dépenser d'emplacement de sort ni de composants matériels.",
        ],
      },
    ],
  },
};

export const ONE_WITH_SHADOWS: EldritchInvocation = {
  name: EldritchInvocationName.ONE_WITH_SHADOWS,
  prerequisities: (character) => meetsLevelCondition(character, 5),
  actionGrants: [
    {
      kind: "action",
      nameEn: "One with Shadows",
      nameFr: "Maître des ombres",
      actionTime: TimeUnit.ACTION,
      shortDescriptionEn:
        "When you are in an area of dim light or darkness, you can use your action to become invisible until you move or take an action or a reaction.",
      shortDescriptionFr:
        "Lorsque vous vous trouvez dans une zone de faible luminosité ou d'obscurité, vous pouvez utiliser votre action pour devenir invisible jusqu'à ce que vous bougiez ou que vous effectuiez une action ou une réaction.",
      isGranted: true,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you are in an area of dim light or darkness, you can use your action to become invisible until you move or take an action or a reaction.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous vous trouvez dans une zone de faible luminosité ou d'obscurité, vous pouvez utiliser votre action pour devenir invisible jusqu'à ce que vous bougiez ou que vous effectuiez une action ou une réaction.",
        ],
      },
    ],
  },
};

export const OTHERWORDLY_LEAP: EldritchInvocation = {
  name: EldritchInvocationName.OTHERWORDLY_LEAP,
  prerequisities: (character) => meetsLevelCondition(character, 9),
  spellGrants: [atWill(SpellName.JUMP)],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can cast Jump on yourself at will, without expending a spell slot or material components.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez lancer le sort de Saut sur vous-même à volonté, sans dépenser d'emplacement de sort ni de composants matériels.",
        ],
      },
    ],
  },
};

export const REPELLING_BLAST: EldritchInvocation = {
  name: EldritchInvocationName.REPELLING_BLAST,
  prerequisities: meetsEldritchBlastCondition,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you hit a creature with Eldritch Blast, you can push the creature up to 10 feet away from you in a straight line.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous frappez une créature avec une Explosion occulte, vous pouvez pousser la créature jusqu'à 10 pieds de vous en ligne droite.",
        ],
      },
    ],
  },
};

export const SCULPTOR_OF_FLESH: EldritchInvocation = {
  name: EldritchInvocationName.SCULPTOR_OF_FLESH,
  prerequisities: (character) => meetsLevelCondition(character, 7),
  uses: { amount: 1, recharge: SlotRecharge.LONG_REST, rechargeAmount: "all" },
  spellGrants: [withPactSlot(SpellName.POLYMORPH)],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can cast Polymorph once using a warlock spell slot. You can’t do so again until you finish a long rest.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez lancer Polymorphisme une fois en utilisant un emplacement de sort de démoniste. Vous ne pouvez pas le faire à nouveau avant d'avoir terminé un long repos.",
        ],
      },
    ],
  },
};

export const SIGN_OF_ILL_OMEN: EldritchInvocation = {
  name: EldritchInvocationName.SIGN_OF_ILL_OMEN,
  prerequisities: (character) => meetsLevelCondition(character, 5),
  uses: { amount: 1, recharge: SlotRecharge.LONG_REST, rechargeAmount: "all" },
  spellGrants: [withPactSlot(SpellName.BESTOW_CURSE)],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can cast Bestow Curse once using a warlock spell slot. You can’t do so again until you finish a long rest.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez lancer Jeter une malédiction une fois en utilisant un emplacement de sort de démoniste. Vous ne pouvez pas le faire à nouveau avant d'avoir terminé un long repos.",
        ],
      },
    ],
  },
};

export const THIEF_OF_FIVE_FATES: EldritchInvocation = {
  name: EldritchInvocationName.THIEF_OF_FIVE_FATES,
  uses: { amount: 1, recharge: SlotRecharge.LONG_REST, rechargeAmount: "all" },
  spellGrants: [withPactSlot(SpellName.BANE)],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can cast Bane once using a warlock spell slot. You can’t do so again until you finish a long rest.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez lancer Fléau une fois en utilisant un emplacement de sort de démoniste. Vous ne pouvez pas le faire à nouveau avant d'avoir terminé un long repos.",
        ],
      },
    ],
  },
};

export const THIRSTING_BLADE: EldritchInvocation = {
  name: EldritchInvocationName.THIRSTING_BLADE,
  prerequisities: (character) =>
    meetsLevelCondition(character, 5) &&
    meetsPactCondition(character, PactBoon.BLADE),
  actionGrants: [
    {
      kind: "action",
      nameEn: "Thirsting Blade",
      nameFr: "Lame de soif",
      actionTime: TimeUnit.SPECIAL,
      shortDescriptionEn:
        "You can attack with your pact weapon twice, instead of once, whenever you take the Attack action on your turn.",
      shortDescriptionFr:
        "Vous pouvez attaquer avec votre arme de pacte deux fois, au lieu d'une, à chaque fois que vous effectuez l'action Attaquer pendant votre tour.",
      isGranted: true,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can attack with your pact weapon twice, instead of once, whenever you take the Attack action on your turn.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez attaquer avec votre arme de pacte deux fois, au lieu d'une, à chaque fois que vous effectuez l'action Attaquer pendant votre tour.",
        ],
      },
    ],
  },
};

export const VISIONS_OF_DISTANT_REALMS: EldritchInvocation = {
  name: EldritchInvocationName.VISIONS_OF_DISTANT_REALMS,
  prerequisities: (character) => meetsLevelCondition(character, 15),
  spellGrants: [atWill(SpellName.ARCANE_EYE)],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can cast Arcane Eye at will, without expending a spell slot.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez lancer œil arcanique à volonté, sans dépenser d'emplacement de sort.",
        ],
      },
    ],
  },
};

export const VOICE_OF_THE_CHAIN_MASTER: EldritchInvocation = {
  name: EldritchInvocationName.VOICE_OF_THE_CHAIN_MASTER,
  prerequisities: (character) => meetsPactCondition(character, PactBoon.CHAIN),
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can communicate telepathically with your familiar and perceive through your familiar’s senses as long as you are on the same plane of existence. Additionally, while perceiving through your familiar’s senses, you can also speak through your familiar in your own voice, even if your familiar is normally incapable of speech.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez communiquer par télépathie avec votre familier et percevoir à travers ses sens tant que vous êtes sur le même plan d’existence. De plus, tout en percevant à travers ses sens, vous pouvez également parler à travers lui avec votre propre voix, même si votre familier est normalement incapable de parler.",
        ],
      },
    ],
  },
};

export const WHISPERS_OF_THE_GRAVE: EldritchInvocation = {
  name: EldritchInvocationName.WHISPERS_OF_THE_GRAVE,
  prerequisities: (character) => meetsLevelCondition(character, 9),
  spellGrants: [atWill(SpellName.SPEAK_WITH_DEAD)],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can cast Speak with Dead at will, without expending a spell slot.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez lancer le sort Parler aux morts à volonté, sans dépenser d'emplacement de sort.",
        ],
      },
    ],
  },
};

export const WITCH_SIGHT: EldritchInvocation = {
  name: EldritchInvocationName.WITCH_SIGHT,
  prerequisities: (character) => meetsLevelCondition(character, 15),
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can see the true form of any shapechanger or creature concealed by illusion or transmutation magic while the creature is within 30 feet of you and within line of sight.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez voir la véritable forme de tout métamorphe ou créature dissimulée par une illusion ou une magie de transmutation lorsque la créature se trouve à moins de 30 pieds de vous et dans votre ligne de vue.",
        ],
      },
    ],
  },
};

export const ELDRITCH_INVOCATIONS: EldritchInvocation[] = [
  AGONIZING_BLAST,
  ARMOR_OF_SHADOWS,
  ASCENDANT_STEP,
  BEAST_SPEECH,
  BEGUILING_INFLUENCE,
  BEWITCHING_WHISPERS,
  BOOK_OF_ANCIENT_SECRETS,
  CHAINS_OF_CARCERI,
  DEVILS_SIGHT,
  DREADFUL_WORD,
  ELDRITCH_SIGHT,
  ELDRITCH_SPEAR,
  EYE_OF_THE_RUNE_KEEPER,
  FIENDISH_VIGOR,
  GAZE_OF_TWO_MINDS,
  LIFEDRINKER,
  MASK_OF_MANY_FACES,
  MASTER_OF_MYRIAD_FORMS,
  MINIONS_OF_CHAOS,
  MIRE_THE_MIND,
  MISTY_VISION,
  ONE_WITH_SHADOWS,
  OTHERWORDLY_LEAP,
  REPELLING_BLAST,
  SCULPTOR_OF_FLESH,
  SIGN_OF_ILL_OMEN,
  THIEF_OF_FIVE_FATES,
  THIRSTING_BLADE,
  VISIONS_OF_DISTANT_REALMS,
  VOICE_OF_THE_CHAIN_MASTER,
  WHISPERS_OF_THE_GRAVE,
  WITCH_SIGHT,
];
