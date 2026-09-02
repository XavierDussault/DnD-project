import { Ability } from "~dtos/enums/ability";
import { ClassName } from "~dtos/enums/class-name";
import { DamageType } from "~dtos/enums/damage-type";
import { ShapeName } from "~dtos/enums/shape-name";
import { Source } from "~dtos/enums/source";
import { SpellComponent } from "~dtos/enums/spells/spellComponents";
import { TimeUnit } from "~dtos/enums/time-unit";
import Spell from "~dtos/types/spell.type";
import {
  createDescriptionTable,
  createUnorderedListDescription,
} from "~dtos/utils/descriptionsUtils";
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
import { SpellName } from "./spell-name";

export const ARCANE_GATE: Spell = {
  name: SpellName.ARCANE_GATE,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 500,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WARLOCK, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create linked teleportation portals that remain open for the duration. Choose two points on the ground that you can see, one point within 10 feet of you and one point within 500 feet of you. A circular portal, 10 feet in diameter, opens over each point. If the portal would open in the space occupied by a creature, the spell fails, and the casting is lost.",
          "The portals are two-dimensional glowing rings filled with mist, hovering inches from the ground and perpendicular to it at the points you choose. A ring is visible only from one side (your choice), which is the side that functions as a portal.",
          "Any creature or object entering the portal exits from the other portal as if the two were adjacent to each other; passing through a portal from the nonportal side has no effect. The mist that fills each portal is opaque and blocks vision through it. On your turn, you can rotate the rings as a bonus action so that the active side faces in a different direction.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez des portails de téléportation liés qui restent ouverts pendant toute la durée du sort. Choisissez deux points sur le sol que vous pouvez voir, un point à moins de 10 pieds de vous et un point à moins de 500 pieds de vous. Un portail circulaire de 10 pieds de diamètre s'ouvre sur chaque point. Si le portail s'ouvre dans l'espace occupé par une créature, le sort échoue et l'incantation est perdue.",
          "Les portails sont des anneaux lumineux bidimensionnels remplis de brume, flottant à quelques centimètres du sol et perpendiculaires à celui-ci aux points que vous choisissez. Un anneau n'est visible que d'un côté (votre choix), qui est le côté qui fonctionne comme un portail.",
          "Toute créature ou objet entrant dans le portail sort par l'autre portail comme si les deux étaient adjacents l'un à l'autre ; traverser un portail du côté non portail n'a aucun effet. La brume qui remplit chaque portail est opaque et bloque la vision à travers lui. À votre tour, vous pouvez faire pivoter les anneaux en tant qu'action bonus pour que le côté actif soit orienté dans une direction différente.",
        ],
      },
    ],
  },
};

export const BLADE_BARRIER: Spell = {
  name: SpellName.BLADE_BARRIER,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 90,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create a vertical wall of whirling, razor-sharp blades made of magical energy. The wall appears within range and lasts for the duration. You can make a straight wall up to 100 feet long, 20 feet high, and 5 feet thick, or a ringed wall up to 60 feet in diameter, 20 feet high, and 5 feet thick. The wall provides three-quarters cover to creatures behind it, and its space is difficult terrain.",
          "When a creature enters the wall's area for the first time on a turn or starts its turn there, the creature must make a Dexterity saving throw. On a failed save, the creature takes 6d10 slashing damage. On a successful save, the creature takes half as much damage.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez un mur vertical de lames tourbillonnantes et acérées comme des rasoirs, fait d'énergie magique. Le mur apparaît à portée et dure toute la durée de l'effet. Vous pouvez créer un mur droit mesurant jusqu'à 100 pieds de long, 20 pieds de haut et 5 pieds d'épaisseur, ou un mur en anneau mesurant jusqu'à 60 pieds de diamètre, 20 pieds de haut et 5 pieds d'épaisseur. Le mur fournit une couverture aux trois quarts aux créatures qui se trouvent derrière lui, et son espace est un terrain difficile.",
          "Lorsqu'une créature entre dans la zone du mur pour la première fois au cours d'un tour ou commence son tour à cet endroit, elle doit effectuer un jet de sauvegarde de Dextérité. En cas d'échec, la créature subit 6d10 dégâts tranchants. En cas de réussite, la créature subit la moitié de ces dégâts.",
        ],
      },
    ],
  },
};

export const CHAIN_LIGHTNING: Spell = {
  name: SpellName.CHAIN_LIGHTNING,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 150,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A bit of fur; a piece of amber, glass, or a crystal rod; and three silver pins",
      fr: "Un peu de fourrure, un morceau d'ambre, de verre ou une tige de cristal et trois épingles en argent",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD],
  damage: { type: DamageType.LIGHTNING, value: { amount: 10, dieValue: 8 } },
  baseCount: 1,
  scaling: [
    { by: "spellSlot", kind: "targets", startAt: 7, every: 1, increaseBy: 1 },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create a bolt of lightning that arcs toward a target of your choice that you can see within range. Three bolts then leap from that target to as many as three other targets, each of which must be within 30 feet of the first target. A target can be a creature or an object and can be targeted by only one of the bolts.",
          "A target must make a Dexterity saving throw. The target takes 10d8 lightning damage on a failed save, or half as much damage on a successful one.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 7th level or higher, one additional bolt leaps from the first target to another target for each slot level above 6th.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez un éclair qui se dirige vers une cible de votre choix que vous pouvez voir à portée. Trois éclairs bondissent ensuite de cette cible vers trois autres cibles, chacune devant être à moins de 30 pieds de la première cible. Une cible peut être une créature ou un objet et ne peut être ciblée que par un seul des éclairs.",
          "Une cible doit réussir un jet de sauvegarde de Dextérité. La cible subit 10d8 dégâts de foudre en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 7 ou supérieur, un éclair supplémentaire bondit de la première cible vers une autre cible pour chaque niveau d'emplacement au-dessus du 6ème.",
        ],
      },
    ],
  },
};

export const CIRCLE_OF_DEATH: Spell = {
  name: SpellName.CIRCLE_OF_DEATH,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 150,
  area: { distance: 60, type: ShapeName.SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "The powder of a crushed black pearl worth at least 500GP",
      fr: "La poudre d'une perle noire écrasée vaut au moins 500GP",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: NECROMANCY,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WARLOCK, ClassName.WIZARD],
  damage: { type: DamageType.NECROTIC, value: { amount: 8, dieValue: 6 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 7,
      every: 1,
      increaseBy: { amount: 2, dieValue: 6 },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A sphere of negative energy ripples out in a 60-foot-radius sphere from a point within range. Each creature in that area must make a Constitution saving throw. A target takes 8d6 necrotic damage on a failed save, or half as much damage on a successful one.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 7th level or higher, the damage increases by 2d6 for each slot level above 6th.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une sphère d'énergie négative se propage dans un rayon de 60 pieds à partir d'un point à portée. Chaque créature dans cette zone doit effectuer un jet de sauvegarde de Constitution. Une cible subit 8d6 dégâts nécrotiques en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 7 ou supérieur, les dégâts augmentent de 2d6 pour chaque niveau d'emplacement au-dessus du niveau 6.",
        ],
      },
    ],
  },
};

