import { DRACONIC_ANCESTRIES } from "~dtos/enums/draconic-ancestry/draconicAncestry";
import { DRACONIC } from "~dtos/enums/languages/languages";
import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { Source } from "~dtos/enums/source";
import { SpeedType } from "~dtos/enums/speed-type";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";

export const DRACONIC_BLOODLINE: SubClass = {
  name: SubClassName.DRACONIC_BLOODLINE,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  proficienciesUpgrades: { languages: [DRACONIC] },
  features: [
    {
      name: SubClassFeatureName.DRAGON_ANCESTOR,
      levels: [1],
      options: [
        {
          isInfinite: false,
          section: "classSelection",
          type: "dragonColor",
          options: DRACONIC_ANCESTRIES.map((ancestry) => ({
            text: ancestry.color,
            value: ancestry.color,
          })),
          upgrades: { times: 1 },
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 1st level, you choose one type of dragon as your ancestor. The damage type associated with each dragon is used by features you gain later.",
              createDescriptionTable(
                ["Dragon Color", "Damage Type"],
                [
                  ["Black", "Acid"],
                  ["Blue", "Lightning"],
                  ["Brass", "Fire"],
                  ["Bronze", "Lightning"],
                  ["Copper", " Acid"],
                  ["Gold", "Fire"],
                  ["Green", "Poison"],
                  ["Red", "Fire"],
                  ["Silver", "Cold"],
                  ["White", "Cold"],
                ],
              ),
              "You can speak, read, and write Draconic. Additionally, whenever you make a Charisma check when interacting with dragons, your proficiency bonus is doubled if it applies to the check.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 1, vous choisissez un type de dragon comme ancêtre. Le type de dégâts associé à chaque dragon est utilisé par les aptitudes que vous acquerrez ultérieurement.",
              createDescriptionTable(
                ["Dragon Color", "Damage Type"],
                [
                  ["Argent", "Froid"],
                  ["Blanc", "Froid"],
                  ["Bleu", "Foudre"],
                  ["Bronze", "Foudre"],
                  ["Cuivre", " Acide"],
                  ["Laiton", "Feu"],
                  ["Noir", "Acide"],
                  ["Or", "Feu"],
                  ["Rouge", "Fire"],
                  ["Vert", "Poison"],
                ],
              ),
              "Vous pouvez parler, lire et écrire le draconique. De plus, chaque fois que vous effectuez un test de Charisme en interagissant avec des dragons, votre bonus de maîtrise est doublé s'il s'applique à ce test.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.DRACONIC_RESILIENCE,
      levels: [1],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "As magic flows through your body, it causes physical traits of your dragon ancestors to emerge. At 1st level, your hit point maximum increases by 1 and increases by 1 again whenever you gain a level in this class.",
              "Additionally, parts of your skin are covered by a thin sheen of dragon-like scales. When you aren't wearing armor, your AC equals 13 + your Dexterity modifier.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "La magie qui traverse votre corps fait émerger les traits physiques de vos ancêtres dragons. Au niveau 1, votre maximum de points de vie augmente de 1, puis de 1 à chaque fois que vous gagnez un niveau dans cette classe.",
              "De plus, certaines parties de votre peau sont recouvertes d'une fine couche d'écailles semblables à celles d'un dragon. Lorsque vous ne portez pas d'armure, votre CA est égale à 13 + votre modificateur de Dextérité.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.ELEMENTAL_AFFINITY,
      levels: [6],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Elemental Affinity",
          nameFr: "Affinité élémentaire",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "Starting at 6th level, when you cast a spell that deals damage of the type associated with your draconic ancestry, add your Charisma modifier to one damage roll of that spell. At the same time, you can spend 1 sorcery point to gain resistance to that damage type for 1 hour.",
          shortDescriptionFr:
            "À partir du niveau 6, lorsque vous lancez un sort infligeant des dégâts du type associé à votre ascendance draconique, ajoutez votre modificateur de Charisme à un jet de dégâts de ce sort. Vous pouvez également dépenser 1 point de sorcellerie pour gagner une résistance à ce type de dégâts pendant 1 heure.",
          isGranted: true,
          sharedResourceId: SharedResourceId.SORCERER_SORCERY_POINTS,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 6th level, when you cast a spell that deals damage of the type associated with your draconic ancestry, add your Charisma modifier to one damage roll of that spell. At the same time, you can spend 1 sorcery point to gain resistance to that damage type for 1 hour.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 6, lorsque vous lancez un sort infligeant des dégâts du type associé à votre ascendance draconique, ajoutez votre modificateur de Charisme à un jet de dégâts de ce sort. Vous pouvez également dépenser 1 point de sorcellerie pour gagner une résistance à ce type de dégâts pendant 1 heure.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.DRAGON_WINGS,
      levels: [14],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Dragon Wings",
          nameFr: "Ailes de dragon",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "Starting at 14th level, you can sprout a pair of dragon wings from your back, gaining a flying speed equal to your current speed. You can create these wings as a bonus action on your turn. They last until you dismiss them as a bonus action on your turn.",
          shortDescriptionFr:
            "À partir du niveau 14, vous pouvez faire pousser une paire d'ailes de dragon dans votre dos, gagnant ainsi une vitesse de vol égale à votre vitesse actuelle. Vous pouvez créer ces ailes comme action bonus à votre tour. Elles restent en place jusqu'à ce que vous les éliminiez comme action bonus à votre tour.",
          isGranted: true,
        },
      ],
      mirrorWalkSpeed: SpeedType.FLYING,
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 14th level, you gain the ability to sprout a pair of dragon wings from your back, gaining a flying speed equal to your current speed. You can create these wings as a bonus action on your turn. They last until you dismiss them as a bonus action on your turn.",
              "You can't manifest your wings while wearing armor unless the armor is made to accommodate them, and clothing not made to accommodate your wings might be destroyed when you manifest them.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 14, vous obtenez la capacité de faire pousser une paire d'ailes de dragon dans votre dos, gagnant ainsi une vitesse de vol égale à votre vitesse actuelle. Vous pouvez créer ces ailes comme action bonus à votre tour. Elles restent en place jusqu'à ce que vous les éliminiez comme action bonus à votre tour.",
              "Vous ne pouvez pas manifester vos ailes lorsque vous portez une armure, à moins que l'armure ne soit conçue pour les accueillir, et les vêtements qui ne sont pas conçus pour accueillir vos ailes pourraient être détruits lorsque vous les manifestez.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.DRACONIC_PRESENCE,
      levels: [18],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Draconic Presence",
          nameFr: "Présence draconique",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "Beginning at 18th level, you can channel the dread presence of your dragon ancestor, causing those around you to become awestruck or frightened. As an action, you can spend 5 sorcery points to draw on this power and exude an aura of awe or fear (your choice) to a distance of 60 feet. For 1 minute or until you lose your concentration (as if you were casting a concentration spell), each hostile creature that starts its turn in this aura must succeed on a Wisdom saving throw or be charmed (if you chose awe) or frightened (if you chose fear) until the aura ends. A creature that succeeds on this saving throw is immune to your aura for 24 hours.",
          shortDescriptionFr:
            "À partir du niveau 18, vous pouvez canaliser la présence terrifiante de votre ancêtre dragon, provoquant la stupeur ou la peur autour de vous. Comme action, vous pouvez dépenser 5 points de sorcellerie pour utiliser ce pouvoir et dégager une aura de crainte ou de peur (au choix) à une distance de 60 pieds. Pendant 1 minute ou jusqu'à ce que vous perdiez votre concentration (comme si vous lanciez un sort de concentration), chaque créature hostile qui commence son tour dans cette aura doit réussir un jet de sauvegarde de Sagesse ou être charmée (si vous avez choisi la crainte) ou effrayée (si vous avez choisi la peur) jusqu'à ce que l'aura disparaisse. Une créature qui réussit ce jet de sauvegarde est immunisée contre votre aura pendant 24 heures.",
          isGranted: true,
          sharedResourceId: SharedResourceId.SORCERER_SORCERY_POINTS,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 18th level, you can channel the dread presence of your dragon ancestor, causing those around you to become awestruck or frightened. As an action, you can spend 5 sorcery points to draw on this power and exude an aura of awe or fear (your choice) to a distance of 60 feet. For 1 minute or until you lose your concentration (as if you were casting a concentration spell), each hostile creature that starts its turn in this aura must succeed on a Wisdom saving throw or be charmed (if you chose awe) or frightened (if you chose fear) until the aura ends. A creature that succeeds on this saving throw is immune to your aura for 24 hours.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 18, vous pouvez canaliser la présence terrifiante de votre ancêtre dragon, provoquant la stupeur ou la peur autour de vous. Comme action, vous pouvez dépenser 5 points de sorcellerie pour utiliser ce pouvoir et dégager une aura de crainte ou de peur (au choix) à une distance de 60 pieds. Pendant 1 minute ou jusqu'à ce que vous perdiez votre concentration (comme si vous lanciez un sort de concentration), chaque créature hostile qui commence son tour dans cette aura doit réussir un jet de sauvegarde de Sagesse ou être charmée (si vous avez choisi la crainte) ou effrayée (si vous avez choisi la peur) jusqu'à ce que l'aura disparaisse. Une créature qui réussit ce jet de sauvegarde est immunisée contre votre aura pendant 24 heures.",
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
          "Your innate magic comes from draconic magic that was mingled with your blood or that of your ancestors. Most often, sorcerers with this origin trace their descent back to a mighty sorcerer of ancient times who made a bargain with a dragon or who might even have claimed a dragon parent. Some of these bloodlines are well established in the world, but most are obscure. Any given sorcerer could be the first of a new bloodline, as a result of a pact or some other exceptional circumstance.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Votre magie innée provient de la magie draconique mêlée à votre sang ou à celui de vos ancêtres. Le plus souvent, les sorciers de cette origine font remonter leur descendance à un puissant sorcier des temps anciens qui a conclu un pacte avec un dragon, ou qui a peut-être même revendiqué un parent dragon. Certaines de ces lignées sont bien établies dans le monde, mais la plupart restent obscures. Un sorcier donné peut être le premier d'une nouvelle lignée, à la suite d'un pacte ou d'une autre circonstance exceptionnelle.",
        ],
      },
    ],
  },
};
