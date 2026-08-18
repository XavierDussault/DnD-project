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
import { SpellName } from "./spell-name";

export const ASTRAL_PROJECTION: Spell = {
  name: SpellName.ASTRAL_PROJECTION,
  level: 9,
  castingTime: { value: 1, unit: TimeUnit.HOUR },
  ritual: false,
  range: 10,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "For each creature you affect with this spell, you must provide one jacinth worth at least 1000GP and one ornately carved bar of silver worth at least 100GP, all of which the spell consumes",
      fr: "Pour chaque créature que vous affectez avec ce sort, vous devez fournir une jacinthe d'une valeur d'au moins 1000GP et une barre d'argent sculptée d'une valeur d'au moins 100GP, le tout consommé par le sort.",
    },
  },
  duration: { value: -3 },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.WARLOCK, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You and up to eight willing creatures within range project your astral bodies into the Astral Plane (the spell fails and the casting is wasted if you are already on that plane). The material body you leave behind is unconscious and in a state of suspended animation; it doesn't need food or air and doesn't age.",
          "Your astral body resembles your mortal form in almost every way, replicating your game statistics and possessions. The principal difference is the addition of a silvery cord that extends from between your shoulder blades and trails behind you, fading to invisibility after 1 foot. This cord is your tether to your material body. As long as the tether remains intact, you can find your way home. If the cord is cut--something that can happen only when an effect specifically states that it does--your soul and body are separated, killing you instantly.",
          "Your astral form can freely travel through the Astral Plane and can pass through portals there leading to any other plane. If you enter a new plane or return to the plane you were on when casting this spell, your body and possessions are transported along the silver cord, allowing you to re-enter your body as you enter the new plane. Your astral form is a separate incarnation. Any damage or other effects that apply to it have no effect on your physical body, nor do they persist when you return to it.",
          "The spell ends for you and your companions when you use your action to dismiss it. When the spell ends, the affected creature returns to its physical body, and it awakens.",
          "The spell might also end early for you or one of your companions. A successful dispel magic spell used against an astral or physical body ends the spell for that creature. If a creature's original body or its astral form drops to 0 hit points, the spell ends for that creature. If the spell ends and the silver cord is intact, the cord pulls the creature's astral form back to its body, ending its state of suspended animation.",
          "If you are returned to your body prematurely, your companions remain in their astral forms and must find their own way back to their bodies, usually by dropping to 0 hit points.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous et jusqu'à huit créatures consentantes à portée projetez vos corps astraux dans le plan astral (le sort échoue et l'incantation est gaspillée si vous êtes déjà sur ce plan). Le corps matériel que vous laissez derrière vous est inconscient et dans un état d'animation suspendue ; il n'a pas besoin de nourriture ou d'air et ne vieillit pas.",
          "Votre corps astral ressemble à votre forme mortelle à presque tous les égards, reproduisant vos statistiques de jeu et vos possessions. La principale différence est l'ajout d'un cordon argenté qui s'étend entre vos omoplates et traîne derrière vous, disparaissant jusqu'à devenir invisible après 1 pied. Ce cordon est votre lien avec votre corps matériel. Tant que le lien reste intact, vous pouvez retrouver votre chemin vers la maison. Si le cordon est coupé - ce qui ne peut se produire que lorsqu'un effet le précise spécifiquement - votre âme et votre corps sont séparés, vous tuant instantanément.",
          "Votre forme astrale peut voyager librement à travers le plan astral et peut passer par des portails menant à n'importe quel autre plan. Si vous entrez dans un nouveau plan ou revenez sur le plan sur lequel vous étiez lors du lancement de ce sort, votre corps et vos biens sont transportés le long du cordon d'argent, vous permettant de réintégrer votre corps lorsque vous entrez dans le nouveau plan. Votre forme astrale est une incarnation distincte. Tous les dégâts ou autres effets qui s'y appliquent n'ont aucun effet sur votre corps physique, et ne persistent pas lorsque vous y revenez.",
          "Le sort prend fin pour vous et vos compagnons lorsque vous utilisez votre action pour le dissiper. Lorsque le sort prend fin, la créature affectée retourne à son corps physique et se réveille.",
          "Le sort peut également prendre fin plus tôt pour vous ou l'un de vos compagnons. Un sort de dissipation de la magie réussi utilisé contre un corps astral ou physique met fin au sort pour cette créature. Si le corps d'origine d'une créature ou sa forme astrale tombe à 0 point de vie, le sort prend fin pour cette créature. Si le sort se termine et que le cordon d'argent est intact, le cordon ramène la forme astrale de la créature vers son corps, mettant fin à son état d'animation suspendue.",
          "Si vous revenez prématurément dans votre corps, vos compagnons restent dans leur forme astrale et doivent trouver leur propre chemin vers leur corps, généralement en tombant à 0 point de vie.",
        ],
      },
    ],
  },
};

export const FORESIGHT: Spell = {
  name: SpellName.FORESIGHT,
  level: 9,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A hummingbird feather",
      fr: "Une plume de colibri",
    },
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.DRUID,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a willing creature and bestow a limited ability to see into the immediate future. For the duration, the target can't be surprised and has advantage on attack rolls, ability checks, and saving throws. Additionally, other creatures have disadvantage on attack rolls against the target for the duration.",
          "This spell immediately ends if you cast it again before its duration ends.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature consentante et lui accordez une capacité limitée de voir dans le futur immédiat. Pendant la durée, la cible ne peut pas être surprise et a un avantage aux jets d'attaque, aux tests d'attribut et aux jets de sauvegarde. De plus, les autres créatures ont un désavantage aux jets d'attaque contre la cible pendant la durée.",
          "Ce sort se termine immédiatement si vous le lancez à nouveau avant la fin de sa durée.",
        ],
      },
    ],
  },
};