export const CONJURE_FEY: Spell = {
  name: SpellName.CONJURE_FEY,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 90,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.WARLOCK],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You summon a fey creature of challenge rating 6 or lower, or a fey spirit that takes the form of a beast of challenge rating 6 or lower. It appears in an unoccupied space that you can see within range. The fey creature disappears when it drops to 0 hit points or when the spell ends.",
          "The fey creature is friendly to you and your companions for the duration. Roll initiative for the creature, which has its own turns. It obeys any verbal commands that you issue to it (no action required by you), as long as they don't violate its alignment. If you don't issue any commands to the fey creature, it defends itself from hostile creatures but otherwise takes no actions.",
          "If your concentration is broken, the fey creature doesn't disappear. Instead, you lose control of the fey creature, it becomes hostile toward you and your companions, and it might attack. An uncontrolled fey creature can't be dismissed by you, and it disappears 1 hour after you summoned it.",
          "The DM has the fey creature's statistics. Some sample creatures are listed below.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 7th level or higher, the challenge rating increases by 1 for each slot level above 6th.",
          createDescriptionTable(
            ["CR", "Creature Name"],
            [
              [
                "0",
                "Frog, Sea Horse, Baboon, Badger, Bat, Cat, Crab, Deer, Eagle, Giant Fire Beetle, Goat, Hawk, Hyena, Jackal, Lizard, Octopus, Owl, Quipper, Rat, Raven, Scorpion, Spider, Vulture, Weasel",
              ],
              [
                "1/8",
                "Blood Hawk, Camel, Flying Snake, Giant Crab, Giant Rat, Giant Weasel, Mastiff, Mule, Poisonous Snake, Pony, Stirge",
              ],
              [
                "1/4",
                "Axe Beak, Blink Dog, Boar, Constrictor Snake, Draft Horse, Elk, Giant Badger, Giant Bat, Giant Centipede, Giant Frog, Giant Lizard, Giant Owl, Giant Poisonous Snake, Giant Wolf Spider Panther Riding Horse Sprite Wolf",
              ],
              [
                "1/2",
                "Ape Black Bear Crocodile Giant Goat Giant Sea Horse Giant Wasp Reef Shark Satyr Warhorse",
              ],
              [
                "1",
                "Brown Bear Dire Wolf Dryad Giant Eagle Giant Hyena Giant Octopus Giant Spider Giant Toad Giant Vulture Lion Tiger",
              ],
              [
                "2",
                "Giant Boar Giant Constrictor Snake Giant Elk Hunter Shark Plesiosaurus Polar Bear Rhinoceros Saber-toothed Tiger Sea Hag",
              ],
              ["3", "Giant Scorpion Green Hag Killer Whale"],
              ["4", "Elephant"],
              ["5", "Giant Crocodile Giant Shark"],
              ["6", "Mammoth"],
              ["7", "Giant Ape"],
              ["8", "Tyrannosaurus Rex"],
            ],
          ),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous invoquez une créature féerique de niveau de défi de 6 ou moins, ou un esprit féerique qui prend la forme d'une bête de niveau de défi de 6 ou moins. Elle apparaît dans un espace inoccupé que vous pouvez voir à portée. La créature féerique disparaît lorsqu'elle tombe à 0 point de vie ou lorsque le sort se termine.",
          "La créature féerique est amicale envers vous et vos compagnons pendant la durée du sort. Lancez l'initiative pour la créature, qui a ses propres tours. Elle obéit à tous les ordres verbaux que vous lui donnez (aucune action requise de votre part), tant qu'ils ne violent pas son alignement. Si vous ne donnez aucun ordre à la créature féerique, elle se défend contre les créatures hostiles mais n'entreprend aucune action par ailleurs.",
          "Si votre concentration est brisée, la créature féerique ne disparaît pas. Au lieu de cela, vous perdez le contrôle de la créature féerique, elle devient hostile envers vous et vos compagnons, et elle peut attaquer. Une créature féerique incontrôlée ne peut pas être renvoyée par vous, et elle disparaît 1 heure après que vous l'ayez invoquée.",
          "Le DM a la créature féerique Statistiques de la créature. Quelques exemples de créatures sont listés ci-dessous.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 7 ou supérieur, le niveau de défi augmente de 1 pour chaque niveau d'emplacement au-dessus du niveau 6.",
          createDescriptionTable(
            ["CR", "Nom de la créature"],
            [
              [
                "0",
                "Grenouille, Hippocampe, Babouin, Blaireau, Chauve-souris, Chat, Crabe, Cerf, Aigle, Scarabée de feu géant, Chèvre, Faucon, Hyène, Chacal, Lézard, Poulpe, Hibou, Quipper, Rat, Corbeau, Scorpion, Araignée, Vautour, Belette",
              ],
              [
                "1/8",
                "Faucon sanguinaire, Chameau, Serpent volant, Crabe géant, Rat géant, Belette géante, Mastiff, Mule, Serpent venimeux, Poney, Stirge",
              ],
              [
                "1/4",
                "Bec de hache, Chien cligneur, Sanglier, Serpent constricteur, Cheval de trait, Élan, Blaireau géant, Chauve-souris géante, Mille-pattes géant, Grenouille géante, Lézard géant, Hibou géant, Serpent venimeux géant, Araignée-loup géante, Panthère, Cheval de selle, Lutin, Loup",
              ],
              [
                "1/2",
                "Singe, Ours noir, Crocodile, Chèvre géante, Hippocampe géant, Guêpe géante, Requin de récif, Satyre, Cheval de guerre",
              ],
              [
                "1",
                "Ours brun, Loup terrible, Dryade, Aigle géant, Hyène géante, Pieuvre géante, Araignée géante, Crapaud géant, Vautour géant, Lion, Tigre",
              ],
              [
                "2",
                "Sanglier géant, Serpent constricteur géant, Élan géant, Requin chasseur, Plésiosaure, Ours polaire, Rhinocéros, Tigre à dents de sabre, Sorcière des mers",
              ],

              ["3", "Scorpion géant, sorcière verte, orque"],
              ["4", "Éléphant"],
              ["5", "Crocodile géant, requin géant"],
              ["6", "Mammouth"],
              ["7", "Singe géant"],
              ["8", "Tyrannosaure Rex"],
            ],
          ),
        ],
      },
    ],
  },
};

export const CONTINGENCY: Spell = {
  name: SpellName.CONTINGENCY,
  level: 6,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: false,
  range: -1,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A statuette of yourself carved from ivory and decorated with gems worth at least 1,500GP",
      fr: "Une statuette de vous-même sculptée en ivoire et décorée de pierres précieuses d'une valeur d'au moins 1 500GP",
    },
  },
  duration: { value: 10, unit: TimeUnit.DAY },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Choose a spell of 5th level or lower that you can cast, that has a casting time of 1 action, and that can target you. You cast that spell--called the contingent spell--as part of casting contingency, expending spell slots for both, but the contingent spell doesn't come into effect. Instead, it takes effect when a certain circumstance occurs. You describe that circumstance when you cast the two spells. For example, a contingency cast with water breathing might stipulate that water breathing comes into effect when you are engulfed in water or a similar liquid.",
          "The contingent spell takes effect immediately after the circumstance is met for the first time, whether or not you want it to, and then contingency ends.",
          "The contingent spell takes effect only on you, even if it can normally target others. You can use only one contingency spell at a time.",
          "If you cast this spell again, the effect of another contingency spell on you ends. Also, contingency ends on you if its material component is ever not on your person.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Choisissez un sort de niveau 5 ou inférieur que vous pouvez lancer, qui a un temps d'incantation d'1 action et qui peut vous cibler. Vous lancez ce sort, appelé sort contingent, dans le cadre de l'incantation de contingence, en dépensant des emplacements de sort pour les deux, mais le sort contingent n'entre pas en vigueur. Au lieu de cela, il prend effet lorsqu'une certaine circonstance se produit. Vous décrivez cette circonstance lorsque vous lancez les deux sorts. Par exemple, un sort contingent lancé avec respiration aquatique peut stipuler que la respiration aquatique entre en vigueur lorsque vous êtes englouti dans l'eau ou un liquide similaire.",
          "Le sort contingent prend effet immédiatement après que la circonstance se soit produite pour la première fois, que vous le vouliez ou non, puis la contingence prend fin.",
          "Le sort contingent ne prend effet que sur vous, même s'il peut normalement cibler d'autres personnes. Vous ne pouvez utiliser qu'un seul sort de contingence à la fois.",
          "Si vous lancez à nouveau ce sort, l'effet d'un autre sort de contingence sur vous prend fin. De plus, la contingence prend fin sur vous si sa composante matérielle n'est jamais sur vous.",
        ],
      },
    ],
  },
};

export const CREATE_UNDEAD: Spell = {
  name: SpellName.CREATE_UNDEAD,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 10,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "One clay pot filled with grave dirt, one clay pot filled with brackish water, and one 150GP black onyx stone for each corpse",
      fr: "Un pot en argile rempli de terre funéraire, un pot en argile rempli d'eau saumâtre et une pierre d'onyx noire de 150sGP pour chaque cadavre",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
  baseCount: 3,
  scaling: [
    { by: "spellSlot", kind: "targets", startAt: 7, every: 1, increaseBy: 1 },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can cast this spell only at night. Choose up to three corpses of Medium or Small humanoids within range. Each corpse becomes a ghoul under your control. (The DM has game statistics for these creatures.)",
          "As a bonus action on each of your turns, you can mentally command any creature you animated with this spell if the creature is within 120 feet of you (if you control multiple creatures, you can command any or all of them at the same time, issuing the same command to each one). You decide what action the creature will take and where it will move during its next turn, or you can issue a general command, such as to guard a particular chamber or corridor. If you issue no commands, the creature only defends itself against hostile creatures. Once given an order, the creature continues to follow it until its task is complete.",
          "The creature is under your control for 24 hours, after which it stops obeying any command you have given it. To maintain control of the creature for another 24 hours, you must cast this spell on the creature before the current 24-hour period ends. This use of the spell reasserts your control over up to three creatures you have animated with this spell, rather than animating new ones.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a 7th-level spell slot, you can animate or reassert control over four ghouls. When you cast this spell using an 8th-level spell slot, you can animate or reassert control over five ghouls or two ghasts or wights. When you cast this spell using a 9th-level spell slot, you can animate or reassert control over six ghouls, three ghasts or wights, or two mummies.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous ne pouvez lancer ce sort que la nuit. Choisissez jusqu'à trois cadavres d'humanoïdes de taille moyenne ou petite à portée. Chaque cadavre devient une goule sous votre contrôle. (Le DM a les statistiques de jeu pour ces créatures.)",
          "En tant qu'action bonus à chacun de vos tours, vous pouvez commander mentalement n'importe quelle créature que vous avez animée avec ce sort si la créature est à moins de 320 pieds de vous (si vous contrôlez plusieurs créatures, vous pouvez commander n'importe laquelle ou toutes en même temps, en donnant le même ordre à chacune d'elles). Vous décidez quelle action la créature va entreprendre et où elle se déplacera pendant son prochain tour, ou vous pouvez donner un ordre général, comme garder une chambre ou un couloir particulier. Si vous ne donnez aucun ordre, la créature ne se défend que contre les créatures hostiles. Une fois l'ordre donné, la créature continue de le suivre jusqu'à ce que sa tâche soit accomplie.",
          "La créature est sous votre contrôle pendant 24 heures, après quoi elle cesse d'obéir à tout ordre que vous lui avez donné. Pour garder le contrôle de la créature pendant 24 heures supplémentaires, vous devez lancer ce sort sur la créature avant la fin de la période actuelle. La période de 24 heures prend fin. Cette utilisation du sort rétablit votre contrôle sur jusqu'à trois créatures que vous avez animées avec ce sort, plutôt que d'en animer de nouvelles.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 7, vous pouvez animer ou rétablir le contrôle sur quatre goules. Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 8, vous pouvez animer ou rétablir le contrôle sur cinq goules ou deux spectres ou spectres. Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 9, vous pouvez animer ou rétablir le contrôle sur six goules, trois spectres ou spectres, ou deux momies.",
        ],
      },
    ],
  },
};

