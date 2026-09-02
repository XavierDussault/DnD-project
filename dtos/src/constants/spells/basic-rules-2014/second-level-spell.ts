import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { Ability } from "~dtos/enums/ability";
import { ClassName } from "~dtos/enums/class-name";
import { DamageType } from "~dtos/enums/damage-type";
import { ShapeName } from "~dtos/enums/shape-name";
import { Source } from "~dtos/enums/source";
import { SpellComponent } from "~dtos/enums/spells/spellComponents";
import { TimeUnit } from "~dtos/enums/time-unit";
import Spell from "~dtos/types/spell.type";
import { createUnorderedListDescription } from "~dtos/utils/descriptionsUtils";
import {
  ABJURATION,
  CONJURATION,
  DIVINATION,
  ENCHANTMENT,
  EVOCATION,
  ILLUSION,
  NECROMANCY,
  TRANSMUTATION,
} from "../school-of-magic";

export const AID: Spell = {
  name: SpellName.AID,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A tiny strip of white cloth",
      fr: "Une petite bande de tissu blanc",
    },
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.PALADIN, ClassName.ARTIFICER],
  damage: { type: DamageType.HEALING, value: 5 },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 3,
      every: 1,
      increaseBy: 5,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Your spell bolsters your allies with toughness and resolve. Choose up to three creatures within range. Each target's hit point maximum and current hit points increase by 5 for the duration.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 3rd level or higher, a target's hit points increase by an additional 5 for each slot level above 2nd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Votre sort renforce vos alliés en leur conférant endurance et détermination. Choisissez jusqu'à trois créatures à portée. Le maximum de points de vie et les points de vie actuels de chaque cible augmentent de 5 pendant la durée.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, les points de vie d'une cible augmentent de 5 supplémentaires pour chaque niveau d'emplacement au-dessus du niveau 2.",
        ],
      },
    ],
  },
};

export const ALTER_SELF: Spell = {
  name: SpellName.ALTER_SELF,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD, ClassName.ARTIFICER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You assume a different form. When you cast the spell, choose one of the following options, the effects of which last for the duration of the spell. While the spell lasts, you can end one option as an action to gain the benefits of a different one.",
          "<strong>Aquatic Adaptation.</strong> You adapt your body to an aquatic environment, sprouting gills and growing webbing between your fingers. You can breathe underwater and gain a swimming speed equal to your walking speed.",
          "<strong>Change Appearance.</strong> You transform your appearance. You decide what you look like, including your height, weight, facial features, sound of your voice, hair length, coloration, and distinguishing characteristics, if any. You can make yourself appear as a member of another race, though none of your statistics change. You also can't appear as a creature of a different size than you, and your basic shape stays the same; if you're bipedal, you can't use this spell to become quadrupedal, for instance. At any time for the duration of the spell, you can use your action to change your appearance in this way again.",
          "<strong>Natural Weapons.</strong> You grow claws, fangs, spines, horns, or a different natural weapon of your choice. Your unarmed strikes deal 1d6 bludgeoning, piercing, or slashing damage, as appropriate to the natural weapon you chose, and you are proficient with your unarmed strikes. Finally, the natural weapon is magic and you have a +1 bonus to the attack and damage rolls you make using it.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous prenez une forme différente. Lorsque vous lancez le sort, choisissez l'une des options suivantes, dont les effets durent toute la durée du sort. Pendant la durée du sort, vous pouvez mettre fin à une option comme action pour bénéficier des avantages d'une autre.",
          "<strong>Adaptation aquatique.</strong> Vous adaptez votre corps à un environnement aquatique, en faisant pousser des branchies et des palmures entre vos doigts. Vous pouvez respirer sous l'eau et gagner une vitesse de nage égale à votre vitesse de marche.",
          "<strong>Changement d'apparence.</strong> Vous transformez votre apparence. Vous décidez de votre apparence, notamment de votre taille, de votre poids, de vos traits du visage, du son de votre voix, de la longueur de vos cheveux, de votre coloration et de vos caractéristiques distinctives, le cas échéant. Vous pouvez vous faire apparaître comme un membre d'une autre race, bien qu'aucune de vos statistiques ne change. Vous ne pouvez pas non plus apparaître comme une créature d'une taille différente de la vôtre, et votre forme de base reste la même ; si vous êtes bipède, vous ne pouvez pas utiliser ce sort pour devenir quadrupède, par exemple. À tout moment pendant la durée du sort, vous pouvez utiliser votre action pour changer à nouveau d'apparence de cette manière.",
          "<strong>Armes naturelles.</strong> Vous faites pousser des griffes, des crocs, des épines, des cornes ou une autre arme naturelle de votre choix. Vos coups à mains nues infligent 1d6 dégâts contondants, perforants ou tranchants, selon l'arme naturelle que vous avez choisie, et vous maîtrisez vos coups à mains nues. Enfin, l'arme naturelle est magique et vous avez un bonus de +1 aux jets d'attaque et de dégâts que vous faites en l'utilisant.",
        ],
      },
    ],
  },
};