export const GATE: Spell = {
  name: SpellName.GATE,
  level: 9,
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
      en: "A diamond worth at least 5000GP",
      fr: "Un diamant d'une valeur d'au moins 5000GP",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.SORCERER, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You conjure a portal linking an unoccupied space you can see within range to a precise location on a different plane of existence. The portal is a circular opening, which you can make 5 to 20 feet in diameter. You can orient the portal in any direction you choose. The portal lasts for the duration.",
          "The portal has a front and a back on each plane where it appears. Travel through the portal is possible only by moving through its front. Anything that does so is instantly transported to the other plane, appearing in the unoccupied space nearest to the portal.",
          "Deities and other planar rulers can prevent portals created by this spell from opening in their presence or anywhere within their domains.",
          "When you cast this spell, you can speak the name of a specific creature (a pseudonym, title, or nickname doesn't work). If that creature is on a plane other than the one you are on, the portal opens in the named creature's immediate vicinity and draws the creature through it to the nearest unoccupied space on your side of the portal. You gain no special power over the creature, and it is free to act as the DM deems appropriate. It might leave, attack you, or help you.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous invoquez un portail reliant un espace inoccupé que vous pouvez voir à portée à un emplacement précis sur un autre plan d'existence. Le portail est une ouverture circulaire, que vous pouvez faire de 5 à 20 pieds de diamètre. Vous pouvez orienter le portail dans la direction de votre choix. Le portail dure pendant toute la durée.",
          "Le portail a un recto et un verso sur chaque plan où il apparaît. Le voyage à travers le portail n'est possible qu'en se déplaçant par son recto. Tout ce qui le fait est instantanément transporté vers l'autre plan, apparaissant dans l'espace inoccupé le plus proche du portail.",
          "Les divinités et autres dirigeants planaires peuvent empêcher les portails créés par ce sort de s'ouvrir en leur présence ou n'importe où dans leurs domaines.",
          "Lorsque vous lancez ce sort, vous pouvez prononcer le nom d'une créature spécifique (un pseudonyme, un titre ou un surnom ne fonctionnent pas). Si cette créature se trouve sur un plan autre que celui sur lequel vous vous trouvez, le portail s'ouvre à proximité immédiate de la créature nommée et attire la créature à travers lui jusqu'à l'espace inoccupé le plus proche de votre côté du portail. Vous n'obtenez aucun pouvoir spécial sur la créature, et elle est libre d'agir comme le DM le juge approprié. Elle peut partir, vous attaquer ou vous aider.",
        ],
      },
    ],
  },
};

export const IMPRISONMENT: Spell = {
  name: SpellName.IMPRISONMENT,
  level: 9,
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
      en: "A vellum depiction or a carved statuette in the likeness of the target, and a special component that varies according to the version of the spell you choose, worth at least 500GP per Hit Die of the target",
      fr: "Une représentation sur vélin ou une statuette sculptée à l'image de la cible, et un composant spécial qui varie selon la version du sort que vous choisissez, d'une valeur d'au moins 500GP par dé de vie de la cible",
    },
  },
  duration: { value: -1 },
  concentration: false,
  school: ABJURATION,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WARLOCK, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create a magical restraint to hold a creature that you can see within range. The target must succeed on a Wisdom saving throw or be bound by the spell; if it succeeds, it is immune to this spell if you cast it again. While affected by this spell, the creature doesn't need to breathe, eat, or drink, and it doesn't age. Divination spells can't locate or perceive the target.",
          "When you cast the spell, you choose one of the following forms of imprisonment.",
          "<strong>Burial.</strong> The target is entombed far beneath the earth in a sphere of magical force that is just large enough to contain the target. Nothing can pass through the sphere, nor can any creature teleport or use planar travel to get into or out of it.",
          "The special component for this version of the spell is a small mithral orb.",
          "<strong>Chaining.</strong> Heavy chains, firmly rooted in the ground, hold the target in place. The target is restrained until the spell ends, and it can't move or be moved by any means until then.",
          "The special component for this version of the spell is a fine chain of precious metal.",
          "<strong>Hedged Prison.</strong> The spell transports the target into a tiny demiplane that is warded against teleportation and planar travel. The demiplane can be a labyrinth, a cage, a tower, or any similar confined structure or area of your choice.",
          "The special component for this version of the spell is a miniature representation of the prison made from jade.",
          "<strong>Minimus Containment.</strong> The target shrinks to a height of 1 inch and is imprisoned inside a gemstone or similar object. Light can pass through the gemstone normally (allowing the target to see out and other creatures to see in), but nothing else can pass through, even by means of teleportation or planar travel. The gemstone can't be cut or broken while the spell remains in effect.",
          "The special component for this version of the spell is a large, transparent gemstone, such as a corundum, diamond, or ruby.",
          "<strong>Slumber.</strong> The target falls asleep and can't be awoken. The special component for this version of the spell consists of rare soporific herbs.",
          "<strong>Ending the Spell.</strong> During the casting of the spell, in any of its versions, you can specify a condition that will cause the spell to end and release the target. The condition can be as specific or as elaborate as you choose, but the DM must agree that the condition is reasonable and has a likelihood of coming to pass. The conditions can be based on a creature's name, identity, or deity but otherwise must be based on observable actions or qualities and not based on intangibles such as level, class, or hit points.",
          "A dispel magic spell can end the spell only if it is cast as a 9th-level spell, targeting either the prison or the special component used to create it.",
          "You can use a particular special component to create only one prison at a time. If you cast the spell again using the same component, the target of the first casting is immediately freed from its binding.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez une entrave magique pour retenir une créature que vous pouvez voir à portée. La cible doit réussir un jet de sauvegarde de Sagesse ou être liée par le sort ; si elle réussit, elle est immunisée contre ce sort si vous le lancez à nouveau. Tant qu'elle est affectée par ce sort, la créature n'a pas besoin de respirer, de manger ou de boire, et elle ne vieillit pas. Les sorts de divination ne peuvent ni localiser ni percevoir la cible.",
          "Lorsque vous lancez le sort, vous choisissez l'une des formes d'emprisonnement suivantes.",
          "<strong>Enterrement.</strong> La cible est ensevelie loin sous terre dans une sphère de force magique juste assez grande pour contenir la cible. Rien ne peut traverser la sphère, et aucune créature ne peut se téléporter ou utiliser le voyage planaire pour y entrer ou en sortir.",
          "Le composant spécial de cette version du sort est un petit orbe de mithral.",
          "<strong>Enchaînement.</strong> De lourdes chaînes, fermement ancrées dans le sol, maintiennent la cible en place. La cible est entravée jusqu'à la fin du sort, et il ne peut ni bouger ni être déplacé par aucun moyen jusqu'à ce moment-là.",
          "Le composant spécial de cette version du sort est une fine chaîne de métal précieux.",
          "<strong>Prison entourée de haies.</strong> Le sort transporte la cible dans un minuscule demi-plan protégé contre la téléportation et les voyages planaires. Le demi-plan peut être un labyrinthe, une cage, une tour ou toute autre structure ou zone confinée similaire de votre choix.",
          "Le composant spécial de cette version du sort est une représentation miniature de la prison en jade.",
          "<strong>Confinement minimal.</strong> La cible rétrécit à une hauteur de 1 pouce et est emprisonnée à l'intérieur d'une pierre précieuse ou d'un objet similaire. La lumière peut traverser la pierre précieuse normalement (permettant à la cible de voir à l'extérieur et aux autres créatures de voir à l'intérieur), mais rien d'autre ne peut passer à travers, même par téléportation ou voyage planaire. La pierre précieuse ne peut pas être coupée ou brisée tant que le sort reste en vigueur.",
          "Le composant spécial de cette version du sort est une grande pierre précieuse transparente, comme un corindon, un diamant ou un rubis.",
          "<strong>Sommeil.</strong> La cible s'endort et ne peut pas être réveillée. Le composant spécial de cette version du sort consiste en des herbes soporifiques rares.",
          "<strong>Fin du sort.</strong> Pendant l'incantation du sort, dans n'importe laquelle de ses versions, vous pouvez spécifier une condition qui provoquera la fin du sort et la libération de la cible. La condition peut être aussi spécifique ou aussi élaborée que vous le souhaitez, mais le DM doit convenir que la condition est raisonnable et qu'elle a une probabilité de se produire. Les conditions peuvent être basées sur le nom, l'identité ou la divinité d'une créature, mais doivent par ailleurs être basées sur des actions ou des qualités observables et non sur des éléments intangibles tels que le niveau, la classe ou les points de vie.",
          "Un sort de dissipation de la magie ne peut mettre fin au sort que s'il est lancé comme un sort de niveau 9, ciblant soit la prison, soit le composant spécial utilisé pour le créer.",
          "Vous ne pouvez utiliser un composant spécial particulier que pour créer une seule prison à la fois. Si vous lancez à nouveau le sort en utilisant le même composant, la cible du premier lancement est immédiatement libérée de son lien.",
        ],
      },
    ],
  },
};

