import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { DamageType } from "~dtos/enums/damage-type";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";

export const THE_GREAT_OLD_ONE: SubClass = {
  name: SubClassName.THE_GREAT_OLD_ONE,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  damageResistance: [
    {
      level: 10,
      types: [{ type: DamageType.PSYCHIC }],
    },
  ],
  spellsUpgrades: [
    {
      action: "expend",
      level: 0,
      spells: [
        SpellName.DISSONANT_WHISPERS,
        SpellName.TASHAS_HIDEOUS_LAUGHTER,
        SpellName.DETECT_THOUGHTS,
        SpellName.PHANTASMAL_FORCE,
        SpellName.CLAIRVOYANCE,
        SpellName.SENDING,
        SpellName.DOMINATE_BEAST,
        SpellName.EVARDS_BLACK_TENTACLES,
        SpellName.DOMINATE_PERSON,
        SpellName.TELEKINESIS,
      ],
    },
  ],
  features: [
    {
      name: SubClassFeatureName.AWAKENED_MIND,
      levels: [1],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Awakened Mind",
          nameFr: "Esprit éveillé",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "You can use this feature to communicate telepathically with any creature you can see within 30 feet of you. You don't need to share a language with the creature for it to understand your telepathic utterances, but the creature must be able to understand at least one language.",
          shortDescriptionFr:
            "Vous pouvez utiliser cette capacité pour communiquer par télépathie avec toute créature visible dans un rayon de 30 pieds. Vous n'avez pas besoin de parler la même langue que la créature pour qu'elle comprenne vos paroles télépathiques, mais elle doit en comprendre au moins une.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 1st level, your alien knowledge gives you the ability to touch the minds of other creatures. You can telepathically speak to any creature you can see within 30 feet of you. You don't need to share a language with the creature for it to understand your telepathic utterances, but the creature must be able to understand at least one language.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Dès le niveau 1, vos connaissances extraterrestres vous permettent de toucher l'esprit des autres créatures. Vous pouvez communiquer par télépathie avec toute créature visible dans un rayon de 30 pieds. Vous n'avez pas besoin de parler la même langue que la créature pour qu'elle comprenne vos paroles télépathiques, mais elle doit en comprendre au moins une.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.ENTROPIC_WARD,
      levels: [6],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Entropic Ward",
          nameFr: "Projection entropique",
          actionTime: TimeUnit.REACTION,
          shortDescriptionEn:
            "You can use your reaction to impose disadvantage on an attack roll made against you. If the attack misses, your next attack roll against the creature has advantage if you make it before the end of your next turn.",
          shortDescriptionFr:
            "Vous pouvez utiliser votre réaction pour infliger un désavantage à un jet d'attaque effectué contre vous. Si l'attaque échoue, votre prochain jet d'attaque contre la créature bénéficie d'un avantage si vous le réussissez avant la fin de votre prochain tour.",
          isGranted: true,
        },
      ],
      uses: {
        amount: 1,
        recharge: SlotRecharge.SHORT_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 6th level, you learn to magically ward yourself against attack and to turn an enemy's failed strike into good luck for yourself. When a creature makes an attack roll against you, you can use your reaction to impose disadvantage on that roll. If the attack misses you, your next attack roll against the creature has advantage if you make it before the end of your next turn.",
              "Once you use this feature, you can't use it again until you finish a short or long rest.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 6, vous apprenez à vous protéger magiquement des attaques et à transformer l'échec d'un ennemi en chance. Lorsqu'une créature effectue un jet d'attaque contre vous, vous pouvez utiliser votre réaction pour lui infliger un désavantage. Si l'attaque vous rate, votre prochain jet d'attaque contre la créature bénéficie d'un avantage si vous le réussissez avant la fin de votre prochain tour.",
              "Une fois que vous avez utilisé cette fonctionnalité, vous ne pouvez plus l'utiliser tant que vous n'avez pas terminé un court ou long repos.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.THOUGHT_SHIELD,
      levels: [10],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 10th level, your thoughts can't be read by telepathy or other means unless you allow it. You also have resistance to psychic damage, and whenever a creature deals psychic damage to you, that creature takes the same amount of damage that you do.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 10, vos pensées ne peuvent être lues par télépathie ou autre, sauf autorisation de votre part. Vous bénéficiez également d'une résistance aux dégâts psychiques, et chaque fois qu'une créature vous inflige des dégâts psychiques, elle subit le même nombre de dégâts que vous.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.CREATE_THRALL,
      levels: [14],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Create Thrall",
          nameFr: "Asservissement",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "You can use your action to touch an incapacitated humanoid. That creature is then charmed by you until a Remove Curse spell is cast on it, the charmed condition is removed from it, or you use this feature again. You can communicate telepathically with the charmed creature as long as the two of you are on the same plane of existence.",
          shortDescriptionFr:
            "Vous pouvez utiliser votre action pour toucher un humanoïde neutralisé. Cette créature est alors charmée par vous jusqu'à ce qu'un sort de Lever une malédiction soit lancé sur elle, que l'état de charme soit levé ou que vous utilisiez à nouveau cette capacité. Vous pouvez communiquer par télépathie avec la créature charmée tant que vous êtes tous les deux sur le même plan d'existence.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 14th level, you gain the ability to infect a humanoid's mind with the alien magic of your patron. You can use your action to touch an incapacitated humanoid. That creature is then charmed by you until a Remove Curse spell is cast on it, the charmed condition is removed from it, or you use this feature again.",
              "You can communicate telepathically with the charmed creature as long as the two of you are on the same plane of existence.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 14, vous obtenez la capacité d'infecter l'esprit d'un humanoïde avec la magie extraterrestre de votre protecteur. Vous pouvez utiliser votre action pour toucher un humanoïde neutralisé. Cette créature est alors charmée par vous jusqu'à ce qu'un sort de Lever une malédiction soit lancé sur elle, que l'état de charme soit levé ou que vous utilisiez à nouveau cette capacité.",
              "Vous pouvez communiquer par télépathie avec la créature charmée tant que vous êtes tous les deux sur le même plan d'existence.",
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
          "Your patron is a mysterious entity whose nature is utterly foreign to the fabric of reality. It might come from the Far Realm, the space beyond reality, or it could be one of the elder gods known only in legends. Its motives are incomprehensible to mortals, and its knowledge so immense and ancient that even the greatest libraries pale in comparison to the vast secrets it holds. The Great Old One might be unaware of your existence or entirely indifferent to you, but the secrets you have learned allow you to draw your magic from it.",
          "Entities of this type include Ghaunadar, called That Which Lurks; Tharizdun, the Chained God; Dendar, the Night Serpent; Zargon, the Returner; Great Cthulhu; and other unfathomable beings.",
        ],
      },
      {
        title: "Expanded Spell List",
        content: [
          "The Great Old One lets you choose from an expanded list of spells when you learn a warlock spell. The following spells are added to the warlock spell list for you.",
          createDescriptionTable(
            ["Spell Level", "Spells"],
            [
              ["1st", "Dissonant Whispers, Tasha's Hideous Laughter"],
              ["2nd", "Detect Thoughts, Phantasmal Force"],
              ["3rd", "Clairvoyance, Sending"],
              ["4th", "Dominate Beast, Evard's Black Tentacles"],
              ["5th", "Dominate Person, Telekinesis"],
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
          "Votre protecteur est une entité mystérieuse dont la nature est totalement étrangère à la réalité. Il pourrait provenir du Royaume Lointain, l'espace au-delà de la réalité, ou être l'un des dieux anciens connus seulement dans les légendes. Ses motivations sont incompréhensibles pour les mortels, et son savoir si immense et ancien que même les plus grandes bibliothèques pâlissent face aux vastes secrets qu'il recèle. Le Grand Ancien ignore peut-être votre existence ou vous est totalement indifférent, mais les secrets que vous avez appris vous permettent d'en tirer votre magie.",
          "Les entités de ce type incluent Ghaunadar, appelé Celui qui se cache ; Tharizdun, le Dieu enchaîné ; Dendar, le Serpent de la nuit ; Zargon, le Revenant ; le Grand Cthulhu ; et d'autres êtres insondables.",
        ],
      },
      {
        title: "Liste de sorts étendue",
        content: [
          "Le Grand Ancien vous permet de choisir parmi une liste étendue de sorts lorsque vous apprenez un sort de démoniste. Les sorts suivants sont ajoutés à la liste de sorts de démoniste.",
          createDescriptionTable(
            ["Spell Level", "Spells"],
            [
              ["1", "Murmures dissonants, Fou rire de Tasha"],
              ["2", "Détection de la pensée, Force fantasmagorique"],
              ["3", "Clairvoyance, Envoi de message"],
              ["4", "Dominer une bête, Tentacules noirs d'Evard"],
              ["5", "Dominer un humanoïde, Télékinésie"],
            ],
          ),
        ],
      },
    ],
  },
};