export const DISINTEGRATE: Spell = {
  name: SpellName.DISINTEGRATE,
  level: 6,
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
      en: "A lodestone and a pinch of dust",
      fr: "Une pierre d'aimant et une pincée de poussière",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: TRANSMUTATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD],
  damage: { type: DamageType.FORCE, value: { amount: 10, dieValue: 6 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 7,
      every: 1,
      increaseBy: { amount: 3, dieValue: 6 },
    },
  ],
  damageBonus: 40,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A thin green ray springs from your pointing finger to a target that you can see within range. The target can be a creature, an object, or a creation of magical force, such as the wall created by wall of force.",
          "A creature targeted by this spell must make a Dexterity saving throw. On a failed save, the target takes 10d6 + 40 force damage. The target is disintegrated if this damage leaves it with 0 hit points.",
          "A disintegrated creature and everything it is wearing and carrying, except magic items, are reduced to a pile of fine gray dust. The creature can be restored to life only by means of a true resurrection or a wish spell.",
          "This spell automatically disintegrates a Large or smaller nonmagical object or a creation of magical force. If the target is a Huge or larger object or creation of force, this spell disintegrates a 10-foot- cube portion of it. A magic item is unaffected by this spell.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 7th level or higher, the damage increases by 3d6 for each slot level above 6th.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un fin rayon vert jaillit de votre index vers une cible que vous pouvez voir à portée. La cible peut être une créature, un objet ou une création de force magique, comme le mur créé par mur de force.",
          "Une créature ciblée par ce sort doit réussir un jet de sauvegarde de Dextérité. En cas d'échec, la cible subit 10d6 + 40 dégâts de force. La cible est désintégrée si ces dégâts la laissent avec 0 point de vie.",
          "Une créature désintégrée et tout ce qu'elle porte et transporte, à l'exception des objets magiques, sont réduits à un tas de fine poussière grise. La créature ne peut être ramenée à la vie qu'au moyen d'une véritable résurrection ou d'un sort de souhait.",
          "Ce sort désintègre automatiquement un objet non magique de taille Grande ou plus petit ou une création de force magique. Si la cible est un objet de taille Grande ou plus grand ou une création de force, ce sort désintègre une portion de 10 pieds cube de celui-ci. Un objet magique n'est pas affecté par ce sort.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 7 ou supérieur, les dégâts augmentent de 3d6 pour chaque niveau d'emplacement supérieur au 6. ",
        ],
      },
    ],
  },
};

export const DRAWMJIS_INSTANT_SUMMONS: Spell = {
  name: SpellName.DRAWMJIS_INSTANT_SUMMONS,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: true,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A sapphire worth 1000GP",
      fr: "Un saphir d'une valeur de 1000GP",
    },
  },
  duration: { value: -1 },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch an object weighing 10 pounds or less whose longest dimension is 6 feet or less. The spell leaves an invisible mark on its surface and invisibly inscribes the name of the item on the sapphire you use as the material component. Each time you cast this spell, you must use a different sapphire.",
          "At any time thereafter, you can use your action to speak the item’s name and crush the sapphire. The item instantly appears in your hand regardless of physical or planar distances, and the spell ends. If another creature is holding or carrying the item, crushing the sapphire doesn’t transport the item to you, but instead you learn who the creature possessing the object is and roughly where that creature is located at that moment.",
          "Dispel Magic or a similar effect successfully applied to the sapphire ends this spell’s effect.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez un objet pesant 10 livres ou moins dont la plus grande dimension est de 6 pieds ou moins. Le sort laisse une marque invisible sur sa surface et inscrit de manière invisible le nom de l'objet sur le saphir que vous utilisez comme composant matériel. Chaque fois que vous lancez ce sort, vous devez utiliser un saphir différent.",
          "A tout moment par la suite, vous pouvez utiliser votre action pour prononcer le nom de l'objet et écraser le saphir. L'objet apparaît instantanément dans votre main, quelles que soient les distances physiques ou planaires, et le sort prend fin. Si une autre créature tient ou porte l'objet, écraser le saphir ne transporte pas l'objet jusqu'à vous, mais vous apprenez à la place qui est la créature qui possède l'objet et où se trouve approximativement cette créature à ce moment-là.",
          "Dissipation de la magie ou un effet similaire appliqué avec succès au saphir met fin à l'effet de ce sort.",
        ],
      },
    ],
  },
};

export const EYEBITE: Spell = {
  name: SpellName.EYEBITE,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: NECROMANCY,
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
          "For the spell's duration, your eyes become an inky void imbued with dread power. One creature of your choice within 60 feet of you that you can see must succeed on a Wisdom saving throw or be affected by one of the following effects of your choice for the duration. On each of your turns until the spell ends, you can use your action to target another creature but can't target a creature again if it has succeeded on a saving throw against this casting of eyebite.",
          "<strong>Asleep.</strong> The target falls unconscious. It wakes up if it takes any damage or if another creature uses its action to shake the sleeper awake.",
          "<strong>Panicked.</strong> The target is frightened of you. On each of its turns, the frightened creature must take the Dash action and move away from you by the safest and shortest available route, unless there is nowhere to move. If the target moves to a place at least 60 feet away from you where it can no longer see you, this effect ends.",
          "<strong>Sickened.</strong> The target has disadvantage on attack rolls and ability checks. At the end of each of its turns, it can make another Wisdom saving throw. If it succeeds, the effect ends.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Pendant la durée du sort, vos yeux deviennent un vide d'encre imprégné de puissance de terreur. Une créature de votre choix à 60 pieds ou moins de vous que vous pouvez voir doit réussir un jet de sauvegarde de Sagesse ou être affectée par l'un des effets suivants de votre choix pendant la durée du sort. À chacun de vos tours jusqu'à la fin du sort, vous pouvez utiliser votre action pour cibler une autre créature, mais vous ne pouvez pas cibler à nouveau une créature si elle a réussi un jet de sauvegarde contre cette incantation de morsure oculaire.",
          "<strong>Endormi.</strong> La cible tombe inconsciente. Elle se réveille si elle subit des dégâts ou si une autre créature utilise son action pour réveiller le dormeur.",
          "<strong>Paniqué.</strong> La cible a peur de vous. À chacun de ses tours, la créature effrayée doit effectuer l'action de se précipiter et s'éloigner de vous par le chemin le plus sûr et le plus court disponible, à moins qu'il n'y ait nulle part où aller. Si la cible se déplace vers un endroit à au moins 60 pieds de vous où elle ne peut plus vous voir, cet effet prend fin.",
          "<strong>Malade.</strong> La cible a un désavantage aux jets d'attaque et aux tests d'attribut. À la fin de chacun de ses tours, elle peut effectuer un autre jet de sauvegarde de Sagesse. Si elle réussit, l'effet prend fin.",
        ],
      },
    ],
  },
};

export const FIND_THE_PATH: Spell = {
  name: SpellName.FIND_THE_PATH,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: -1,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A set of divinatory tools--such as bones, ivory sticks, cards, teeth, or carved runes--worth 100 gp and an object from the location you wish to find",
      fr: "Un ensemble d'outils divinatoires (tels que des os, des bâtons d'ivoire, des cartes, des dents ou des runes gravées) d'une valeur de 100GP et un objet de l'endroit que vous souhaitez trouver",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: true,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.CLERIC, ClassName.DRUID],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          `This spell allows you to find the shortest, most direct physical route to a specific fixed location that you are familiar with on the same plane of existence. If you name a destination on another plane of existence, a destination that moves (such as a mobile fortress), or a destination that isn't specific (such as "a green dragon's lair"), the spell fails.`,
          "For the duration, as long as you are on the same plane of existence as the destination, you know how far it is and in what direction it lies. While you are traveling there, whenever you are presented with a choice of paths along the way, you automatically determine which path is the shortest and most direct route (but not necessarily the safest route) to the destination.",
          "<strong>Sickened.</strong> The target has disadvantage on attack rolls and ability checks. At the end of each of its turns, it can make another Wisdom saving throw. If it succeeds, the effect ends.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          `Ce sort vous permet de trouver le chemin physique le plus court et le plus direct vers un lieu fixe spécifique que vous connaissez sur le même plan d'existence. Si vous nommez une destination sur un autre plan d'existence, une destination qui se déplace (comme une forteresse mobile) ou une destination qui n'est pas spécifique (comme "l'antre d'un dragon vert"), le sort échoue.`,
          "Pendant la durée du sort, tant que vous êtes sur le même plan d'existence que la destination, vous savez à quelle distance elle se trouve et dans quelle direction elle se trouve. Pendant que vous vous y rendez, chaque fois que vous avez le choix entre plusieurs chemins, vous déterminez automatiquement quel chemin est le plus court et le plus direct (mais pas nécessairement le plus sûr) vers la destination.",
          "<strong>Écœuré.</strong> La cible a un désavantage sur les jets d'attaque et les tests d'attribut. À la fin de chacun de ses tours, elle peut effectuer un autre jet de sauvegarde de Sagesse. Si elle réussit, l'effet prend fin.",
        ],
      },
    ],
  },
};

export const FLESH_TO_STONE: Spell = {
  name: SpellName.FLESH_TO_STONE,
  level: 6,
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
      en: "A pinch of lime, water, and earth",
      fr: "Une pincée de lime, d'eau et de terre",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WARLOCK, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You attempt to turn one creature that you can see within range into stone. If the target's body is made of flesh, the creature must make a Constitution saving throw. On a failed save, it is restrained as its flesh begins to harden. On a successful save, the creature isn't affected.",
          "A creature restrained by this spell must make another Constitution saving throw at the end of each of its turns. If it successfully saves against this spell three times, the spell ends. If it fails its saves three times, it is turned to stone and subjected to the petrified condition for the duration. The successes and failures don't need to be consecutive; keep track of both until the target collects three of a kind.",
          "If the creature is physically broken while petrified, it suffers from similar deformities if it reverts to its original state.",
          "If you maintain your concentration on this spell for the entire possible duration, the creature is turned to stone until the effect is removed.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous tentez de transformer en pierre une créature que vous pouvez voir à portée. Si le corps de la cible est fait de chair, la créature doit faire un jet de sauvegarde de Constitution. En cas d'échec, elle est entravée pendant que sa chair commence à durcir. En cas de réussite, la créature n'est pas affectée.",
          "Une créature entravée par ce sort doit effectuer un autre jet de sauvegarde de Constitution à la fin de chacun de ses tours. Si elle réussit trois fois son jet de sauvegarde contre ce sort, le sort prend fin. Si elle échoue trois fois à ses jets de sauvegarde, elle est transformée en pierre et soumise à l'état pétrifié pendant la durée du sort. Les succès et les échecs n'ont pas besoin d'être consécutifs ; gardez une trace des deux jusqu'à ce que la cible récupère trois exemplaires.",
          "Si la créature est physiquement brisée alors qu'elle est pétrifiée, elle souffre de déformations similaires si elle revient à son état d'origine.",
          "Si vous maintenez votre concentration sur ce sort pendant toute la durée possible, la créature est transformée en pierre jusqu'à ce que l'effet soit supprimé.",
        ],
      },
    ],
  },
};