export const MASS_HEAL: Spell = {
  name: SpellName.MASS_HEAL,
  level: 9,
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
  available: [ClassName.CLERIC],
  damage: { type: DamageType.HEALING, value: 700 },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A flood of healing energy flows from you into injured creatures around you. You restore up to 700 hit points, divided as you choose among any number of creatures that you can see within range. Creatures healed by this spell are also cured of all diseases and any effect making them blinded or deafened. This spell has no effect on undead or constructs.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un flot d'énergie curative jaillit de vous et se déverse sur les créatures blessées qui vous entourent. Vous récupérez jusqu'à 700 points de vie, répartis comme vous le souhaitez entre n'importe quel nombre de créatures que vous pouvez voir à portée. Les créatures soignées par ce sort sont également guéries de toutes les maladies et de tout effet les rendant aveugles ou assourdies. Ce sort n'a aucun effet sur les morts-vivants ou les créatures artificielles.",
        ],
      },
    ],
  },
};

export const METEOR_SWARM: Spell = {
  name: SpellName.METEOR_SWARM,
  level: 9,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 5280,
  area: { distance: 0, type: ShapeName.SPHERE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD],
  damage: { type: DamageType.FIRE, value: { amount: 20, dieValue: 6 } },
  extraDamage: {
    type: DamageType.BLUDGEONING,
    value: { amount: 20, dieValue: 6 },
  },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Blazing orbs of fire plummet to the ground at four different points you can see within range. Each creature in a 40-foot-radius sphere centered on each point you choose must make a Dexterity saving throw. The sphere spreads around corners. A creature takes 20d6 fire damage and 20d6 bludgeoning damage on a failed save, or half as much damage on a successful one. A creature in the area of more than one fiery burst is affected only once.",
          "The spell damages objects in the area and ignites flammable objects that aren't being worn or carried.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Des orbes de feu ardents s'écrasent au sol à quatre points différents visibles à portée. Chaque créature dans une sphère de 40 pieds de rayon centrée sur chaque point choisi doit effectuer un jet de sauvegarde de Dextérité. La sphère s'étend dans les coins. Une créature subit 20d6 dégâts de feu et 20d6 dégâts contondants en cas d'échec, ou la moitié de ces dégâts en cas de réussite. Une créature dans la zone de plus d'une explosion de feu n'est affectée qu'une seule fois.",
          "Le sort endommage les objets dans la zone et enflamme les objets inflammables qui ne sont pas portés ou transportés.",
        ],
      },
    ],
  },
};

export const POWER_WORD_HEAL: Spell = {
  name: SpellName.POWER_WORD_HEAL,
  level: 9,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A wave of healing energy washes over the creature you touch. The target regains all its hit points. If the creature is charmed, frightened, paralyzed, or stunned, the condition ends. If the creature is prone, it can use its reaction to stand up. This spell has no effect on undead or constructs.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une vague d'énergie curative envahit la créature que vous touchez. La cible récupère tous ses points de vie. Si la créature est charmée, effrayée, paralysée ou étourdie, l'état prend fin. Si la créature est à terre, elle peut utiliser sa réaction pour se relever. Ce sort n'a aucun effet sur les morts-vivants ou les créatures artificielles.",
        ],
      },
    ],
  },
};

export const POWER_WORD_KILL: Spell = {
  name: SpellName.POWER_WORD_KILL,
  level: 9,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: false,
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
          "You utter a word of power that can compel one creature you can see within range to die instantly. If the creature you choose has 100 hit points or fewer, it dies. Otherwise, the spell has no effect.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous prononcez un mot de pouvoir qui peut contraindre une créature que vous pouvez voir à portée à mourir instantanément. Si la créature que vous choisissez a 100 points de vie ou moins, elle meurt. Sinon, le sort n'a aucun effet.",
        ],
      },
    ],
  },
};

