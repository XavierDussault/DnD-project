import { SubClass } from "~dtos/constants/classes/character-class";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";

export const KNOWLEDGE: SubClass = {
  name: SubClassName.KNOWLEDGE_DOMAIN,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  spellsUpgrades: [
    {
      level: 1,
      action: "learn",
      spells: [SpellName.COMMAND, SpellName.IDENTIFY],
    },
    {
      level: 3,
      action: "learn",
      spells: [SpellName.AUGURY, SpellName.SUGGESTION],
    },
    {
      level: 5,
      action: "learn",
      spells: [SpellName.NONDETECTION, SpellName.SPEAK_WITH_DEAD],
    },
    {
      level: 7,
      action: "learn",
      spells: [SpellName.ARCANE_EYE, SpellName.CONFUSION],
    },
    {
      level: 9,
      action: "learn",
      spells: [SpellName.LEGEND_LORE, SpellName.SCRYING],
    },
  ],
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
          "The gods of knowledge – including Oghma, Boccob, Gilean, Aureon, and Thoth – value learning and understanding above all. Some teach that knowledge is to be gathered and shared in libraries and universities, or promote the practical knowledge of craft and invention. Some deities hoard knowledge and keep its secrets to themselves. And some promise their followers that they will gain tremendous power if they unlock the secrets of the multiverse. Followers of these gods study esoteric lore, collect old tomes, delve into the secret places of the earth, and learn all they can. Some gods of knowledge promote the practical knowledge of craft and invention, including smith deities like Gond, Reorx, Onatar, Moradin, Hephaestus, and Goibhniu.",
          "In Amonkhet, knowledge is the second virtue of society. Kefnet’s task is to pass on this teaching of the God-Pharaoh and elucidate its meaning. He teaches that the afterlife will be inhabited only by those who have proved by their wits that they are worthy of dwelling in the glorious presence of the God-Pharaoh. He trains acolytes and initiates to push their limits and challenge their mental capacity with spells of ever-greater power.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les dieux du savoir, dont Oghma, Boccob, Gilean, Aureon et Thot, valorisent l'apprentissage et la compréhension par-dessus tout. Certains enseignent que le savoir doit être collecté et partagé dans les bibliothèques et les universités, ou promeuvent la connaissance pratique de l'artisanat et de l'invention. Certaines divinités amassent le savoir et gardent ses secrets pour elles-mêmes. D'autres promettent à leurs fidèles un pouvoir immense s'ils parviennent à percer les secrets du multivers. Les fidèles de ces dieux étudient les traditions ésotériques, collectionnent les vieux livres, explorent les recoins secrets de la terre et apprennent tout ce qu'ils peuvent. Certains dieux du savoir promeuvent la connaissance pratique de l'artisanat et de l'invention, notamment les divinités forgeronnes comme Gond, Reorx, Onatar, Moradin, Héphaïstos et Goibhniu.",
          "À Amonkhet, la connaissance est la deuxième vertu de la société. La tâche de Kefnet est de transmettre cet enseignement du Dieu-Pharaon et d'en éclairer le sens. Il enseigne que l'au-delà ne sera habité que par ceux qui auront prouvé par leur intelligence qu'ils sont dignes de résider en la présence glorieuse du Dieu-Pharaon. Il forme acolytes et initiés à repousser leurs limites et à mettre à l'épreuve leurs capacités mentales grâce à des sorts d'une puissance toujours plus grande.",
        ],
      },
    ],
  },
};
