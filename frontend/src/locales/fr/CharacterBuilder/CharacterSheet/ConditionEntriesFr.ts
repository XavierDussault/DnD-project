import ConditionEntries from "@/locales/interfaces/CharacterBuilder/CharacterSheet/ConditionEntries";
import { createUnorderedListDescription } from "~dtos/utils/descriptionsUtils";

export const ConditionEntriesFr: ConditionEntries = {
  Blinded: {
    conditionEffects: createUnorderedListDescription([
      "Une créature aveuglée ne peut pas voir et échoue automatiquement à tout test d'aptitude qui nécessite la vue.",
      "Les jets d'attaque contre la créature ont un avantage, et les jets d'attaque de la créature ont un désavantage.",
    ]),
  },
  Charmed: {
    conditionEffects: createUnorderedListDescription([
      "Une créature charmée ne peut pas attaquer le charmeur ni le cibler avec des capacités nuisibles ou des effets magiques.",
      "Le charmeur a un avantage sur tout test d'aptitude pour interagir socialement avec la créature.",
    ]),
  },
  Deafened: {
    conditionEffects: createUnorderedListDescription([
      "Une créature sourde ne peut pas entendre et échoue automatiquement à tout test d'aptitude qui nécessite l'ouïe.",
    ]),
  },
  Frightened: {
    conditionEffects: createUnorderedListDescription([
      "Une créature terrorisée a un désavantage sur les tests d'aptitude et les jets d'attaque tant que la source de sa peur est dans son champ de vision.",
      "La créature ne peut pas se déplacer volontairement plus près de la source de sa peur.",
    ]),
  },
  Grappled: {
    conditionEffects: createUnorderedListDescription([
      "Une créature agrippée a sa vitesse qui devient 0, et elle ne peut pas bénéficier de aucun bonus à sa vitesse.",
      "La condition se termine si l'agrippeur est neutralisé (voir la condition).",
      "La condition se termine également si un effet retire la créature agrippée de la portée de l'agrippeur ou de l'effet d'agression, comme lorsque une créature est jetée loin par le sort Vague tonnante.",
    ]),
  },
  Incapacitated: {
    conditionEffects: createUnorderedListDescription([
      "Une créature neutralisée ne peut pas prendre d'actions ou de réactions.",
    ]),
  },
  Invisible: {
    conditionEffects: createUnorderedListDescription([
      "Une créature invisible est impossible à voir sans l'aide d'une magie ou d'un sens spécial. Pour l'objectif de se cacher, la créature est fortement obscurcie. La localisation de la créature peut être détectée par tout bruit qu'elle fait ou par toute trace qu'elle laisse.",
      "Les jets d'attaque contre la créature ont un désavantage, et les jets d'attaque de la créature ont un avantage.",
    ]),
  },
  Paralyzed: {
    conditionEffects: createUnorderedListDescription([
      "Une créature paralysée est neutralisée (voir la condition) et ne peut pas bouger ni parler.",
      "La créature échoue automatiquement aux jets de sauvegarde de Force et de Dextérité. Les jets d'attaque contre la créature ont un avantage.",
      "Toute attaque qui touche la créature est un coup critique si l'attaquant se trouve à moins de 5 pieds de la créature.",
    ]),
  },
  Petrified: {
    conditionEffects: createUnorderedListDescription([
      "Une créature pétrifiée est transformée, ainsi que tout objet non magique qu'elle porte ou transporte, en une substance inanimée solide (généralement de la pierre). Son poids augmente d'un facteur de dix, et elle cesse de vieillir.",
      "La créature est neutralisée (voir la condition), ne peut pas bouger ni parler, et est consciente de ses environs.",
      "Les jets d'attaque contre la créature ont un avantage.",
      "La créature échoue automatiquement aux jets de sauvegarde de Force et de Dextérité.",
      "La créature a une résistance à tous les dégâts.",
      "La créature est immunisée contre le poison et les maladies, bien que le poison ou la maladie déjà présent dans son système soit suspendu, et non neutaliser.",
    ]),
  },
  Poisoned: {
    conditionEffects: createUnorderedListDescription([
      "Une créature empoisonnée a un désavantage sur les jets d'attaque et les tests d'aptitude.",
    ]),
  },
  Prone: {
    conditionEffects: createUnorderedListDescription([
      "Une créature à terre ne peut se déplacer qu'en rampant, à moins qu'elle ne se lève et termine ainsi la condition.",
      "La créature a un désavantage sur les jets d'attaque.",
      "Un jet d'attaque contre la créature a un avantage si l'attaquant est à moins de 5 pieds de la créature. Sinon, le jet d'attaque a un désavantage.",
    ]),
  },
  Restrained: {
    conditionEffects: createUnorderedListDescription([
      "Une créature restreinte a une vitesse de 0, et ne peut pas bénéficier de aucun bonus à sa vitesse.",
      "Les jets d'attaque contre la créature ont un avantage, et les jets d'attaque de la créature ont un désavantage.",
      "La créature a un désavantage sur les jets de sauvegarde de Dextérité.",
    ]),
  },
  Stunned: {
    conditionEffects: createUnorderedListDescription([
      "Une créature étourdie est neutralisée (voir la condition), ne peut pas bouger, et ne peut parler que balbutiant.",
      "La créature échoue automatiquement aux jets de sauvegarde de Force et de Dextérité.",
      "Les jets d'attaque contre la créature ont un avantage.",
    ]),
  },
  Unconscious: {
    conditionEffects: createUnorderedListDescription([
      "Une créature inconsciente est neutralisée (voir la condition), ne peut pas bouger ni parler, et est consciente de ses environs.",
      "La créature lâche tout ce qu'elle porte et tombe à terre.",
      "La créature échoue automatiquement aux jets de sauvegarde de Force et de Dextérité.",
      "Les jets d'attaque contre la créature ont un avantage.",
      "Toute attaque qui touche la créature est un coup critique si l'attaquant se trouve à moins de 5 pieds de la créature.",
    ]),
  },
};