export const FORBIDDANCE: Spell = {
  name: SpellName.FORBIDDANCE,
  level: 6,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: true,
  range: 0,
  area: { distance: 40000, type: ShapeName.SQUARE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A sprinkling of holy water, rare incense, and powdered ruby worth at least 1000GP",
      fr: "Une aspersion d'eau bénite, de l'encens rare et du rubis en poudre d'une valeur d'au moins 1000GP",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
  damage: { type: DamageType.NONE, value: { amount: 5, dieValue: 10 } },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create a ward against magical travel that protects up to 40,000 square feet of floor space to a height of 30 feet above the floor. For the duration, creatures can't teleport into the area or use portals, such as those created by the gate spell, to enter the area. The spell proofs the area against planar travel, and therefore prevents creatures from accessing the area by way of the Astral Plane, Ethereal Plane, Feywild, Shadowfell, or the plane shift spell.",
          "In addition, the spell damages types of creatures that you choose when you cast it. Choose one or more of the following: celestials, elementals, fey, fiends, and undead. When a chosen creature enters the spell's area for the first time on a turn or starts its turn there, the creature takes 5d10 radiant or necrotic damage (your choice when you cast this spell).",
          "When you cast this spell, you can designate a password. A creature that speaks the password as it enters the area takes no damage from the spell.",
          "The spell's area can't overlap with the area of another forbiddance spell. If you cast forbiddance every day for 30 days in the same location, the spell lasts until it is dispelled, and the material components are consumed on the last casting.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez une protection contre les voyages magiques qui protège jusqu'à 40 000 pieds carrés d'espace au sol jusqu'à une hauteur de 30 pieds au-dessus du sol. Pendant la durée du sort, les créatures ne peuvent pas se téléporter dans la zone ou utiliser des portails, tels que ceux créés par le sort de portail, pour entrer dans la zone. Le sort protège la zone contre les voyages planaires et empêche donc les créatures d'accéder à la zone par le biais du plan astral, du plan éthéré, de Feywild, de Shadowfell ou du sort de changement de plan.",
          "De plus, le sort blesse les types de créatures que vous choisissez lorsque vous le lancez. Choisissez un ou plusieurs des éléments suivants : célestes, élémentaires, fées, fiélons et morts-vivants. Lorsqu'une créature choisie entre dans la zone du sort pour la première fois lors d'un tour ou commence son tour là-bas, la créature subit 5d10 dégâts radiants ou nécrotiques (votre choix lorsque vous lancez ce sort).",
          "Lorsque vous lancez ce sort, vous pouvez désigner un mot de passe. Une créature qui prononce le mot de passe en entrant dans la zone ne subit aucun dégât du sort.",
          "La zone du sort ne peut pas chevaucher la zone d'un autre sort d'interdiction. Si vous lancez interdiction tous les jours pendant 30 jours au même endroit, le sort dure jusqu'à ce qu'il soit dissipé et les composants matériels sont consommés lors du dernier lancement.",
        ],
      },
    ],
  },
};

export const GLOBE_OF_INVULNERABILITY: Spell = {
  name: SpellName.GLOBE_OF_INVULNERABILITY,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: { distance: 10, type: ShapeName.SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A glass or crystal bead that shatters when the spell ends",
      fr: "Une perle de verre ou de cristal qui se brise lorsque le sort se termine",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "An immobile, faintly shimmering barrier springs into existence in a 10-foot radius around you and remains for the duration.",
          "Any spell of 5th level or lower cast from outside the barrier can't affect creatures or objects within it, even if the spell is cast using a higher level spell slot. Such a spell can target creatures and objects within the barrier, but the spell has no effect on them. Similarly, the area within the barrier is excluded from the areas affected by such spells.",
          "<strong>At Higher Levels.<strong> When you cast this spell using a spell slot of 7th level or higher, the barrier blocks spells of one level higher for each slot level above 6th.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une barrière immobile et faiblement scintillante apparaît dans un rayon de 10 pieds autour de vous et reste en place pendant toute la durée du sort.",
          "Tout sort de niveau 5 ou inférieur lancé depuis l'extérieur de la barrière ne peut pas affecter les créatures ou les objets à l'intérieur, même si le sort est lancé en utilisant un emplacement de sort de niveau supérieur. Un tel sort peut cibler les créatures et les objets à l'intérieur de la barrière, mais le sort n'a aucun effet sur eux. De même, la zone à l'intérieur de la barrière est exclue des zones affectées par de tels sorts.",
          "<strong>Aux niveaux supérieurs.<strong>Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 7 ou supérieur, la barrière bloque les sorts d'un niveau supérieur pour chaque niveau d'emplacement au-dessus du 6.",
        ],
      },
    ],
  },
};

export const GUARDS_AND_WARDS: Spell = {
  name: SpellName.GUARDS_AND_WARDS,
  level: 6,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: false,
  range: -1,
  area: { distance: 2500, type: ShapeName.SQUARE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Burning incense, a small measure of brimstone and oil, a knotted string, a small amount of monster blood, and a small silver rod worth at least 10GP",
      fr: "De l'encens brûlant, une petite mesure de soufre et d'huile, une ficelle nouée, une petite quantité de sang de monstre et une petite tige d'argent d'une valeur d'au moins 10GP",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create a ward that protects up to 2,500 square feet of floor space (an area 50 feet square, or one hundred 5-foot squares or twenty-five 10-foot squares). The warded area can be up to 20 feet tall, and shaped as you desire. You can ward several stories of a stronghold by dividing the area among them, as long as you can walk into each contiguous area while you are casting the spell.",
          "When you cast this spell, you can specify individuals that are unaffected by any or all of the effects that you choose. You can also specify a password that, when spoken aloud, makes the speaker immune to these effects.",
          "Guards and wards creates the following effects within the warded area.",
          "<strong>Corridors.</strong> Fog fills all the warded corridors, making them heavily obscured. In addition, at each intersection or branching passage offering a choice of direction, there is a 50 percent chance that a creature other than you will believe it is going in the opposite direction from the one it chooses.",
          "<strong>Doors.</strong> All doors in the warded area are magically locked, as if sealed by an arcane lock spell. In addition, you can cover up to ten doors with an illusion (equivalent to the illusory object function of the minor illusion spell) to make them appear as plain sections of wall.",
          "<strong>Stairs.</strong> Webs fill all stairs in the warded area from top to bottom, as the web spell. These strands regrow in 10 minutes if they are burned or torn away while guards and wards lasts.",
          "<strong>Other Spell Effect.<strong> You can place your choice of one of the following magical effects within the warded area of the stronghold.",
          createUnorderedListDescription([
            "Place Dancing Lights in four corridors. You can designate a simple program that the lights repeat as long as guards and wards lasts.",
            "Place Magic Mouth in two locations.",
            "Place Stinking Cloud in two locations. The vapors appear in the places you designate; they return within 10 minutes if dispersed by wind while guards and wards lasts.",
            "Place a constant Gust of Wind in one corridor or room.",
            "Place a Suggestion in one location. You select an area of up to 5 feet square, and any creature that enters or passes through the area receives the suggestion mentally.",
          ]),
          "The whole warded area radiates magic. A dispel magic cast on a specific effect, if successful, removes only that effect.",
          "You can create a permanently guarded and warded structure by casting this spell there every day for one year.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez une protection qui protège jusqu'à 2500 pieds carrés d'espace au sol (une zone de 50 pieds carrés, ou cent carrés de 5 pieds ou vingt-cinq carrés de 10 pieds). La zone protégée peut mesurer jusqu'à 20 pieds de haut et avoir la forme que vous désirez. Vous pouvez protéger plusieurs étages d'une forteresse en divisant la zone entre eux, tant que vous pouvez marcher dans chaque zone contiguë pendant que vous lancez le sort.",
          "Lorsque vous lancez ce sort, vous pouvez spécifier des individus qui ne sont pas affectés par tout ou partie des effets que vous choisissez. Vous pouvez également spécifier un mot de passe qui, lorsqu'il est prononcé à voix haute, rend le locuteur immunisé contre ces effets.",
          "Les gardes et les protections créent les effets suivants dans la zone protégée.",
          "<strong>Couloirs.<strong> Le brouillard remplit tous les couloirs protégés, les rendant fortement obscurcis. De plus, à chaque intersection ou passage bifurqué offrant un choix de direction, il y a 50 pour cent de chances qu'une créature autre que vous croie elle va dans la direction opposée à celle qu'elle choisit.",
          "<strong>Portes.<strong> Toutes les portes de la zone protégée sont verrouillées magiquement, comme si elles étaient scellées par un sort de verrouillage arcanique. De plus, vous pouvez couvrir jusqu'à dix portes avec une illusion (équivalente à la fonction d'objet illusoire du sort d'illusion mineure) pour les faire apparaître comme de simples sections de mur.",
          "<strong>Escaliers.<strong> Des toiles remplissent tous les escaliers de la zone protégée de haut en bas, comme le sort de toile. Ces brins repoussent en 10 minutes s'ils sont brûlés ou arrachés pendant la durée des gardes et des protections.",
          "<strong>Autre effet de sort.<strong> Vous pouvez placer l'un des effets magiques suivants de votre choix dans la zone protégée de la forteresse.",
          createUnorderedListDescription([
            "Placez Lumières dansantes dans quatre couloirs. Vous pouvez désigner un programme simple qui répète les lumières tant que les gardes et les protections durent.",
            "Placez Bouche magique à deux endroits.",
            "Placez Nuage puant à deux endroits. Les vapeurs apparaissent aux endroits que vous désignez ; elles reviennent dans les 10 minutes si elles sont dispersées par le vent tant que les gardes et les protections durent.",
            "Placez une Bourrasque constante dans un couloir ou une pièce.",
            "Placez une Suggestion à un endroit. Vous sélectionnez une zone allant jusqu'à 1,5 mètre carré, et toute créature qui entre ou traverse la zone reçoit mentalement la suggestion.",
          ]),
          "Toute la zone protégée rayonne de magie. Une magie de dissipation lancée sur un effet spécifique, si elle réussit, supprime uniquement cet effet.",
          "Vous pouvez créer une structure protégée et protégée de manière permanente en y lançant ce sort tous les jours pendant un an.",
        ],
      },
    ],
  },
};

