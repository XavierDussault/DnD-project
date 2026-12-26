import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { getChargesFromModifier } from "~dtos/constants/utils/classes-utils";
import { Ability } from "~dtos/enums/ability";
import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";
import { getPotentSpellCastingFeature } from "./clericHelper";

export const LIGHT_DOMAIN: SubClass = {
  name: SubClassName.LIGHT_DOMAIN,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  spellsUpgrades: [
    {
      level: 1,
      action: "learn",
      spells: [SpellName.BURNING_HANDS, SpellName.FAERIE_FIRE, SpellName.LIGHT],
    },
    {
      level: 3,
      action: "learn",
      spells: [SpellName.FLAMING_SPHERE, SpellName.SCORCHING_RAY],
    },
    {
      level: 5,
      action: "learn",
      spells: [SpellName.DAYLIGHT, SpellName.FIREBALL],
    },
    {
      level: 7,
      action: "learn",
      spells: [SpellName.GUARDIAN_OF_FAITH, SpellName.WALL_OF_FIRE],
    },
    {
      level: 9,
      action: "learn",
      spells: [SpellName.FLAME_STRIKE, SpellName.SCRYING],
    },
  ],
  features: [
    {
      name: SubClassFeatureName.BONUS_CANTRIP,
      levels: [1],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "When you choose this domain at 1st level, you gain the Light cantrip if you don't already know it. This cantrip doesn’t count against the number of cleric cantrips you know.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Lorsque vous choisissez ce domaine au niveau 1, vous obtenez le tour de magie Lumière si vous ne le connaissez pas déjà. Ce sort ne compte pas dans le nombre de tours de magie de clerc que vous connaissez.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.WARDING_FLARE,
      levels: [1],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Warding Flare",
          nameFr: "Illumination protectrice",
          actionTime: TimeUnit.REACTION,
          shortDescriptionEn:
            "When a creature you can see attacks you, you can use your reaction to impose disadvantage on the attack roll.",
          shortDescriptionFr:
            "Lorsqu'une créature que vous pouvez voir vous attaque, vous pouvez utiliser votre réaction pour infliger un désavantage au jet d'attaque.",
          isGranted: true,
          range: 30,
        },
      ],
      uses: {
        amount: (character, equippedItems) =>
          getChargesFromModifier(character, Ability.WISDOM, equippedItems),
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Also at 1st level, you can interpose divine light between yourself and an attacking enemy. When you are attacked by a creature within 30 feet of you that you can see, you can use your reaction to impose disadvantage on the attack roll, causing light to flare before the attacker before it hits or misses. An attacker that can't be blinded is immune to this feature.",
              "You can use this feature a number of times equal to your Wisdom modifier (a minimum of once). You regain all expended uses when you finish a long rest.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 1, vous pouvez également interposer une lumière divine entre vous et un ennemi attaquant. Lorsque vous êtes attaqué par une créature visible à moins de 30 pieds de vous, vous pouvez utiliser votre réaction pour infliger un désavantage au jet d'attaque, provoquant un éclat de lumière devant l'attaquant avant qu'il ne touche ou ne rate sa cible. Un attaquant qui ne peut pas être aveuglé est immunisé contre cette capacité.",
              "Vous pouvez utiliser cette capacité un nombre de fois égal à votre modificateur de Sagesse (au moins une fois). Vous récupérez toutes les utilisations dépensées à la fin d'un long repos.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.RADIANCE_OF_THE_DAWN,
      levels: [2],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Channel Divinity: Radiance of the Dawn",
          nameFr: "Canalisation d'énergie divine: Radiance de l'Aube",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "When you use your Channel Divinity, you can harness sunlight to banish darkness and deal radiant damage to your foes.",
          shortDescriptionFr:
            "Lorsque vous utilisez votre Canalisation d'énergie divine, vous pouvez maîtriser la lumière du soleil pour bannir les ténèbres et infliger des dégâts radiants à vos ennemis.",
          isGranted: true,
          range: 30,
          sharedResourceId: SharedResourceId.CLERIC_CHANNEL_DIVINITY,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 2nd level, you can use your Channel Divinity to harness sunlight, banishing darkness and dealing radiant damage to your foes.",
              "As an action, you present your holy symbol, and any magical darkness within 30 feet of you is dispelled. Additionally, each hostile creature within 30 feet of you must make a Constitution saving throw. A creature takes radiant damage equal to 2d10 + your cleric level on a failed saving throw, and half as much damage on a successful one. A creature that has total cover from you is not affected.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 2, vous pouvez utiliser votre Canalisation d'énergie divine pour maîtriser la lumière du soleil, bannir les ténèbres et infliger des dégâts radiants à vos ennemis.",
              "Comme action, vous présentez votre symbole sacré et toute obscurité magique à moins de 30 pieds de vous est dissipée. De plus, chaque créature hostile à moins de 60 pieds de vous doit effectuer un jet de sauvegarde de Constitution. Une créature subit des dégâts radiants égaux à 2d10 + votre niveau de Clerc en cas d'échec, et la moitié de ces dégâts en cas de réussite. Une créature bénéficiant d'un abri total contre vous n'est pas affectée.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.IMPROVED_FLARE,
      levels: [6],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Channel Divinity: Improved Flare",
          nameFr: "Canalisation d'énergie divine: Illumination améliorée",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "You can use your Warding Flare when a creature that you can see within 30 feet of you attacks a creature other than you.",
          shortDescriptionFr:
            "Vous pouvez utiliser votre capacité Illumination protectrice lorsqu'une créature que vous pouvez voir à moins de 30 pieds de vous attaque une créature autre que vous.",
          isGranted: true,
          range: 30,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 6th level, you can also use your Warding Flare feature when a creature that you can see within 30 feet of you attacks a creature other than you.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 6, vous pouvez également utiliser votre capacité Illumination protectrice lorsqu'une créature que vous pouvez voir à moins de 30 pieds de vous attaque une créature autre que vous.",
            ],
          },
        ],
      },
    },
    getPotentSpellCastingFeature(),

    {
      name: SubClassFeatureName.CORONA_OF_LIGHT,
      levels: [17],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Corona of Light",
          nameFr: "Halo de lumière",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "You can use your action to activate an aura of sunlight that lasts for 1 minute or until you dismiss it using another action.",
          shortDescriptionFr:
            "Vous pouvez utiliser votre action pour activer une aura de soleil qui dure 1 minute ou jusqu'à ce que vous la dissipiez par une autre action.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 17th level, you can use your action to activate an aura of sunlight that lasts for 1 minute or until you dismiss it using another action. You emit bright light in a 60-foot radius and dim light 30 feet beyond that. Your enemies in the bright light have disadvantage on saving throws against any spell that deals fire or radiant damage.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 17, vous pouvez utiliser votre action pour activer une aura de soleil qui dure 1 minute ou jusqu'à ce que vous la dissipiez par une autre action. Vous émettez une lumière vive dans un rayon de 60 pieds et une faible lumière dans un rayon de 30 pieds. Vos ennemis dans la lumière vive subissent un désavantage aux jets de sauvegarde contre tout sort infligeant des dégâts de feu ou radiants.",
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
          "Gods of light - including Helm, Lathander, Pholtus, Branchala, the Silver Flame, Belenus, Apollo, and Re-Horakhty - promote the ideals of rebirth and renewal, truth, vigilance, and beauty, often using the symbol of the sun. Some of these gods are portrayed as the sun itself or as a charioteer who guides the sun across the sky. Others are tireless sentinels whose eyes pierce every shadow and see through every deception. Some are deities of beauty and artistry, who teach that art is a vehicle for the soul's improvement. Clerics of a god of light are enlightened souls infused with radiance and the power of their gods' discerning vision, charged with chasing away lies and burning away darkness.",
        ],
      },
      {
        title: "Light Domain Spells",
        content: [
          createDescriptionTable(
            ["Cleric Level", "Spells"],
            [
              ["1st", "Burning Hands, Faerie Fire"],
              ["3rd", "Flaming Sphere, Scorching Ray"],
              ["5th", "Daylight, Fireball"],
              ["7th", "Guardian of Faith, Wall of Fire"],
              ["9th", "Flame Strike, Scrying"],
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
          "Les dieux de la lumière - parmi lesquels Helm, Lathandre, Pholtus, Branchala, la Flamme d'Argent, Bélénos, Apollon et Rê-Horakhty - prônent les idéaux de renaissance et de renouveau, de vérité, de vigilance et de beauté, souvent représentés par le soleil. Certains de ces dieux sont représentés comme le soleil lui-même ou comme un conducteur de char qui le guide dans le ciel. D'autres sont des sentinelles infatigables dont le regard perce chaque ombre et perce chaque mensonge. Certains sont des divinités de la beauté et de l'art, qui enseignent que l'art est un vecteur d'amélioration de l'âme. Les prêtres d'un dieu de la lumière sont des âmes éclairées, imprégnées de rayonnement et du pouvoir de la vision perçante de leurs dieux, chargées de chasser les mensonges et de brûler les ténèbres.",
        ],
      },
      {
        title: "Sorts du Domaine de la Lumière",
        content: [
          createDescriptionTable(
            ["Niveau Clerc", "Sorts"],
            [
              ["1", "Mains brûlantes, Lueur féerique"],
              ["3", "Sphère enflammée, Rayon ardent"],
              ["5", "Lumière du jour, Boule de feu"],
              ["7", "Guardien de la foi, Mur de feu"],
              ["9", "Colonne de flamme, Scrutation"],
            ],
          ),
        ],
      },
    ],
  },
};