export const PRISMATIC_WALL: Spell = {
  name: SpellName.PRISMATIC_WALL,
  level: 9,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: false,
  school: ABJURATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A shimmering, multicolored plane of light forms a vertical opaque wall--up to 90 feet long, 30 feet high, and 1 inch thick--centered on a point you can see within range. Alternatively, you can shape the wall into a sphere up to 30 feet in diameter centered on a point you choose within range. The wall remains in place for the duration. If you position the wall so that it passes through a space occupied by a creature, the spell fails, and your action and the spell slot are wasted.",
          "The wall sheds bright light out to a range of 100 feet and dim light for an additional 100 feet. You and creatures you designate at the time you cast the spell can pass through and remain near the wall without harm. If another creature that can see the wall moves to within 20 feet of it or starts its turn there, the creature must succeed on a Constitution saving throw or become blinded for 1 minute.",
          "The wall consists of seven layers, each with a different color. When a creature attempts to reach into or pass through the wall, it does so one layer at a time through all the wall's layers. As it passes or reaches through each layer, the creature must make a Dexterity saving throw or be affected by that layer's properties as described below.",
          "The wall can be destroyed, also one layer at a time, in order from red to violet, by means specific to each layer. Once a layer is destroyed, it remains so for the duration of the spell. Antimagic field has no effect on the wall, and dispel magic can affect only the violet layer.",
          "<ol className='list-disc my-2.5 ml-5'><li><strong>Red.</strong> The creature takes 10d6 fire damage on a failed save, or half as much damage on a successful one. While this layer is in place, nonmagical ranged attacks can't pass through the wall. The layer can be destroyed by dealing at least 25 cold damage to it.</li><li><strong>Orange.</strong> The creature takes 10d6 acid damage on a failed save, or half as much damage on a successful one. While this layer is in place, magical ranged attacks can't pass through the wall. The layer is destroyed by a strong wind.</li><li><strong>Yellow.</strong> The creature takes 10d6 lightning damage on a failed save, or half as much damage on a successful one. This layer can be destroyed by dealing at least 60 force damage to it.</li><li><strong>Green.</strong> The creature takes 10d6 poison damage on a failed save, or half as much damage on a successful one. A passwall spell, or another spell of equal or greater level that can open a portal on a solid surface, destroys this layer.</li><li><strong>Blue.</strong> The creature takes 10d6 cold damage on a failed save, or half as much damage on a successful one. This layer can be destroyed by dealing at least 25 fire damage to it.</li><l<li><strong>Indigo.</strong> On a failed save, the creature is restrained. It must then make a Constitution saving throw at the end of each of its turns. If it successfully saves three times, the spell ends. If it fails its save three times, it permanently turns to stone and is subjected to the petrified condition. The successes and failures don't need to be consecutive; keep track of both until the creature collects three of a kind. While this layer is in place, spells can't be cast through the wall. The layer is destroyed by bright light shed by a daylight spell or a similar spell of equal or higher level.</li><li><strong>Violet.</strong> On a failed save, the creature is blinded. It must then make a Wisdom saving throw at the start of your next turn. A successful save ends the blindness. If it fails that save, the creature is transported to another plane of the DM's choosing and is no longer blinded. (Typically, a creature that is on a plane that isn't its home plane is banished home, while other creatures are usually cast into the Astral or Ethereal planes.) This layer is destroyed by a dispel magic spell or a similar spell of equal or higher level that can end spells and magical effects.</li></ol>",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un plan lumineux multicolore et chatoyant forme un mur opaque vertical - jusqu'à 90 pieds de long, 30 pieds de haut et 2,5 cm d'épaisseur - centré sur un point que vous pouvez voir à portée. Alternativement, vous pouvez façonner le mur en une sphère jusqu'à 30 pieds de diamètre centrée sur un point que vous choisissez à portée. Le mur reste en place pendant toute la durée. Si vous positionnez le mur de manière à ce qu'il traverse un espace occupé par une créature, le sort échoue et votre action et l'emplacement de sort sont gaspillés.",
          "Le mur projette une lumière vive sur une portée de 100 pieds et une lumière tamisée sur 100 pieds supplémentaires. Vous et les créatures que vous désignez au moment où vous lancez le sort pouvez traverser et rester près du mur sans être blessés. Si une autre créature qui peut voir le mur se déplace à moins de 20 pieds de celui-ci ou commence son tour à cet endroit, la créature doit réussir un jet de sauvegarde de Constitution ou devenir aveuglée pendant 1 minute.",
          "Le mur se compose de sept couches, chacune avec une couleur différente. Lorsqu'une créature tente d'atteindre ",
          "Le mur peut être détruit, également une couche à la fois, dans l'ordre du rouge au violet, par des moyens spécifiques à chaque couche. Une fois qu'une couche est détruite, elle le reste pendant toute la durée du sort. Le champ antimagie n'a aucun effet sur le mur, et la dissipation de la magie ne peut affecter que la couche violette.",
          "<ol className='list-disc my-2.5 ml-5'><li><strong>Rouge.</strong> La créature subit 10d6 dégâts de feu en cas d'échec, ou la moitié de ces dégâts en cas de réussite. Tant que cette couche est en place, les attaques à distance non magiques ne peuvent pas traverser le mur. La couche peut être détruite en lui infligeant au moins 25 dégâts de froid.</li><li><strong>Orange.</strong> La créature subit 10d6 dégâts d'acide en cas d'échec du jet de sauvegarde, ou la moitié de ces dégâts en cas de réussite. Tant que cette couche est en place, les attaques magiques à distance ne peuvent pas traverser le mur. La couche est détruite par un vent fort.</li><li><strong>Jaune.</strong> La créature subit 10d6 dégâts de foudre en cas d'échec du jet de sauvegarde, ou la moitié de ces dégâts en cas de réussite. Cette couche peut être détruite en lui infligeant au moins 60 dégâts de force.</li><li><strong>Vert.</strong> La créature subit 10d6 dégâts de poison en cas d'échec du jet de sauvegarde, ou la moitié de ces dégâts en cas de réussite. Un sort de type Passe-mur, ou un autre sort de niveau égal ou supérieur qui peut ouvrir un portail sur une surface solide, détruit cette couche.</li><li><strong>Bleu.</strong> La créature subit 10d6 dégâts de froid en cas d'échec du jet de sauvegarde, ou la moitié de ces dégâts en cas de réussite. Cette couche peut être détruite en lui infligeant au moins 25 dégâts de feu.</li><l<li><strong>Indigo.</strong> En cas d'échec, la créature est entravée. Elle doit alors effectuer un jet de sauvegarde de Constitution à la fin de chacun de ses tours. Si elle réussit trois fois son jet de sauvegarde, le sort prend fin. Si elle échoue trois fois son jet de sauvegarde, elle se transforme définitivement en pierre et est soumise à l'état pétrifié. Les succès et les échecs n'ont pas besoin d'être consécutifs ; gardez la trace des deux jusqu'à ce que la créature en récupère trois identiques. Tant que cette couche est en place, les sorts ne peuvent pas être lancés à travers le mur. La couche est détruite par la lumière vive émise par un sort de lumière du jour ou un sort similaire de niveau égal ou supérieur.</li><li><strong>Violet.</strong> En cas d'échec, la créature est aveuglée. Elle doit alors effectuer un jet de sauvegarde de Sagesse au début de votre prochain tour. Un jet de sauvegarde réussi met fin à la cécité. Si elle échoue à ce jet de sauvegarde, la créature est transportée sur un autre plan choisi par le DM et n'est plus aveuglée. (En général, une créature qui se trouve sur un plan autre que son plan d'origine est bannie chez elle, tandis que les autres créatures sont généralement envoyées dans les plans astral ou éthéré.) Cette couche est détruite par un sort de dissipation de la magie ou un sort similaire de niveau égal ou supérieur qui peut mettre fin aux sorts et aux effets magiques.</li></ol>",
        ],
      },
    ],
  },
};