export const HARM: Spell = {
  name: SpellName.HARM,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: NECROMANCY,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
  damage: { type: DamageType.NECROTIC, value: { amount: 14, dieValue: 6 } },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You unleash a virulent disease on a creature that you can see within range. The target must make a Constitution saving throw. On a failed save, it takes 14d6 necrotic damage, or half as much damage on a successful save. The damage can't reduce the target's hit points below 1. If the target fails the saving throw, its hit point maximum is reduced for 1 hour by an amount equal to the necrotic damage it took. Any effect that removes a disease allows a creature's hit point maximum to return to normal before that time passes.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous déchaînez une maladie virulente sur une créature que vous pouvez voir à portée. La cible doit réussir un jet de sauvegarde de Constitution. En cas d'échec, elle subit 14d6 dégâts nécrotiques, ou la moitié de ces dégâts en cas de réussite. Les dégâts ne peuvent pas réduire les points de vie de la cible en dessous de 1. Si la cible rate le jet de sauvegarde, son maximum de points de vie est réduit pendant 1 heure d'un montant égal aux dégâts nécrotiques qu'elle a subis. Tout effet qui supprime une maladie permet au maximum de points de vie d'une créature de revenir à la normale avant que ce délai ne soit écoulé.",
        ],
      },
    ],
  },
};

export const HEAL: Spell = {
  name: SpellName.HEAL,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.DRUID],
  damage: { type: DamageType.HEALING, value: 70 },
  scaling: [
    { by: "spellSlot", kind: "damage", startAt: 7, every: 1, increaseBy: 10 },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Choose a creature that you can see within range. A surge of positive energy washes through the creature, causing it to regain 70 hit points. This spell also ends blindness, deafness, and any diseases affecting the target. This spell has no effect on constructs or undead.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 7th level or higher, the amount of healing increases by 10 for each slot level above 6th.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Choisissez une créature que vous pouvez voir à portée. Une vague d'énergie positive traverse la créature, lui faisant regagner 70 points de vie. Ce sort met également fin à la cécité, à la surdité et à toutes les maladies affectant la cible. Ce sort n'a aucun effet sur les créatures artificielles ou les morts-vivants.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 7 ou supérieur, le montant des soins augmente de 10 pour chaque niveau d'emplacement au-dessus du niveau 6.",
        ],
      },
    ],
  },
};

export const HEROES_FEAST: Spell = {
  name: SpellName.HEROES_FEAST,
  level: 6,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 30,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A gem-encrusted bowl worth at least 1000GP, which the spell consumes",
      fr: "Un bol incrusté de pierres précieuses d'une valeur d'au moins 1000GP, que le sort consomme",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.DRUID],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You bring forth a great feast, including magnificent food and drink. The feast takes 1 hour to consume and disappears at the end of that time, and the beneficial effects don’t set in until this hour is over. Up to twelve creatures can partake of the feast.",
          "A creature that partakes of the feast gains several benefits. The creature is cured of all diseases and poison, becomes immune to poison and being frightened, and makes all Wisdom saving throws with advantage. Its hit point maximum also increases by 2d10, and it gains the same number of hit points. These benefits last for 24 hours.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous préparez un grand festin, comprenant de la nourriture et des boissons magnifiques. Le festin prend 1 heure à consommer et disparaît à la fin de ce temps, et les effets bénéfiques ne se manifestent pas avant la fin de cette heure. Jusqu'à douze créatures peuvent participer au festin.",
          "Une créature qui participe au festin obtient plusieurs avantages. La créature est guérie de toutes les maladies et du poison, devient immunisée contre le poison et la peur, et réussit tous les jets de sauvegarde de Sagesse avec avantage. Son maximum de points de vie augmente également de 2d10, et elle gagne le même nombre de points de vie. Ces avantages durent 24 heures.",
        ],
      },
    ],
  },
};

export const MAGIC_JAR: Spell = {
  name: SpellName.MAGIC_JAR,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: -1,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A gem, crystal, reliquary, or some other ornamental container worth at least 500GP",
      fr: "Une gemme, un cristal, un reliquaire ou tout autre récipient ornemental valant au moins 500GP",
    },
  },
  duration: { value: -1 },
  concentration: false,
  school: NECROMANCY,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Your body falls into a catatonic state as your soul leaves it and enters the container you used for the spell's material component. While your soul inhabits the container, you are aware of your surroundings as if you were in the container's space. You can't move or use reactions. The only action you can take is to project your soul up to 100 feet out of the container, either returning to your living body (and ending the spell) or attempting to possess a humanoid's body.",
          "You can attempt to possess any humanoid within 100 feet of you that you can see (creatures warded by a protection from evil and good or magic circle spell can't be possessed). The target must make a Charisma saving throw. On a failure, your soul moves into the target's body, and the target's soul becomes trapped in the container. On a success, the target resists your efforts to possess it, and you can't attempt to possess it again for 24 hours.",
          "Once you possess a creature's body, you control it. Your game statistics are replaced by the statistics of the creature, though you retain your alignment and your Intelligence, Wisdom, and Charisma scores. You retain the benefit of your own class features. If the target has any class levels, you can't use any of its class features.",
          "Meanwhile, the possessed creature's soul can perceive from the container using its own senses, but it can't move or take actions at all.",
          "While possessing a body, you can use your action to return from the host body to the container if it is within 100 feet of you, returning the host creature's soul to its body. If the host body dies while you're in it, the creature dies, and you must make a Charisma saving throw against your own spellcasting DC. On a success, you return to the container if it is within 100 feet of you. Otherwise, you die.",
          "If the container is destroyed or the spell ends, your soul immediately returns to your body. If your body is more than 100 feet away from you or if your body is dead when you attempt to return to it, you die. If another creature's soul is in the container when it is destroyed, the creature's soul returns to its body if the body is alive and within 100 feet. Otherwise, that creature dies.",
          "When the spell ends, the container is destroyed.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Votre corps tombe dans un état catatonique lorsque votre âme le quitte et entre dans le contenant que vous avez utilisé pour la composante matérielle du sort. Tant que votre âme habite le contenant, vous êtes conscient de votre environnement comme si vous étiez dans l'espace du contenant. Vous ne pouvez pas bouger ni utiliser de réactions. La seule action que vous pouvez entreprendre est de projeter votre âme jusqu'à 100 pieds hors du contenant, soit en retournant dans votre corps vivant (et en mettant fin au sort), soit en essayant de posséder le corps d'un humanoïde.",
          "Vous pouvez tenter de posséder tout humanoïde à moins de 100 pieds de vous que vous pouvez voir (les créatures protégées par un sort de protection contre le mal et le bien ou un cercle magique ne peuvent pas être possédées). La cible doit faire un jet de sauvegarde de Charisme. En cas d'échec, votre âme se déplace dans le corps de la cible, et l'âme de la cible est piégée dans le contenant. En cas de réussite, la cible résiste à vos efforts pour la posséder, et vous ne pouvez pas tenter de la posséder à nouveau pendant 24 heures.",
          "Une fois que vous possédez le corps d'une créature, vous contrôlez-le. Vos statistiques de jeu sont remplacées par celles de la créature, mais vous conservez votre alignement et vos scores d'Intelligence, de Sagesse et de Charisme. Vous conservez l'avantage de vos propres capacités de classe. Si la cible a des niveaux de classe, vous ne pouvez utiliser aucune de ses capacités de classe.",
          "Pendant ce temps, l'âme de la créature possédée peut percevoir depuis le contenant en utilisant ses propres sens, mais elle ne peut ni bouger ni agir du tout.",
          "Lorsque vous possédez un corps, vous pouvez utiliser votre action pour retourner du corps de l'hôte au contenant s'il se trouve à 100 pieds ou moins de vous, renvoyant l'âme de la créature hôte dans son corps. Si le corps de l'hôte meurt pendant que vous êtes dedans, la créature meurt et vous devez effectuer un jet de sauvegarde de Charisme contre votre propre DC d'incantation de sorts. En cas de réussite, vous retournez dans le contenant s'il se trouve à 100 pieds ou moins de vous. Sinon, vous mourrez.",
          "Si le contenant est détruit ou si le sort se termine, votre âme retourne immédiatement dans votre corps. Si votre corps est à plus de 100 pieds de vous ou si votre corps est mort lorsque vous essayez d'y retourner, vous mourrez. Si l'âme d'une autre créature se trouve dans le contenant lorsqu'il est détruit, l'âme de la créature retourne dans son corps si le corps est vivant et à moins de 100 pieds. Sinon, cette créature meurt.",
          "Lorsque le sort se termine, le contenant est détruit.",
        ],
      },
    ],
  },
};