export const ANIMAL_MESSENGER: Spell = {
  name: SpellName.ANIMAL_MESSENGER,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: true,
  range: 30,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A morsel of food",
      fr: "Un morceau de nourriture",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: false,
  school: ENCHANTMENT,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.DRUID, ClassName.RANGER],
  scaling: [
    {
      by: "spellSlot",
      kind: "duration",
      startAt: 3,
      every: 1,
      increaseBy: 0,
      extendsDuration: true,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          `By means of this spell, you use an animal to deliver a message. Choose a Tiny beast you can see within range, such as a squirrel, a blue jay, or a bat. You specify a location, which you must have visited, and a recipient who matches a general description, such as "a man or woman dressed in the uniform of the town guard" or "a red-haired dwarf wearing a pointed hat." You also speak a message of up to twenty-five words. The target beast travels for the duration of the spell toward the specified location, covering about 50 miles per 24 hours for a flying messenger, or 25 miles for other animals.`,
          "When the messenger arrives, it delivers your message to the creature that you described, replicating the sound of your voice. The messenger speaks only to a creature matching the description you gave. If the messenger doesn't reach its destination before the spell ends, the message is lost, and the beast makes its way back to where you cast this spell.",
          "<strong>At Higher Levels.</strong> If you cast this spell using a spell slot of 3rd level or higher, the duration of the spell increases by 48 hours for each slot level above 2nd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          `Avec ce sort, vous utilisez un animal pour délivrer un message. Choisissez une petite bête que vous pouvez voir à portée, comme un écureuil, un geai bleu ou une chauve-souris. Vous spécifiez un lieu, que vous devez avoir visité, et un destinataire qui correspond à une description générale, comme "un homme ou une femme vêtu de l'uniforme de la garde de la ville" ou "un nain aux cheveux roux portant un chapeau pointu". Vous prononcez également un message de vingt-cinq mots maximum. La bête ciblée se déplace pendant la durée du sort vers l'emplacement spécifié, parcourant environ 50 miles par 24 heures pour un messager volant, ou 25 miles pour les autres animaux.`,
          "Lorsque le messager arrive, il délivre votre message à la créature que vous avez décrite, en reproduisant le son de votre voix. Le messager ne parle qu'à une créature correspondant à la description que vous avez donnée. Si le messager n'atteint pas sa destination avant la fin du sort, le message est perdu et la bête retourne à l'endroit où vous avez lancé ce sort.",
          "<strong>Aux niveaux supérieurs.</strong> Si vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, la durée du sort augmente de 48 heures pour chaque niveau d'emplacement au-dessus du niveau 2.",
        ],
      },
    ],
  },
};

export const ARCANE_LOCK: Spell = {
  name: SpellName.ARCANE_LOCK,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Gold dust worth at least 25gp, which the spell consumes",
      fr: "Poussière d'or d'une valeur d'au moins 25gp, que le sort consomme",
    },
  },
  duration: { value: -1 },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD, ClassName.ARTIFICER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a closed door, window, gate, chest, or other entryway, and it becomes locked for the duration. You and the creatures you designate when you cast this spell can open the object normally. You can also set a password that, when spoken within 5 feet of the object, suppresses this spell for 1 minute. Otherwise, it is impassable until it is broken or the spell is dispelled or suppressed. Casting knock on the object suppresses arcane lock for 10 minutes.",
          "While affected by this spell, the object is more difficult to break or force open; the DC to break it or pick any locks on it increases by 10.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez une porte, une fenêtre, un portail, un coffre ou une autre entrée fermée, et elle se verrouille pendant la durée du sort. Vous et les créatures que vous désignez lorsque vous lancez ce sort pouvez ouvrir l'objet normalement. Vous pouvez également définir un mot de passe qui, lorsqu'il est prononcé à moins de 5 pieds de l'objet, supprime ce sort pendant 1 minute. Sinon, il est infranchissable jusqu'à ce qu'il soit brisé ou que le sort soit dissipé ou supprimé. Lancer un coup sur l'objet supprime le verrou arcanique pendant 10 minutes.",
          "Lorsque ce sort est affecté, l'objet est plus difficile à briser ou à forcer; le DC pour le briser ou crocheter une serrure augmente de 10.",
        ],
      },
    ],
  },
};

export const AUGURY: Spell = {
  name: SpellName.AUGURY,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: true,
  range: -1,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Specially marked sticks, bones, or similar tokens worth at least 25gp",
      fr: "Bâtons, os ou objets similaires spécialement marqués d'une valeur d'au moins 25gp",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "By casting gem-inlaid sticks, rolling dragon bones, laying out ornate cards, or employing some other divining tool, you receive an omen from an otherworldly entity about the results of a specific course of action that you plan to take within the next 30 minutes. The DM chooses from the following possible omens:",
          createUnorderedListDescription([
            "<strong>Weal,</strong> for good results",
            "<strong>Woe,</strong> for bad results",
            "<strong>Weal and woe,</strong> for good and bad results",
            "<strong>Nothing,</strong> for results that aren't especially good or bad",
          ]),
          "The spell doesn't take into account any possible circumstances that might change the outcome, such as the casting of additional spells or the loss or gain of a companion.",
          "If you cast the spell two or more times before completing your next long rest, there is a cumulative 25 percent chance for each casting after the first that you get a random reading. The DM makes this roll in secret.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "En jetant des bâtons incrustés de pierres précieuses, en roulant des os de dragon, en disposant des cartes ornées ou en utilisant un autre outil de divination, vous recevez un présage d'une entité d'un autre monde concernant les résultats d'une ligne de conduite spécifique que vous prévoyez de prendre dans les 30 prochaines minutes. Le DM choisit parmi les présages possibles suivants :",
          createUnorderedListDescription([
            "<strong>Bien-être</strong> pour de bons résultats",
            "<strong>Malheur</strong> pour de mauvais résultats",
            "<strong>Bien-être et malheur</strong> pour de bons et de mauvais résultats",
            "<strong>Rien</strong> pour des résultats qui ne sont pas particulièrement bons ou mauvais",
          ]),
          "Le sort ne prend pas en compte les circonstances possibles qui pourraient changer le résultat, comme le lancement de sorts supplémentaires ou la perte ou le gain d'un compagnon.",
          "Si vous lancez le sort deux fois ou plus avant de terminer votre prochain long repos, il y a une chance cumulative de 25 pour cent pour chaque lancement après le premier que vous obteniez une lecture aléatoire. Le DM fait ce jet en secret.",
        ],
      },
    ],
  },
};

export const BARKSKIN: Spell = {
  name: SpellName.BARKSKIN,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A handful of oak bark",
      fr: "Une poignée d'écorce de chêne",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.RANGER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a willing creature. Until the spell ends, the target's skin has a rough, bark-like appearance, and the target's AC can't be less than 16, regardless of what kind of armor it is wearing.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature consentante. Jusqu'à la fin du sort, la peau de la cible a une apparence rugueuse, semblable à de l'écorce, et sa AC ne peut pas être inférieure à 16, quel que soit le type d'armure qu'elle porte.",
        ],
      },
    ],
  },
};

export const BEAST_SENSE: Spell = {
  name: SpellName.BEAST_SENSE,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: true,
  range: 0,
  components: {
    values: [SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.RANGER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a willing beast. For the duration of the spell, you can use your action to see through the beast’s eyes and hear what it hears, and continue to do so until you use your action to return to your normal senses.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez une bête consentante. Pendant la durée du sort, vous pouvez utiliser votre action pour voir à travers les yeux de la bête et entendre ce qu'elle entend, et continuer à le faire jusqu'à ce que vous utilisiez votre action pour retrouver vos sens normaux.",
        ],
      },
    ],
  },
};

export const BLIDNESS_DEAFNESS: Spell = {
  name: SpellName.BLIDNESS_DEAFNESS,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: false,
  school: NECROMANCY,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.SORCERER,
    ClassName.WIZARD,
  ],
  baseCount: 1,
  scaling: [
    {
      by: "spellSlot",
      kind: "targets",
      startAt: 3,
      every: 1,
      increaseBy: 1,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can blind or deafen a foe. Choose one creature that you can see within range to make a Constitution saving throw. If it fails, the target is either blinded or deafened (your choice) for the duration. At the end of each of its turns, the target can make a Constitution saving throw. On a success, the spell ends.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 3rd level or higher, you can target one additional creature for each slot level above 2nd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez aveugler ou rendre sourd un ennemi. Choisissez une créature que vous pouvez voir à portée pour effectuer un jet de sauvegarde de Constitution. Si elle échoue, la cible est soit aveuglée, soit rendue sourde (au choix) pendant la durée. À la fin de chacun de ses tours, la cible peut effectuer un jet de sauvegarde de Constitution. En cas de réussite, le sort prend fin.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, vous pouvez cibler une créature supplémentaire pour chaque niveau d'emplacement au-dessus du niveau 2.",
        ],
      },
    ],
  },
};

export const BLUR: Spell = {
  name: SpellName.BLUR,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD, ClassName.ARTIFICER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Your body becomes blurred, shifting and wavering to all who can see you. For the duration, any creature has disadvantage on attack rolls against you. An attacker is immune to this effect if it doesn't rely on sight, as with blindsight, or can see through illusions, as with truesight.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Votre corps devient flou, changeant et vacillant pour tous ceux qui peuvent vous voir. Pendant la durée du sort, toute créature subit un désavantage sur les jets d'attaque contre vous. Un attaquant est immunisé contre cet effet s'il ne compte pas sur la vue, comme avec la vision aveugle, ou s'il peut voir à travers les illusions, comme avec la vision pure.",
        ],
      },
    ],
  },
};

export const BRANDING_SMITE: Spell = {
  name: SpellName.BRANDING_SMITE,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.PALADIN],
  damage: { type: DamageType.RADIANT, value: { amount: 2, dieValue: 6 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 3,
      every: 1,
      increaseBy: { amount: 1, dieValue: 6 },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "The next time you hit a creature with a weapon attack before this spell ends, the weapon gleams with astral radiance as you strike. The attack deals an extra 2d6 radiant damage to the target, which becomes visible if it is invisible, and the target sheds dim light in a 5-foot radius and can’t become invisible until the spell ends.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 3rd level or higher, the extra damage increases by 1d6 for each slot level above 2nd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "La prochaine fois que vous frappez une créature avec une attaque d'arme avant la fin de ce sort, l'arme brille d'un éclat astral lorsque vous frappez. L'attaque inflige 2d6 dégâts radiants supplémentaires à la cible, qui deviennent visibles si elle est invisible, et la cible projette une faible lumière dans un rayon de 5 pieds et ne peut pas devenir invisible avant la fin du sort.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, les dégâts supplémentaires augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du niveau 2.",
        ],
      },
    ],
  },
};

export const CALM_EMOTIONS: Spell = {
  name: SpellName.CALM_EMOTIONS,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  area: {
    distance: 20,
    type: ShapeName.SPHERE,
  },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ENCHANTMENT,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.CLERIC],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You attempt to suppress strong emotions in a group of people. Each humanoid in a 20-foot-radius sphere centered on a point you choose within range must make a Charisma saving throw; a creature can choose to fail this saving throw if it wishes. If a creature fails its saving throw, choose one of the following two effects.",
          "You can suppress any effect causing a target to be charmed or frightened. When this spell ends, any suppressed effect resumes, provided that its duration has not expired in the meantime.",
          "Alternatively, you can make a target indifferent about creatures of your choice that it is hostile toward. This indifference ends if the target is attacked or harmed by a spell or if it witnesses any of its friends being harmed. When the spell ends, the creature becomes hostile again, unless the DM rules otherwise.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous tentez de supprimer les émotions fortes d'un groupe de personnes. Chaque humanoïde dans une sphère de 20 pieds de rayon centrée sur un point que vous choisissez à portée doit effectuer un jet de sauvegarde de Charisme ; une créature peut choisir d'échouer ce jet de sauvegarde si elle le souhaite. Si une créature échoue à son jet de sauvegarde, choisissez l'un des deux effets suivants.",
          "Vous pouvez supprimer tout effet provoquant le charme ou l'effroi d'une cible. Lorsque ce sort se termine, tout effet supprimé reprend, à condition que sa durée n'ait pas expiré entre-temps.",
          "Vous pouvez également rendre une cible indifférente aux créatures de votre choix envers lesquelles elle est hostile. Cette indifférence prend fin si la cible est attaquée ou blessée par un sort ou si elle voit l'un de ses amis se faire blesser. Lorsque le sort se termine, la créature redevient hostile, à moins que le DM n'en décide autrement.",
        ],
      },
    ],
  },
};

export const CLOUD_OF_DAGGERS: Spell = {
  name: SpellName.CLOUD_OF_DAGGERS,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A sliver of glass",
      fr: "Un éclat de verre",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
  damage: { type: DamageType.SLASHING, value: { amount: 4, dieValue: 4 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 3,
      every: 1,
      increaseBy: { amount: 2, dieValue: 4 },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You fill the air with spinning daggers in a cube 5 feet on each side, centered on a point you choose within range. A creature takes 4d4 slashing damage when it enters the spell’s area for the first time on a turn or starts its turn there",
          "<strong>At Higher Levels.</strong> W hen you cast this spell using a spell slot of 3rd level or higher, the damage increases by 2d4 for each slot level above 2nd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous emplissez l'air de dagues tournoyantes dans un cube de 5 pieds de côté, centré sur un point de votre choix à portée. Une créature subit 4d4 dégâts tranchants lorsqu'elle entre dans la zone d'effet du sort pour la première fois lors d'un tour ou y commence son tour.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort avec un emplacement de sort de niveau 3 ou supérieur, les dégâts augmentent de 2d4 pour chaque niveau d'emplacement au-dessus du niveau 2.",
        ],
      },
    ],
  },
};

export const CONTINUAL_FLAME: Spell = {
  name: SpellName.CONTINUAL_FLAME,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Ruby dust worth 50gp, which the spell consumes",
      fr: "Poussière de rubis d'une valeur de 50gp, que le sort consomme",
    },
  },
  duration: { value: -1 },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.WIZARD, ClassName.ARTIFICER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A flame, equivalent in brightness to a torch, springs forth from an object that you touch. The effect looks like a regular flame, but it creates no heat and doesn't use oxygen. A continual flame can be covered or hidden but not smothered or quenched.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une flamme, d'une luminosité équivalente à celle d'une torche, jaillit d'un objet que vous touchez. L'effet ressemble à une flamme ordinaire, mais elle ne crée pas de chaleur et n'utilise pas d'oxygène. Une flamme continue peut être recouverte ou cachée, mais pas étouffée ou éteinte.",
        ],
      },
    ],
  },
};

export const CORDON_OF_ARROWS: Spell = {
  name: SpellName.CORDON_OF_ARROWS,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 5,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Four or more arrows or bolts",
      fr: "Au moins quatre flèches ou carreaux d'arbalète",
    },
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: TRANSMUTATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.RANGER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You plant four pieces of nonmagical ammunition – arrows or crossbow bolts – in the ground within range and lay magic upon them to protect an area. Until the spell ends, whenever a creature other than you comes within 30 feet of the ammunition for the first time on a turn or ends its turn there, one piece of ammunition flies up to strike it. The creature must succeed on a Dexterity saving throw or take 1d6 piercing damage. The piece of ammunition is then destroyed. The spell ends when no ammunition remains.",
          "When you cast this spell, you can designate any creatures you choose, and the spell ignores them.",
          "<strong>At Higher Levels.</strong>When you cast this spell using a spell slot of 3rd level or higher, the amount of ammunition that can be affected increases by two for each slot level above 2nd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous plantez quatre munitions non magiques – des flèches ou des carreaux d’arbalète – dans le sol à portée et vous les recouvrez de magie pour protéger une zone. Jusqu’à la fin du sort, chaque fois qu’une créature autre que vous s’approche à moins de 30 pieds des munitions pour la première fois au cours d’un tour ou termine son tour à cet endroit, une munition s’envole pour la frapper. La créature doit réussir un jet de sauvegarde de Dextérité ou subir 1d6 dégâts perforants. La munition est alors détruite. Le sort prend fin lorsqu’il ne reste plus de munitions.",
          "Lorsque vous lancez ce sort, vous pouvez désigner les créatures de votre choix et le sort les ignore.",
          "<strong>Aux niveaux supérieurs.</strong>Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, la quantité de munitions pouvant être affectée augmente de deux pour chaque niveau d'emplacement au-dessus du niveau 2.",
        ],
      },
    ],
  },
};

export const CROWN_OF_MADNESS: Spell = {
  name: SpellName.CROWN_OF_MADNESS,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ENCHANTMENT,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "One humanoid of your choice that you can see within range must succeed on a Wisdom saving throw or become charmed by you for the duration. While the target is charmed in this way, a twisted crown of jagged iron appears on its head, and a madness glows in its eyes.",
          "The charmed target must use its action before moving on each of its turns to make a melee attack against a creature other than itself that you mentally choose. The target can act normally on its turn if you choose no creature or if none are within its reach.",
          "On your subsequent turns, you must use your action to maintain control over the target, or the spell ends. Also, the target can make a Wisdom saving throw at the end of each of its turns. On a success, the spell ends.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un humanoïde de votre choix que vous pouvez voir à portée doit réussir un jet de sauvegarde de Sagesse ou être charmé par vous pendant la durée du sort. Tant que la cible est charmée de cette manière, une couronne tordue de fer déchiqueté apparaît sur sa tête et une folie brille dans ses yeux.",
          "La cible charmée doit utiliser son action avant de se déplacer à chacun de ses tours pour effectuer une attaque au corps à corps contre une créature autre qu'elle-même que vous choisissez mentalement. La cible peut agir normalement à son tour si vous ne choisissez aucune créature ou si aucune n'est à sa portée.",
          "Lors de vos tours suivants, vous devez utiliser votre action pour garder le contrôle sur la cible, sinon le sort se termine. De plus, la cible peut effectuer un jet de sauvegarde de Sagesse à la fin de chacun de ses tours. En cas de réussite, le sort se termine.",
        ],
      },
    ],
  },
};

export const DARKNESS: Spell = {
  name: SpellName.DARKNESS,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  area: {
    distance: 15,
    type: ShapeName.SPHERE,
  },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.MATERIAL],
    material: {
      en: "Bat fur and a drop of pitch or piece of coal",
      fr: "De la fourrure de chauve-souris et une goutte de poix ou un morceau de charbon",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WARLOCK, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Magical darkness spreads from a point you choose within range to fill a 15-foot-radius sphere for the duration. The darkness spreads around corners. A creature with darkvision can't see through this darkness, and nonmagical light can't illuminate it.",
          "If the point you choose is on an object you are holding or one that isn't being worn or carried, the darkness emanates from the object and moves with it. Completely covering the source of the darkness with an opaque object, such as a bowl or a helm, blocks the darkness.",
          "If any of this spell's area overlaps with an area of light created by a spell of 2nd level or lower, the spell that created the light is dispelled.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les ténèbres magiques se propagent à partir d'un point que vous choisissez dans la portée pour remplir une sphère de 15 pieds de rayon pendant la durée du sort. Les ténèbres se propagent dans les coins. Une créature avec la vision dans le noir ne peut pas voir à travers ces ténèbres, et la lumière non magique ne peut pas les éclairer.",
          "Si le point que vous choisissez se trouve sur un objet que vous tenez ou qui n'est pas porté ou transporté, les ténèbres émanent de l'objet et se déplacent avec lui. Couvrir complètement la source des ténèbres avec un objet opaque, comme un bol ou un casque, bloque les ténèbres.",
          "Si une partie de la zone de ce sort chevauche une zone de lumière créée par un sort de niveau 2 ou inférieur, le sort qui a créé la lumière est dissipé.",
        ],
      },
    ],
  },
};

export const DARKVISION: Spell = {
  name: SpellName.DARKVISION,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Either a pinch of dried carrot or an agate",
      fr: "Soit une pincée de carotte séchée, soit une agate",
    },
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.DRUID,
    ClassName.RANGER,
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a willing creature to grant it the ability to see in the dark. For the duration, that creature has darkvision out to a range of 60 feet.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature consentante pour lui accorder la capacité de voir dans le noir. Pendant la durée du sort, cette créature a une vision dans le noir jusqu'à une portée de 60 pieds.",
        ],
      },
    ],
  },
};

export const DETECT_THOUGHTS: Spell = {
  name: SpellName.DETECT_THOUGHTS,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A copper piece",
      fr: "Un morceau de cuivre",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: DIVINATION,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "For the duration, you can read the thoughts of certain creatures. When you cast the spell and as your action on each turn until the spell ends, you can focus your mind on any one creature that you can see within 30 feet of you. If the creature you choose has an Intelligence of 3 or lower or doesn’t speak any language, the creature is unaffected.",
          "You initially learn the surface thoughts of the creature—what is most on its mind in that moment. As an action, you can either shift your attention to another creature’s thoughts or attempt to probe deeper into the same creature’s mind. If you probe deeper, the target must make a Wisdom saving throw. If it fails, you gain insight into its reasoning (if any), its emotional state, and something that looms large in its mind (such as something it worries over, loves, or hates). If it succeeds, the spell ends. Either way, the target knows that you are probing into its mind, and unless you shift your attention to another creature’s thoughts, the creature can use its action on its turn to make an Intelligence check contested by your Intelligence check; if it succeeds, the spell ends.",
          "Questions verbally directed at the target creature naturally shape the course of its thoughts, so this spell is particularly effective as part of an interrogation.",
          "You can also use this spell to detect the presence of thinking creatures you can’t see. When you cast the spell or as your action during the duration, you can search for thoughts within 30 feet of you. The spell can penetrate barriers, but 2 feet of rock, 2 inches of any metal other than lead, or a thin sheet of lead blocks you. You can’t detect a creature with an Intelligence of 3 or lower or one that doesn’t speak any language.",
          "Once you detect the presence of a creature in this way, you can read its thoughts for the rest of the duration as described above, even if you can’t see it, but it must still be within range.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Pendant la durée du sort, vous pouvez lire les pensées de certaines créatures. Lorsque vous lancez le sort et comme action à chaque tour jusqu'à la fin du sort, vous pouvez concentrer votre esprit sur n'importe quelle créature que vous pouvez voir à moins de 30 pieds de vous. Si la créature que vous choisissez a une Intelligence de 3 ou moins ou ne parle aucune langue, la créature n'est pas affectée.",
          "Vous apprenez d'abord les pensées superficielles de la créature, ce qui occupe le plus son esprit à ce moment-là. En tant qu'action, vous pouvez soit déplacer votre attention vers les pensées d'une autre créature, soit tenter de sonder plus profondément l'esprit de la même créature. Si vous sondez plus profondément, la cible doit effectuer un jet de sauvegarde de Sagesse. Si elle échoue, vous obtenez un aperçu de son raisonnement (le cas échéant), de son état émotionnel et de quelque chose qui pèse lourd dans son esprit (comme quelque chose qui l'inquiète, qu'elle aime ou déteste). Si elle réussit, le sort se termine. Dans tous les cas, la cible sait que vous sondez son esprit, et à moins que vous ne déplaciez votre attention vers les pensées d'une autre créature, la créature peut utiliser son action à son tour pour faire un test d'Intelligence contesté par votre test d'Intelligence ; s'il réussit, le sort prend fin.",
          "Les questions verbales adressées à la créature ciblée façonnent naturellement le cours de ses pensées, ce sort est donc particulièrement efficace dans le cadre d'un interrogatoire.",
          "Vous pouvez également utiliser ce sort pour détecter la présence de créatures pensantes que vous ne pouvez pas voir. Lorsque vous lancez le sort ou par votre action pendant la durée, vous pouvez rechercher des pensées dans un rayon de 30 pieds autour de vous. Le sort peut pénétrer les barrières, mais 2 pieds de roche, 2 pouces de tout métal autre que le plomb ou une fine feuille de plomb vous bloquent. Vous ne pouvez pas détecter une créature avec une Intelligence de 3 ou moins ou une créature qui ne parle aucune langue.",
          "Une fois que vous avez détecté la présence d'une créature de cette manière, vous pouvez lire ses pensées pendant le reste de la durée comme décrit ci-dessus, même si vous ne pouvez pas la voir, mais elle doit toujours être à portée.",
        ],
      },
    ],
  },
};

export const ENHANCE_ABILITY: Spell = {
  name: SpellName.ENHANCE_ABILITY,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Fur or a feather from a beast",
      fr: "Fourrure ou plume d'une bête",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.SORCERER,
    ClassName.ARTIFICER,
  ],
  baseCount: 1,
  scaling: [
    {
      by: "spellSlot",
      kind: "targets",
      startAt: 3,
      every: 1,
      increaseBy: 1,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a creature and bestow upon it a magical enhancement. Choose one of the following effects; the target gains that effect until the spell ends.",
          "<strong>Bear's Endurance.</strong> The target has advantage on Constitution checks. It also gains 2d6 temporary hit points, which are lost when the spell ends.",
          "<strong>Bull's Strength.</strong> The target has advantage on Strength checks, and his or her carrying capacity doubles.",
          "<strong>Cat's Grace.</strong> The target has advantage on Dexterity checks. It also doesn't take damage from falling 20 feet or less if it isn't incapacitated.",
          "<strong>Eagle's Splendor.</strong> The target has advantage on Charisma checks.",
          "<strong>Fox's Cunning.</strong> The target has advantage on Intelligence checks.",
          "<strong>Owl's Wisdom.</strong> The target has advantage on Wisdom checks.",
          "<strong>At Higher Levels.</strong>  When you cast this spell using a spell slot of 3rd level or higher, you can target one additional creature for each slot level above 2nd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature et lui accordez une amélioration magique. Choisissez l'un des effets suivants; la cible gagne cet effet jusqu'à la fin du sort.",
          "<strong>Endurance de l'ours.</strong> La cible a l'avantage aux tests de Constitution. Elle gagne également 2d6 points de vie temporaires, qui sont perdus lorsque le sort se termine.",
          "<strong>Force du taureau.</strong> La cible a l'avantage aux tests de Force, et sa capacité de charge double.",
          "<strong>Grâce du chat.</strong> La cible a l'avantage aux tests de Dextérité. Elle ne subit pas non plus de dégâts en tombant de 20 pieds ou moins si elle n'est pas neutralisée.",
          "<strong>Splendeur de l'aigle.</strong> La cible a l'avantage aux tests de Charisme.",
          "<strong>Ruse du renard.</strong> La cible a l'avantage aux tests d'Intelligence.",
          "<strong>Sagesse du hibou.</strong> La cible a l'avantage de Sagesse contrôles.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, vous pouvez cibler une créature supplémentaire pour chaque niveau d'emplacement supérieur au niveau 2.",
        ],
      },
    ],
  },
};

export const ENLARGE_REDUCE: Spell = {
  name: SpellName.ENLARGE_REDUCE,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A pinch of powdered iron",
      fr: "Une pincée de poudre de fer",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: TRANSMUTATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD, ClassName.ARTIFICER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You cause a creature or an object you can see within range to grow larger or smaller for the duration. Choose either a creature or an object that is neither worn nor carried. If the target is unwilling, it can make a Constitution saving throw. On a success, the spell has no effect.",
          "If the target is a creature, everything it is wearing and carrying changes size with it. Any item dropped by an affected creature returns to normal size at once.",
          "<strong>Enlarge.</strong> The target's size doubles in all dimensions, and its weight is multiplied by eight. This growth increases its size by one category-- from Medium to Large, for example. If there isn't enough room for the target to double its size, the creature or object attains the maximum possible size in the space available. Until the spell ends, the target also has advantage on Strength checks and Strength saving throws. The target's weapons also grow to match its new size. While these weapons are enlarged, the target's attacks with them deal 1d4 extra damage.",
          "<strong>Reduce.</strong> The target's size is halved in all dimensions, and its weight is reduced to one-eighth of normal. This reduction decreases its size by one category--from Medium to Small, for example. Until the spell ends, the target also has disadvantage on Strength checks and Strength saving throws. The target's weapons also shrink to match its new size. While these weapons are reduced, the target's attacks with them deal 1d4 less damage (this can't reduce the damage below 1).",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous faites grandir ou rapetisser une créature ou un objet que vous pouvez voir à portée pendant la durée du sort. Choisissez une créature ou un objet qui n'est ni porté ni transporté. Si la cible ne le souhaite pas, elle peut effectuer un jet de sauvegarde de Constitution. En cas de réussite, le sort n'a aucun effet.",
          "Si la cible est une créature, tout ce qu'elle porte et transporte change de taille avec elle. Tout objet laissé tomber par une créature affectée revient immédiatement à sa taille normale.",
          "<strong>Agrandir.</strong> La taille de la cible double dans toutes les dimensions et son poids est multiplié par huit. Cette croissance augmente sa taille d'une catégorie - de Moyenne à Grande, par exemple. S'il n'y a pas assez de place pour que la cible double sa taille, la créature ou l'objet atteint la taille maximale possible dans l'espace disponible. Jusqu'à la fin du sort, la cible a également un avantage aux tests de Force et aux jets de sauvegarde de Force. Les armes de la cible grandissent également pour correspondre à sa nouvelle taille. Tant que ces armes sont agrandies, les attaques de la cible avec elles infligent 1d4 dégâts supplémentaires.",
          "<strong>Réduction.</strong> La taille de la cible est divisée par deux dans toutes les dimensions, et son poids est réduit à un huitième de la taille normale. Cette réduction diminue sa taille d'une catégorie, de moyenne à petite, par exemple. Jusqu'à la fin du sort, la cible a également un désavantage aux tests de Force et aux jets de sauvegarde de Force. Les armes de la cible rétrécissent également pour correspondre à sa nouvelle taille. Tant que ces armes sont réduites, les attaques de la cible avec elles infligent 1d4 dégâts de moins (cela ne peut pas réduire les dégâts en dessous de 1).",
        ],
      },
    ],
  },
};

export const ENTHRALL: Spell = {
  name: SpellName.ENTHRALL,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: false,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WARLOCK],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You weave a distracting string of words, causing creatures of your choice that you can see within range and that can hear you to make a Wisdom saving throw. Any creature that can't be charmed succeeds on this saving throw automatically, and if you or your companions are fighting a creature, it has advantage on the save. On a failed save, the target has disadvantage on Wisdom (Perception) checks made to perceive any creature other than you until the spell ends or until the target can no longer hear you. The spell ends if you are incapacitated or can no longer speak.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous tissez une chaîne de mots distrayants, obligeant les créatures de votre choix que vous pouvez voir à portée et qui peuvent vous entendre à effectuer un jet de sauvegarde de Sagesse. Toute créature qui ne peut pas être charmée réussit automatiquement ce jet de sauvegarde, et si vous ou vos compagnons combattez une créature, elle a l'avantage sur le jet de sauvegarde. En cas d'échec, la cible a un désavantage sur les jets de Sagesse (Perception) effectués pour percevoir toute créature autre que vous jusqu'à ce que le sort se termine ou jusqu'à ce que la cible ne puisse plus vous entendre. Le sort se termine si vous êtes incapable de parler ou si vous ne pouvez plus parler.",
        ],
      },
    ],
  },
};

export const FIND_STEED: Spell = {
  name: SpellName.FIND_STEED,
  level: 2,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.PALADIN],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You summon a spirit that assumes the form of an unusually intelligent, strong, and loyal steed, creating a long-lasting bond with it. Appearing in an unoccupied space within range, the steed takes on a form that you choose: a warhorse, a pony, a camel, an elk, or a mastiff. (Your DM might allow other animals to be summoned as steeds.) The steed has the statistics of the chosen form, though it is a celestial, fey, or fiend (your choice) instead of its normal type. Additionally, if your steed has an Intelligence of 5 or less, its Intelligence becomes 6, and it gains the ability to understand one language of your choice that you speak.",
          "Your steed serves you as a mount, both in combat and out, and you have an instinctive bond with it that allows you to fight as a seamless unit. While mounted on your steed, you can make any spell you cast that targets only you also target your steed.",
          "When the steed drops to 0 hit points, it disappears, leaving behind no physical form. You can also dismiss your steed at any time as an action, causing it to disappear. In either case, casting this spell again summons the same steed, restored to its hit point maximum.",
          "While your steed is within 1 mile of you, you can communicate with each other telepathically.",
          "You can't have more than one steed bonded by this spell at a time. As an action, you can release the steed from its bond at any time, causing it to disappear.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous invoquez un esprit qui prend la forme d'un destrier exceptionnellement intelligent, fort et loyal, créant avec lui un lien durable. Apparaissant dans un espace inoccupé à portée, le destrier prend une forme que vous choisissez : un cheval de guerre, un poney, un chameau, un élan ou un dogue. (Votre DM peut autoriser d'autres animaux à être invoqués comme destriers.) Le destrier a les statistiques de la forme choisie, bien qu'il soit céleste, féerique ou démoniaque (à votre choix) au lieu de son type normal. De plus, si votre destrier a une Intelligence de 5 ou moins, son Intelligence devient 6, et il acquiert la capacité de comprendre une langue de votre choix que vous parlez.",
          "Votre destrier vous sert de monture, en combat comme en extérieur, et vous avez un lien instinctif avec lui qui vous permet de combattre comme une unité homogène. Lorsque vous êtes monté sur votre destrier, vous pouvez faire en sorte que tout sort que vous lancez qui ne cible que vous cible également votre destrier.",
          "Lorsque le destrier tombe à 0 point de vie, il disparaît, ne laissant derrière lui aucune forme physique. Vous pouvez également renvoyer votre destrier à tout moment comme action, ce qui le fait disparaître. Dans les deux cas, lancer à nouveau ce sort invoque le même destrier, restauré à son maximum de points de vie.",
          "Tant que votre destrier est à 1 mile de vous, vous pouvez communiquer entre vous par télépathie.",
          "Vous ne pouvez pas avoir plus d'un destrier lié par ce sort à la fois. En tant qu'action, vous pouvez libérer le destrier de son lien à tout moment, ce qui le fait disparaître.",
        ],
      },
    ],
  },
};

export const FIND_TRAPS: Spell = {
  name: SpellName.FIND_TRAPS,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.DRUID, ClassName.RANGER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You sense the presence of any trap within range that is within line of sight. A trap, for the purpose of this spell, includes anything that would inflict a sudden or unexpected effect you consider harmful or undesirable, which was specifically intended as such by its creator. Thus, the spell would sense an area affected by the alarm spell, a glyph of warding, or a mechanical pit trap, but it would not reveal a natural weakness in the floor, an unstable ceiling, or a hidden sinkhole.",
          "This spell merely reveals that a trap is present. You don't learn the location of each trap, but you do learn the general nature of the danger posed by a trap you sense.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous sentez la présence de tout piège à portée qui se trouve dans votre champ de vision. Un piège, dans le cadre de ce sort, inclut tout ce qui pourrait infliger un effet soudain ou inattendu que vous considérez comme nuisible ou indésirable, ce qui a été spécifiquement prévu comme tel par son créateur. Ainsi, le sort détecterait une zone affectée par le sort d'alarme, un glyphe de protection ou un piège mécanique, mais il ne révélerait pas une faiblesse naturelle du sol, un plafond instable ou un gouffre caché.",
          "Ce sort révèle simplement qu'un piège est présent. Vous n'apprenez pas l'emplacement de chaque piège, mais vous apprenez la nature générale du danger posé par un piège que vous sentez.",
        ],
      },
    ],
  },
};

export const FLAME_BLADE: Spell = {
  name: SpellName.FLAME_BLADE,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Leaf of sumac",
      fr: "Feuille de sumac",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  attackRoll: true,
  available: [ClassName.DRUID],
  damage: {
    value: { amount: 3, dieValue: 6 },
    type: DamageType.FIRE,
  },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 3,
      every: 1,
      increaseBy: { amount: 1, dieValue: 6 },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You evoke a fiery blade in your free hand. The blade is similar in size and shape to a scimitar, and it lasts for the duration. If you let go of the blade, it disappears, but you can evoke the blade again as a bonus action.",
          "You can use your action to make a melee spell attack with the fiery blade. On a hit, the target takes 3d6 fire damage.",
          "The flaming blade sheds bright light in a 10-foot radius and dim light for an additional 10 feet.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 4th level or higher, the damage increases by 1d6 for every two slot levels above 2nd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous invoquez une lame ardente dans votre main libre. La lame est de taille et de forme similaires à un cimeterre, et elle dure toute la durée du sort. Si vous lâchez la lame, elle disparaît, mais vous pouvez l'invoquer à nouveau en tant qu'action bonus.",
          "Vous pouvez utiliser votre action pour effectuer une attaque de mêlée avec la lame ardente. En cas de succès, la cible subit 3d6 dégâts de feu.",
          "La lame ardente projette une lumière vive dans un rayon de 10 pieds et une lumière tamisée sur 10 pieds supplémentaires.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, les dégâts augmentent de 1d6 tous les deux niveaux d'emplacement au-dessus du niveau 2.",
        ],
      },
    ],
  },
};

export const FLAMING_SPHERE: Spell = {
  name: SpellName.FLAMING_SPHERE,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  area: { distance: 5, type: ShapeName.SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A bit of tallow, a pinch of brimstone, and a dusting of powdered iron",
      fr: "Un peu de suif, une pincée de soufre et une pincée de poudre de fer",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.WIZARD],
  damage: { type: DamageType.FIRE, value: { amount: 2, dieValue: 6 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 3,
      every: 1,
      increaseBy: { amount: 1, dieValue: 6 },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A 5-foot-diameter sphere of fire appears in an unoccupied space of your choice within range and lasts for the duration. Any creature that ends its turn within 5 feet of the sphere must make a Dexterity saving throw. The creature takes 2d6 fire damage on a failed save, or half as much damage on a successful one.",
          "As a bonus action, you can move the sphere up to 30 feet. If you ram the sphere into a creature, that creature must make the saving throw against the sphere's damage, and the sphere stops moving this turn.",
          "When you move the sphere, you can direct it over barriers up to 5 feet tall and jump it across pits up to 10 feet wide. The sphere ignites flammable objects not being worn or carried, and it sheds bright light in a 20-foot radius and dim light for an additional 20 feet.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 3rd level or higher, the damage increases by 1d6 for each slot level above 2nd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une sphère de feu de 5 pieds de diamètre apparaît dans un espace inoccupé de votre choix à portée et dure toute la durée du sort. Toute créature qui termine son tour à 5 pieds ou moins de la sphère doit effectuer un jet de sauvegarde de Dextérité. La créature subit 2d6 dégâts de feu en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "En tant qu'action bonus, vous pouvez déplacer la sphère jusqu'à 30 pieds. Si vous enfoncez la sphère dans une créature, cette créature doit effectuer le jet de sauvegarde contre les dégâts de la sphère, et la sphère s'arrête de bouger ce tour-ci.",
          "Lorsque vous déplacez la sphère, vous pouvez la diriger par-dessus des barrières jusqu'à 5 pieds de haut et la faire sauter par-dessus des fosses jusqu'à 10 pieds de large. La sphère enflamme les objets inflammables qui ne sont pas portés ou transportés, et elle diffuse une lumière vive dans un rayon de 20 pieds et une lumière tamisée sur 20 pieds supplémentaires.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou plus, les dégâts augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du 2e.",
        ],
      },
    ],
  },
};

export const GENTLE_REPOSE: Spell = {
  name: SpellName.GENTLE_REPOSE,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: true,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A pinch of salt and one copper piece placed on each of the corpse's eyes, which must remain there for the duration",
      fr: "Une pincée de sel et un morceau de cuivre placés sur chacun des yeux du cadavre, qui doivent y rester pendant toute la durée",
    },
  },
  duration: { value: 10, unit: TimeUnit.DAY },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a corpse or other remains. For the duration, the target is protected from decay and can't become undead.",
          "The spell also effectively extends the time limit on raising the target from the dead, since days spent under the influence of this spell don't count against the time limit of spells such as raise dead.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez un cadavre ou d'autres restes. Pendant la durée, la cible est protégée de la décomposition et ne peut pas devenir morte-vivante.",
          "Le sort prolonge également efficacement le délai de résurrection de la cible, car les jours passés sous l'influence de ce sort ne comptent pas dans le délai de Résurrection des morts.",
        ],
      },
    ],
  },
};

export const GUST_OF_WIND: Spell = {
  name: SpellName.GUST_OF_WIND,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A legume seed",
      fr: "Une graine de légumineuse",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.STRENGTH,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.SORCERER, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A line of strong wind 60 feet long and 10 feet wide blasts from you in a direction you choose for the spell's duration. Each creature that starts its turn in the line must succeed on a Strength saving throw or be pushed 15 feet away from you in a direction following the line.",
          "Any creature in the line must spend 2 feet of movement for every 1 foot it moves when moving closer to you.",
          "The gust disperses gas or vapor, and it extinguishes candles, torches, and similar unprotected flames in the area. It causes protected flames, such as those of lanterns, to dance wildly and has a 50 percent chance to extinguish them.",
          "As a bonus action on each of your turns before the spell ends, you can change the direction in which the line blasts from you.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une ligne de vent fort de 60 pieds de long et 10 pieds de large souffle depuis vous dans une direction que vous choisissez pendant la durée du sort. Chaque créature qui commence son tour dans la ligne doit réussir un jet de sauvegarde de Force ou être poussée à 15 pieds de vous dans une direction suivant la ligne.",
          "Toute créature dans la ligne doit dépenser 2 pieds de mouvement pour chaque pied qu'elle se déplace lorsqu'elle se rapproche de vous.",
          "La rafale disperse du gaz ou de la vapeur, et éteint les bougies, les torches et autres flammes non protégées similaires dans la zone. Elle fait danser sauvagement les flammes protégées, comme celles des lanternes, et a 50% de chances de les éteindre.",
          "En tant qu'action bonus à chacun de vos tours avant la fin du sort, vous pouvez changer la direction dans laquelle la ligne souffle depuis vous.",
        ],
      },
    ],
  },
};

export const HEAT_METAL: Spell = {
  name: SpellName.HEAT_METAL,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A piece of iron and a flame",
      fr: "Un morceau de fer et une flamme",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.DRUID, ClassName.ARTIFICER],
  damage: { type: DamageType.FIRE, value: { amount: 2, dieValue: 8 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 3,
      every: 1,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Choose a manufactured metal object, such as a metal weapon or a suit of heavy or medium metal armor, that you can see within range. You cause the object to glow red-hot. Any creature in physical contact with the object takes 2d8 fire damage when you cast the spell. Until the spell ends, you can use a bonus action on each of your subsequent turns to cause this damage again.",
          "If a creature is holding or wearing the object and takes the damage from it, the creature must succeed on a Constitution saving throw or drop the object if it can. If it doesn’t drop the object, it has disadvantage on attack rolls and ability checks until the start of your next turn.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 3rd level or higher, the damage increases by 1d8 for each slot level above 2nd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Choisissez un objet en métal manufacturé, comme une arme en métal ou une armure en métal lourd ou moyen, que vous pouvez voir à portée. Vous faites briller l'objet d'un rouge ardent. Toute créature en contact physique avec l'objet subit 2d8 dégâts de feu lorsque vous lancez le sort. Jusqu'à la fin du sort, vous pouvez utiliser une action bonus à chacun de vos tours suivants pour provoquer à nouveau ces dégâts.",
          "Si une créature tient ou porte l'objet et subit des dégâts de celui-ci, elle doit réussir un jet de sauvegarde de Constitution ou laisser tomber l'objet si elle le peut. Si elle ne laisse pas tomber l'objet, elle a un désavantage aux jets d'attaque et aux tests d'attribut jusqu'au début de votre prochain tour.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, les dégâts augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du niveau 2.",
        ],
      },
    ],
  },
};

export const HOLD_PERSON: Spell = {
  name: SpellName.HOLD_PERSON,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A small, straight piece of iron",
      fr: "Un petit morceau de fer droit",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.SORCERER,
    ClassName.WARLOCK,
  ],
  baseCount: 1,
  scaling: [
    {
      by: "spellSlot",
      kind: "targets",
      startAt: 3,
      every: 1,
      increaseBy: 1,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Choose a humanoid that you can see within range. The target must succeed on a Wisdom saving throw or be paralyzed for the duration. At the end of each of its turns, the target can make another Wisdom saving throw. On a success, the spell ends on the target.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 3rd level or higher, you can target one additional humanoid for each slot level above 2nd. The humanoids must be within 30 feet of each other when you target them.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Choisissez un humanoïde que vous pouvez voir à portée. La cible doit réussir un jet de sauvegarde de Sagesse ou être paralysée pendant la durée. À la fin de chacun de ses tours, la cible peut effectuer un autre jet de sauvegarde de Sagesse. En cas de réussite, le sort se termine sur la cible.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, vous pouvez cibler un humanoïde supplémentaire pour chaque niveau d'emplacement supérieur au niveau 2. Les humanoïdes doivent être à moins de 30 pieds l'un de l'autre lorsque vous les ciblez.",
        ],
      },
    ],
  },
};

export const INVISIBILITY: Spell = {
  name: SpellName.INVISIBILITY,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "An eyelash encased in gum arabic",
      fr: "Un cil enrobé de gomme arabique",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
  baseCount: 1,
  scaling: [
    {
      by: "spellSlot",
      kind: "targets",
      startAt: 3,
      every: 1,
      increaseBy: 1,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A creature you touch becomes invisible until the spell ends. Anything the target is wearing or carrying is invisible as long as it is on the target's person. The spell ends for a target that attacks or casts a spell.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 3rd level or higher, you can target one additional creature for each slot level above 2nd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une créature que vous touchez devient invisible jusqu'à la fin du sort. Tout ce que la cible porte ou transporte est invisible tant qu'il est sur la personne de la cible. Le sort prend fin pour une cible qui attaque ou lance un sort.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, vous pouvez cibler une créature supplémentaire pour chaque niveau d'emplacement supérieur au 2.",
        ],
      },
    ],
  },
};

export const KNOCK: Spell = {
  name: SpellName.KNOCK,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.SORCERER, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Choose an object that you can see within range. The object can be a door, a box, a chest, a set of manacles, a padlock, or another object that contains a mundane or magical means that prevents access.",
          "A target that is held shut by a mundane lock or that is stuck or barred becomes unlocked, unstuck, or unbarred. If the object has multiple locks, only one of them is unlocked.",
          "If you choose a target that is held shut with Arcane Lock, that spell is suppressed for 10 minutes, during which time the target can be opened and shut normally.",
          "When you cast the spell, a loud knock, audible from as far away as 300 feet, emanates from the target object.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Choisissez un objet que vous pouvez voir à portée. L'objet peut être une porte, une boîte, un coffre, un ensemble de menottes, un cadenas ou un autre objet contenant un moyen ordinaire ou magique qui empêche l'accès.",
          "Une cible maintenue fermée par un verrou ordinaire ou qui est coincée ou barrée devient déverrouillée, décoincée ou débarrée. Si l'objet a plusieurs verrous, un seul d'entre eux est déverrouillé.",
          "Si vous choisissez une cible maintenue fermée par Verrou arcanique, ce sort est supprimé pendant 10 minutes, pendant lesquelles la cible peut être ouverte et fermée normalement.",
          "Lorsque vous lancez le sort, un coup fort, audible jusqu'à 300 pieds de distance, émane de l'objet ciblé.",
        ],
      },
    ],
  },
};

export const LESSER_RESTORATION: Spell = {
  name: SpellName.LESSER_RESTORATION,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.PALADIN,
    ClassName.RANGER,
    ClassName.ARTIFICER,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a creature and can end either one disease or one condition afflicting it. The condition can be blinded, deafened, paralyzed, or poisoned.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "«Vous touchez une créature et vous pouvez mettre fin à une maladie ou à un état qui l'affecte. L'état peut être aveuglant, assourdissant, paralysé ou empoisonné. »,",
        ],
      },
    ],
  },
};

export const LEVITATE: Spell = {
  name: SpellName.LEVITATE,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Either a small leather loop or a piece of golden wire bent into a cup shape with a long shank on one end",
      fr: "Soit une petite boucle en cuir, soit un morceau de fil doré plié en forme de coupe avec une longue tige à une extrémité",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD, ClassName.ARTIFICER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "One creature or loose object of your choice that you can see within range rises vertically, up to 20 feet, and remains suspended there for the duration. The spell can levitate a target that weighs up to 500 pounds. An unwilling creature that succeeds on a Constitution saving throw is unaffected.",
          "The target can move only by pushing or pulling against a fixed object or surface within reach (such as a wall or a ceiling), which allows it to move as if it were climbing. You can change the target's altitude by up to 20 feet in either direction on your turn. If you are the target, you can move up or down as part of your move. Otherwise, you can use your action to move the target, which must remain within the spell's range.",
          "When the spell ends, the target floats gently to the ground if it is still aloft.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une créature ou un objet libre de votre choix que vous pouvez voir à portée s'élève verticalement, jusqu'à 20 pieds, et reste suspendu là pendant toute la durée du sort. Le sort peut faire léviter une cible pesant jusqu'à 5000 livres. Une créature non consentante qui réussit un jet de sauvegarde de Constitution n'est pas affectée.",
          "La cible ne peut se déplacer qu'en poussant ou en tirant contre un objet fixe ou une surface à portée (comme un mur ou un plafond), ce qui lui permet de se déplacer comme si elle grimpait. Vous pouvez modifier l'altitude de la cible jusqu'à 20 pieds dans les deux sens pendant votre tour. Si vous êtes la cible, vous pouvez vous déplacer vers le haut ou vers le bas dans le cadre de votre déplacement. Sinon, vous pouvez utiliser votre action pour déplacer la cible, qui doit rester à portée du sort.",
          "Lorsque le sort se termine, la cible flotte doucement vers le sol si elle est toujours en l'air.",
        ],
      },
    ],
  },
};

export const LOCATE_ANIMALS_OR_PLANTS: Spell = {
  name: SpellName.LOCATE_ANIMALS_OR_PLANTS,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: true,
  range: -1,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A bit of fur from a bloodhound",
      fr: "Un peu de fourrure d'un chien de Saint-Hubert",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.DRUID, ClassName.RANGER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Describe or name a specific kind of beast or plant. Concentrating on the voice of nature in your surroundings, you learn the direction and distance to the closest creature or plant of that kind within 5 miles, if any are present.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Décrivez ou nommez un type spécifique de bête ou de plante. En vous concentrant sur la voix de la nature dans votre environnement, vous apprenez la direction et la distance jusqu'à la créature ou la plante la plus proche de cette espèce dans un rayon de 5 miles, s'il y en a.",
        ],
      },
    ],
  },
};

export const LOCATE_OBJECT: Spell = {
  name: SpellName.LOCATE_OBJECT,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A forked twig",
      fr: "Une brindille fourchue",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.PALADIN,
    ClassName.RANGER,
    ClassName.WIZARD,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Describe or name an object that is familiar to you. You sense the direction to the object's location, as long as that object is within 1,000 feet of you. If the object is in motion, you know the direction of its movement.",
          "The spell can locate a specific object known to you, as long as you have seen it up close--within 30 feet--at least once. Alternatively, the spell can locate the nearest object of a particular kind, such as a certain kind of apparel, jewelry, furniture, tool, or weapon.",
          "This spell can't locate an object if any thickness of lead, even a thin sheet, blocks a direct path between you and the object.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Décrivez ou nommez un objet qui vous est familier. Vous sentez la direction de l'emplacement de l'objet, tant que cet objet se trouve à moins de 1 000 pieds de vous. Si l'objet est en mouvement, vous connaissez la direction de son mouvement.",
          "Le sort peut localiser un objet spécifique que vous connaissez, à condition que vous l'ayez vu de près - à moins de 30 pieds - au moins une fois. Alternativement, le sort peut localiser l'objet le plus proche d'un type particulier, comme un certain type de vêtement, de bijoux, de meubles, d'outils ou d'armes.",
          "Ce sort ne peut pas localiser un objet si une épaisseur de plomb, même une fine feuille, bloque un chemin direct entre vous et l'objet.",
        ],
      },
    ],
  },
};

export const MAGIC_MOUTH: Spell = {
  name: SpellName.MAGIC_MOUTH,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: true,
  range: 30,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A small bit of honeycomb and jade dust worth at least 10gp, which the spell consumes",
      fr: "Un petit morceau de nid d'abeille et de poussière de jade d'une valeur d'au moins 10gp, que le sort consomme",
    },
  },
  duration: { value: -1 },
  concentration: false,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD, ClassName.ARTIFICER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You implant a message within an object in range, a message that is uttered when a trigger condition is met. Choose an object that you can see and that isn't being worn or carried by another creature. Then speak the message, which must be 25 words or less, though it can be delivered over as long as 10 minutes. Finally, determine the circumstance that will trigger the spell to deliver your message.",
          "When that circumstance occurs, a magical mouth appears on the object and recites the message in your voice and at the same volume you spoke. If the object you chose has a mouth or something that looks like a mouth (for example, the mouth of a statue), the magical mouth appears there so that the words appear to come from the object's mouth. When you cast this spell, you can have the spell end after it delivers its message, or it can remain and repeat its message whenever the trigger occurs.",
          "gering circumstance can be as general or as detailed as you like, though it must be based on visual or audible conditions that occur within 30 feet of the object. For example, you could instruct the mouth to speak when any creature moves within 30 feet of the object or when a silver bell rings within 30 feet of it.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous implantez un message dans un objet à portée, un message qui est prononcé lorsqu'une condition de déclenchement est remplie. Choisissez un objet que vous pouvez voir et qui n'est pas porté ou transporté par une autre créature. Ensuite, prononcez le message, qui doit contenir 25 mots ou moins, bien qu'il puisse être délivré sur une période allant jusqu'à 10 minutes. Enfin, déterminez la circonstance qui déclenchera le sort pour délivrer votre message.",
          "Lorsque cette circonstance se produit, une bouche magique apparaît sur l'objet et récite le message avec votre voix et au même volume que vous avez parlé. Si l'objet que vous avez choisi a une bouche ou quelque chose qui ressemble à une bouche (par exemple, la bouche d'une statue), la bouche magique apparaît à cet endroit pour que les mots semblent provenir de la bouche de l'objet. Lorsque vous lancez ce sort, vous pouvez faire en sorte que le sort se termine après avoir délivré son message, ou qu'il reste et répète son message chaque fois que le déclencheur se produit.",
          "La circonstance de déclenchement peut être aussi générale ou aussi détaillée que vous le souhaitez, bien qu'elle doive être basée sur des conditions visuelles ou audibles qui se produisent à moins de 30 pieds de l'objet. Par exemple, vous pouvez demander à la bouche de parler lorsqu'une créature se déplace à moins de 30 pieds de l'objet ou lorsqu'une cloche en argent sonne à moins de 30 pieds de celui-ci. ",
        ],
      },
    ],
  },
};

export const MAGIC_WEAPON: Spell = {
  name: SpellName.MAGIC_WEAPON,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.PALADIN, ClassName.WIZARD, ClassName.ARTIFICER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a nonmagical weapon. Until the spell ends, that weapon becomes a magic weapon with a +1 bonus to attack rolls and damage rolls.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 4th level or higher, the bonus increases to +2. When you use a spell slot of 6th level or higher, the bonus increases to +3.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez une arme non magique. Jusqu'à la fin du sort, cette arme devient une arme magique avec un bonus de +1 aux jets d'attaque et de dégâts.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, le bonus augmente à +2. Lorsque vous utilisez un emplacement de sort de niveau 6 ou supérieur, le bonus augmente à +3.",
        ],
      },
    ],
  },
};

export const MELFS_ACID_ARROW: Spell = {
  name: SpellName.MELFS_ACID_ARROW,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Powdered rhubarb leaf and an adder’s stomach",
      fr: "Feuille de rhubarbe en poudre et estomac de vipère",
    },
  },
  duration: { value: 0 },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  attackRoll: true,
  available: [ClassName.WIZARD],
  damage: { type: DamageType.ACID, value: { amount: 4, dieValue: 4 } },
  extraDamage: { type: DamageType.ACID, value: { amount: 2, dieValue: 4 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 3,
      every: 1,
      increaseBy: { amount: 1, dieValue: 4 },
    },
    {
      by: "spellSlot",
      kind: "extraDamage",
      startAt: 3,
      every: 1,
      increaseBy: { amount: 1, dieValue: 4 },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A shimmering green arrow streaks toward a target within range and bursts in a spray of acid. Make a ranged spell attack against the target. On a hit, the target takes 4d4 acid damage immediately and 2d4 acid damage at the end of its next turn. On a miss, the arrow splashes the target with acid for half as much of the initial damage and no damage at the end of its next turn.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 3rd level or higher, the damage (both initial and later) increases by 1d4 for each slot level above 2nd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une flèche verte scintillante fonce vers une cible à portée et explose dans un jet d'acide. Lancez une attaque de sort à distance contre la cible. En cas de succès, la cible subit immédiatement 4d4 dégâts d'acide et 2d4 dégâts d'acide à la fin de son prochain tour. En cas d'échec, la flèche éclabousse la cible d'acide pour la moitié des dégâts initiaux et aucun dégât à la fin de son prochain tour.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, les dégâts (initial et ultérieur) augmentent de 1d4 pour chaque niveau d'emplacement au-dessus du niveau 2.",
        ],
      },
    ],
  },
};

export const MIRROR_IMAGE: Spell = {
  name: SpellName.MIRROR_IMAGE,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: false,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WARLOCK, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Three illusory duplicates of yourself appear in your space. Until the spell ends, the duplicates move with you and mimic your actions, shifting position so it's impossible to track which image is real. You can use your action to dismiss the illusory duplicates.",
          "Each time a creature targets you with an attack during the spell's duration, roll a d20 to determine whether the attack instead targets one of your duplicates.",
          "If you have three duplicates, you must roll a 6 or higher to change the attack's target to a duplicate. With two duplicates, you must roll an 8 or higher. With one duplicate, you must roll an 11 or higher.",
          "A duplicate's AC equals 10 + your Dexterity modifier. If an attack hits a duplicate, the duplicate is destroyed. A duplicate can be destroyed only by an attack that hits it. It ignores all other damage and effects. The spell ends when all three duplicates are destroyed.",
          "A creature is unaffected by this spell if it can't see, if it relies on senses other than sight, such as blindsight, or if it can perceive illusions as false, as with truesight.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Trois copies illusoires de vous-même apparaissent dans votre espace. Jusqu'à la fin du sort, les copies se déplacent avec vous et imitent vos actions, changeant de position de sorte qu'il est impossible de savoir quelle image est réelle. Vous pouvez utiliser votre action pour faire disparaître les copies illusoires.",
          "Chaque fois qu'une créature vous cible avec une attaque pendant la durée du sort, lancez un d20 pour déterminer si l'attaque cible plutôt l'une de vos copies.",
          "Si vous avez trois copies, vous devez obtenir un 6 ou plus pour changer la cible de l'attaque en une copie. Avec deux copies, vous devez obtenir un 8 ou plus. Avec une copie, vous devez obtenir un 11 ou plus.",
          "La AC d'une copie est égale à 10 + votre modificateur de Dextérité. Si une attaque touche une copie, la copie est détruite. Une copie ne peut être détruite que par une attaque qui la touche. Elle ignore tous les autres dégâts et effets. Le sort se termine lorsque les trois copies sont détruites.",
          "Une créature n'est pas affectée par ce sort si elle ne peut pas voir, s'il s'appuie sur d'autres sens que la vue, comme la vision aveugle, ou s'il peut percevoir des illusions comme fausses, comme avec la vision vraie. ",
        ],
      },
    ],
  },
};

export const MISTY_STEP: Spell = {
  name: SpellName.MISTY_STEP,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WARLOCK, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Briefly surrounded by silvery mist, you teleport up to 30 feet to an unoccupied space that you can see.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Brièvement entouré d'une brume argentée, vous vous téléportez jusqu'à 30 pieds dans un espace inoccupé que vous pouvez voir.",
        ],
      },
    ],
  },
};

export const MOONBEAM: Spell = {
  name: SpellName.MOONBEAM,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  area: {
    distance: 5,
    type: ShapeName.CYLINDER,
  },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Several seeds of any moonseed plant and a piece of opalescent feldspar",
      fr: "Plusieurs graines de n'importe quelle plante de lune et un morceau de feldspath opalescent",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID],
  damage: { type: DamageType.RADIANT, value: { amount: 2, dieValue: 10 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 3,
      every: 1,
      increaseBy: { amount: 1, dieValue: 10 },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A silvery beam of pale light shines down in a 5-foot-radius, 40-foot-high cylinder centered on a point within range. Until the spell ends, dim light fills the cylinder.",
          "When a creature enters the spell’s area for the first time on a turn or starts its turn there, it is engulfed in ghostly flames that cause searing pain, and it must make a Constitution saving throw. It takes 2d10 radiant damage on a failed save, or half as much damage on a successful one.",
          "A shapechanger makes its saving throw with disadvantage. If it fails, it also instantly reverts to its original form and can’t assume a different form until it leaves the spell’s light.",
          "On each of your turns after you cast this spell, you can use an action to move the beam up to 60 feet in any direction.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 3rd level or higher, the damage increases by 1d10 for each slot level above 2nd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un rayon de lumière pâle argentée brille dans un cylindre de 5 pieds de rayon et 40 pieds de haut centré sur un point à portée. Jusqu'à la fin du sort, une faible lumière remplit le cylindre.",
          "Lorsqu'une créature entre dans la zone du sort pour la première fois au cours d'un tour ou commence son tour là-bas, elle est engloutie dans des flammes fantomatiques qui provoquent une douleur brûlante, et elle doit faire un jet de sauvegarde de Constitution. Elle subit 2d10 dégâts radiants en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "Un métamorphe fait son jet de sauvegarde avec désavantage. S'il échoue, il revient aussi instantanément à sa forme d'origine et ne peut pas prendre une forme différente jusqu'à ce qu'il quitte la lumière du sort.",
          "À chacun de vos tours après avoir lancé ce sort, vous pouvez utiliser une action pour déplacer le rayon jusqu'à 60 pieds dans n'importe quelle direction.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, les dégâts augmentent de 1d10 pour chaque niveau d'emplacement supérieur au 2e.",
        ],
      },
    ],
  },
};

export const NYSTULS_MAGIC_AURA: Spell = {
  name: SpellName.NYSTULS_MAGIC_AURA,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A small square of silk",
      fr: "Un petit carré de soie",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: false,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You place an illusion on a creature or an object you touch so that divination spells reveal false information about it. The target can be a willing creature or an object that isn’t being carried or worn by another creature.",
          "When you cast the spell, choose one or both of the following effects. The effect lasts for the duration. If you cast this spell on the same creature or object every day for 30 days, placing the same effect on it each time, the illusion lasts until it is dispelled.",
          "<strong>False Aura.</strong> You change the way the target appears to spells and magical effects, such as Detect Magic, that detect magical auras. You can make a nonmagical object appear magical, a magical object appear nonmagical, or change the object’s magical aura so that it appears to belong to a specific school of magic that you choose. When you use this effect on an object, you can make the false magic apparent to any creature that handles the item.",
          "<strong>Mask.</strong> You change the way the target appears to spells and magical effects that detect creature types, such as a paladin’s Divine Sense or the trigger of a symbol spell. You choose a creature type and other spells and magical effects treat the target as if it were a creature of that type or of that alignment.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous placez une illusion sur une créature ou un objet que vous touchez afin que les sorts de divination révèlent de fausses informations à son sujet. La cible peut être une créature consentante ou un objet qui n'est pas porté par une autre créature.",
          "Lorsque vous lancez le sort, choisissez l'un ou les deux effets suivants. L'effet dure pendant toute la durée. Si vous lancez ce sort sur la même créature ou le même objet tous les jours pendant 30 jours, en lui appliquant le même effet à chaque fois, l'illusion dure jusqu'à ce qu'elle soit dissipée.",
          "<strong>Fausse aura.</strong> Vous modifiez la façon dont la cible apparaît aux sorts et aux effets magiques, tels que Détection de la magie, qui détectent les auras magiques. Vous pouvez faire en sorte qu'un objet non magique paraisse magique, qu'un objet magique paraisse non magique ou que l'aura magique de l'objet paraisse appartenir à une école de magie spécifique de votre choix. Lorsque vous utilisez cet effet sur un objet, vous pouvez rendre la fausse magie apparente à toute créature qui manipule l'objet.",
          "<strong>Masque.</strong> Vous modifiez la façon dont la cible apparaît aux sorts et effets magiques qui détectent les types de créatures, comme le Sens divin d'un paladin ou le déclenchement d'un sort symbole. Vous choisissez un type de créature et les autres sorts et effets magiques traitent la cible comme s'il s'agissait d'une créature de ce type ou de cet alignement.",
        ],
      },
    ],
  },
};

export const PASS_WITHOUT_TRACE: Spell = {
  name: SpellName.PASS_WITHOUT_TRACE,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Ashes from a burned leaf of mistletoe and a sprig of spruce",
      fr: "Cendres d'une feuille de gui brûlée et d'un brin d'épinette",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.RANGER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A veil of shadows and silence radiates from you, masking you and your companions from detection. For the duration, each creature you choose within 30 feet of you (including you) has a +10 bonus to Dexterity (Stealth) checks and can't be tracked except by magical means. A creature that receives this bonus leaves behind no tracks or other traces of its passage.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un voile d'ombres et de silence émane de vous, vous masquant, vous et vos compagnons, de toute détection. Pendant la durée du sort, chaque créature que vous choisissez dans un rayon de 30 pieds autour de vous (y compris vous-même) a un bonus de +10 aux tests de Dextérité (Discrétion) et ne peut être pistée que par des moyens magiques. Une créature qui reçoit ce bonus ne laisse derrière elle aucune trace de son passage.",
        ],
      },
    ],
  },
};

export const PHANTASMAL_FORCE: Spell = {
  name: SpellName.PHANTASMAL_FORCE,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "a bit of fleece",
      fr: "Un peu de toison",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.SORCERER, ClassName.WIZARD],
  extraDamage: { type: DamageType.PSYCHIC, value: { amount: 1, dieValue: 6 } },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You craft an illusion that takes root in the mind of a creature that you can see within range. The target must make an Intelligence saving throw. On a failed save, you create a phantasmal object, creature, or other visible phenomenon of your choice that is no larger than a 10-foot cube and that is perceivable only to the target for the duration. This spell has no effect on undead or constructs.",
          "The phantasm includes sound, temperature, and other stimuli, also evident only to the creature.",
          "The target can use its action to examine the phantasm with an Intelligence (Investigation) check against your spell save DC. If the check succeeds, the target realizes that the phantasm is an illusion, and the spell ends.",
          "While a target is affected by the spell, the target treats the phantasm as if it were real. The target rationalizes any illogical outcomes from interacting with the phantasm. For example, a target attempting to walk across a phantasmal bridge that spans a chasm falls once it steps onto the bridge. If the target survives the fall, it still believes that the bridge exists and comes up with some other explanation for its fall; it was pushed, it slipped, or a strong wind might have knocked it off.",
          "An affected target is so convinced of the phantasm’s reality that it can even take damage from the illusion. A phantasm created to appear as a creature can attack the target. Similarly, a phantasm created to appear as fire, a pool of acid, or lava can burn the target. Each round on your turn, the phantasm can deal 1d6 psychic damage to the target if it is in the phantasm’s area or within 5 feet of the phantasm, provided that the illusion is of a creature or hazard that could logically deal damage, such as by attacking. The target perceives the damage as a type appropriate to the illusion.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez une illusion qui prend racine dans l'esprit d'une créature visible à portée. La cible doit effectuer un jet de sauvegarde d'Intelligence. En cas d'échec, vous créez un objet, une créature ou un autre phénomène visible fantasmatique de votre choix, ne dépassant pas un cube de 10 pieds et perceptible uniquement par la cible pendant la durée du sort. Ce sort n'a aucun effet sur les morts-vivants ni sur les créatures artificielles.",
          "Le fantasme inclut le son, la température et d'autres stimuli, également visibles uniquement par la créature.",
          "La cible peut utiliser son action pour examiner le fantasme avec un jet d'Intelligence (Investigation) contre le DC de sauvegarde de votre sort. En cas de réussite, la cible réalise que le fantasme est une illusion et le sort prend fin.",
          "Tant qu'une cible est affectée par le sort, elle traite le fantasme comme s'il était réel. Elle rationalise toute conséquence illogique d'une interaction avec le fantasme. Par exemple, une cible tentant de traverser un pont fantasmatique. Le fantôme qui enjambe un gouffre tombe dès qu'il pose le pied sur le pont. Si la cible survit à la chute, elle croit toujours à l'existence du pont et invente une autre explication: elle a été poussée, a glissé ou a été renversée par un vent violent.",
          "Une cible affectée est tellement convaincue de la réalité du fantôme qu'elle peut même subir des dégâts de l'illusion. Un fantôme créé pour apparaître comme une créature peut l'attaquer. De même, un fantôme créé pour apparaître comme du feu, une flaque d'acide ou de la lave peut brûler la cible. À chaque round de votre tour, le fantôme peut infliger 1d6 dégâts psychiques à la cible si elle se trouve dans sa zone d'effet ou à moins de 5 pieds de lui, à condition que l'illusion représente une créature ou un danger qui pourrait logiquement infliger des dégâts, par exemple en attaquant. La cible perçoit les dégâts comme étant d'un type approprié à l'illusion.",
        ],
      },
    ],
  },
};

export const PRAYER_OF_HEALING: Spell = {
  name: SpellName.PRAYER_OF_HEALING,
  level: 2,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
  damage: { type: DamageType.HEALING, value: { amount: 2, dieValue: 8 } },
  scaling: [
    {
      by: "spellSlot",
      increaseBy: { amount: 1, dieValue: 8 },
      startAt: 3,
      every: 1,
      kind: "damage",
    },
  ],
  addModifier: true,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Up to six creatures of your choice that you can see within range each regain hit points equal to 2d8 + your spellcasting ability modifier. This spell has no effect on undead or constructs.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 3rd level or higher, the healing increases by 1d8 for each slot level above 2nd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Jusqu'à six créatures de votre choix que vous pouvez voir à portée récupèrent chacune des points de vie égaux à 2d8 + votre modificateur de capacité d'incantation. Ce sort n'a aucun effet sur les morts-vivants ou les créatures artificielles.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, les soins augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du niveau 2.",
        ],
      },
    ],
  },
};

export const PROTECTION_FROM_POISON: Spell = {
  name: SpellName.PROTECTION_FROM_POISON,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.PALADIN,
    ClassName.RANGER,
    ClassName.ARTIFICER,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a creature. If it is poisoned, you neutralize the poison. If more than one poison afflicts the target, you neutralize one poison that you know is present, or you neutralize one at random.",
          "For the duration, the target has advantage on saving throws against being poisoned, and it has resistance to poison damage.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature. Si elle est empoisonnée, vous neutralisez le poison. Si plusieurs poisons affectent la cible, vous neutralisez un poison dont vous savez qu'il est présent, ou vous en neutralisez un au hasard.",
          "Pendant la durée, la cible a un avantage aux jets de sauvegarde contre l'empoisonnement, et elle a une résistance aux dégâts de poison.",
        ],
      },
    ],
  },
};

export const RAY_OF_ENFEEBLEMENT: Spell = {
  name: SpellName.RAY_OF_ENFEEBLEMENT,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: NECROMANCY,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WARLOCK, ClassName.ARTIFICER],
  attackRoll: true,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A black beam of enervating energy springs from your finger toward a creature within range. Make a ranged spell attack against the target. On a hit, the target deals only half damage with weapon attacks that use Strength until the spell ends.",
          "At the end of each of the target's turns, it can make a Constitution saving throw against the spell. On a success, the spell ends.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un rayon noir d'énergie énervante jaillit de votre doigt vers une créature à portée. Lancez une attaque de sort à distance contre la cible. En cas de succès, la cible n'inflige que la moitié des dégâts avec les attaques d'armes qui utilisent la Force jusqu'à la fin du sort.",
          "À la fin de chacun des tours de la cible, elle peut effectuer un jet de sauvegarde de Constitution contre le sort. En cas de réussite, le sort prend fin.",
        ],
      },
    ],
  },
};

export const ROPE_TRICK: Spell = {
  name: SpellName.ROPE_TRICK,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Powdered corn extract and a twisted loop of parchment",
      fr: "Extrait de maïs en poudre et une boucle torsadée de parchemin",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD, ClassName.ARTIFICER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a length of rope that is up to 60 feet long. One end of the rope then rises into the air until the whole rope hangs perpendicular to the ground. At the upper end of the rope, an invisible entrance opens to an extradimensional space that lasts until the spell ends.",
          "The extradimensional space can be reached by climbing to the top of the rope. The space can hold as many as eight Medium or smaller creatures. The rope can be pulled into the space, making the rope disappear from view outside the space.",
          "Attacks and spells can't cross through the entrance into or out of the extradimensional space, but those inside can see out of it as if through a 3-foot-by-5- foot window centered on the rope.",
          "Anything inside the extradimensional space drops out when the spell ends.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez une longueur de corde qui mesure jusqu'à 60 pieds de long. Une extrémité de la corde s'élève alors dans les airs jusqu'à ce que toute la corde soit suspendue perpendiculairement au sol. À l'extrémité supérieure de la corde, une entrée invisible s'ouvre sur un espace extradimensionnel qui dure jusqu'à la fin du sort.",
          "L'espace extradimensionnel peut être atteint en grimpant au sommet de la corde. L'espace peut contenir jusqu'à huit créatures de taille moyenne ou plus petites. La corde peut être tirée dans l'espace, ce qui fait disparaître la corde de la vue à l'extérieur de l'espace.",
          "Les attaques et les sorts ne peuvent pas traverser l'entrée vers ou hors de l'espace extradimensionnel, mais ceux qui se trouvent à l'intérieur peuvent voir à travers comme à travers une fenêtre de 3 pieds sur 5 pieds centrée sur la corde.",
          "Tout ce qui se trouve à l'intérieur de l'espace extradimensionnel disparaît lorsque le sort se termine.",
        ],
      },
    ],
  },
};

export const SCORCHING_RAY: Spell = {
  name: SpellName.SCORCHING_RAY,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  attackRoll: true,
  available: [ClassName.SORCERER, ClassName.WIZARD],
  baseCount: 3,
  damage: { type: DamageType.FIRE, value: { amount: 2, dieValue: 6 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "rays",
      startAt: 3,
      every: 1,
      increaseBy: 1,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create three rays of fire and hurl them at targets within range. You can hurl them at one target or several.",
          "Make a ranged spell attack for each ray. On a hit, the target takes 2d6 fire damage.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 3rd level or higher, you create one additional ray for each slot level above 2nd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez trois rayons de feu et les lancez sur des cibles à portée. Vous pouvez les lancer sur une ou plusieurs cibles.",
          "Faites une attaque de sort à distance pour chaque rayon. En cas de succès, la cible subit 2d6 dégâts de feu.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, vous créez un rayon supplémentaire pour chaque niveau d'emplacement supérieur au 2.",
        ],
      },
    ],
  },
};

export const SEE_INVISIBILITY: Spell = {
  name: SpellName.SEE_INVISIBILITY,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A pinch of talc and a small sprinkling of powdered silver",
      fr: "Une pincée de talc et une petite pincée de poudre d'argent",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "For the duration, you see invisible creatures and objects as if they were visible, and you can see into the Ethereal Plane. Ethereal creatures and objects appear ghostly and translucent.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Pendant toute la durée, vous voyez des créatures et des objets invisibles comme s'ils étaient visibles, et vous pouvez voir dans le plan éthéré. Les créatures et les objets éthérés apparaissent fantomatiques et translucides.",
        ],
      },
    ],
  },
};

export const SHATTER: Spell = {
  name: SpellName.SHATTER,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  area: { distance: 10, type: ShapeName.SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A pinch of talc and a small sprinkling of powdered silver",
      fr: "Une pincée de talc et une petite pincée de poudre d'argent",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
  damage: { type: DamageType.THUNDER, value: { amount: 3, dieValue: 8 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 3,
      every: 1,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A sudden loud ringing noise, painfully intense, erupts from a point of your choice within range. Each creature in a 10-foot-radius sphere centered on that point must make a Constitution saving throw. A creature takes 3d8 thunder damage on a failed save, or half as much damage on a successful one. A creature made of inorganic material such as stone, crystal, or metal has disadvantage on this saving throw.",
          "A nonmagical object that isn't being worn or carried also takes the damage if it's in the spell's area.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 3rd level or higher, the damage increases by 1d8 for each slot level above 2nd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un bruit de sonnerie soudain, fort et douloureusement intense, éclate d'un point de votre choix à portée. Chaque créature dans une sphère de 10 pieds de rayon centrée sur ce point doit effectuer un jet de sauvegarde de Constitution. Une créature subit 3d8 dégâts de foudre en cas d'échec, ou la moitié de ces dégâts en cas de réussite. Une créature faite de matériaux inorganiques tels que la pierre, le cristal ou le métal subit un désavantage sur ce jet de sauvegarde.",
          "Un objet non magique qui n'est pas porté ou transporté subit également les dégâts s'il se trouve dans la zone d'effet du sort.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, les dégâts augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du niveau 2.",
        ],
      },
    ],
  },
};

export const SILENCE: Spell = {
  name: SpellName.SILENCE,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: true,
  range: 120,
  area: { distance: 20, type: ShapeName.SPHERE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.CLERIC, ClassName.RANGER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "For the duration, no sound can be created within or pass through a 20-foot-radius sphere centered on a point you choose within range. Any creature or object entirely inside the sphere is immune to thunder damage, and creatures are deafened while entirely inside it. Casting a spell that includes a verbal component is impossible there.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Pendant toute la durée de l'effet, aucun son ne peut être émis ou traverser une sphère de 20 pieds de rayon centrée sur un point que vous choisissez et qui se trouve à portée. Toute créature ou objet entièrement à l'intérieur de la sphère est immunisé contre les dégâts de foudre, et les créatures sont assourdies lorsqu'elles sont entièrement à l'intérieur. Il est impossible de lancer un sort comprenant une composante verbale à cet endroit.",
        ],
      },
    ],
  },
};

export const SPIDER_CLIMB: Spell = {
  name: SpellName.SPIDER_CLIMB,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A drop of bitumen and a spider",
      fr: "Une goutte de bitume et une araignée",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Until the spell ends, one willing creature you touch gains the ability to move up, down, and across vertical surfaces and upside down along ceilings, while leaving its hands free. The target also gains a climbing speed equal to its walking speed.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Jusqu'à la fin du sort, une créature consentante que vous touchez acquiert la capacité de monter, de descendre et de traverser des surfaces verticales, ainsi que de se déplacer à l'envers le long des plafonds, tout en gardant les mains libres. La cible acquiert également une vitesse d'escalade égale à sa vitesse de marche.",
        ],
      },
    ],
  },
};

export const SPIKE_GROWTH: Spell = {
  name: SpellName.SPIKE_GROWTH,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: true,
  range: 150,
  area: { distance: 20, type: ShapeName.SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Seven sharp thorns or seven small twigs, each sharpened to a point",
      fr: "Sept épines acérées ou sept petites brindilles, chacune aiguisée en pointe",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.RANGER],
  extraDamage: { type: DamageType.PIERCING, value: { amount: 2, dieValue: 4 } },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "The ground in a 20-foot radius centered on a point within range twists and sprouts hard spikes and thorns. The area becomes difficult terrain for the duration. When a creature moves into or within the area, it takes 2d4 piercing damage for every 5 feet it travels.",
          "The transformation of the ground is camouflaged to look natural. Any creature that can't see the area at the time the spell is cast must make a Wisdom (Perception) check against your spell save DC to recognize the terrain as hazardous before entering it.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Le sol dans un rayon de 20 pieds centré sur un point à portée se tord et fait pousser des pointes et des épines dures. La zone devient un terrain difficile pendant la durée du sort. Lorsqu'une créature se déplace dans ou à l'intérieur de la zone, elle subit 2d4 dégâts perforants pour chaque 5 pieds parcouru.",
          "La transformation du sol est camouflée pour paraître naturelle. Toute créature qui ne peut pas voir la zone au moment où le sort est lancé doit faire un test de Sagesse (Perception) contre le DC de sauvegarde de votre sort pour reconnaître le terrain comme dangereux avant d'y entrer.",
        ],
      },
    ],
  },
};

export const SPIRITUAL_WEAPON: Spell = {
  name: SpellName.SPIRITUAL_WEAPON,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: true,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  attackRoll: true,
  available: [ClassName.CLERIC],
  damage: { type: DamageType.FORCE, value: { amount: 1, dieValue: 8 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 3,
      every: 2,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
  addModifier: true,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create a floating, spectral weapon within range that lasts for the duration or until you cast this spell again. When you cast the spell, you can make a melee spell attack against a creature within 5 feet of the weapon. On a hit, the target takes force damage equal to 1d8 + your spellcasting ability modifier.",
          "As a bonus action on your turn, you can move the weapon up to 20 feet and repeat the attack against a creature within 5 feet of it.",
          "The weapon can take whatever form you choose. Clerics of deities who are associated with a particular weapon (as St. Cuthbert is known for his mace and Thor for his hammer) make this spell's effect resemble that weapon.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 3rd level or higher, the damage increases by 1d8 for every two slot levels above 2nd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez une arme spectrale flottante à portée qui dure pendant la durée de ce sort ou jusqu'à ce que vous le lanciez à nouveau. Lorsque vous lancez le sort, vous pouvez effectuer une attaque de sort au corps à corps contre une créature à 5 pieds ou moins de l'arme. En cas de succès, la cible subit des dégâts de force égaux à 1d8 + votre modificateur de capacité d'incantation de sorts.",
          "En tant qu'action bonus lors de votre tour, vous pouvez déplacer l'arme jusqu'à 20 pieds et répéter l'attaque contre une créature à 5 pieds ou moins de celle-ci.",
          "L'arme peut prendre la forme de votre choix. Les prêtres des divinités associées à une arme particulière (comme Saint Cuthbert est connu pour sa masse et Thor pour son marteau) font en sorte que l'effet de ce sort ressemble à cette arme.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, les dégâts augmentent de 1d8 tous les deux niveaux d'emplacement au-dessus du niveau 2.",
        ],
      },
    ],
  },
};

export const SUGGESTION: Spell = {
  name: SpellName.SUGGESTION,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.MATERIAL],
    material: {
      en: "A snake's tongue and either a bit of honeycomb or a drop of sweet oil",
      fr: "Une langue de serpent et soit un peu de nid d'abeille, soit une goutte d'huile douce",
    },
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: true,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You suggest a course of activity (limited to a sentence or two) and magically influence a creature you can see within range that can hear and understand you. Creatures that can't be charmed are immune to this effect. The suggestion must be worded in such a manner as to make the course of action sound reasonable. Asking the creature to stab itself, throw itself onto a spear, immolate itself, or do some other obviously harmful act ends the spell.",
          "The target must make a Wisdom saving throw. On a failed save, it pursues the course of action you described to the best of its ability. The suggested course of action can continue for the entire duration. If the suggested activity can be completed in a shorter time, the spell ends when the subject finishes what it was asked to do.",
          "You can also specify conditions that will trigger a special activity during the duration. For example, you might suggest that a knight give her warhorse to the first beggar she meets. If the condition isn't met before the spell expires, the activity isn't performed.",
          "If you or any of your companions damage the target, the spell ends.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous suggérez une ligne de conduite (limitée à une phrase ou deux) et influencez magiquement une créature que vous pouvez voir à portée de vous et qui peut vous entendre et vous comprendre. Les créatures qui ne peuvent pas être charmées sont immunisées contre cet effet. La suggestion doit être formulée de manière à ce que la ligne de conduite paraisse raisonnable. Demander à la créature de se poignarder, de se jeter sur une lance, de s'immoler ou de faire un autre acte manifestement nuisible met fin au sort.",
          "La cible doit faire un jet de sauvegarde de Sagesse. En cas d'échec, elle poursuit la ligne de conduite que vous avez décrite au mieux de ses capacités. La ligne de conduite suggérée peut se poursuivre pendant toute la durée. Si l'activité suggérée peut être accomplie en moins de temps, le sort se termine lorsque le sujet termine ce qu'on lui a demandé de faire.",
          "Vous pouvez également spécifier des conditions qui déclencheront une activité spéciale pendant la durée. Par exemple, vous pouvez suggérer qu'un chevalier donne son cheval de guerre au premier mendiant qu'il rencontre. Si la condition n'est pas remplie avant l'expiration du sort, l'activité n'est pas effectuée.",
          "Si vous ou l'un des vos compagnons endommagent la cible, le sort se termine.",
        ],
      },
    ],
  },
};

export const WARDING_BOND: Spell = {
  name: SpellName.WARDING_BOND,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A pair of platinum rings worth at least 50gp each, which you and the target must wear for the duration",
      fr: "Une paire d'anneaux en platine d'une valeur d'au moins 50gp chacun, que vous et la cible devez porter pendant toute la durée",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell wards a willing creature you touch and creates a mystic connection between you and the target until the spell ends. While the target is within 60 feet of you, it gains a +1 bonus to AC and saving throws, and it has resistance to all damage. Also, each time it takes damage, you take the same amount of damage.",
          "The spell ends if you drop to 0 hit points or if you and the target become separated by more than 60 feet. It also ends if the spell is cast again on either of the connected creatures. You can also dismiss the spell as an action.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort protège une créature consentante que vous touchez et crée une connexion mystique entre vous et la cible jusqu'à la fin du sort. Tant que la cible est à 60 pieds ou moins de vous, elle gagne un bonus de +1 à la CA et aux jets de sauvegarde, et elle a une résistance à tous les dégâts. De plus, chaque fois qu'elle subit des dégâts, vous subissez la même quantité de dégâts.",
          "Le sort se termine si vous tombez à 0 point de vie ou si vous et la cible êtes séparés de plus de 60 pieds. Il se termine également si le sort est lancé à nouveau sur l'une des créatures connectées. Vous pouvez également annuler le sort comme action.",
        ],
      },
    ],
  },
};

export const WEB: Spell = {
  name: SpellName.WEB,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  area: { distance: 20, type: ShapeName.CUBE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A bit of spiderweb",
      fr: "Un peu de toile d'araignée",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD, ClassName.ARTIFICER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell wards a willing creature you touch and creates a mystic connection between you and the target until the spell ends. While the target is within 60 feet of you, it gains a +1 bonus to AC and saving throws, and it has resistance to all damage. Also, each time it takes damage, you take the same amount of damage.",
          "If the webs aren't anchored between two solid masses (such as walls or trees) or layered across a floor, wall, or ceiling, the conjured web collapses on itself, and the spell ends at the start of your next turn. Webs layered over a flat surface have a depth of 5 feet.",
          "Each creature that starts its turn in the webs or that enters them during its turn must make a Dexterity saving throw. On a failed save, the creature is restrained as long as it remains in the webs or until it breaks free.",
          "A creature restrained by the webs can use its action to make a Strength check against your spell save DC. If it succeeds, it is no longer restrained.",
          "The webs are flammable. Any 5-foot cube of webs exposed to fire burns away in 1 round, dealing 2d4 fire damage to any creature that starts its turn in the fire.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort protège une créature consentante que vous touchez et crée une connexion mystique entre vous et la cible jusqu'à la fin du sort. Tant que la cible est à 60 pieds ou moins de vous, elle gagne un bonus de +1 à la CA et aux jets de sauvegarde, et elle a une résistance à tous les dégâts. De plus, chaque fois qu'elle subit des dégâts, vous subissez la même quantité de dégâts.",
          "Si les toiles ne sont pas ancrées entre deux masses solides (comme des murs ou des arbres) ou superposées sur un sol, un mur ou un plafond, la toile invoquée s'effondre sur elle-même et le sort se termine au début de votre prochain tour. Les toiles superposées sur une surface plane ont une profondeur de 5 pieds.",
          "Chaque créature qui commence son tour dans les toiles ou qui y entre pendant son tour doit effectuer un jet de sauvegarde de Dextérité. En cas d'échec, la créature est entravée tant qu'elle reste dans les toiles ou jusqu'à ce qu'elle se libère.",
          "Une créature entravée par les toiles peut utiliser son action pour faire un jet de Force contre le DC de sauvegarde de votre sort. Si elle réussit, elle n'est  plus retenues.",
          "Les toiles sont inflammables. Tout cube de 5 pieds de toiles exposé au feu brûle en 1 tour, infligeant 2d4 dégâts de feu à toute créature qui commence son tour dans le feu.",
        ],
      },
    ],
  },
};

export const ZONE_OF_THRUTH: Spell = {
  name: SpellName.ZONE_OF_THRUTH,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  area: { distance: 15, type: ShapeName.SPHERE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: false,
  school: ENCHANTMENT,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.CLERIC, ClassName.PALADIN],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create a magical zone that guards against deception in a 15-foot-radius sphere centered on a point of your choice within range. Until the spell ends, a creature that enters the spell's area for the first time on a turn or starts its turn there must make a Charisma saving throw. On a failed save, a creature can't speak a deliberate lie while in the radius. You know whether each creature succeeds or fails on its saving throw.",
          "An affected creature is aware of the spell and can thus avoid answering questions to which it would normally respond with a lie. Such a creature can be evasive in its answers as long as it remains within the boundaries of the truth.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez une zone magique qui protège contre la tromperie dans une sphère de 15 pieds de rayon centrée sur un point de votre choix à portée. Jusqu'à la fin du sort, une créature qui entre dans la zone du sort pour la première fois au cours d'un tour ou qui y commence son tour doit effectuer un jet de sauvegarde de Charisme. En cas d'échec, une créature ne peut pas mentir délibérément tant qu'elle se trouve dans le rayon. Vous savez si chaque créature réussit ou échoue à son jet de sauvegarde.",
          "Une créature affectée est consciente du sort et peut ainsi éviter de répondre aux questions auxquelles elle répondrait normalement par un mensonge. Une telle créature peut être évasive dans ses réponses tant qu'elle reste dans les limites de la vérité.",
        ],
      },
    ],
  },
};

export const SECOND_LEVEL_SPELLS_2014: Spell[] = [
  AID,
  ALTER_SELF,
  ANIMAL_MESSENGER,
  ARCANE_LOCK,
  AUGURY,
  BARKSKIN,
  BEAST_SENSE,
  BLIDNESS_DEAFNESS,
  BLUR,
  BRANDING_SMITE,
  CALM_EMOTIONS,
  CLOUD_OF_DAGGERS,
  CONTINUAL_FLAME,
  CORDON_OF_ARROWS,
  CROWN_OF_MADNESS,
  DARKNESS,
  DARKVISION,
  DETECT_THOUGHTS,
  ENHANCE_ABILITY,
  ENLARGE_REDUCE,
  ENTHRALL,
  FIND_STEED,
  FIND_TRAPS,
  FLAME_BLADE,
  FLAMING_SPHERE,
  GENTLE_REPOSE,
  GUST_OF_WIND,
  HEAT_METAL,
  HOLD_PERSON,
  INVISIBILITY,
  KNOCK,
  LESSER_RESTORATION,
  LEVITATE,
  LOCATE_ANIMALS_OR_PLANTS,
  LOCATE_OBJECT,
  MAGIC_MOUTH,
  MAGIC_WEAPON,
  MELFS_ACID_ARROW,
  MIRROR_IMAGE,
  MISTY_STEP,
  MOONBEAM,
  NYSTULS_MAGIC_AURA,
  PASS_WITHOUT_TRACE,
  PHANTASMAL_FORCE,
  PRAYER_OF_HEALING,
  PROTECTION_FROM_POISON,
  RAY_OF_ENFEEBLEMENT,
  ROPE_TRICK,
  SCORCHING_RAY,
  SEE_INVISIBILITY,
  SHATTER,
  SILENCE,
  SPIDER_CLIMB,
  SPIKE_GROWTH,
  SPIRITUAL_WEAPON,
  SUGGESTION,
  WARDING_BOND,
  WEB,
  ZONE_OF_THRUTH,
];
