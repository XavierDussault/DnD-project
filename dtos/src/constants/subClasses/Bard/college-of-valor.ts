import { ArmorType } from "~dtos/enums/armor-type";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { WeaponCategory } from "~dtos/enums/equipment/weapon-classification";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";

export const VALOR: SubClass = {
  name: SubClassName.COLLEGE_OF_VALOR,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  proficienciesUpgrades: {
    armor: [ArmorType.MEDIUM, ArmorType.SHIELDS],
    weapons: [WeaponCategory.MARTIAL],
  },
  features: [
    {
      name: SubClassFeatureName.BONUS_PROFICIENCIES,
      levels: [3],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "When you join the College of Valor at 3rd level, you gain proficiency with medium armor, shields, and martial weapons.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Lorsque vous rejoignez le Collège de la vaillance au niveau 3, vous maîtrisez les armures moyennes, les boucliers et les armes martiales.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.COMBAT_INSPIRATION,
      levels: [3],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Also at 3rd level, you learn to inspire others in battle. A creature that has a Bardic Inspiration die from you can roll that die and add the number rolled to a weapon damage roll it just made. Alternatively, when an attack roll is made against the creature, it can use its reaction to roll the Bardic Inspiration die and add the number rolled to its AC against that attack, after seeing the roll but before knowing whether it hits or misses.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 3, vous apprenez également à inspirer les autres au combat. Une créature possédant un dé d'Inspiration bardique de votre part peut lancer ce dé et ajouter le résultat obtenu à un jet de dégâts d'arme qu'elle vient d'effectuer. Alternativement, lorsqu'elle effectue un jet d'attaque contre elle, elle peut utiliser sa réaction pour lancer le dé d'Inspiration bardique et ajouter le résultat obtenu à sa CA contre cette attaque, après avoir vu le jet, mais avant de savoir si elle touche ou rate.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.EXTRA_ATTACK,
      levels: [6],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 6th level, you can attack twice, instead of once, whenever you take the Attack action on your turn.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 6, vous pouvez attaquer deux fois, au lieu d'une, à chaque fois que vous effectuez l'action Attaquer pendant votre tour.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.BATTLE_MAGIC,
      levels: [14],
      actionGrants: [
        {
          kind: "action",
          actionTime: TimeUnit.BONUS_ACTION,
          nameEn: "Battle Magic",
          nameFr: "Magie guerrière",
          shortDescriptionEn:
            "At 14th level, you have mastered the art of weaving spellcasting and weapon use into a single harmonious act. When you use your action to cast a bard spell, you can make one weapon attack as a bonus action.",
          shortDescriptionFr:
            "Au niveau 14, vous maîtrisez l'art d'allier sorts et armes en un seul acte harmonieux. Lorsque vous utilisez votre action pour lancer un sort de barde, vous pouvez effectuer une attaque d'arme par action bonus.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 14th level, you have mastered the art of weaving spellcasting and weapon use into a single harmonious act. When you use your action to cast a bard spell, you can make one weapon attack as a bonus action.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 14, vous maîtrisez l'art d'allier sorts et armes en un seul acte harmonieux. Lorsque vous utilisez votre action pour lancer un sort de barde, vous pouvez effectuer une attaque d'arme par action bonus.",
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
          "Bards of the College of Valor are daring skalds whose tales keep alive the memory of the great heroes of the past, and thereby inspire a new generation of heroes. These bards gather in mead halls or around great bonfires to sing the deeds of the mighty, both past and present. They travel the land to witness great events firsthand and to ensure that the memory of those events doesn't pass from the world. With their songs, they inspire others to reach the same heights of accomplishment as the heroes of old.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les bardes du Collège de la vaillance sont des scaldes audacieux dont les récits perpétuent la mémoire des grands héros du passé et inspirent ainsi une nouvelle génération de héros. Ces bardes se réunissent dans des salles à hydromel ou autour de grands feux de joie pour chanter les exploits des puissants, passés et présents. Ils parcourent le pays pour assister aux grands événements et veiller à ce que leur mémoire ne disparaisse pas du monde. Par leurs chants, ils inspirent d'autres à atteindre les mêmes sommets que les héros d'antan.",
        ],
      },
    ],
  },
};