export const MASS_SUGGESTION: Spell = {
  name: SpellName.MASS_SUGGESTION,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.MATERIAL],
    material: {
      en: "A snake's tongue and either a bit of honeycomb or a drop of sweet oil",
      fr: "Une langue de serpent et soit un peu de nid d'abeille, soit une goutte d'huile douce",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: false,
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
  scaling: [
    {
      by: "spellSlot",
      kind: "duration",
      startAt: 7,
      every: 1,
      increaseBy: 0,
      extendsDuration: true,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You suggest a course of activity (limited to a sentence or two) and magically influence up to twelve creatures of your choice that you can see within range and that can hear and understand you. Creatures that can't be charmed are immune to this effect. The suggestion must be worded in such a manner as to make the course of action sound reasonable. Asking the creature to stab itself, throw itself onto a spear, immolate itself, or do some other obviously harmful act automatically negates the effect of the spell.",
          "Each target must make a Wisdom saving throw. On a failed save, it pursues the course of action you described to the best of its ability. The suggested course of action can continue for the entire duration. If the suggested activity can be completed in a shorter time, the spell ends when the subject finishes what it was asked to do.",
          "You can also specify conditions that will trigger a special activity during the duration. For example, you might suggest that a group of soldiers give all their money to the first beggar they meet. If the condition isn't met before the spell ends, the activity isn't performed.",
          "If you or any of your companions damage a creature affected by this spell, the spell ends for that creature.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a 7th-level spell slot, the duration is 10 days. When you use an 8th-level spell slot, the duration is 30 days. When you use a 9th-level spell slot, the duration is a year and a day.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous proposez une série d'actions (limitée à une ou deux phrases) et vous influencez par magie jusqu'à douze créatures de votre choix que vous pouvez voir à portée et qui peuvent vous entendre et vous comprendre. Les créatures qui ne peuvent pas être charmées sont immunisées contre cet effet. La suggestion doit être formulée de manière à ce que la série d'actions paraisse raisonnable. Demander à la créature de se poignarder, de se jeter sur une lance, de s'immoler ou de faire tout autre acte manifestement nuisible annule automatiquement l'effet du sort.",
          "Chaque cible doit réussir un jet de sauvegarde de Sagesse. En cas d'échec, elle poursuit la série d'actions que vous avez décrite au mieux de ses capacités. La série d'actions suggérée peut se poursuivre pendant toute la durée du sort. Si l'activité suggérée peut être accomplie en moins de temps, le sort se termine lorsque le sujet termine ce qu'on lui a demandé de faire.",
          "Vous pouvez également spécifier des conditions qui déclencheront une activité spéciale pendant la durée du sort. Par exemple, vous pouvez suggérer qu'un groupe de soldats donne tout son argent au premier mendiant qu'il rencontre. Si la condition n'est pas remplie avant la fin du sort, l'activité n'est pas effectuée.",
          "Si vous ou l'un de vos compagnons blessez une créature affectée par ce sort, le sort se termine pour cette créature.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 7, la durée est de 10 jours. Lorsque vous utilisez un emplacement de sort de niveau 8, la durée est de 30 jours. Lorsque vous utilisez un emplacement de sort de niveau 9, la durée est d'un an et un jour.",
        ],
      },
    ],
  },
};

export const MOVE_EARTH: Spell = {
  name: SpellName.MOVE_EARTH,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "An iron blade and a small bag containing a mixture of soils--clay, loam, and sand",
      fr: "Une lame de fer et un petit sac contenant un mélange de sols : argile, limon et sable",
    },
  },
  duration: { value: 2, unit: TimeUnit.HOUR },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.SORCERER, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Choose an area of terrain no larger than 40 feet on a side within range. You can reshape dirt, sand, or clay in the area in any manner you choose for the duration. You can raise or lower the area’s elevation, create or fill in a trench, erect or flatten a wall, or form a pillar. The extent of any such changes can’t exceed half the area’s largest dimension. So, if you affect a 40-foot square, you can create a pillar up to 20 feet high, raise or lower the square’s elevation by up to 20 feet, dig a trench up to 20 feet deep, and so on. It takes 10 minutes for these changes to complete.",
          "At the end of every 10 minutes you spend concentrating on the spell, you can choose a new area of terrain to affect.",
          "Because the terrain’s transformation occurs slowly, creatures in the area can’t usually be trapped or injured by the ground’s movement.",
          "This spell can’t manipulate natural stone or stone construction. Rocks and structures shift to accommodate the new terrain. If the way you shape the terrain would make a structure unstable, it might collapse.",
          "Similarly, this spell doesn’t directly affect plant growth. The moved earth carries any plants along with it.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "À la fin de chaque période de 10 minutes que vous passez à vous concentrer sur le sort, vous pouvez choisir une nouvelle zone de terrain à affecter.",
          "Parce que la transformation du terrain se produit lentement, les créatures présentes dans la zone ne peuvent généralement pas être piégées ou blessées par le mouvement du sol.",
          "Ce sort ne peut pas manipuler la pierre naturelle ou la construction en pierre. Les rochers et les structures se déplacent pour s'adapter au nouveau terrain. Si la façon dont vous façonnez le terrain rend une structure instable, elle risque de s'effondrer.",
          "De même, ce sort n'affecte pas directement la croissance des plantes. La terre déplacée emporte toutes les plantes avec elle.",
        ],
      },
    ],
  },
};

export const OTILUKES_FREEZING_SPHERE: Spell = {
  name: SpellName.OTILUKES_FREEZING_SPHERE,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 300,
  area: { distance: 60, type: ShapeName.SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A small crystal sphere",
      fr: "Une petite sphère de cristal",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
  damage: { type: DamageType.COLD, value: { amount: 10, dieValue: 6 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 7,
      every: 1,
      increaseBy: { amount: 1, dieValue: 6 },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A frigid globe of cold energy streaks from your fingertips to a point of your choice within range, where it explodes in a 60-foot-radius sphere. Each creature within the area must make a Constitution saving throw. On a failed save, a creature takes 10d6 cold damage. On a successful save, it takes half as much damage.",
          "If the globe strikes a body of water or a liquid that is principally water (not including water-based creatures), it freezes the liquid to a depth of 6 inches over an area 30 feet square. This ice lasts for 1 minute. Creatures that were swimming on the surface of frozen water are trapped in the ice. A trapped creature can use an action to make a Strength check against your spell save DC to break free.",
          "You can refrain from firing the globe after completing the spell, if you wish. A small globe about the size of a sling stone, cool to the touch, appears in your hand. At any time, you or a creature you give the globe to can throw the globe (to a range of 40 feet) or hurl it with a sling (to the sling's normal range). It shatters on impact, with the same effect as the normal casting of the spell. You can also set the globe down without shattering it. After 1 minute, if the globe hasn't already shattered, it explodes.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 7th level or higher, the damage increases by 1d6 for each slot level above 6th.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un globe glacial d'énergie froide jaillit du bout de vos doigts jusqu'à un point de votre choix à portée, où il explose dans une sphère de 60 pieds de rayon. Chaque créature dans la zone doit faire un jet de sauvegarde de Constitution. En cas d'échec, une créature subit 10d6 dégâts de froid. En cas de réussite, elle subit la moitié de ces dégâts.",
          "Si le globe frappe une étendue d'eau ou un liquide principalement constitué d'eau (sans compter les créatures aquatiques), il gèle le liquide jusqu'à une profondeur de 6 pouces sur une zone de 30 pieds carrés. Cette glace dure 1 minute. Les créatures qui nageaient à la surface de l'eau gelée sont piégées dans la glace. Une créature piégée peut utiliser une action pour faire un test de Force contre le DC de sauvegarde de votre sort pour se libérer.",
          "Vous pouvez vous abstenir de tirer le globe après avoir terminé le sort, si vous le souhaitez. Un petit globe de la taille d'une pierre de fronde, froid au toucher, apparaît dans votre main. À tout moment, vous ou une créature à qui vous donnez le globe pouvez lancer le globe (à une portée de 40 pieds) ou lancez-le avec une fronde (à la portée normale de la fronde). Il se brise à l'impact, avec le même effet que l'incantation normale du sort. Vous pouvez également poser le globe sans le briser. Après 1 minute, si le globe ne s'est pas déjà brisé, il explose.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 7 ou supérieur, les dégâts augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du niveau 6.",
        ],
      },
    ],
  },
};

export const OTTOS_IRRESTIBLE_DANCE: Spell = {
  name: SpellName.OTTOS_IRRESTIBLE_DANCE,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: false,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Choose one creature that you can see within range. The target begins a comic dance in place: shuffling, tapping its feet, and capering for the duration. Creatures that can't be charmed are immune to this spell.",
          "A dancing creature must use all its movement to dance without leaving its space and has disadvantage on Dexterity saving throws and attack rolls. While the target is affected by this spell, other creatures have advantage on attack rolls against it. As an action, a dancing creature makes a Wisdom saving throw to regain control of itself. On a successful save, the spell ends.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Choisissez une créature que vous pouvez voir à portée. La cible commence une danse comique sur place : elle traîne les pieds, tape du pied et gambade pendant toute la durée du sort. Les créatures qui ne peuvent pas être charmées sont immunisées contre ce sort.",
          "Une créature dansante doit utiliser tous ses mouvements pour danser sans quitter son espace et a un désavantage sur les jets de sauvegarde de Dextérité et les jets d'attaque. Tant que la cible est affectée par ce sort, les autres créatures ont un avantage sur les jets d'attaque contre elle. En tant qu'action, une créature dansante fait un jet de sauvegarde de Sagesse pour reprendre le contrôle d'elle-même. En cas de réussite, le sort prend fin.",
        ],
      },
    ],
  },
};

