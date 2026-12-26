import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { Character } from "~dtos/dto/character-dto";
import { SkillName } from "~dtos/enums/skill-name";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { TotemAnimal } from "~dtos/enums/totem-animals";
import { ActionGrant } from "~dtos/types/action-grant";
import { SubClass } from "~dtos/types/character-class.type";
import { OptionEffects } from "~dtos/types/feature-effects.type";
import { OptionGroup } from "~dtos/types/options.type";

const ASPECT_OF_THE_BEAST_EFFECTS: OptionEffects[] = [
  {
    name: TotemAnimal.BEAR,
    carryingCapacityMultiplier: 2,
    skillAdvantage: [
      {
        name: SkillName.ATHLETICS,
        en: "on Strength checks made to push, pull, lift, or break objects",
        fr: "aux tests de Force effectués pour pousser, tirer, soulever ou briser des objets",
      },
    ],
  },
];

function getTotemAnimalOptions(): OptionGroup[] {
  return [
    {
      isInfinite: true,
      section: "classSelection",
      type: "totemAnimal",
      options: Object.values(TotemAnimal).map((animal) => ({
        text: animal,
        value: animal,
      })),
      upgrades: { level: 0, times: 1 },
    },
  ];
}

const getChosenTotemAnimal = (
  character: Character,
  featureName: SubClassFeatureName,
): TotemAnimal | undefined =>
  character.choices.classSelection.find((choice) =>
    choice.id.includes(featureName),
  )?.value as TotemAnimal | undefined;

const getTotemSpiritActionGrants = (): ActionGrant[] => [
  {
    kind: "action",
    actionTime: TimeUnit.BONUS_ACTION,
    nameEn: "Totem Spirit — Eagle",
    nameFr: "Esprit totémique — Aigle",
    shortDescriptionEn:
      "While raging and not wearing heavy armor, you can use the Dash action as a bonus action.",
    shortDescriptionFr:
      "Lorsque vous êtes enragé et sans armure lourde, vous pouvez utiliser l'action Foncer comme action bonus.",
    isGranted: (character) =>
      getChosenTotemAnimal(character, SubClassFeatureName.TOTEM_SPIRIT) ===
      TotemAnimal.EAGLE,
  },
];

const getTotemicAttunementActionGrants = (): ActionGrant[] => [
  {
    kind: "action",
    actionTime: TimeUnit.BONUS_ACTION,
    nameEn: "Totemic Attunement — Elk",
    nameFr: "Totem — Élan",
    shortDescriptionEn:
      "While raging, use a bonus action during your move to pass through a Large or smaller creature's space; it must save or fall prone and take 1d12 + Str damage.",
    shortDescriptionFr:
      "Lorsque vous êtes enragé, utilisez une action bonus pendant votre déplacement pour traverser l'espace d'une créature Grande ou plus petite ; elle doit réussir un jet de sauvegarde ou être mise à terre et subir 1d12 + Force dégâts.",
    isGranted: (character) =>
      getChosenTotemAnimal(
        character,
        SubClassFeatureName.TOTEMIC_ATTUNEMENT,
      ) === TotemAnimal.ELK,
  },
  {
    kind: "action",
    actionTime: TimeUnit.BONUS_ACTION,
    nameEn: "Totemic Attunement — Tiger",
    nameFr: "Totem — Tigre",
    shortDescriptionEn:
      "While raging, after moving 20+ feet in a straight line before a melee attack, use a bonus action to make an additional melee attack.",
    shortDescriptionFr:
      "Lorsque vous êtes enragé, après vous être déplacé d'au moins 20 pieds en ligne droite avant une attaque de mêlée, utilisez une action bonus pour effectuer une attaque de mêlée supplémentaire.",
    isGranted: (character) =>
      getChosenTotemAnimal(
        character,
        SubClassFeatureName.TOTEMIC_ATTUNEMENT,
      ) === TotemAnimal.TIGER,
  },
  {
    kind: "action",
    actionTime: TimeUnit.BONUS_ACTION,
    nameEn: "Totemic Attunement — Wolf",
    nameFr: "Totem — Loup",
    shortDescriptionEn:
      "While raging, use a bonus action to knock a Large or smaller creature prone when you hit it with a melee weapon attack.",
    shortDescriptionFr:
      "Lorsque vous êtes enragé, utilisez une action bonus pour mettre à terre une créature Grande ou plus petite lorsque vous la touchez avec une attaque de mêlée.",
    isGranted: (character) =>
      getChosenTotemAnimal(
        character,
        SubClassFeatureName.TOTEMIC_ATTUNEMENT,
      ) === TotemAnimal.WOLF,
  },
];

