import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { ALL_SPELLS } from "~dtos/constants/spells/spell";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
import { DamageType } from "~dtos/enums/damage-type";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";
import {
  filterPreciseLevelsSpells,
  filterSpellClass,
} from "~dtos/utils/spellsUtils";

const circleSpellsDescriptionEn = {
  paragraphs: [
    {
      content: [
        "Your mystical connection to the land infuses you with the ability to cast certain spells. At 3rd, 5th, 7th, and 9th level you gain access to circle spells connected to the land where you became a druid. Choose that land – arctic, coast, desert, forest, grassland, mountain, swamp, or Underdark – and consult the associated list of spells.",
        "Once you gain access to a circle spell, you always have it prepared, and it doesn't count against the number of spells you can prepare each day. If you gain access to a spell that doesn't appear on the druid spell list, the spell is nonetheless a druid spell for you.",
      ],
    },
    {
      title: "Artic",
      content: [
        createDescriptionTable(
          ["Druid Level", "Circle Spells"],
          [
            ["3rd", "Hold Person, Spike Growth"],
            ["5th", "Sleet Storm, Slow"],
            ["7th", "Freedom of Movement, Ice Storm"],
            ["9th", "Commune with Nature, Cone of Cold"],
          ],
        ),
      ],
    },
    {
      title: "Coast",
      content: [
        createDescriptionTable(
          ["Druid Level", "Circle Spells"],
          [
            ["3rd", "Mirror Image, Misty Step"],
            ["5th", "Water Breathing, Water Walk"],
            ["7th", "Control Water, Freedom of Movement"],
            ["9th", "Conjure Elemental, Scrying"],
          ],
        ),
      ],
    },
    {
      title: "Desert",
      content: [
        createDescriptionTable(
          ["Druid Level", "Circle Spells"],
          [
            ["3rd", "Blur, Silence"],
            ["5th", "Create Food and Water, Protection from Energy"],
            ["7th", "Blight, Hallucinatory Terrain"],
            ["9th", "Insect Plague, Wall of Stone"],
          ],
        ),
      ],
    },
    {
      title: "Forest",
      content: [
        createDescriptionTable(
          ["Druid Level", "Circle Spells"],
          [
            ["3rd", "Barkskin, Spider Climb"],
            ["5th", "Call Lightning, Plant Growth"],
            ["7th", "Divination, Freedom of Movement"],
            ["9th", "Commune with Nature, Tree Stride"],
          ],
        ),
      ],
    },
    {
      title: "Grassland",
      content: [
        createDescriptionTable(
          ["Druid Level", "Circle Spells"],
          [
            ["3rd", "Invisibility, Pass Without Trace"],
            ["5th", "Daylight, Haste"],
            ["7th", "Divination, Freedom of Movement"],
            ["9th", "Dream, Insect Plague"],
          ],
        ),
      ],
    },
    {
      title: "Mountain",
      content: [
        createDescriptionTable(
          ["Druid Level", "Circle Spells"],
          [
            ["3rd", "Spider Climb, Spike Growth"],
            ["5th", "Lightning Bolt, Meld into Stone"],
            ["7th", "Freedom of Movement, Locate Creature"],
            ["9th", "Passwall, Wall of Stone"],
          ],
        ),
      ],
    },
    {
      title: "Swamp",
      content: [
        createDescriptionTable(
          ["Druid Level", "Circle Spells"],
          [
            ["3rd", "Darkness, Melf's Acid Arrow"],
            ["5th", "Water Walk, Stinking Cloud"],
            ["7th", "Stone Shape, Stoneskin"],
            ["9th", "Insect Plague, Scrying"],
          ],
        ),
      ],
    },
    {
      title: "Underdark",
      content: [
        createDescriptionTable(
          ["Druid Level", "Circle Spells"],
          [
            ["3rd", "Spider Climb, Web"],
            ["5th", "Gaseous Form, Stinking Cloud"],
            ["7th", "Greater Invisibility, Stone Shape"],
            ["9th", "Cloudkill, Insect Plague"],
          ],
        ),
      ],
    },
  ],
};
const circleSpellsDescriptionFr = {
  paragraphs: [
    {
      content: [
        "Votre lien mystique avec la terre vous confère la capacité de lancer certains sorts. Aux niveaux 3, 5, 7 et 9, vous accédez à des sorts de cercle liés à la terre où vous êtes devenu druide. Choisissez cette terre – Arctique, Côte, Désert, Forêt, Prairie, Montagne, Marais ou Outreterre – et consultez la liste des sorts associés.",
        "Une fois que vous avez accès à un sort de cercle, vous l'avez toujours préparé et il n'est pas décompté du nombre de sorts que vous pouvez préparer chaque jour. Si vous avez accès à un sort qui n'apparaît pas dans la liste des sorts de druide, ce sort reste un sort de druide pour vous.",
      ],
    },
    {
      title: "Arctique",
      content: [
        createDescriptionTable(
          ["Niveau Druide", "Sorts de cercle"],
          [
            ["3", "Immobiliser un humanoïde, Croissance d'épines"],
            ["5", "Tempête de neige, Lenteur"],
            ["7", "Liberté de mouvement, Tempête de grêle"],
            ["9", "Communion avec la nature, Cône de froid"],
          ],
        ),
      ],
    },
    {
      title: "Désert",
      content: [
        createDescriptionTable(
          ["Druid Level", "Circle Spells"],
          [
            ["3", "Flou, Silence"],
            [
              "5",
              "Création de nourriture et d'eau, Protection contre l'énergie",
            ],
            ["7", "Flétrissement, Terrain hallucinatoire"],
            ["9", "Fléau d'insectes, Mur de pierre"],
          ],
        ),
      ],
    },
    {
      title: "Forêt",
      content: [
        createDescriptionTable(
          ["Niveau Druide", "Sorts de cercle"],
          [
            ["3", "Peau d'écorce, Pattes d'araignée"],
            ["5", "Appel de la foudre, Croissance végétale"],
            ["7", "Divination, Liberté de mouvement"],
            ["9", "Communion avec la nature, Passage par les arbres"],
          ],
        ),
      ],
    },
    {
      title: "Littoral",
      content: [
        createDescriptionTable(
          ["Niveau Druide", "Sorts de cercle"],
          [
            ["3", "Image miroir, Pas brumeux"],
            ["5", "Respiration aquatique, Marche sur l'eau"],
            ["7", "Contrôle de l'eau, Liberté de mouvement"],
            ["9", "Invoquer un élémentaire, Scrutation"],
          ],
        ),
      ],
    },
    {
      title: "Marais",
      content: [
        createDescriptionTable(
          ["Niveau Druide", "Sorts de cercle"],
          [
            ["3", "Ténèbres, Flèche acide de Melf"],
            ["5", "Marche sur l'eau, Nuage puant"],
            ["7", "Façonner la pierre, Peau de pierre"],
            ["9", "Fléau d'insectes, Scrutation"],
          ],
        ),
      ],
    },
    {
      title: "Montagne",
      content: [
        createDescriptionTable(
          ["Niveau Druide", "Sorts de cercle"],
          [
            ["3", "Pattes d'araignée, Croissance d'épines"],
            ["5", "Éclair, Fusion dans la pierre"],
            ["7", "Liberté de mouvement, Localiser une créature"],
            ["9", "Passe-muraille, Mur de pierre"],
          ],
        ),
      ],
    },
    {
      title: "Outreterre",
      content: [
        createDescriptionTable(
          ["Niveau Druide", "Sorts de cercle"],
          [
            ["3", "Pattes d'araignée, Toile d'araignée"],
            ["5", "Forme gazeuse, Nuage puant"],
            ["7", "Invisibilité supérieure, Façonner la pierre"],
            ["9", "Nuage mortel, Fléau d'insectes"],
          ],
        ),
      ],
    },
    {
      title: "Plaine",
      content: [
        createDescriptionTable(
          ["Niveau Druide", "Sorts de cercle"],
          [
            ["3", "Invisibilité, Passage sans trace"],
            ["5", "Lumière du jour, Hâte"],
            ["7", "Divination, Liberté de mouvement"],
            ["9", "Rêve, Fléau d'insectes"],
          ],
        ),
      ],
    },
  ],
};