export const PLANAR_ALLY: Spell = {
  name: SpellName.PLANAR_ALLY,
  level: 6,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You beseech an otherworldly entity for aid. The being must be known to you: a god, a primordial, a demon prince, or some other being of cosmic power. That entity sends a celestial, an elemental, or a fiend loyal to it to aid you, making the creature appear in an unoccupied space within range. If you know a specific creature's name, you can speak that name when you cast this spell to request that creature, though you might get a different creature anyway (DM's choice).",
          "When the creature appears, it is under no compulsion to behave in any particular way. You can ask the creature to perform a service in exchange for payment, but it isn't obliged to do so. The requested task could range from simple (fly us across the chasm, or help us fight a battle) to complex (spy on our enemies, or protect us during our foray into the dungeon). You must be able to communicate with the creature to bargain for its services.",
          "Payment can take a variety of forms. A celestial might require a sizable donation of gold or magic items to an allied temple, while a fiend might demand a living sacrifice or a gift of treasure. Some creatures might exchange their service for a quest undertaken by you.",
          "As a rule of thumb, a task that can be measured in minutes requires a payment worth 100GP per minute. A task measured in hours requires 1,000 gp per hour. And a task measured in days (up to 10 days) requires 10,000GPer day. The DM can adjust these payments based on the circumstances under which you cast the spell. If the task is aligned with the creature's ethos, the payment might be halved or even waived. Nonhazardous tasks typically require only half the suggested payment, while especially dangerous tasks might require a greater gift. Creatures rarely accept tasks that seem suicidal.",
          "After the creature completes the task, or when the agreed-upon duration of service expires, the creature returns to its home plane after reporting back to you, if appropriate to the task and if possible. If you are unable to agree on a price for the creature's service, the creature immediately returns to its home plane.",
          "A creature enlisted to join your group counts as a member of it, receiving a full share of experience points awarded.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous implorez l'aide d'une entité d'un autre monde. L'être doit vous être connu : un dieu, un primordial, un prince démon ou un autre être doté d'un pouvoir cosmique. Cette entité envoie un céleste, un élémentaire ou un démon qui lui est fidèle pour vous aider, faisant apparaître la créature dans un espace inoccupé à portée. Si vous connaissez le nom d'une créature spécifique, vous pouvez prononcer ce nom lorsque vous lancez ce sort pour demander cette créature, bien que vous puissiez obtenir une créature différente de toute façon (au choix du DM).",
          "Lorsque la créature apparaît, elle n'est pas obligée de se comporter d'une manière particulière. Vous pouvez demander à la créature d'effectuer un service en échange d'un paiement, mais elle n'est pas obligée de le faire. La tâche demandée peut aller de simple (nous faire voler à travers le gouffre ou nous aider à combattre) à complexe (espionner nos ennemis ou nous protéger pendant notre incursion dans le donjon). Vous devez être capable de communiquer avec la créature pour négocier ses services.",
          "Le paiement peut prendre diverses formes. Un céleste peut exiger un don conséquent d'or ou d'objets magiques à un temple allié, tandis qu'un démon peut exiger un sacrifice vivant ou un don de trésor. Certaines créatures peuvent échanger leurs services contre une quête entreprise par vous.",
          "En règle générale, une tâche qui peut être mesurée en minutes nécessite un paiement d'une valeur de 100 PO par minute. Une tâche mesurée en heures nécessite 1 000 PO par heure. Et une tâche mesurée en jours (jusqu'à 10 jours) nécessite 10 000GP par jour. Le DJ peut ajuster ces paiements en fonction des circonstances dans lesquelles vous lancez le sort. Si la tâche est en accord avec l'éthique de la créature, le paiement peut être réduit de moitié ou même supprimé. Les tâches non dangereuses ne nécessitent généralement que la moitié du paiement suggéré, tandis que les tâches particulièrement dangereuses peuvent nécessiter un don plus important. Les créatures acceptent rarement des tâches qui semblent suicidaires.",
          "Une fois que la créature a terminé la tâche, ou lorsque la durée de service convenue expire, la créature retourne sur son plan d'origine après vous avoir fait un rapport, si cela est approprié à la tâche et si possible. Si vous ne parvenez pas à vous mettre d'accord sur un prix pour le service de la créature, la créature retourne immédiatement sur son plan d'origine.",
          "Une créature enrôlée pour rejoindre votre groupe compte comme un membre de celui-ci, recevant une part complète des points d'expérience attribués.",
        ],
      },
    ],
  },
};

export const PROGRAMMED_ILLUSION: Spell = {
  name: SpellName.PROGRAMMED_ILLUSION,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  area: { distance: 30, type: ShapeName.CUBE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A bit of fleece and jade dust worth at least 25GP",
      fr: "Un peu de toison et de poussière de jade d'une valeur d'au moins 25GP",
    },
  },
  duration: { value: -1 },
  concentration: false,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create an illusion of an object, a creature, or some other visible phenomenon within range that activates when a specific condition occurs. The illusion is imperceptible until then. It must be no larger than a 30-foot cube, and you decide when you cast the spell how the illusion behaves and what sounds it makes. This scripted performance can last up to 5 minutes.",
          "When the condition you specify occurs, the illusion springs into existence and performs in the manner you described. Once the illusion finishes performing, it disappears and remains dormant for 10 minutes. After this time, the illusion can be activated again.",
          "The triggering condition can be as general or as detailed as you like, though it must be based on visual or audible conditions that occur within 30 feet of the area. For example, you could create an illusion of yourself to appear and warn off others who attempt to open a trapped door, or you could set the illusion to trigger only when a creature says the correct word or phrase.",
          "Physical interaction with the image reveals it to be an illusion, because things can pass through it. A creature that uses its action to examine the image can determine that it is an illusion with a successful Intelligence (Investigation) check against your spell save DC. If a creature discerns the illusion for what it is, the creature can see through the image, and any noise it makes sounds hollow to the creature.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez une illusion d'un objet, d'une créature ou d'un autre phénomène visible à portée qui s'active lorsqu'une condition spécifique se produit. L'illusion est imperceptible jusqu'à ce moment-là. Elle ne doit pas être plus grande qu'un cube de 30 pieds, et vous décidez lorsque vous lancez le sort comment l'illusion se comporte et quels sons elle fait. Cette performance scénarisée peut durer jusqu'à 5 minutes.",
          "Lorsque la condition que vous spécifiez se produit, l'illusion apparaît et se produit de la manière que vous avez décrite. Une fois que l'illusion a fini de se produire, elle disparaît et reste dormante pendant 10 minutes. Après ce temps, l'illusion peut être réactivée.",
          "La condition de déclenchement peut être aussi générale ou aussi détaillée que vous le souhaitez, bien qu'elle doive être basée sur des conditions visuelles ou audibles qui se produisent à moins de 30 pieds de la zone. Par exemple, vous pouvez créer une illusion de vous-même pour apparaître et avertir les autres qui tentent d'ouvrir une porte piégée, ou vous pouvez régler l'illusion pour qu'elle se déclenche uniquement lorsqu'une créature dit le mot ou la phrase correcte.",
          "Une interaction physique avec l'image révèle qu'il s'agit d'une illusion, car des objets peuvent la traverser. Une créature qui utilise son action pour examiner l'image peut déterminer qu'il s'agit d'une illusion en réussissant un test d'Intelligence (Investigation) contre le DC de sauvegarde de votre sort. Si une créature discerne l'illusion pour ce qu'elle est, elle peut voir à travers l'image, et tout bruit qu'elle émet lui semble creux.",
        ],
      },
    ],
  },
};

export const SUNBEAM: Spell = {
  name: SpellName.SUNBEAM,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: { distance: 60, type: ShapeName.LINE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A magnifying glass",
      fr: "Une loupe",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.SORCERER, ClassName.WIZARD],
  damage: { type: DamageType.RADIANT, value: { amount: 6, dieValue: 8 } },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A beam of brilliant light flashes out from your hand in a 5-foot-wide, 60-foot-long line. Each creature in the line must make a Constitution saving throw. On a failed save, a creature takes 6d8 radiant damage and is blinded until your next turn. On a successful save, it takes half as much damage and isn't blinded by this spell. Undead and oozes have disadvantage on this saving throw.",
          "You can create a new line of radiance as your action on any turn until the spell ends.",
          "For the duration, a mote of brilliant radiance shines in your hand. It sheds bright light in a 30-foot radius and dim light for an additional 30 feet. This light is sunlight.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un rayon de lumière éclatante jaillit de votre main sur une ligne de 5 pieds de large et 60 pieds de long. Chaque créature de la ligne doit réussir un jet de sauvegarde de Constitution. En cas d'échec, une créature subit 6d8 dégâts radiants et est aveuglée jusqu'à votre prochain tour. En cas de réussite, elle subit la moitié des dégâts et n'est pas aveuglée par ce sort. Les morts-vivants et les vases ont un désavantage sur ce jet de sauvegarde.",
          "Vous pouvez créer une nouvelle ligne de rayonnement par votre action à n'importe quel tour jusqu'à la fin du sort.",
          "Pendant toute la durée du sort, un grain de rayonnement brillant brille dans votre main. Il projette une lumière vive dans un rayon de 30 pieds et une lumière tamisée sur 30 pieds supplémentaires. Cette lumière est la lumière du soleil.",
        ],
      },
    ],
  },
};

export const TRANSPORT_VIA_PLANTS: Spell = {
  name: SpellName.TRANSPORT_VIA_PLANTS,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 10,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.ROUND },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell creates a magical link between a Large or larger inanimate plant within range and another plant, at any distance, on the same plane of existence. You must have seen or touched the destination plant at least once before. For the duration, any creature can step into the target plant and exit from the destination plant by using 5 feet of movement.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort crée un lien magique entre une plante inanimée de grande taille ou plus à portée et une autre plante, à n'importe quelle distance, sur le même plan d'existence. Vous devez avoir vu ou touché la plante de destination au moins une fois auparavant. Pendant la durée du sort, n'importe quelle créature peut pénétrer dans la plante ciblée et en sortir en utilisant 5 pieds de mouvement.",
        ],
      },
    ],
  },
};

export const TRUE_SEEING: Spell = {
  name: SpellName.TRUE_SEEING,
  level: 6,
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
      en: "An ointment for the eyes that costs 25GP; is made from mushroom powder, saffron, and fat; and is consumed by the spell",
      fr: "Une pommade pour les yeux qui coûte 25GP ; elle est fabriquée à partir de poudre de champignon, de safran et de graisse ; et est consommée par le sort",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell gives the willing creature you touch the ability to see things as they actually are. For the duration, the creature has truesight, notices secret doors hidden by magic, and can see into the Ethereal Plane, all out to a range of 120 feet.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort donne à la créature consentante que vous touchez la capacité de voir les choses telles qu'elles sont réellement. Pendant la durée du sort, la créature a la vision pure, remarque les portes secrètes cachées par la magie et peut voir dans le plan éthéré, le tout dans un rayon de 120 pieds.",
        ],
      },
    ],
  },
};