export const SHAPECHANGE: Spell = {
  name: SpellName.SHAPECHANGE,
  level: 9,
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
      en: "A jade circlet worth at least 1500GP, which you must place on your head before you cast the spell",
      fr: "Un cercle de jade d'une valeur d'au moins 1500GP, que vous devez placer sur votre tête avant de lancer le sort",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You assume the form of a different creature for the duration. The new form can be of any creature with a challenge rating equal to your level or lower. The creature can't be a construct or an undead, and you must have seen the sort of creature at least once. You transform into an average example of that creature, one without any class levels or the Spellcasting trait.",
          "Your game statistics are replaced by the statistics of the chosen creature, though you retain your alignment and Intelligence, Wisdom, and Charisma scores. You also retain all of your skill and saving throw proficiencies, in addition to gaining those of the creature. If the creature has the same proficiency as you and the bonus listed in its statistics is higher than yours, use the creature's bonus in place of yours. You can't use any legendary actions or lair actions of the new form.",
          "You assume the hit points and Hit Dice of the new form. When you revert to your normal form, you return to the number of hit points you had before you transformed. If you revert as a result of dropping to 0 hit points, any excess damage carries over to your normal form. As long as the excess damage doesn't reduce your normal form to 0 hit points, you aren't knocked unconscious.",
          "You retain the benefit of any features from your class, race, or other source and can use them, provided that your new form is physically capable of doing so. You can't use any special senses you have (for example, darkvision) unless your new form also has that sense. You can only speak if the creature can normally speak.",
          "When you transform, you choose whether your equipment falls to the ground, merges into the new form, or is worn by it. Worn equipment functions as normal. The DM determines whether it is practical for the new form to wear a piece of equipment, based on the creature's shape and size. Your equipment doesn't change shape or size to match the new form, and any equipment that the new form can't wear must either fall to the ground or merge into your new form. Equipment that merges has no effect in that state.",
          "During this spell's duration, you can use your action to assume a different form following the same restrictions and rules for the original form, with one exception: if your new form has more hit points than your current one, your hit points remain at their current value.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous prenez la forme d'une créature différente pendant la durée du sort. La nouvelle forme peut être celle de n'importe quelle créature avec un indice de difficulté égal ou inférieur à votre niveau. La créature ne peut pas être une créature artificielle ou un mort-vivant, et vous devez avoir vu ce type de créature au moins une fois. Vous vous transformez en un exemple moyen de cette créature, sans aucun niveau de classe ni trait de Lancer de sorts.",
          "Vos statistiques de jeu sont remplacées par les statistiques de la créature choisie, bien que vous conserviez votre alignement et vos scores d'Intelligence, de Sagesse et de Charisme. Vous conservez également toutes vos habiletés et vos jets de sauvegarde, en plus de gagner ceux de la créature. Si la créature a la même maîtrise que vous et que le bonus indiqué dans ses statistiques est supérieur au vôtre, utilisez le bonus de la créature à la place du vôtre. Vous ne pouvez pas utiliser d'actions légendaires ou d'actions de repaire de la nouvelle forme.",
          "Vous assumez les points de vie et les dés de vie de la nouvelle forme. Lorsque vous revenez à votre forme normale, vous revenez au nombre de points de vie que vous aviez avant votre transformation. Si vous revenez à votre forme normale après être tombé à 0 point de vie, les dégâts en excès sont reportés sur votre forme normale. Tant que les dégâts en excès ne réduisent pas votre forme normale à 0 point de vie, vous ne perdez pas connaissance.",
          "Vous conservez les avantages de toutes les caractéristiques de votre classe, de votre race ou d'une autre source et pouvez les utiliser, à condition que votre nouvelle forme soit physiquement capable de le faire. Vous ne pouvez pas utiliser vos sens spéciaux (par exemple, la vision dans le noir) à moins que votre nouvelle forme ne possède également ce sens. Vous ne pouvez parler que si la créature peut normalement parler.",
          "Lorsque vous vous transformez, vous choisissez si votre équipement tombe au sol, fusionne avec la nouvelle forme ou est porté par elle. L'équipement porté fonctionne normalement. Le DM détermine s'il est pratique pour la nouvelle forme de porter un équipement, en fonction de la forme et de la taille de la créature. Votre équipement ne change pas de forme ou de taille pour correspondre à la nouvelle forme, et tout équipement que la nouvelle forme ne peut pas porter doit soit tomber au sol, soit fusionner avec votre nouvelle forme. L'équipement qui fusionne n'a aucun effet dans cet état.",
          "Pendant la durée de ce sort, vous pouvez utiliser votre action pour prendre une forme différente en suivant les mêmes restrictions et règles que la forme originale, à une exception près : si votre nouvelle forme a plus de points de vie que votre forme actuelle, vos points de vie restent à leur valeur actuelle.",
        ],
      },
    ],
  },
};