export function createCircleOfTheLandSubclass(
  subClassName: SubClassName,
  spellsUpgrades: {
    level: number;
    action: "expend" | "learn" | "prepare";
    spells: SpellName[];
  }[],
): SubClass {
  return {
    spellsUpgrades,
    name: subClassName,
    source: Source.PLAYER_HANDBOOK,
    edition: 2014,
    damageImmunity: [{ level: 10, types: [{ type: DamageType.POISON }] }],
    features: [
      {
        name: SubClassFeatureName.BONUS_CANTRIP,
        levels: [2],
        options: [
          {
            isInfinite: false,
            section: "classSelection",
            type: "spell",
            options: ALL_SPELLS.filter(
              (spell) =>
                filterPreciseLevelsSpells(spell, [0]) &&
                filterSpellClass(spell, ClassName.DRUID),
            ).map((spell) => ({
              text: spell.name,
              value: spell.name,
              className: ClassName.DRUID,
              descriptionEn: spell.descriptionEn,
              descriptionFr: spell.descriptionFr,
            })),
            upgrades: { level: 0, times: 1 },
          },
        ],
        descriptionEn: {
          paragraphs: [
            {
              content: [
                "When you choose this circle at 2nd level, you learn one additional druid cantrip of your choice. This cantrip doesn’t count against the number of druid cantrips you know.",
              ],
            },
          ],
        },
        descriptionFr: {
          paragraphs: [
            {
              content: [
                "Lorsque vous choisissez ce cercle au niveau 2, vous apprenez un tour de magie de druide supplémentaire de votre choix. Ce tour ne compte pas dans le nombre de tours de magie de druide que vous connaissez.",
              ],
            },
          ],
        },
      },
      {
        name: SubClassFeatureName.NATURAL_RECOVERY,
        levels: [2],
        actionGrants: [
          {
            kind: "action",
            nameEn: "Natural Recovery",
            nameFr: "Récupération naturelle",
            actionTime: TimeUnit.SPECIAL,
            shortDescriptionEn:
              "You can regain some of your magical energy by sitting in meditation and communing with nature. During a short rest, you choose expended spell slots to recover. The spell slots can have a combined level that is equal to or less than half your druid level (rounded up), and none of the slots can be 6th level or higher. You can't use this feature again until you finish a long rest.",
            shortDescriptionFr:
              "Vous pouvez récupérer une partie de votre énergie magique en méditant et en communion avec la nature. Lors d'un court repos, vous choisissez les emplacements de sorts dépensés à récupérer. Le niveau combiné des emplacements de sorts peut être inférieur ou égal à la moitié de votre niveau de druide (arrondi au supérieur), et aucun emplacement ne peut être de niveau 6 ou supérieur. Vous ne pouvez pas réutiliser cette capacité avant d'avoir terminé un long repos.",
            isGranted: true,
          },
        ],
        uses: {
          amount: 1,
          recharge: SlotRecharge.LONG_REST,
          rechargeAmount: "all",
        },
        descriptionEn: {
          paragraphs: [
            {
              content: [
                "Starting at 2nd level, you can regain some of your magical energy by sitting in meditation and communing with nature. During a short rest, you choose expended spell slots to recover. The spell slots can have a combined level that is equal to or less than half your druid level (rounded up), and none of the slots can be 6th level or higher. You can't use this feature again until you finish a long rest.",
                "For example, when you are a 4th-level druid, you can recover up to two levels worth of spell slots. You can recover either a 2nd-level slot or two 1st-level slots.",
              ],
            },
          ],
        },
        descriptionFr: {
          paragraphs: [
            {
              content: [
                "À partir du niveau 2, vous pouvez récupérer une partie de votre énergie magique en méditant et en communion avec la nature. Lors d'un court repos, vous choisissez les emplacements de sorts dépensés à récupérer. Le niveau combiné des emplacements de sorts peut être inférieur ou égal à la moitié de votre niveau de druide (arrondi au supérieur), et aucun emplacement ne peut être de niveau 6 ou supérieur. Vous ne pouvez pas réutiliser cette capacité avant d'avoir terminé un long repos.",
                "Par exemple, un druide de niveau 4 peut récupérer jusqu'à deux niveaux d'emplacements de sorts. Vous pouvez récupérer soit un emplacement de niveau 2, soit deux emplacements de niveau 1.",
              ],
            },
          ],
        },
      },
      {
        name: SubClassFeatureName.CIRCLE_SPELLS,
        levels: [3],
        descriptionEn: circleSpellsDescriptionEn,
        descriptionFr: circleSpellsDescriptionFr,
      },
      {
        name: ClassFeatureName.LAND_STRIDE,
        levels: [6],
        descriptionEn: {
          paragraphs: [
            {
              content: [
                "Starting at 6th level, moving through nonmagical difficult terrain costs you no extra movement. You can also pass through nonmagical plants without being slowed by them and without taking damage from them if they have thorns, spines, or a similar hazard.",
                "In addition, you have advantage on saving throws against plants that are magically created or manipulated to impede movement, such as those created by the Entangle spell.",
              ],
            },
          ],
        },
        descriptionFr: {
          paragraphs: [
            {
              content: [
                "À partir du niveau 6, traverser un terrain difficile non magique ne vous coûte aucun déplacement supplémentaire. Vous pouvez également traverser des plantes non magiques sans être ralenti et sans subir de dégâts si elles sont épineuses, piquantes ou présentent un danger similaire.",
                "De plus, vous bénéficiez d'un avantage aux jets de sauvegarde contre les plantes créées ou manipulées par magie pour entraver le mouvement, comme celles créées par le sort Enchevêtrement.",
              ],
            },
          ],
        },
      },
      {
        name: SubClassFeatureName.NATURES_WARD,
        levels: [10],
        diseaseImmunity: true,
        descriptionEn: {
          paragraphs: [
            {
              content: [
                "When you reach 10th level, you can't be charmed or frightened by elementals or fey, and you are immune to poison and disease.",
              ],
            },
          ],
        },
        descriptionFr: {
          paragraphs: [
            {
              content: [
                "Lorsque vous atteignez le niveau 10, vous ne pouvez pas être charmé ou effrayé par les élémentaires ou les fées, et vous êtes immunisé contre le poison et les maladies.",
              ],
            },
          ],
        },
      },
      {
        name: SubClassFeatureName.NATURES_SANCTUARY,
        levels: [14],
        descriptionEn: {
          paragraphs: [
            {
              content: [
                "When you reach 14th level, creatures of the natural world sense your connection to nature and become hesitant to attack you. When a beast or plant creature attacks you, that creature must make a Wisdom saving throw against your druid spell save DC. On a failed save, the creature must choose a different target, or the attack automatically misses. On a successful save, the creature is immune to this effect for 24 hours.",
                "The creature is aware of this effect before it makes its attack against you.",
              ],
            },
          ],
        },
        descriptionFr: {
          paragraphs: [
            {
              content: [
                "Lorsque vous atteignez le niveau 14, les créatures du monde naturel perçoivent votre lien avec la nature et hésitent à vous attaquer. Lorsqu'une créature animale ou végétale vous attaque, elle doit effectuer un jet de sauvegarde de Sagesse contre le DC de sauvegarde de votre sort de druide. En cas d'échec, elle doit choisir une autre cible, sinon l'attaque échoue automatiquement. En cas de réussite, elle est immunisée contre cet effet pendant 24 heures.",
                "La créature est consciente de cet effet avant de lancer son attaque contre vous.",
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
            "The Circle of the Land is made up of mystics and sages who safeguard ancient knowledge and rites through a vast oral tradition. These druids meet within sacred circles of trees or standing stones to whisper primal secrets in Druidic. The circle's wisest members preside as the chief priests of communities that hold to the Old Faith and serve as advisors to the rulers of those folk. As a member of this circle, your magic is influenced by the land where you were initiated into the circle's mysterious rites.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Le Cercle de la Terre est composé de mystiques et de sages qui préservent un savoir et des rites ancestraux grâce à une vaste tradition orale. Ces druides se réunissent dans des cercles sacrés d'arbres ou de menhirs pour murmurer des secrets primordiaux en druidisme. Les membres les plus sages du cercle président en tant que grands prêtres des communautés attachées à l'Ancienne Foi et servent de conseillers aux dirigeants de ces peuples. En tant que membre de ce cercle, votre magie est influencée par la terre où vous avez été initié aux mystérieux rites du cercle.",
          ],
        },
      ],
    },
  };
}