export const WALL_OF_ICE: Spell = {
  name: SpellName.WALL_OF_ICE,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A small piece of quartz",
      fr: "Un petit morceau de quartz",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
  damage: { type: DamageType.COLD, value: { amount: 10, dieValue: 6 } },
  extraDamage: { type: DamageType.COLD, value: { amount: 5, dieValue: 6 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 7,
      every: 1,
      increaseBy: { amount: 2, dieValue: 6 },
    },
    {
      by: "spellSlot",
      kind: "extraDamage",
      startAt: 7,
      every: 1,
      increaseBy: { amount: 1, dieValue: 6 },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create a wall of ice on a solid surface within range. You can form it into a hemispherical dome or a sphere with a radius of up to 10 feet, or you can shape a flat surface made up of ten 10-foot-square panels. Each panel must be contiguous with another panel. In any form, the wall is 1 foot thick and lasts for the duration.",
          "If the wall cuts through a creature's space when it appears, the creature within its area is pushed to one side of the wall and must make a Dexterity saving throw. On a failed save, the creature takes 10d6 cold damage, or half as much damage on a successful save.",
          "The wall is an object that can be damaged and thus breached. It has AC 12 and 30 hit points per 10-foot section, and it is vulnerable to fire damage. Reducing a 10-foot section of wall to 0 hit points destroys it and leaves behind a sheet of frigid air in the space the wall occupied. A creature moving through the sheet of frigid air for the first time on a turn must make a Constitution saving throw. That creature takes 5d6 cold damage on a failed save, or half as much damage on a successful one.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 7th level or higher, the damage the wall deals when it appears increases by 2d6, and the damage from passing through the sheet of frigid air increases by 1d6, for each slot level above 6th.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez un mur de glace sur une surface solide à portée. Vous pouvez lui donner la forme d'un dôme hémisphérique ou d'une sphère d'un rayon allant jusqu'à 10 pieds, ou vous pouvez façonner une surface plane composée de dix panneaux de 10 pieds carrés. Chaque panneau doit être contigu à un autre panneau. Quelle que soit sa forme, le mur a une épaisseur de 1 pied et dure toute la durée de l'effet.",
          "Si le mur traverse l'espace d'une créature lorsqu'il apparaît, la créature dans sa zone est poussée d'un côté du mur et doit faire un jet de sauvegarde de Dextérité. En cas d'échec, la créature subit 10d6 dégâts de froid, ou la moitié de ces dégâts en cas de réussite.",
          "Le mur est un objet qui peut être endommagé et donc percé. Il a une AC de 12 et 30 points de vie par section de 10 pieds, et il est vulnérable aux dégâts de feu. Réduire une section de 10 pieds de mur à 0 point de vie le détruit et laisse derrière lui une nappe d'air glacial dans l'espace occupé par le mur. Une créature qui se déplace à travers la nappe d'air glaciale doit effectuer un jet de sauvegarde de Constitution pour la première fois au cours d'un tour. Cette créature subit 5d6 dégâts de froid en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 7 ou supérieur, les dégâts infligés par le mur lorsqu'il apparaît augmentent de 2d6, et les dégâts infligés en traversant la nappe d'air glacial augmentent de 1d6, pour chaque niveau d'emplacement au-dessus du 6.",
        ],
      },
    ],
  },
};

export const WALL_OF_THORNS: Spell = {
  name: SpellName.WALL_OF_THORNS,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A handful of thorns",
      fr: "Une poignée d'épines",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID],
  damage: { type: DamageType.PIERCING, value: { amount: 7, dieValue: 8 } },
  extraDamage: { type: DamageType.SLASHING, value: { amount: 7, dieValue: 8 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 7,
      every: 1,
      increaseBy: { amount: 1, dieValue: 8 },
    },
    {
      by: "spellSlot",
      kind: "extraDamage",
      startAt: 7,
      every: 1,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create a wall of tough, pliable, tangled brush bristling with needle-sharp thorns. The wall appears within range on a solid surface and lasts for the duration. You choose to make the wall up to 60 feet long, 10 feet high, and 5 feet thick or a circle that has a 20-foot diameter and is up to 20 feet high and 5 feet thick. The wall blocks line of sight.",
          "When the wall appears, each creature within its area must make a Dexterity saving throw. On a failed save, a creature takes 7d8 piercing damage, or half as much damage on a successful save.",
          "A creature can move through the wall, albeit slowly and painfully. For every 1 foot a creature moves through the wall, it must spend 4 feet of movement. Furthermore, the first time a creature enters the wall on a turn or ends its turn there, the creature must make a Dexterity saving throw. It takes 7d8 slashing damage on a failed save, or half as much damage on a successful one.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 7th level or higher, both types of damage increase by 1d8 for each slot level above 6th.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez un mur de broussailles emmêlées, solides et souples, hérissées d'épines acérées comme des aiguilles. Le mur apparaît à portée sur une surface solide et dure toute la durée du sort. Vous choisissez de faire un mur d'une longueur maximale de 60 pieds, d'une hauteur maximale de 10 pieds et d'une épaisseur de 5 pieds, ou un cercle d'un diamètre maximal de 20 pieds et d'une hauteur maximale de 20 pieds et d'une épaisseur de 5 pieds. Le mur bloque la ligne de vue.",
          "Lorsque le mur apparaît, chaque créature dans sa zone doit faire un jet de sauvegarde de Dextérité. En cas d'échec, la créature subit 7d8 dégâts perforants, ou la moitié de ces dégâts en cas de réussite.",
          "Une créature peut traverser le mur, bien que lentement et douloureusement. Pour chaque pied parcouru par une créature à travers le mur, elle doit dépenser 1 pieds de mouvement. De plus, la première fois qu'une créature entre dans le mur au cours d'un tour ou y termine son tour, elle doit faire un jet de sauvegarde de Dextérité. Elle subit 7d8 dégâts tranchants en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 7 ou supérieur, les deux types de dégâts augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du niveau 6.",
        ],
      },
    ],
  },
};

export const WIND_WALK: Spell = {
  name: SpellName.WIND_WALK,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 30,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Feu et eau bénite",
      fr: "Du feu et eau bénite",
    },
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You and up to ten willing creatures you can see within range assume a gaseous form for the duration, appearing as wisps of cloud. While in this cloud form, a creature has a flying speed of 300 feet and has resistance to damage from nonmagical weapons. The only actions a creature can take in this form are the Dash action or to revert to its normal form. Reverting takes 1 minute, during which time a creature is incapacitated and can't move. Until the spell ends, a creature can revert to cloud form, which also requires the 1-minute transformation.",
          "If a creature is in cloud form and flying when the effect ends, the creature descends 60 feet per round for 1 minute until it lands, which it does safely. If it can't land after 1 minute, the creature falls the remaining distance.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous et jusqu'à dix créatures consentantes que vous pouvez voir à portée prenez une forme gazeuse pendant la durée du sort, apparaissant comme des volutes de nuages. Sous cette forme de nuage, une créature a une vitesse de vol de 300 pieds et a une résistance aux dégâts des armes non magiques. Les seules actions qu'une créature peut effectuer sous cette forme sont l'action de ruée ou de revenir à sa forme normale. Le retour prend 1 minute, pendant laquelle une créature est immobilisée et ne peut pas bouger. Jusqu'à la fin du sort, une créature peut revenir à sa forme de nuage, ce qui nécessite également la transformation d'une minute.",
          "Si une créature est sous forme de nuage et vole lorsque l'effet prend fin, la créature descend de 60 pieds par round pendant 1 minute jusqu'à ce qu'elle atterrisse, ce qu'elle fait en toute sécurité. Si elle ne peut pas atterrir après 1 minute, la créature tombe de la distance restante.",
        ],
      },
    ],
  },
};

export const WORD_OF_RECALL: Spell = {
  name: SpellName.WORD_OF_RECALL,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You and up to five willing creatures within 5 feet of you instantly teleport to a previously designated sanctuary. You and any creatures that teleport with you appear in the nearest unoccupied space to the spot you designated when you prepared your sanctuary (see below). If you cast this spell without first preparing a sanctuary, the spell has no effect.",
          "You must designate a sanctuary by casting this spell within a location, such as a temple, dedicated to or strongly linked to your deity. If you attempt to cast the spell in this manner in an area that isn't dedicated to your deity, the spell has no effect.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous et jusqu'à cinq créatures consentantes à moins de 5 pieds de vous vous téléportez instantanément vers un sanctuaire préalablement désigné. Vous et toutes les créatures qui se téléportent avec vous apparaissent dans l'espace inoccupé le plus proche de l'endroit que vous avez désigné lorsque vous avez préparé votre sanctuaire (voir ci-dessous). Si vous lancez ce sort sans avoir d'abord préparé un sanctuaire, le sort n'a aucun effet.",
          "Vous devez désigner un sanctuaire en lançant ce sort dans un lieu, comme un temple, dédié ou fortement lié à votre divinité. Si vous tentez de lancer le sort de cette manière dans une zone qui n'est pas dédiée à votre divinité, le sort n'a aucun effet.",
        ],
      },
    ],
  },
};

export const SIXTH_LEVEL_SPELLS_2014: Spell[] = [
  ARCANE_GATE,
  BLADE_BARRIER,
  CHAIN_LIGHTNING,
  CIRCLE_OF_DEATH,
  CONJURE_FEY,
  CONTINGENCY,
  CREATE_UNDEAD,
  DISINTEGRATE,
  DRAWMJIS_INSTANT_SUMMONS,
  EYEBITE,
  FIND_THE_PATH,
  FLESH_TO_STONE,
  FORBIDDANCE,
  GLOBE_OF_INVULNERABILITY,
  GUARDS_AND_WARDS,
  HARM,
  HEAL,
  HEROES_FEAST,
  MAGIC_JAR,
  MASS_SUGGESTION,
  MOVE_EARTH,
  OTILUKES_FREEZING_SPHERE,
  OTTOS_IRRESTIBLE_DANCE,
  PLANAR_ALLY,
  PROGRAMMED_ILLUSION,
  SUNBEAM,
  TRANSPORT_VIA_PLANTS,
  TRUE_SEEING,
  WALL_OF_ICE,
  WALL_OF_THORNS,
  WIND_WALK,
  WORD_OF_RECALL,
];