export const STORM_OF_VENGENCE: Spell = {
  name: SpellName.STORM_OF_VENGENCE,
  level: 9,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -2,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A churning storm cloud forms, centered on a point you can see and spreading to a radius of 360 feet. Lightning flashes in the area, thunder booms, and strong winds roar. Each creature under the cloud (no more than 5,000 feet beneath the cloud) when it appears must make a Constitution saving throw. On a failed save, a creature takes 2d6 thunder damage and becomes deafened for 5 minutes.",
          "Each round you maintain concentration on this spell, the storm produces different effects on your turn.",
          "<strong>Round 2.</strong> Acidic rain falls from the cloud. Each creature and object under the cloud takes 1d6 acid damage.",
          "<strong>Round 3.</strong> You call six bolts of lightning from the cloud to strike six creatures or objects of your choice beneath the cloud. A given creature or object can't be struck by more than one bolt. A struck creature must make a Dexterity saving throw. The creature takes 10d6 lightning damage on a failed save, or half as much damage on a successful one.",
          "<strong>Round 4.</strong> Hailstones rain down from the cloud. Each creature under the cloud takes 2d6 bludgeoning damage.",
          "<strong>Round 5-10.</strong> Gusts and freezing rain assail the area under the cloud. The area becomes difficult terrain and is heavily obscured. Each creature there takes 1d6 cold damage. Ranged weapon attacks in the area are impossible. The wind and rain count as a severe distraction for the purposes of maintaining concentration on spells. Finally, gusts of strong wind (ranging from 20 to 50 miles per hour) automatically disperse fog, mists, and similar phenomena in the area, whether mundane or magical.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un nuage d'orage tourbillonnant se forme, centré sur un point que vous pouvez voir et s'étendant sur un rayon de 360 pieds. Des éclairs jaillissent dans la zone, le tonnerre gronde et des vents violents rugissent. Chaque créature sous le nuage (pas plus de 5 000 pieds sous le nuage) lorsqu'il apparaît doit faire un jet de sauvegarde de Constitution. En cas d'échec, une créature subit 2d6 dégâts de foudre et devient assourdie pendant 5 minutes.",
          "Chaque round où vous maintenez votre concentration sur ce sort, la tempête produit des effets différents à votre tour.",
          "<strong>Round 2.</strong> Une pluie acide tombe du nuage. Chaque créature et objet sous le nuage subit 1d6 dégâts d'acide.",
          "<strong>Round 3.</strong> Vous appelez six éclairs du nuage pour frapper six créatures ou objets de votre choix sous le nuage. Une créature ou un objet donné ne peut pas être touché par plus d'un éclair. Une créature touchée doit faire un jet de sauvegarde de Dextérité. La créature subit 10d6 dégâts de foudre en cas d'échec, ou la moitié autant de dégâts en cas de réussite.",
          "<strong>Tour 4.</strong> Des grêlons pleuvent du nuage. Chaque créature sous le nuage subit 2d6 dégâts contondants.",
          "<strong>Tour 5-10.</strong> Des rafales et de la pluie verglaçante assaillent la zone sous le nuage. La zone devient un terrain difficile et est fortement obscurcie. Chaque créature présente subit 1d6 dégâts de froid. Les attaques d'armes à distance dans la zone sont impossibles. Le vent et la pluie comptent comme une distraction sévère pour maintenir la concentration sur les sorts. Enfin, des rafales de vent fortes (allant de 20 à 50 miles par heure) dispersent automatiquement le brouillard, les brumes et les phénomènes similaires dans la zone, qu'ils soient banals ou magiques.",
        ],
      },
    ],
  },
};

export const TIME_STOP: Spell = {
  name: SpellName.TIME_STOP,
  level: 9,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You briefly stop the flow of time for everyone but yourself. No time passes for other creatures, while you take 1d4 + 1 turns in a row, during which you can use actions and move as normal.",
          "This spell ends if one of the actions you use during this period, or any effects that you create during this period, affects a creature other than you or an object being worn or carried by someone other than you. In addition, the spell ends if you move to a place more than 1,000 feet from the location where you cast it.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous arrêtez brièvement le cours du temps pour tout le monde sauf vous-même. Aucun temps ne s'écoule pour les autres créatures, tandis que vous effectuez 1d4 + 1 tours d'affilée, pendant lesquels vous pouvez utiliser des actions et vous déplacer normalement.",
          "Ce sort prend fin si l'une des actions que vous utilisez pendant cette période, ou tout effet que vous créez pendant cette période, affecte une créature autre que vous ou un objet porté ou transporté par quelqu'un d'autre que vous. De plus, le sort prend fin si vous vous déplacez à plus de 1 000 pieds de l'endroit où vous l'avez lancé.",
        ],
      },
    ],
  },
};