export const PATH_OF_THE_TOTEM_WARRIOR: SubClass = {
  name: SubClassName.PATH_OF_THE_TOTEM_WARRIOR,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  spellsUpgrades: [
    {
      level: 3,
      action: "learn",
      spells: [SpellName.BEAST_SENSE, SpellName.SPEAK_WITH_ANIMALS],
    },
    {
      level: 10,
      action: "learn",
      spells: [SpellName.COMMUNE_WITH_NATURE],
    },
  ],
  features: [
    {
      name: SubClassFeatureName.SPIRIT_SEEKER,
      levels: [3],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Yours is a path that seeks attunement with the natural world, giving you a kinship with beasts. At 3rd level when you adopt this path, you gain the ability to cast the Beast Sense and Speak with Animals spells, but only as rituals.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Votre voie recherche l'harmonie avec la nature, vous conférant ainsi une affinité avec les bêtes. Au niveau 3, lorsque vous adoptez cette voie, vous obtenez la capacité de lancer les sorts Sens des bêtes et Communication avec les animaux, mais uniquement sous forme de rituels.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.TOTEM_SPIRIT,
      levels: [3],
      actionGrants: getTotemSpiritActionGrants(),
      options: getTotemAnimalOptions(),
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 3rd level, when you adopt this path, you choose a totem spirit and gain its feature. You must make or acquire a physical totem object – an amulet or similar adornment – that incorporates fur or feathers, claws, teeth, or bones of the totem animal. At your option, you also gain minor physical attributes that are reminiscent of your totem spirit. For example, if you have a bear totem spirit, you might be unusually hairy and thick-skinned, or if your totem is the eagle, your eyes turn bright yellow.",
              "Your totem animal might be an animal related to those listed here but more appropriate to your homeland. For example, you could choose a hawk or vulture in place of an eagle.",
              "<strong>Bear.</strong> While raging, you have resistance to all damage except psychic damage. The spirit of the bear makes you tough enough to stand up to any punishment.",
              "<strong>Eagle.</strong> While you're raging and aren't wearing heavy armor, other creatures have disadvantage on opportunity attack rolls against you, and you can use the Dash action as a bonus action on your turn. The spirit of the eagle makes you into a predator who can weave through the fray with ease.",
              "<strong>Elk.</strong> While you're raging and aren't wearing heavy armor, your walking speed increases by 15 feet. The spirit of the elk makes you extraordinarily swift.",
              "<strong>Tiger.</strong> While raging, you can add 10 feet to your long jump distance and 3 feet to your high jump distance. The spirit of the tiger empowers your leaps.",
              "<strong>Wolf.</strong> While you're raging, your friends have advantage on melee attack rolls against any creature within 5 feet of you that is hostile to you. The spirit of the wolf makes you a leader of hunters.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 3, lorsque vous adoptez cette voie, vous choisissez un esprit totem et obtenez son attribut. Vous devez fabriquer ou acquérir un objet totem physique – une amulette ou un ornement similaire – incorporant de la fourrure, des plumes, des griffes, des dents ou des os de l'animal totem. Vous pouvez également obtenir, si vous le souhaitez, des attributs physiques mineurs rappelant votre esprit totem. Par exemple, si vous avez un esprit totem d'ours, vous pourriez avoir une fourrure et une peau épaisses, ou si votre totem est l'aigle, vos yeux deviendraient jaune vif.",
              "Your totem animal might be an animal related to those listed here but more appropriate to your homeland. For example, you could choose a hawk or vulture in place of an eagle.",
              "<strong>Ours.</strong> Lorsque vous êtes enragé, vous bénéficiez d'une résistance à tous les dégâts, sauf les dégâts psychiques. L'esprit de l'ours vous rend suffisamment résistant pour résister à n'importe quelle punition.",
              "<strong>Aigle.</strong> Lorsque vous êtes enragé et sans armure lourde, les autres créatures subissent un désavantage aux jets d'attaque d'opportunité contre vous, et vous pouvez utiliser l'action Dash comme action bonus à votre tour. L'esprit de l'aigle fait de vous un prédateur capable de se faufiler facilement au milieu de la mêlée.",
              "<strong>Élan.</strong> Lorsque vous êtes enragé et sans armure lourde, votre vitesse de marche augmente de 15 pieds. L'esprit de l'Élan vous rend extraordinairement rapide.",
              "<strong>Tigre</strong> Lorsque vous êtes enragé, vous pouvez ajouter 10 pieds à votre distance de saut en longueur et 3 pieds à votre distance de saut en hauteur. L'esprit du tigre renforce vos sauts.",
              "<strong>Loup.</strong> Lorsque vous êtes enragé, vos amis bénéficient d'un avantage aux jets d'attaque au corps à corps contre toute créature hostile à moins de 5 pieds de vous. L'esprit du loup fait de vous un chef de chasseurs.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.ASPECT_OF_THE_BEAST,
      levels: [6],
      options: getTotemAnimalOptions(),
      optionEffects: ASPECT_OF_THE_BEAST_EFFECTS,
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 6th level, you gain a magical benefit based on the totem animal of your choice. You can choose the same animal you selected at 3rd level or a different one.",
              "<strong>Bear.</strong> You gain the might of a bear. Your carrying capacity (including maximum load and maximum lift) is doubled, and you have advantage on Strength checks made to push, pull, lift, or break objects.",
              "<strong>Eagle.</strong> You gain the eyesight of an eagle. You can see up to 1 mile away with no difficulty, able to discern even fine details as though looking at something no more than 100 feet away from you. Additionally, dim light doesn't impose disadvantage on your Wisdom (Perception) checks.",
              "<strong>Elk.</strong> Whether mounted or on foot, your travel pace is doubled, as is the travel pace of up to ten companions while they're within 60 feet of you and you're not incapacitated. The elk spirit helps you roam far and fast.",
              "<strong>Tiger.</strong> You gain proficiency in two skills from the following list: Athletics, Acrobatics, Stealth, and Survival. The cat spirit hones your survival instincts.",
              "<strong>Wolf.</strong> You gain the hunting sensibilities of a wolf. You can track other creatures while traveling at a fast pace, and you can move stealthily while traveling at a normal pace.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 6, vous obtenez un avantage magique basé sur l'animal totem de votre choix. Vous pouvez choisir le même animal qu'au niveau 3 ou un autre.",
              "<strong>Ours.</strong> Vous gagnez la puissance d'un ours. Votre capacité de charge (charge maximale et portance maximale incluses) est doublée, et vous bénéficiez d'un avantage aux tests de Force effectués pour pousser, tirer, soulever ou briser des objets.",
              "<strong>Aigle.</strong> Vous gagnez la vue d'un aigle. Vous pouvez voir jusqu'à 1 miel sans difficulté, discernant les moindres détails comme si vous regardiez quelque chose à moins de 100 pieds de vous. De plus, la faible luminosité ne désavantage pas vos tests de Sagesse (Perception).",
              "<strong>Élan.</strong> Que vous soyez monté ou à pied, votre vitesse de déplacement est doublée, tout comme celle de dix compagnons maximum lorsqu'ils se trouvent à moins de 60 pieds de vous et que vous n'êtes pas neutralisé. L'esprit de l'Élan vous aide à parcourir de longues distances rapidement.",
              "<strong>Tigre.</strong> Vous maîtrisez deux habiletés parmi les suivantes: Athlétisme, Acrobaties, Discrétion et Survie. L'esprit félin aiguise votre instinct de survie.",
              "<strong>Loup.</strong> Vous acquérez le sens de la chasse d'un loup. Vous pouvez traquer d'autres créatures tout en vous déplaçant rapidement, et vous déplacer furtivement tout en vous déplaçant à vitesse normale.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.SPIRIT_WALKER,
      levels: [10],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 10th level, you can cast the Commune with Nature spell, but only as a ritual. When you do so, a spiritual version of one of the animals you chose for Totem Spirit or Aspect of the Beast appears to you to convey the information you seek.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 10, vous pouvez lancer le sort Communion avec la Nature, mais uniquement sous forme de rituel. Ce faisant, une version spirituelle de l'un des animaux que vous avez choisis pour Esprit totémique ou Aspect de la Bête apparaît pour vous transmettre l'information recherchée.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.TOTEMIC_ATTUNEMENT,
      levels: [14],
      actionGrants: getTotemicAttunementActionGrants(),
      options: getTotemAnimalOptions(),
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 14th level, you gain a magical benefit based on a totem animal of your choice. You can choose the same animal you selected previously or a different one.",
              "<strong>Bear.</strong> While you're raging, any creature within 5 feet of you that's hostile to you has disadvantage on attack rolls against targets other than you or another character with this feature. An enemy is immune to this effect if it can't see or hear you or if it can't be frightened.",
              "<strong>Eagle.</strong> While raging, you have a flying speed equal to your current walking speed. This benefit works only in short bursts; you fall if you end your turn in the air and nothing else is holding you aloft.",
              "<strong>Elk.</strong> While raging, you can use a bonus action during your move to pass through the space of a Large or smaller creature. That creature must succeed on a Strength saving throw (DC 8 + your Strength bonus + your proficiency bonus) or be knocked prone and take bludgeoning damage equal to 1d12 + your Strength modifier.",
              "<strong>Tiger.</strong> While you're raging, if you move at least 20 feet in a straight line toward a Large or smaller target right before making a melee weapon attack against it, you can use a bonus action to make an additional melee weapon attack against it.",
              "<strong>Wolf.</strong> While you're raging, you can use a bonus action on your turn to knock a Large or smaller creature prone when you hit it with melee weapon attack.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 14, vous obtenez un avantage magique basé sur l'animal totem de votre choix. Vous pouvez choisir le même animal que précédemment ou un autre.",
              "<strong>Ours.</strong> Lorsque vous êtes enragé, toute créature hostile à moins de 5 pieds de vous subit un désavantage aux jets d'attaque contre les cibles autres que vous ou un autre personnage possédant cette aptitude. Un ennemi est immunisé contre cet effet s'il ne peut ni vous voir ni vous entendre, ou s'il ne peut pas être effrayé.",
              "<strong>Aigle.</strong> Lorsque vous êtes enragé, votre vitesse de vol est égale à votre vitesse de marche actuelle. Cet avantage ne fonctionne que par courtes périodes; vous tombez si vous terminez votre tour en l'air et que rien d'autre ne vous retient.",
              "<strong>Élan.</strong> Lorsque vous êtes enragé, vous pouvez utiliser une action bonus pendant votre déplacement pour traverser l'espace d'une créature de grande taille ou plus petite. Cette créature doit réussir un jet de sauvegarde de Force (DC 8 + votre bonus de Force + votre bonus de maîtrise) ou être mise à terre et subir des dégâts contondants égaux à 1d12 + votre modificateur de Force.",
              "<strong>Tigre.</strong> Lorsque vous êtes enragé, si vous vous déplacez d'au moins 20 pieds en ligne droite vers une cible grande ou plus petite juste avant de lancer une attaque d'arme de mêlée contre elle, vous pouvez utiliser une action bonus pour lancer une attaque d'arme de mêlée supplémentaire contre elle.",
              "<strong>Loup.</strong> Lorsque vous êtes enragé, vous pouvez utiliser une action bonus pendant votre tour pour mettre à terre une créature de taille Grande ou Plus petite lorsque vous la frappez avec une attaque d'arme de mêlée.",
            ],
          },
        ],
      },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "The Path of the Totem Warrior is a spiritual journey, as the barbarian accepts a spirit animal as guide, protector, and inspiration. In battle, your totem spirit fills you with supernatural might, adding magical fuel to your barbarian rage.",
          "Most barbarian tribes consider a totem animal to be kin to a particular clan. In such cases, it is unusual for an individual to have more than one totem animal spirit, though exceptions exist.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "La Voie du Guerrier Totem est un voyage spirituel, où le barbare accepte un animal totem comme guide, protecteur et source d'inspiration. Au combat, votre esprit totem vous emplit d'une puissance surnaturelle, ajoutant une énergie magique à votre rage barbare.",
          "La plupart des tribus barbares considèrent un animal totem comme apparenté à un clan particulier. Dans ce cas, il est rare qu'un individu possède plus d'un esprit animal totem, bien qu'il existe des exceptions.",
        ],
      },
    ],
  },
};