export const TRUE_POLYMORPH: Spell = {
  name: SpellName.TRUE_POLYMORPH,
  level: 9,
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
      en: "A drop of mercury, a dollop of gum arabic, and a wisp of smoke",
      fr: "Une goutte de mercure, une noisette de gomme arabique et un filet de fumée",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: TRANSMUTATION,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WARLOCK, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Choose one creature or nonmagical object that you can see within range. You transform the creature into a different creature, the creature into a nonmagical object, or the object into a creature (the object must be neither worn nor carried by another creature). The spell lasts for the duration, or until the target drops to 0 hit points or dies. If you concentrate on this spell for the full duration, the spell lasts until it is dispelled.",
          "This spell has no effect on a shapechanger or a creature with 0 hit points. An unwilling creature can make a Wisdom saving throw, and if it succeeds, it isn’t affected by this spell.",
          "<strong>Creature into Creature.</strong> If you turn a creature into another kind of creature, the new form can be any kind you choose whose challenge rating is equal to or less than the target’s (or its level, if the target doesn’t have a challenge rating). The target’s game statistics, including mental ability scores, are replaced by the statistics of the new form. It retains its alignment and personality.",
          "The target assumes the hit points of its new form, and when it reverts to its normal form, the creature returns to the number of hit points it had before it transformed. If it reverts as a result of dropping to 0 hit points, any excess damage carries over to its normal form. As long as the excess damage doesn’t reduce the creature’s normal form to 0 hit points, it isn’t knocked unconscious.",
          "The creature is limited in the actions it can perform by the nature of its new form, and it can’t speak, cast spells, or take any other action that requires hands or speech, unless its new form is capable of such actions.",
          "The target’s gear melds into the new form. The creature can’t activate, use, wield, or otherwise benefit from any of its equipment.",
          "<strong>Object into Creature.</strong> You can turn an object into any kind of creature, as long as the creature’s size is no larger than the object’s size and the creature’s challenge rating is 9 or lower. The creature is friendly to you and your companions. It acts on each of your turns. You decide what action it takes and how it moves. The DM has the creature’s statistics and resolves all of its actions and movement.",
          "If the spell becomes permanent, you no longer control the creature. It might remain friendly to you, depending on how you have treated it.",
          "<strong>Creature into Object.</strong> If you turn a creature into an object, it transforms along with whatever it is wearing and carrying into that form, as long as the object’s size is no larger than the creature’s size. The creature’s statistics become those of the object, and the creature has no memory of time spent in this form, after the spell ends and it returns to its normal form.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Choisissez une créature ou un objet non magique que vous pouvez voir à portée. Vous transformez la créature en une autre créature, la créature en un objet non magique ou l'objet en une créature (l'objet ne doit être ni porté ni porté par une autre créature). Le sort dure pendant toute la durée du sort, ou jusqu'à ce que la cible tombe à 0 point de vie ou meure. Si vous vous concentrez sur ce sort pendant toute la durée, le sort dure jusqu'à ce qu'il soit dissipé.",
          "Ce sort n'a aucun effet sur un métamorphe ou une créature avec 0 point de vie. Une créature non consentante peut faire un jet de sauvegarde de Sagesse, et si elle réussit, elle n'est pas affectée par ce sort.",
          "<strong>Créature en créature.</strong> Si vous transformez une créature en un autre type de créature, la nouvelle forme peut être n'importe quelle sorte de créature de votre choix dont le niveau de défi est égal ou inférieur à celui de la cible (ou à son niveau, si la cible n'a pas de niveau de défi). Les statistiques de jeu de la cible, y compris les scores de capacité mentale, sont remplacées par les statistiques de la nouvelle forme. Elle conserve son alignement et sa personnalité.",
          "La cible reprend les points de vie de sa nouvelle forme, et lorsqu'elle revient à sa forme normale, la créature retrouve le nombre de points de vie qu'elle avait avant sa transformation. Si elle revient à sa forme normale après être tombée à 0 point de vie, tout excès de dégâts est reporté sur sa forme normale. Tant que l'excès de dégâts ne réduit pas la forme normale de la créature à 0 point de vie, elle n'est pas assommée.",
          "La créature est limitée dans les actions qu'elle peut effectuer par la nature de sa nouvelle forme, et elle ne peut pas parler, lancer de sorts ou entreprendre toute autre action nécessitant des mains ou la parole, à moins que sa nouvelle forme ne soit capable de telles actions.",
          "L'équipement de la cible se fond dans la nouvelle forme. La créature ne peut pas activer, utiliser, manier ou bénéficier de son équipement.",
          "<strong>Objet en créature.</strong> Vous pouvez transformer un objet en n'importe quel type de créature, tant que la taille de la créature n'est pas supérieure à la taille de l'objet et que son indice de défi est inférieur ou égal à 9. La créature est amicale envers vous et vos compagnons. Elle agit à chacun de vos tours. Vous décidez de l'action qu'elle entreprend et de la façon dont elle se déplace. Le DM a les statistiques de la créature et résout toutes ses actions et mouvements.",
          "Si le sort devient permanent, vous ne contrôlez plus la créature. Elle peut rester amicale envers vous, selon la façon dont vous l'avez traitée.",
          "<strong>Créature en objet.</strong> Si vous transformez une créature en objet, elle se transforme avec ce qu'elle porte et transporte dans cette forme, tant que la taille de l'objet n'est pas supérieure à la taille de la créature. Les statistiques de la créature deviennent celles de l'objet, et la créature n'a aucun souvenir du temps passé sous cette forme, une fois le sort terminé et elle revient à sa forme normale.",
        ],
      },
    ],
  },
};

export const TRUE_RESURECTION: Spell = {
  name: SpellName.TRUE_RESURECTION,
  level: 9,
  castingTime: { value: 1, unit: TimeUnit.HOUR },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A sprinkle of holy water and diamonds worth at least 25000GP, which the spell consumes",
      fr: "Une pincée d'eau bénite et des diamants d'une valeur d'au moins 25000GP, que le sort consomme",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.DRUID, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a creature that has been dead for no longer than 200 years and that died for any reason except old age. If the creature's soul is free and willing, the creature is restored to life with all its hit points.",
          "This spell closes all wounds, neutralizes any poison, cures all diseases, and lifts any curses affecting the creature when it died. The spell replaces damaged or missing organs and limbs. If the creature was undead, it is restored to its non-undead form.",
          "The spell can even provide a new body if the original no longer exists, in which case you must speak the creature's name. The creature then appears in an unoccupied space you choose within 10 feet of you.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature morte depuis moins de 200 ans et qui est morte pour une raison quelconque sauf la vieillesse. Si l'âme de la créature est libre et volontaire, la créature revient à la vie avec tous ses points de vie.",
          "Ce sort ferme toutes les blessures, neutralise tout poison, guérit toutes les maladies et lève toutes les malédictions affectant la créature lorsqu'elle est morte. Le sort remplace les organes et les membres endommagés ou manquants. Si la créature était morte-vivante, elle retrouve sa forme non-morte-vivante.",
          "Le sort peut même fournir un nouveau corps si l'original n'existe plus, auquel cas vous devez prononcer le nom de la créature. La créature apparaît alors dans un espace inoccupé que vous choisissez à moins de 10 pieds de vous.",
        ],
      },
    ],
  },
};

export const WEIRD: Spell = {
  name: SpellName.WEIRD,
  level: 9,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  area: { distance: 30, type: ShapeName.SPHERE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ILLUSION,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Drawing on the deepest fears of a group of creatures, you create illusory creatures in their minds, visible only to them. Each creature in a 30-foot-radius sphere centered on a point of your choice within range must make a Wisdom saving throw. On a failed save, a creature becomes frightened for the duration. The illusion calls on the creature's deepest fears, manifesting its worst nightmares as an implacable threat. At the end of each of the frightened creature's turns, it must succeed on a Wisdom saving throw or take 4d10 psychic damage. On a successful save, the spell ends for that creature.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "En puisant dans les peurs les plus profondes d'un groupe de créatures, vous créez des créatures illusoires dans leur esprit, visibles uniquement par elles. Chaque créature dans une sphère de 30 pieds de rayon centrée sur un point de votre choix à portée doit réussir un jet de sauvegarde de Sagesse. En cas d'échec, une créature devient effrayée pendant la durée du sort. L'illusion fait appel aux peurs les plus profondes de la créature, manifestant ses pires cauchemars sous la forme d'une menace implacable. À la fin de chacun des tours de la créature effrayée, elle doit réussir un jet de sauvegarde de Sagesse ou subir 4d10 dégâts psychiques. En cas de réussite, le sort prend fin pour cette créature.",
        ],
      },
    ],
  },
};

export const WISH: Spell = {
  name: SpellName.WISH,
  level: 9,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: true,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "<strong>Wish</strong> is the mightiest spell a mortal creature can cast. By simply speaking aloud, you can alter the very foundations of reality in accord with your desires.",
          "The basic use of this spell is to duplicate any other spell of 8th level or lower. You don't need to meet any requirements in that spell, including costly components. The spell simply takes effect.",
          "Alternatively, you can create one of the following effects of your choice:",
          createUnorderedListDescription([
            "You create one object of up to 25,000 gp in value that isn't a magic item. The object can be no more than 300 feet in any dimension, and it appears in an unoccupied space you can see on the ground.",
            "You allow up to twenty creatures that you can see to regain all hit points, and you end all effects on them described in the greater restoration spell.",
            "You grant up to ten creatures that you can see resistance to a damage type you choose.",
            "You grant up to ten creatures you can see immunity to a single spell or other magical effect for 8 hours. For instance, you could make yourself and all your companions immune to a lich's life drain attack.",
            "You undo a single recent event by forcing a reroll of any roll made within the last round (including your last turn). Reality reshapes itself to accommodate the new result. For example, a wish spell could undo an opponent's successful save, a foe's critical hit, or a friend's failed save. You can force the reroll to be made with advantage or disadvantage, and you can choose whether to use the reroll or the original roll.",
          ]),
          "You might be able to achieve something beyond the scope of the above examples. State your wish to the DM as precisely as possible. The DM has great latitude in ruling what occurs in such an instance; the greater the wish, the greater the likelihood that something goes wrong. This spell might simply fail, the effect you desire might only be partly achieved, or you might suffer some unforeseen consequence as a result of how you worded the wish. For example, wishing that a villain were dead might propel you forward in time to a period when that villain is no longer alive, effectively removing you from the game. Similarly, wishing for a legendary magic item or artifact might instantly transport you to the presence of the item's current owner.",
          "The stress of casting this spell to produce any effect other than duplicating another spell weakens you. After enduring that stress, each time you cast a spell until you finish a long rest, you take 1d10 necrotic damage per level of that spell. This damage can't be reduced or prevented in any way. In addition, your Strength drops to 3, if it isn't 3 or lower already, for 2d4 days. For each of those days that you spend resting and doing nothing more than light activity, your remaining recovery time decreases by 2 days. Finally, there is a 33 percent chance that you are unable to cast wish ever again if you suffer this stress.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "<strong>Souhait</strong> est le sort le plus puissant qu'une créature mortelle puisse lancer. En parlant simplement à voix haute, vous pouvez modifier les fondements mêmes de la réalité en accord avec vos désirs.",
          "L'utilisation de base de ce sort est de dupliquer tout autre sort de niveau 8 ou inférieur. Vous n'avez pas besoin de remplir les conditions de ce sort, y compris les composants coûteux. Le sort prend simplement effet.",
          "Alternativement, vous pouvez créer l'un des effets suivants de votre choix:",
          createUnorderedListDescription([
            "Vous créez un objet d'une valeur maximale de 25 000 GP qui n'est pas un objet magique. L'objet ne peut pas mesurer plus de 300 pieds dans n'importe quelle dimension, et il apparaît dans un espace inoccupé que vous pouvez voir sur le sol.",
            "Vous permettez à un maximum de vingt créatures que vous pouvez voir de regagner tous leurs points de vie, et vous mettez fin à tous les effets sur elles décrits dans le sort de restauration supérieure.",
            "Vous accordez à un maximum de dix créatures que vous pouvez voir la résistance à un type de dégâts que vous choisissez.",
            "Vous accordez à un maximum de dix créatures que vous pouvez voir l'immunité à un seul sort ou autre effet magique pendant 8 heures. Par exemple, vous pouvez vous rendre vous-même et tous vos compagnons immunisés contre l'attaque de drain de vie d'une liche.",
            "Vous annulez un événement récent en forçant une relance de n'importe quel jet effectué au cours du dernier tour (y compris votre dernier tour). La réalité se remodèle pour s'adapter au nouveau résultat. Par exemple, un sort de souhait peut annuler la sauvegarde réussie d'un adversaire, le coup critique d'un ennemi ou l'échec d'un jet de sauvegarde d'un ami. Vous pouvez forcer la relance à être effectuée avec avantage ou désavantage, et vous pouvez choisir d'utiliser la relance ou le jet d'origine.",
          ]),
          "Vous pourriez être en mesure d'accomplir quelque chose qui dépasse le cadre des exemples ci-dessus. Exprimez votre souhait au DM aussi précisément que possible. Le DM a une grande latitude pour décider de ce qui se passe dans un tel cas ; plus le souhait est grand, plus la probabilité que quelque chose se passe mal est grande. Ce sort peut tout simplement échouer, l'effet que vous désirez peut n'être que partiellement obtenu, ou vous pouvez subir une conséquence imprévue en raison de la façon dont vous avez formulé le souhait. Par exemple, souhaiter la mort d'un méchant peut vous propulser dans le temps jusqu'à une période où ce méchant n'est plus en vie, vous retirant ainsi du jeu. De même, souhaiter un objet magique ou un artefact légendaire peut vous transporter instantanément en présence du propriétaire actuel de l'objet.",
          "Le stress de lancer ce sort pour produire un effet autre que la duplication d'un autre sort vous affaiblit. Après avoir enduré ce stress, chaque fois que vous lancez un sort jusqu'à la fin d'un long repos, vous subissez 1d10 dégâts nécrotiques par niveau de ce sort. Ces dégâts ne peuvent être réduits ou évités d'aucune façon. De plus, votre Force tombe à 3, si elle n'est pas déjà de 3 ou moins, pendant 2d4 jours. Pour chacun de ces jours où vous vous reposez et ne faites rien d'autre qu'une activité légère, votre temps de récupération restant diminue de 2 jours. Enfin, il y a 33 % de chances que vous ne puissiez plus jamais émettre de vœu si vous subissez ce stress.",
        ],
      },
    ],
  },
};

export const NINTH_LEVEL_SPELLS_2014: Spell[] = [
  ASTRAL_PROJECTION,
  FORESIGHT,
  GATE,
  IMPRISONMENT,
  MASS_HEAL,
  METEOR_SWARM,
  POWER_WORD_HEAL,
  POWER_WORD_KILL,
  PRISMATIC_WALL,
  SHAPECHANGE,
  STORM_OF_VENGENCE,
  TIME_STOP,
  TRUE_POLYMORPH,
  TRUE_RESURECTION,
  WEIRD,
  WISH,
];
