import { Ability } from "~dtos/enums/ability";
import { ClassName } from "~dtos/enums/class-name";
import { Source } from "~dtos/enums/source";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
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
import Spell from "../spell";
import { CONE, CUBE, CYLINDER, SPHERE } from "../area-shape";
import { SpellComponent } from "~dtos/enums/spells/spellComponents";

export const ANIMATE_OBJECTS: Spell = {
  name: SpellName.ANIMATE_OBJECTS,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
    SubClassName.FORGE_DOMAIN,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Objects come to life at your command. Choose up to ten nonmagical objects within range that are not being worn or carried. Medium targets count as two objects, Large targets count as four objects, Huge targets count as eight objects. You can't animate any object larger than Huge. Each target animates and becomes a creature under your control until the spell ends or until reduced to 0 hit points.",
          "As a bonus action, you can mentally command any creature you made with this spell if the creature is within 500 feet of you (if you control multiple creatures, you can command any or all of them at the same time, issuing the same command to each one). You decide what action the creature will take and where it will move during its next turn, or you can issue a general command, such as to guard a particular chamber or corridor. If you issue no commands, the creature only defends itself against hostile creatures. Once given an order, the creature continues to follow it until its task is complete.",
        ],
      },
      {
        title: "Animated Object Statistics",
        content: [
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px]><th className='py-3 px-5 border border-b-slate-300'>Size</th><th className='py-3 px-5 border border-b-slate-300'>HP</th><th className='py-3 px-5 border border-b-slate-300'>AC</th><th className='py-3 px-5 border border-b-slate-300'>Str</th><th className='py-3 px-5 border border-b-slate-300'>Dex</th><th className='py-3 px-5 border border-b-slate-300'>Attack</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Tiny</td><td className='py-1 px-5 text-center border border-b-slate-300'>20</td><td className='py-1 px-5 text-center border border-b-slate-300'>18</td><td className='py-1 px-5 text-center border border-b-slate-300'>4</td><td className='py-1 px-5 text-center border border-b-slate-300'>18</td><td className='py-1 px-5 text-center border border-b-slate-300'>+8 to hit, 1d4 + 4 damage</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Small</td><td className='py-1 px-5 text-center border border-b-slate-300'>25</td><td className='py-1 px-5 text-center border border-b-slate-300'>16</td><td className='py-1 px-5 text-center border border-b-slate-300'>6</td><td className='py-1 px-5 text-center border border-b-slate-300'>14</td><td className='py-1 px-5 text-center border border-b-slate-300'>+6 to hit, 1d8 + 2 damage</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Medium</td><td className='py-1 px-5 text-center border border-b-slate-300'>40</td><td className='py-1 px-5 text-center border border-b-slate-300'>13</td><td className='py-1 px-5 text-center border border-b-slate-300'>10</td><td className='py-1 px-5 text-center border border-b-slate-300'>12</td><td className='py-1 px-5 text-center border border-b-slate-300'>+5 to hit, 2d6 + 1 damage</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Large</td><td className='py-1 px-5 text-center border border-b-slate-300'>50</td><td className='py-1 px-5 text-center border border-b-slate-300'>10</td><td className='py-1 px-5 text-center border border-b-slate-300'>14</td><td className='py-1 px-5 text-center border border-b-slate-300'>10</td><td className='py-1 px-5 text-center border border-b-slate-300'>+6 to hit, 2d10 + 2 damage</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Huge</td><td className='py-1 px-5 text-center border border-b-slate-300'>80</td><td className='py-1 px-5 text-center border border-b-slate-300'>10</td><td className='py-1 px-5 text-center border border-b-slate-300'>18</td><td className='py-1 px-5 text-center border border-b-slate-300'>6</td><td className='py-1 px-5 text-center border border-b-slate-300'>+8 to hit, 2d12 + 4 damage</td></tr></tbody></table></div>",
          "An animated object is a construct with AC, hit points, attacks, Strength, and Dexterity determined by its size. Its Constitution is 10 and its Intelligence and Wisdom are 3, and its Charisma is 1. Its speed is 30 feet; if the object lacks legs or other appendages it can use for locomotion, it instead has a flying speed of 30 feet and can hover. If the object is securely attached to a surface or a larger object, such as a chain bolted to a wall, its speed is 0. It has blindsight with a radius of 30 feet and is blind beyond that distance. When the animated object drops to 0 hit points, it reverts to its original object form, and any remaining damage carries over to its original object form.",
          "If you command an object to attack, it can make a single melee attack against a creature within 5 feet of it. It makes a slam attack with an attack bonus and bludgeoning damage determined by its size. The DM might rule that a specific object inflicts slashing or piercing damage based on its form.",
          "<strong>At Higher Levels.</strong> If you cast this spell using a spell slot of 6th level or higher, you can animate two additional objects for each slot level above 5th.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les objets prennent vie à votre commande. Choisissez jusqu'à dix objets non magiques à portée qui ne sont ni portés ni transportés. Les cibles moyennes comptent pour deux objets, les cibles grandes comptent pour quatre objets, les cibles énormes comptent pour huit objets. Vous ne pouvez pas animer d'objet plus grand que géant. Chaque cible s'anime et devient une créature sous votre contrôle jusqu'à la fin du sort ou jusqu'à ce qu'elle soit réduite à 0 point de vie.",
          "En tant qu'action bonus, vous pouvez commander mentalement n'importe quelle créature que vous avez créée avec ce sort si la créature est à moins de 500 pieds de vous (si vous contrôlez plusieurs créatures, vous pouvez commander une ou toutes en même temps, en donnant le même ordre à chacune d'elles). Vous décidez quelle action la créature va entreprendre et où elle se déplacera pendant son prochain tour, ou vous pouvez donner un ordre général, comme garder une chambre ou un couloir particulier. Si vous ne donnez aucun ordre, la créature se défend uniquement contre les créatures hostiles. Une fois l'ordre donné, la créature continue de le suivre jusqu'à ce que sa tâche soit accomplie.",
        ],
      },
      {
        title: "Animated Object Statistics",
        content: [
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px]><th className='py-3 px-5 border border-b-slate-300'>Taille</th><th className='py-3 px-5 border border-b-slate-300'>PV</th><th className='py-3 px-5 border border-b-slate-300'>AC</th><th className='py-3 px-5 border border-b-slate-300'>For</th><th className='py-3 px-5 border border-b-slate-300'>Dex</th><th className='py-3 px-5 border border-b-slate-300'>Attaque</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Petit</td><td className='py-1 px-5 text-center border border-b-slate-300'>20</td><td className='py-1 px-5 text-center border border-b-slate-300'>18</td><td className='py-1 px-5 text-center border border-b-slate-300'>4</td><td className='py-1 px-5 text-center border border-b-slate-300'>18</td><td className='py-1 px-5 text-center border border-b-slate-300'>+8 pour toucher, 1d4 + 4 dégâts</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Petit</td><td className='py-1 px-5 text-center border border-b-slate-300'>25</td><td className='py-1 px-5 text-center border border-b-slate-300'>16</td><td className='py-1 px-5 text-center border border-b-slate-300'>6</td><td className='py-1 px-5 text-center border border-b-slate-300'>14</td><td className='py-1 px-5 text-center border border-b-slate-300'>+6 pour toucher, 1d8 + 2 dégâts</td></tr><tr><td className='py-1 Moyenne</td><td className='py-1 px-5 text-center border-b-slate-300'>40</td><td className='py-1 px-5 text-center border border-b-slate-300'>13</td><td className='py-1 px-5 text-center border border-b-slate-300'>10</td><td className='py-1 px-5 text-center border border-b-slate-300'>12</td><td className='py-1 px-5 text-center border border-b-slate-300'>+5 pour toucher, 2d6 + 1 dégâts</td></tr><tr><td className='py-1 px-5 text-center border 50</td><td className='py-1 px-5 text-center border border-b-slate-300'>10</td><td className='py-1 px-5 text-center border border-b-slate-300'>14</td><td className='py-1 px-5 text-center border border-b-slate-300'>10</td><td className='py-1 px-5 text-center border border-b-slate-300'>+6 pour toucher, 2d10 + 2 dégâts</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Énorme</td><td className='py-1 px-5 text-center border border-b-slate-300'>80</td><td className='py-1 px-5 text-center border border-b-slate-300'>10</td><td className='py-1 px-5 text-center border border-b-slate-300'>18</td><td className='py-1 px-5 text-center border border-b-slate-300'>6</td><td className='py-1 px-5 text-center border border-b-slate-300'>+8 pour toucher, 2d12 + 4 dégâts</td></tr></tbody></table></div>",
          "Un objet animé est une construction dont la AC, les points de vie, les attaques, la force et la dextérité sont déterminés par sa taille. Sa Constitution est de 10, son Intelligence et sa Sagesse sont de 3, et son Charisme est de 1. Sa vitesse est de 30 pieds ; si l'objet n'a pas de jambes ou d'autres appendices qu'il peut utiliser pour se déplacer, il a à la place une vitesse de vol de 30 pieds et peut planer. Si l'objet est solidement attaché à une surface ou à un objet plus grand, comme une chaîne boulonnée à un mur, sa vitesse est de 0. Il a la vision aveugle avec un rayon de 30 pieds et est aveugle au-delà de cette distance. Lorsque l'objet animé tombe à 0 point de vie, il revient à sa forme d'objet d'origine, et tous les dégâts restants sont reportés sur sa forme d'objet d'origine.",
          "Si vous ordonnez à un objet d'attaquer, il peut effectuer une seule attaque au corps à corps contre une créature à moins de 5 pieds de lui. Il effectue une attaque de frappe avec un bonus d'attaque et des dégâts contondants déterminés par sa taille. Le DM peut décider qu'un objet spécifique inflige des dégâts tranchants ou perforants en fonction de sa forme.",
          "<strong>Aux niveaux supérieurs.</strong> Si vous lancez ce sort en utilisant un emplacement de sort de niveau 6 ou supérieur, vous pouvez animer deux objets supplémentaires pour chaque niveau d'emplacement supérieur au niveau 5.",
        ],
      },
    ],
  },
};

export const ANTILIFE_SHELL: Spell = {
  name: SpellName.ANTILIFE_SHELL,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: { distance: 10, type: SPHERE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.DRUID,
    SubClassName.DEATH_DOMAIN,
    SubClassName.GRAVE_DOMAIN,
    SubClassName.THE_UNDEAD,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A shimmering barrier extends out from you in a 10-foot radius and moves with you, remaining centered on you and hedging out creatures other than undead and constructs. The barrier lasts for the duration.",
          "The barrier prevents an affected creature from passing or reaching through. An affected creature can cast spells or make attacks with ranged or reach weapons through the barrier.",
          "If you move so that an affected creature is forced to pass through the barrier, the spell ends.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une barrière scintillante s'étend sur un rayon de 10 pieds autour de vous et se déplace avec vous, restant centrée sur vous et protégeant les créatures autres que les morts-vivants et les créatures artificielles. La barrière dure toute la durée du sort.",
          "La barrière empêche une créature affectée de passer ou de tendre la main à travers la barrière. Une créature affectée peut lancer des sorts ou effectuer des attaques avec des armes à distance ou à portée à travers la barrière.",
          "Si vous vous déplacez de manière à ce qu'une créature affectée soit forcée de traverser la barrière, le sort prend fin.",
        ],
      },
    ],
  },
};

export const AWAKEN: Spell = {
  name: SpellName.AWAKEN,
  level: 5,
  castingTime: { value: 8, unit: TimeUnit.HOUR },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "An agate worth at least 1,000gp, which the spell consume",
      fr: "Une agate d'une valeur d'au moins 1 000gp, que le sort consomme",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.DRUID],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "After spending the casting time tracing magical pathways within a precious gemstone, you touch a Huge or smaller beast or plant. The target must have either no Intelligence score or an Intelligence of 3 or less. The target gains an Intelligence of 10. The target also gains the ability to speak one language you know. If the target is a plant, it gains the ability to move its limbs, roots, vines, creepers, and so forth, and it gains senses similar to a human's. Your DM chooses statistics appropriate for the awakened plant, such as the statistics for the awakened shrub or the awakened tree.",
          "The awakened beast or plant is charmed by you for 30 days or until you or your companions do anything harmful to it. When the charmed condition ends, the awakened creature chooses whether to remain friendly to you, based on how you treated it while it was charmed.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Après avoir passé le temps d'incantation à tracer des chemins magiques dans une pierre précieuse, vous touchez une bête ou une plante de taille Géante ou plus petite. La cible doit avoir soit aucun score d'Intelligence, soit une Intelligence de 3 ou moins. La cible gagne une Intelligence de 10. La cible gagne également la capacité de parler une langue que vous connaissez. Si la cible est une plante, elle gagne la capacité de bouger ses membres, ses racines, ses vignes, ses lianes, etc., et elle gagne des sens similaires à ceux d'un humain. Votre DM choisit les statistiques appropriées pour la plante éveillée, telles que les statistiques de l'arbuste éveillé ou de l'arbre éveillé.",
          "La bête ou la plante éveillée est charmée par vous pendant 30 jours ou jusqu'à ce que vous ou vos compagnons lui fassiez quelque chose de mal. Lorsque l'état de charme prend fin, la créature éveillée choisit de rester amicale avec vous ou non, en fonction de la façon dont vous l'avez traitée pendant qu'elle était charmée.",
        ],
      },
    ],
  },
};

export const BANISHING_SMITE: Spell = {
  name: SpellName.BANISHING_SMITE,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.PALADIN],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "The next time you hit a creature with a weapon attack before this spell ends, your weapon crackles with force, and the attack deals an extra 5d10 force damage to the target. Additionally, if this attack reduces the target to 50 hit points of fewer, you banish it. If the target is native to a different plane of existence than the one you’re on, the target disappears, returning to its home plane. If the target is native to the plane you’re on, the creature vanishes into a harmless demiplane. While there, the target is incapacitated. It remains there until the spell ends, at which point the target reappears in the space it left or in the nearest unoccupied space if that space is occupied.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "La prochaine fois que vous frappez une créature avec une attaque d'arme avant la fin de ce sort, votre arme crépite de force et l'attaque inflige 5d10 dégâts de force supplémentaires à la cible. De plus, si cette attaque réduit la cible à 50 points de vie ou moins, vous la bannissez. Si la cible est originaire d'un plan d'existence différent de celui sur lequel vous vous trouvez, elle disparaît et retourne sur son plan d'origine. Si la cible est originaire du plan sur lequel vous vous trouvez, la créature disparaît dans un demi-plan inoffensif. Pendant qu'elle s'y trouve, la cible est neutralisée. Elle y reste jusqu'à la fin du sort, après quoi elle réapparaît dans l'espace qu'elle a quitté ou dans l'espace inoccupé le plus proche si cet espace est occupé.",
        ],
      },
    ],
  },
};

export const BIGBYS_HAND: Spell = {
  name: SpellName.BIGBYS_HAND,
  level: 5,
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
      en: "An eggshell and a snakeskin glove",
      fr: "Une coquille d'œuf et un gant en peau de serpent",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD, ClassName.ARTIFICER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create a Large hand of shimmering, translucent force in an unoccupied space that you can see within range. The hand lasts for the spell's duration, and it moves at your command, mimicking the movements of your own hand.",
          "The hand is an object that has AC 20 and hit points equal to your hit point maximum. If it drops to 0 hit points, the spell ends. It has a Strength of 26 (+8) and a Dexterity of 10 (+0). The hand doesn't fill its space.",
          "When you cast the spell and as a bonus action on your subsequent turns, you can move the hand up to 60 feet and then cause one of the following effects with it.",
          "<strong>Clenched Fist.</strong> The hand strikes one creature or object within 5 feet of it. Make a melee spell attack for the hand using your game statistics. On a hit, the target takes 4d8 force damage.",
          "<strong>Forceful Hand.</strong> The hand attempts to push a creature within 5 feet of it in a direction you choose. Make a check with the hand's Strength contested by the Strength (Athletics) check of the target. If the target is Medium or smaller, you have advantage on the check. If you succeed, the hand pushes the target up to 5 feet plus a number of feet equal to five times your spellcasting ability modifier. The hand moves with the target to remain within 5 feet of it.",
          "<strong>Grasping Hand.</strong> The hand attempts to grapple a Huge or smaller creature within 5 feet of it. You use the hand's Strength score to resolve the grapple. If the target is Medium or smaller, you have advantage on the check. While the hand is grappling the target, you can use a bonus action to have the hand crush it. When you do so, the target takes bludgeoning damage equal to 2d6 + your spellcasting ability modifier.",
          "<strong>Interposing Hand.</strong> The hand interposes itself between you and a creature you choose until you give the hand a different command. The hand moves to stay between you and the target, providing you with half cover against the target. The target can't move through the hand's space if its Strength score is less than or equal to the hand's Strength score. If its Strength score is higher than the hand's Strength score, the target can move toward you through the hand's space, but that space is difficult terrain for the target.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 6th level or higher, the damage from the clenched fist option increases by 2d8 and the damage from the grasping hand increases by 2d6 for each slot level above 5th.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez une grande main de force translucide et chatoyante dans un espace inoccupé que vous pouvez voir à portée. La main dure toute la durée du sort et se déplace à votre commande, imitant les mouvements de votre propre main.",
          "La main est un objet qui a une AC de 20 et des points de vie égaux à votre maximum de points de vie. Si elle tombe à 0 point de vie, le sort se termine. Elle a une Force de 26 (+8) et une Dextérité de 10 (+0). La main ne remplit pas son espace.",
          "Lorsque vous lancez le sort et en tant qu'action bonus lors de vos tours suivants, vous pouvez déplacer la main jusqu'à 60 pieds et provoquer l'un des effets suivants avec elle.",
          "<strong>Poing fermé.</strong> La main frappe une créature ou un objet à 5 pieds d'elle. Lancez une attaque de sort au corps à corps pour la main en utilisant vos statistiques de jeu. En cas de succès, la cible subit 4d8 dégâts de force.",
          "<strong>Main puissante.</strong> La main tente de pousser une créature à 5 pieds d'elle dans une direction que vous choisissez. Effectuez un test avec la Force de la main contestée par le test de Force (Athlétisme) de la cible. Si la cible est de taille Moyenne ou plus petite, vous avez l'avantage sur le test. Si vous réussissez, la main pousse la cible jusqu'à 5 pieds plus un nombre de pieds égal à cinq fois votre modificateur de capacité de lancement de sorts. La main se déplace avec la cible pour rester à 5 pieds d'elle.",
          "<strong>Main saisissante.</strong> La main tente d'agripper une créature de taille Grande ou plus petite à 5 pieds d'elle. Vous utilisez la valeur de Force de la main pour résoudre le test. Si la cible est de taille Moyenne ou plus petite, vous avez l'avantage sur le test. Pendant que la main agrippe la cible, vous pouvez utiliser une action bonus pour que la main l'écrase. Lorsque vous faites cela, la cible subit des dégâts contondants égaux à 2d6 + votre modificateur de caractéristique d'incantation.",
          "<strong>Main interposée.</strong> La main s'interpose entre vous et une créature de votre choix jusqu'à ce que vous donniez à la main un ordre différent. La main se déplace pour rester entre vous et la cible, vous fournissant une demi-couverture contre la cible. La cible ne peut pas se déplacer à travers l'espace de la main si sa valeur de Force est inférieure ou égale à la valeur de Force de la main. Si sa valeur de Force est supérieure à la valeur de Force de la main, la cible peut se déplacer vers vous à travers l'espace de la main, mais cet espace est un terrain difficile pour la cible.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 6 ou supérieur, les dégâts de l'option poing serré augmentent de 2d8 et les dégâts de la main saisissante augmentent de 2d6 pour chaque niveau d'emplacement au-dessus du niveau 5.",
        ],
      },
    ],
  },
};

export const CIRCLE_OF_POWER: Spell = {
  name: SpellName.CIRCLE_OF_POWER,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: { distance: 30, type: SPHERE },
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.PALADIN],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Divine energy radiates from you, distorting and diffusing magical energy within 30 feet of you. Until the spell ends, the sphere moves with you, centered on you. For the duration, each friendly creature in the area (including you) has advantage on saving throws against spells and other magical effects. Additionally, when an affected creature succeeds on a saving throw made against a spell or magical effect that allows it to make a saving throw to take only half damage, it instead takes no damage if it succeeds on the saving throws.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez une sphère de 20 pieds de rayon de brouillard toxique jaune-vert centrée sur un point que vous choisissez à portée. Le brouillard se répand dans les coins. Il dure pendant toute la durée du sort ou jusqu'à ce qu'un vent fort le disperse, mettant fin au sort. Sa zone est fortement obscurcie.",
          "Lorsqu'une créature entre dans la zone du sort pour la première fois au cours d'un tour ou commence son tour là-bas, cette créature doit effectuer un jet de sauvegarde de Constitution. La créature subit 5d8 dégâts de poison en cas d'échec, ou la moitié de ces dégâts en cas de réussite. Les créatures sont affectées même si elles retiennent leur souffle ou n'ont pas besoin de respirer.",
          "Le brouillard s'éloigne de 10 pieds de vous au début de chacun de vos tours, roulant sur la surface du sol. Les vapeurs, plus lourdes que l'air, s'enfoncent jusqu'au niveau le plus bas du terrain, se déversant même dans les ouvertures.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 6 ou supérieur, les dégâts augmentent de 1d8 pour chaque niveau d'emplacement supérieur au 5ème.",
        ],
      },
    ],
  },
};

export const CLOUDKILL: Spell = {
  name: SpellName.CLOUDKILL,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  area: { distance: 20, type: SPHERE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.SORCERER,
    ClassName.WIZARD,
    SubClassName.DEATH_DOMAIN,
    SubClassName.CIRCLE_OF_THE_LAND_UNDERDARK,
    SubClassName.CIRCLE_OF_SPORES,
    SubClassName.OATH_OF_CONQUEST,
    SubClassName.THE_UNDEAD,
    SubClassName.MOTHER_OF_SORROWS,
    SubClassName.ALCHEMIST,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create a 20-foot-radius sphere of poisonous, yellow-green fog centered on a point you choose within range. The fog spreads around corners. It lasts for the duration or until strong wind disperses the fog, ending the spell. Its area is heavily obscured.",
          "When a creature enters the spell's area for the first time on a turn or starts its turn there, that creature must make a Constitution saving throw. The creature takes 5d8 poison damage on a failed save, or half as much damage on a successful one. Creatures are affected even if they hold their breath or don't need to breathe.",
          "The fog moves 10 feet away from you at the start of each of your turns, rolling along the surface of the ground. The vapors, being heavier than air, sink to the lowest level of the land, even pouring down openings.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 6th level or higher, the damage increases by 1d8 for each slot level above 5th.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez une sphère de 20 pieds de rayon de brouillard toxique jaune-vert centrée sur un point que vous choisissez à portée. Le brouillard se répand dans les coins. Il dure pendant toute la durée du sort ou jusqu'à ce qu'un vent fort le disperse, mettant fin au sort. Sa zone est fortement obscurcie.",
          "Lorsqu'une créature entre dans la zone du sort pour la première fois au cours d'un tour ou commence son tour là-bas, cette créature doit effectuer un jet de sauvegarde de Constitution. La créature subit 5d8 dégâts de poison en cas d'échec, ou la moitié de ces dégâts en cas de réussite. Les créatures sont affectées même si elles retiennent leur souffle ou n'ont pas besoin de respirer.",
          "Le brouillard s'éloigne de 10 pieds de vous au début de chacun de vos tours, roulant sur la surface du sol. Les vapeurs, plus lourdes que l'air, s'enfoncent jusqu'au niveau le plus bas du terrain, se déversant même dans les ouvertures.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 6 ou supérieur, les dégâts augmentent de 1d8 pour chaque niveau d'emplacement supérieur au 5ème.",
        ],
      },
    ],
  },
};

export const COMMUNE: Spell = {
  name: SpellName.COMMUNE,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: true,
  range: -1,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Incense and a vial of holy or unholy water",
      fr: "De l'encens et une fiole d'eau bénite ou impure",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    SubClassName.ORDER_DOMAIN,
    SubClassName.OATH_OF_DEVOTION,
    SubClassName.OATH_OF_GLORY,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You contact your deity or a divine proxy and ask up to three questions that can be answered with a yes or no. You must ask your questions before the spell ends. You receive a correct answer for each question.",
          `Divine beings aren't necessarily omniscient, so you might receive "unclear" as an answer if a question pertains to information that lies beyond the deity's knowledge. In a case where a one-word answer could be misleading or contrary to the deity's interests, the DM might offer a short phrase as an answer instead.`,
          "If you cast the spell two or more times before finishing your next long rest, there is a cumulative 25 percent chance for each casting after the first that you get no answer. The DM makes this roll in secret.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous contactez votre divinité ou un mandataire divin et posez jusqu'à trois questions auxquelles vous pouvez répondre par oui ou par non. Vous devez poser vos questions avant la fin du sort. Vous recevez une réponse correcte pour chaque question.",
          `Les êtres divins ne sont pas nécessairement omniscients, vous pourriez donc recevoir "imprécis" comme réponse si une question concerne des informations qui dépassent les connaissances de la divinité. Dans le cas où une réponse d'un seul mot pourrait être trompeuse ou contraire aux intérêts de la divinité, le DM peut proposer une courte phrase en guise de réponse.`,
          "Si vous lancez le sort deux fois ou plus avant de terminer votre prochain long repos, il y a 25 pour cent de chances cumulatives pour chaque lancement après le premier que vous n'obteniez aucune réponse. Le DM fait ce jet en secret.",
        ],
      },
    ],
  },
};

export const COMMUNE_WITH_NATURE: Spell = {
  name: SpellName.COMMUNE_WITH_NATURE,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: true,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.DRUID,
    ClassName.RANGER,
    SubClassName.CIRCLE_OF_THE_LAND_ARTIC,
    SubClassName.CIRCLE_OF_THE_LAND_FOREST,
    SubClassName.OATH_OF_THE_ANCIENTS,
    SubClassName.OATH_OF_THE_OPEN_SEA,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You briefly become one with nature and gain knowledge of the surrounding territory. In the outdoors, the spell gives you knowledge of the land within 3 miles of you. In caves and other natural underground settings, the radius is limited to 300 feet. The spell doesn't function where nature has been replaced by construction, such as in dungeons and towns.",
          "You instantly gain knowledge of up to three facts of your choice about any of the following subjects as they relate to the area:",
          "<ul className='list-disc  my-2.5 ml-5'><li>terrain and bodies of water</li><li>prevalent plants, minerals, animals, or peoples</li><li>powerful celestials, fey, fiends, elementals, or undead</li><li>influence from other planes of existence</li><li>buildings</li></ul>",
          "For example, you could determine the location of powerful undead in the area, the location of major sources of safe drinking water, and the location of any nearby towns.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous ne faites qu'un avec la nature et vous acquérez des connaissances sur le territoire environnant. En extérieur, le sort vous donne des connaissances sur le terrain dans un rayon de 3 miles autour de vous. Dans les grottes et autres environnements souterrains naturels, le rayon est limité à 300 pieds. Le sort ne fonctionne pas là où la nature a été remplacée par des constructions, comme dans les donjons et les villes.",
          "Vous acquérez instantanément des connaissances sur jusqu'à trois faits de votre choix sur l'un des sujets suivants en rapport avec la zone:",
          "<ul className='list-disc my-2.5 ml-5'><li>terrain et étendues d'eau</li><li>plantes, minéraux, animaux ou peuples répandus</li><li>célestes puissants, fées, démons, élémentaux ou morts-vivants</li><li>influence d'autres plans d'existence</li><li>bâtiments</li></ul>",
          "Par exemple, vous pouvez déterminer l'emplacement de puissants morts-vivants dans la zone, l'emplacement des principales sources d'eau potable et l'emplacement de tout élément à proximité villes.",
        ],
      },
    ],
  },
};

export const CONE_OF_COLD: Spell = {
  name: SpellName.CONE_OF_COLD,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: { distance: 60, type: CONE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A small crystal or glass cone",
      fr: "Un petit cône en cristal ou en verre",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.SORCERER,
    ClassName.WIZARD,
    SubClassName.SHADOW_DOMAIN,
    SubClassName.CIRCLE_OF_THE_LAND_ARTIC,
    SubClassName.CIRCLE_OF_SHADOWS,
    SubClassName.THE_HEXBLADE,
    SubClassName.THE_GENIE,
    SubClassName.THE_FATHOMLESS,
    SubClassName.ARTILLERIST,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A blast of cold air erupts from your hands. Each creature in a 60-foot cone must make a Constitution saving throw. A creature takes 8d8 cold damage on a failed save, or half as much damage on a successful one.",
          "A creature killed by this spell becomes a frozen statue until it thaws.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 6th level or higher, the damage increases by 1d8 for each slot level above 5th.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une bouffée d'air froid jaillit de vos mains. Chaque créature dans un cône de 60 pieds doit effectuer un jet de sauvegarde de Constitution. Une créature subit 8d8 dégâts de froid en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "Une créature tuée par ce sort devient une statue gelée jusqu'à ce qu'elle dégèle.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 6 ou supérieur, les dégâts augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du niveau 5.",
        ],
      },
    ],
  },
};

export const CONJURE_ELEMENTAL: Spell = {
  name: SpellName.CONJURE_ELEMENTAL,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 90,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Burning incense for air, soft clay for earth, sulfur and phosphorus for fire, or water and sand for water",
      fr: "Brûler de l'encens pour l'air, de l'argile molle pour la terre, du soufre et du phosphore pour le feu, ou de l'eau et du sable pour l'eau",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.DRUID,
    ClassName.WIZARD,
    SubClassName.CIRCLE_OF_THE_LAND_COAST,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You call forth an elemental servant. Choose an area of air, earth, fire, or water that fills a 10-foot cube within range. An elemental of challenge rating 5 or lower appropriate to the area you chose appears in an unoccupied space within 10 feet of it. For example, a fire elemental emerges from a bonfire, and an earth elemental rises up from the ground. The elemental disappears when it drops to 0 hit points or when the spell ends.",
          "The summoned creatures are friendly to you and your companions. Roll initiative for the summoned creatures as a group, which has its own turns. They obey any verbal commands that you issue to them (no action required by you). If you don't issue any commands to them, they defend themselves from hostile creatures, but otherwise take no actions.",
          "If your concentration is broken, the elemental doesn't disappear. Instead, you lose control of the elemental, it becomes hostile toward you and your companions, and it might attack. An uncontrolled elemental can't be dismissed by you, and it disappears 1 hour after you summoned it.",
          "The DM has the creatures' statistics.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 5th level or higher, the radius of the sphere increases by 5 feet for each slot level above 4th.",
          "<strong>Sample Elementals</strong>",
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px] ><th className='py-3 px-5 border border-b-slate-300'>CR</th><th className='py-3 px-5 border border-b-slate-300'>Monster</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1/4</td><td className='py-1 px-5 border border-b-slate-300'>Steam Mephit</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1/2</td><td className='py-1 px-5 border border-b-slate-300'>Dust Mephit, Ice Mephit, Magma Mephit, Magmin</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>2</td><td className='py-1 px-5 border border-b-slate-300'>Azer, Gargoyle</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>5</td><td className='py-1 px-5 border border-b-slate-300'>Air Elemental, Earth Elemental, Fire Elemental, Salamander, Water Elemental, Xorn</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>6</td><td className='py-1 px-5 border border-b-slate-300'>Invisible Stalker</td></tr></tbody></table></div>",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous invoquez un serviteur élémentaire. Choisissez une zone d'air, de terre, de feu ou d'eau qui remplit un cube de 10 pieds à portée. Un élémentaire de niveau de défi 5 ou moins approprié à la zone que vous avez choisie apparaît dans un espace inoccupé à moins de 10 pieds de celui-ci. Par exemple, un élémentaire de feu émerge d'un feu de joie et un élémentaire de terre s'élève du sol. L'élémentaire disparaît lorsqu'il tombe à 0 point de vie ou lorsque le sort se termine.",
          "Les créatures invoquées sont amicales envers vous et vos compagnons. Lancez l'initiative pour les créatures invoquées en tant que groupe, qui a ses propres tours. Elles obéissent à tous les ordres verbaux que vous leur donnez (aucune action requise de votre part). Si vous ne leur donnez aucun ordre, elles se défendent contre les créatures hostiles, mais ne font autrement aucune action.",
          "Si votre concentration est brisée, l'élémentaire ne disparaît pas. Au lieu de cela, vous perdez le contrôle de l'élémentaire, il devient hostile envers vous et vos compagnons, et il peut attaquer. Un élémentaire incontrôlé ne peut pas être renvoyé par vous, et il disparaît 1 heure après que vous l'ayez invoqué.",
          "Le DM a les statistiques des créatures.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 5 ou supérieur, le rayon de la sphère augmente de 5 pieds pour chaque niveau d'emplacement au-dessus du 4.",
          "<strong>Échantillons d'élémentaires</strong>",
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px] ><th className='py-3 px-5 border border-b-slate-300'>CR</th><th className='py-3 px-5 border Monstre</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1/4</td><td className='py-1 px-5 border border-b-slate-300'>Méphite vapeur</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1/2</td><td className='py-1 px-5 border border-b-slate-300'>Méphite poussière, Méphite glace, Méphite magma, Magmin</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>2</td><td className='py-1 px-5 border Azer, Gargouille</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>5</td><td className='py-1 px-5 border border-b-slate-300'>Élémentaire d'air, Élémentaire de terre, Élémentaire de feu, Salamandre, Élémentaire d'eau, Xorn</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>6</td><td className='py-1 px-5 border border-b-slate-300'>Traqueur invisible</td></tr></tbody></table></div>",
        ],
      },
    ],
  },
};

export const CONJURE_VOLLEY: Spell = {
  name: SpellName.CONJURE_VOLLEY,
  level: 5,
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
      en: "One piece of ammunition or one thrown weapon",
      fr: "Une munition ou une arme de jet",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.RANGER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You fire a piece of nonmagical ammunition from a ranged weapon or throw a nonmagical weapon into the air and choose a point within range. Hundreds of duplicates of the ammunition or weapon fall in a volley from above and then disappear. Each creature in a 40-foot-radius, 20-foot-high cylinder centered on that point must make a Dexterity saving throw. A creature takes 8d8 damage on a failed save, or half as much damage on a successful one. The damage type is the same as that of the ammunition or weapon.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous tirez une munition non magique avec une arme à distance ou vous lancez une arme non magique en l'air et vous choisissez un point à portée. Des centaines de copies de la munition ou de l'arme tombent en volée d'en haut puis disparaissent. Chaque créature dans un cylindre de 40 pieds de rayon et de 20 pieds de haut centré sur ce point doit effectuer un jet de sauvegarde de Dextérité. Une créature subit 8d8 dégâts en cas d'échec, ou la moitié de ces dégâts en cas de réussite. Le type de dégâts est le même que celui de la munition ou de l'arme.",
        ],
      },
    ],
  },
};

export const CONTACT_OTHER_PLANE: Spell = {
  name: SpellName.CONTACT_OTHER_PLANE,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: true,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WARLOCK, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You mentally contact a demigod, the spirit of a long- dead sage, or some other mysterious entity from another plane. Contacting this extraplanar intelligence can strain or even break your mind. When you cast this spell, make a DC 15 Intelligence saving throw. On a failure, you take 6d6 psychic damage and are insane until you finish a long rest. While insane, you can't take actions, can't understand what other creatures say, can't read, and speak only in gibberish. A greater restoration spell cast on you ends this effect.",
          `On a successful save, you can ask the entity up to five questions. You must ask your questions before the spell ends. The DM answers each question with one word, such as "yes," "no," "maybe," "never," "irrelevant," or "unclear" (if the entity doesn't know the answer to the question). If a one-word answer would be misleading, the DM might instead offer a short phrase as an answer.`,
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous contactez mentalement un demi-dieu, l'esprit d'un sage mort depuis longtemps ou une autre entité mystérieuse d'un autre plan. Contacter cette intelligence extraplanaire peut mettre à rude épreuve, voire briser votre esprit. Lorsque vous lancez ce sort, effectuez un jet de sauvegarde d'Intelligence DC 15. En cas d'échec, vous subissez 6d6 dégâts psychiques et êtes fou jusqu'à la fin d'un long repos. Tant que vous êtes fou, vous ne pouvez pas agir, ne pouvez pas comprendre ce que disent les autres créatures, ne pouvez pas lire et ne parlez qu'en charabia. Un sort de restauration supérieure lancé sur vous met fin à cet effet.",
          `En cas de sauvegarde réussie, vous pouvez poser jusqu'à cinq questions à l'entité. Vous devez poser vos questions avant la fin du sort. Le DM répond à chaque question par un mot, comme "oui", "non", "peut-être", "jamais", "hors sujet" ou "peu clair" (si l'entité ne connaît pas la réponse à la question). Si une réponse en un seul mot s'avère trompeuse, le DM peut à la place proposer une courte phrase en guise de réponse.`,
        ],
      },
    ],
  },
};

export const CONTAGION: Spell = {
  name: SpellName.CONTAGION,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 7, unit: TimeUnit.DAY },
  concentration: false,
  school: NECROMANCY,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.DRUID,
    SubClassName.CIRCLE_OF_SPORES,
    SubClassName.OATHBREAKER,
    SubClassName.THE_UNDYING,
    SubClassName.MOTHER_OF_SORROWS,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Your touch inflicts disease. Make a melee spell attack against a creature within your reach. On a hit, the target is poisoned.",
          "At the end of each of the poisoned target’s turns, the target must make a Constitution saving throw. If the target succeeds on three of these saves, it is no longer poisoned, and the spell ends. If the target fails three of these saves, the target is no longer poisoned, but choose one of the diseases below. The target is subjected to the chosen disease for the spell’s duration.",
          "Since this spell induces a natural disease in its target, any effect that removes a disease or otherwise ameliorates a disease’s effects apply to it.",
          "<strong>Blinding Sickness.</strong> Pain grips the creature’s mind, and its eyes turn milky white. The creature has disadvantage on Wisdom checks and Wisdom saving throws and is blinded.",
          "<strong>Filth Fever.</strong> A raging fever sweeps through the creature’s body. The creature has disadvantage on Strength checks, Strength saving throws, and attack rolls that use Strength.",
          "<strong>Flesh Rot.</strong> The creature’s flesh decays. The creature has disadvantage on Charisma checks and vulnerability to all damage.",
          "<strong>Mindfire.</strong> The creature’s mind becomes feverish. The creature has disadvantage on Intelligence checks and Intelligence saving throws, and the creature behaves as if under the effects of the confusion spell during combat.",
          "<strong>Seizure.</strong> The creature is overcome with shaking. The creature has disadvantage on Dexterity checks, Dexterity saving throws, and attack rolls that use Dexterity.",
          "<strong>Slimy Doom.</strong> The creature begins to bleed uncontrollably. The creature has disadvantage on Constitution checks and Constitution saving throws. In addition, whenever the creature takes damage, it is stunned until the end of its next turn.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Votre contact inflige une maladie. Lancez une attaque de sort au corps à corps contre une créature à votre portée. En cas de succès, la cible est empoisonnée.",
          "A la fin de chacun des tours de la cible empoisonnée, la cible doit effectuer un jet de sauvegarde de Constitution. Si la cible réussit trois de ces jets de sauvegarde, elle n'est plus empoisonnée et le sort prend fin. Si la cible échoue trois de ces jets de sauvegarde, la cible n'est plus empoisonnée, mais choisit l'une des maladies ci-dessous. La cible est soumise à la maladie choisie pendant la durée du sort.",
          "Comme ce sort induit une maladie naturelle chez sa cible, tout effet qui supprime une maladie ou améliore les effets d'une maladie s'applique à elle.",
          "<strong>Maladie aveuglante.</strong> La douleur saisit l'esprit de la créature et ses yeux deviennent d'un blanc laiteux. La créature a un désavantage aux tests de Sagesse et aux jets de sauvegarde de Sagesse et est aveuglée.",
          "<strong>Grave fièvre.</strong> Une fièvre rageuse balaie le corps de la créature. La créature a un désavantage aux tests de Force, aux jets de sauvegarde de Force et aux jets d'attaque qui utilisent la Force.",
          "<strong>Pourriture de la chair.</strong> La chair de la créature se décompose. La créature a un désavantage aux tests de Charisme et est vulnérable à tous les dégâts.",
          "<strong>Feu mental.</strong> L'esprit de la créature devient fiévreux. La créature a un désavantage aux tests d'Intelligence et aux jets de sauvegarde d'Intelligence, et la créature se comporte comme si elle était sous les effets du sort de confusion pendant le combat.",
          "<strong>Crise.</strong> La créature est prise de tremblements. La créature a un désavantage aux tests de Dextérité, aux jets de sauvegarde de Dextérité et aux jets d'attaque qui utilisent la Dextérité.",
          "<strong>Destin visqueux.</strong> La créature commence à saigner de manière incontrôlable. La créature a un désavantage aux tests de Constitution et aux jets de sauvegarde de Constitution. De plus, chaque fois que la créature subit des dégâts, elle est étourdie jusqu'à la fin de son prochain tour.",
        ],
      },
    ],
  },
};

export const CREATION: Spell = {
  name: SpellName.CREATION,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 30,
  area: {
    distance: 5,
    type: CUBE,
  },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A tiny piece of matter of the same type of the item you plan to create",
      fr: "Un petit morceau de matière du même type que l'objet que vous envisagez de créer",
    },
  },
  duration: { value: 1, unit: TimeUnit.SPECIAL },
  concentration: false,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
    SubClassName.FORGE_DOMAIN,
    SubClassName.INQUISITION_DOMAIN,
    SubClassName.THE_GENIE,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You pull wisps of shadow material from the Shadowfell to create a nonliving object of vegetable matter within range: soft goods, rope, wood, or something similar. You can also use this spell to create mineral objects such as stone, crystal, or metal. The object created must be no larger than a 5-foot cube, and the object must be of a form and material that you have seen before.",
          "The duration depends on the object's material. If the object is composed of multiple materials, use the shortest duration.",
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px]><th className='py-3 px-5 border border-b-slate-300'>Material</th><th className='py-3 px-5 border border-b-slate-300'>Duration</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Vegetable matter</td><td className='py-1 px-5 text-center border border-b-slate-300'>1 day</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Stone or crystal</td><td className='py-1 px-5 text-center border border-b-slate-300'>12 hours</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Precious metals</td><td className='py-1 px-5 text-center border border-b-slate-300'>1 hour</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Gems</td><td className='py-1 px-5 text-center border border-b-slate-300'>10 minutes</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Adamantine or mithral</td><td className='py-1 px-5 text-center border border-b-slate-300'>1 minute</td></tr></tbody></table></div>",
          "Using any material created by this spell as another spell's material component causes that spell to fail.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 6th level or higher, the cube increases by 5 feet for each slot level above 5th.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous tirez des volutes de matière d'ombre du Shadowfell pour créer un objet non vivant de matière végétale à portée : des tissus, de la corde, du bois ou quelque chose de similaire. Vous pouvez également utiliser ce sort pour créer des objets minéraux tels que de la pierre, du cristal ou du métal. L'objet créé ne doit pas être plus grand qu'un cube de 5 pieds, et l'objet doit être d'une forme et d'un matériau que vous avez déjà vus.",
          "La durée dépend du matériau de l'objet. Si l'objet est composé de plusieurs matériaux, utilisez la durée la plus courte.",
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px]><th className='py-3 px-5 border border-b-slate-300'>Matériau</th><th className='py-3 px-5 border Durée</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Matière végétale</td><td className='py-1 px-5 text-center border border-b-slate-300'>1 jour</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Pierre ou cristal</td><td className='py-1 px-5 text-center border border-b-slate-300'>12 heures</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Métaux précieux</td><td className='py-1 px-5 text-center border border-b-slate-300'>1 heure</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Gemmes</td><td className='py-1 px-5 text-center border border-b-slate-300'>10 minutes</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Adamantine ou mithral</td><td className='py-1 px-5 text-center border border-b-slate-300'>1 minute</td></tr></tbody></table></div>",
          "L'utilisation de tout matériau créé par ce sort comme composant matériel d'un autre sort fait échouer ce sort.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 6 ou supérieur, le cube augmente de 5 pieds pour chaque niveau d'emplacement au-dessus du 5ème.",
        ],
      },
    ],
  },
};

export const DESTRUCTIVE_WAVE: Spell = {
  name: SpellName.DESTRUCTIVE_WAVE,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  area: {
    distance: 30,
    type: SPHERE,
  },
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.PALADIN],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You strike the ground, creating a burst of divine energy that ripples outward from you. Each creature you choose within 30 feet of you must succeed on a Constitution saving throw or take 5d6 thunder damage, as well as 5d6 radiant or necrotic damage (your choice), and be knocked prone. A creature that succeeds on its saving throw takes half as much damage and isn’t knocked prone.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous frappez le sol, créant une explosion d'énergie divine qui se propage autour de vous. Chaque créature choisie dans un rayon de 30 pieds autour de vous doit réussir un jet de sauvegarde de Constitution, sous peine de subir 5d6 dégâts de foudre, ainsi que 5d6 dégâts radiants ou nécrotiques (au choix), et être mise à terre. Une créature qui réussit son jet de sauvegarde subit la moitié des dégâts et n'est pas mise à terre.",
        ],
      },
    ],
  },
};

export const DISPEL_EVIL_AND_GOOD: Spell = {
  name: SpellName.DISPEL_EVIL_AND_GOOD,
  level: 5,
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
      en: "Holy water or powdered silver and iron",
      fr: "Eau bénite ou poudre d'argent et de fer",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ABJURATION,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.PALADIN],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Shimmering energy surrounds and protects you from fey, undead, and creatures originating from beyond the Material Plane. For the duration, celestials, elementals, fey, fiends, and undead have disadvantage on attack rolls against you.",
          "You can end the spell early by using either of the following special functions.",
          "<strong>Break Enchantment.</strong> As your action, you touch a creature you can reach that is charmed, frightened, or possessed by a celestial, an elemental, a fey, a fiend, or an undead. The creature you touch is no longer charmed, frightened, or possessed by such creatures.",
          "<strong>Dismissal.</strong> As your action, make a melee spell attack against a celestial, an elemental, a fey, a fiend, or an undead you can reach. On a hit, you attempt to drive the creature back to its home plane. The creature must succeed on a Charisma saving throw or be sent back to its home plane (if it isn't there already). If they aren't on their home plane, undead are sent to the Shadowfell, and fey are sent to the Feywild.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une énergie chatoyante vous entoure et vous protège des fées, des morts-vivants et des créatures provenant d'au-delà du plan matériel. Pendant la durée du sort, les célestes, les élémentaires, les fées, les démons et les morts-vivants ont un désavantage sur les jets d'attaque contre vous.",
          "Vous pouvez mettre fin au sort plus tôt que prévu en utilisant l'une des fonctions spéciales suivantes.",
          "<strong>Rompre l'enchantement.</strong> En tant qu'action, vous touchez une créature que vous pouvez atteindre qui est charmée, effrayée ou possédée par un céleste, un élémentaire, une fée, un démon ou un mort-vivant. La créature que vous touchez n'est plus charmée, effrayée ou possédée par de telles créatures.",
          "<strong>Renvoi.</strong> En tant qu'action, faites une attaque de sort au corps à corps contre un céleste, un élémentaire, une fée, un démon ou un mort-vivant que vous pouvez atteindre. En cas de succès, vous tentez de renvoyer la créature sur son plan d'origine. La créature doit réussir une Jet de sauvegarde de Charisme ou être renvoyé sur son plan d'origine (s'il n'y est pas déjà). S'ils ne sont pas sur leur plan d'origine, les morts-vivants sont envoyés dans le Shadowfell et les fées sont envoyées dans le Feywild.",
        ],
      },
    ],
  },
};

export const DOMINATE_PERSON: Spell = {
  name: SpellName.DOMINATE_PERSON,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WIZARD,
    SubClassName.ORDER_DOMAIN,
    SubClassName.BLOOD_DOMAIN,
    SubClassName.OATHBREAKER,
    SubClassName.OATH_OF_CONQUEST,
    SubClassName.THE_ARCHFEY,
    SubClassName.THE_GREAT_OLD_ONE,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You attempt to beguile a humanoid that you can see within range. It must succeed on a Wisdom saving throw or be charmed by you for the duration. If you or creatures that are friendly to you are fighting it, it has advantage on the saving throw.",
          `While the target is charmed, you have a telepathic link with it as long as the two of you are on the same plane of existence. You can use this telepathic link to issue commands to the creature while you are conscious (no action required), which it does its best to obey. You can specify a simple and general course of action, such as "Attack that creature," "Run over there," or "Fetch that object." If the creature completes the order and doesn't receive further direction from you, it defends and preserves itself to the best of its ability.`,
          "You can use your action to take total and precise control of the target. Until the end of your next turn, the creature takes only the actions you choose, and doesn't do anything that you don't allow it to do. During this time you can also cause the creature to use a reaction, but this requires you to use your own reaction as well.",
          "Each time the target takes damage, it makes a new Wisdom saving throw against the spell. If the saving throw succeeds, the spell ends.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a 6th-level spell slot, the duration is concentration, up to 10 minutes. When you use a 7th-level spell slot, the duration is concentration, up to 1 hour. When you use a spell slot of 8th level or higher, the duration is concentration, up to 8 hours.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous tentez de séduire un humanoïde que vous pouvez voir à portée. Il doit réussir un jet de sauvegarde de Sagesse ou être charmé par vous pendant la durée du sort. Si vous ou des créatures qui vous sont amies le combattez, il a l'avantage sur le jet de sauvegarde.",
          "Tant que la cible est charmée, vous avez un lien télépathique avec elle tant que vous êtes tous les deux sur le même plan d'existence. Vous pouvez utiliser ce lien télépathique pour donner des ordres à la créature pendant que vous êtes conscient (aucune action requise), auxquels elle fait de son mieux pour obéir. Vous pouvez spécifier une ligne de conduite simple et générale, telle que « Attaquer cette créature », « Courir là-bas » ou « Récupérer cet objet ». Si la créature exécute l'ordre et ne reçoit pas d'autres instructions de votre part, elle se défend et se préserve du mieux qu'elle peut.",
          "Vous pouvez utiliser votre action pour prendre le contrôle total et précis de la cible. Jusqu'à la fin de votre prochain tour, la créature n'entreprend que les actions que vous choisissez et ne fait rien que vous ne lui permettez pas de faire. Pendant ce temps, vous pouvez également faire en sorte que la créature utilise une réaction, mais cela nécessite également que vous utilisiez votre propre réaction.",
          "Chaque fois que la cible subit des dégâts, elle effectue un nouveau jet de sauvegarde de Sagesse contre le sort. Si le jet de sauvegarde réussit, le sort se termine.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 6, la durée est concentration, jusqu'à 10 minutes. Lorsque vous utilisez un emplacement de sort de niveau 7, la durée est concentration, jusqu'à 1 heure. Lorsque vous utilisez un emplacement de sort de niveau 8 ou supérieur, la durée est concentration, jusqu'à 8 heures.",
        ],
      },
    ],
  },
};

export const DREAM: Spell = {
  name: SpellName.DREAM,
  level: 5,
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
      en: "A handful of sand, a dab of ink, and a writing quill plucked from a sleeping bird",
      fr: "Une poignée de sable, une goutte d'encre et une plume d'écriture arrachée à un oiseau endormi",
    },
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: ILLUSION,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    SubClassName.MOON_DOMAIN,
    SubClassName.NIGHT_DOMAIN,
    SubClassName.SHADOW_DOMAIN,
    SubClassName.CIRCLE_OF_THE_LAND_GRASSLAND,
    SubClassName.CIRCLE_OF_SHADOWS,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell shapes a creature's dreams. Choose a creature known to you as the target of this spell. The target must be on the same plane of existence as you. Creatures that don't sleep, such as elves, can't be contacted by this spell. You, or a willing creature you touch, enters a trance state, acting as a messenger. While in the trance, the messenger is aware of his or her surroundings, but can't take actions or move.",
          "If the target is asleep, the messenger appears in the target's dreams and can converse with the target as long as it remains asleep, through the duration of the spell. The messenger can also shape the environment of the dream, creating landscapes, objects, and other images. The messenger can emerge from the trance at any time, ending the effect of the spell early. The target recalls the dream perfectly upon waking. If the target is awake when you cast the spell, the messenger knows it, and can either end the trance (and the spell) or wait for the target to fall asleep, at which point the messenger appears in the target's dreams.",
          "You can make the messenger appear monstrous and terrifying to the target. If you do, the messenger can deliver a message of no more than ten words and then the target must make a Wisdom saving throw. On a failed save, echoes of the phantasmal monstrosity spawn a nightmare that lasts the duration of the target's sleep and prevents the target from gaining any benefit from that rest. In addition, when the target wakes up, it takes 3d6 psychic damage.",
          "If you have a body part, lock of hair, clipping from a nail, or similar portion of the target's body, the target makes its saving throw with disadvantage.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort façonne les rêves d'une créature. Choisissez une créature que vous connaissez comme cible de ce sort. La cible doit être sur le même plan d'existence que vous. Les créatures qui ne dorment pas, comme les elfes, ne peuvent pas être contactées par ce sort. Vous, ou une créature consentante que vous touchez, entrez dans un état de transe, agissant comme un messager. Pendant la transe, le messager est conscient de son environnement, mais ne peut pas agir ni bouger.",
          "Si la cible est endormie, le messager apparaît dans les rêves de la cible et peut converser avec elle tant qu'elle reste endormie, pendant toute la durée du sort. Le messager peut également façonner l'environnement du rêve, créant des paysages, des objets et d'autres images. Le messager peut sortir de la transe à tout moment, mettant fin à l'effet du sort plus tôt que prévu. La cible se souvient parfaitement du rêve au réveil. Si la cible est éveillée lorsque vous lancez le sort, le messager le sait et peut soit mettre fin à la transe (et au sort) soit attendre que la cible s'endorme, auquel cas le messager se réveille. apparaît dans les rêves de la cible.",
          "Vous pouvez faire apparaître le messager comme monstrueux et terrifiant à la cible. Si vous le faites, le messager peut délivrer un message de dix mots maximum, puis la cible doit effectuer un jet de sauvegarde de Sagesse. En cas d'échec, les échos de la monstruosité fantasmatique engendrent un cauchemar qui dure toute la durée du sommeil de la cible et l'empêche de tirer un quelconque bénéfice de ce repos. De plus, lorsque la cible se réveille, elle subit 3d6 dégâts psychiques.",
          "Si vous avez une partie du corps, une mèche de cheveux, une coupure d'ongle ou une partie similaire du corps de la cible, la cible effectue son jet de sauvegarde avec désavantage.",
        ],
      },
    ],
  },
};

export const FLAME_STRIKE: Spell = {
  name: SpellName.FLAME_STRIKE,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  area: { distance: 10, type: CYLINDER },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Pinch of sulfur",
      fr: "Pincée de soufre",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    SubClassName.LIGHT_DOMAIN,
    SubClassName.WAR_DOMAIN,
    SubClassName.CIRCLE_OF_WILDFIRE,
    SubClassName.OATH_OF_DEVOTION,
    SubClassName.OATH_OF_GLORY,
    SubClassName.THE_FIEND,
    SubClassName.THE_CELESTIAL,
    SubClassName.THE_GENIE,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A vertical column of divine fire roars down from the heavens in a location you specify. Each creature in a 10-foot-radius, 40-foot-high cylinder centered on a point within range must make a Dexterity saving throw. A creature takes 4d6 fire damage and 4d6 radiant damage on a failed save, or half as much damage on a successful one.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 6th level or higher, the fire damage or the radiant damage (your choice) increases by 1d6 for each slot level above 5th.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une colonne verticale de feu divin descend des cieux à un endroit que vous spécifiez. Chaque créature dans un cylindre de 10 pieds de rayon et de 40 pieds de haut centré sur un point à portée doit effectuer un jet de sauvegarde de Dextérité. Une créature subit 4d6 dégâts de feu et 4d6 dégâts radiants en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 6 ou supérieur, les dégâts de feu ou les dégâts radiants (à votre choix) augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du niveau 5.",
        ],
      },
    ],
  },
};

export const GEAS: Spell = {
  name: SpellName.GEAS,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 30, unit: TimeUnit.DAY },
  concentration: false,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.PALADIN,
    ClassName.WIZARD,
    SubClassName.OATH_OF_THE_CROWN,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You place a magical command on a creature that you can see within range, forcing it to carry out some service or refrain from some action or course of activity as you decide. If the creature can understand you, it must succeed on a Wisdom saving throw or become charmed by you for the duration. While the creature is charmed by you, it takes 5d10 psychic damage each time it acts in a manner directly counter to your instructions, but no more than once each day. A creature that can't understand you is unaffected by the spell.",
          "You can issue any command you choose, short of an activity that would result in certain death. Should you issue a suicidal command, the spell ends.",
          "You can end the spell early by using an action to dismiss it. A remove curse, greater restoration, or wish spell also ends it.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 7th or 8th level, the duration is 1 year. When you cast this spell using a spell slot of 9th level, the spell lasts until it is ended by one of the spells mentioned above.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous donnez un ordre magique à une créature que vous pouvez voir à portée, la forçant à effectuer un service ou à s'abstenir d'une action ou d'une ligne de conduite selon votre choix. Si la créature peut vous comprendre, elle doit réussir un jet de sauvegarde de Sagesse ou être charmée par vous pendant la durée du sort. Tant que la créature est charmée par vous, elle subit 5d10 dégâts psychiques chaque fois qu'elle agit d'une manière directement contraire à vos instructions, mais pas plus d'une fois par jour. Une créature qui ne peut pas vous comprendre n'est pas affectée par le sort.",
          "Vous pouvez donner n'importe quel ordre de votre choix, à moins qu'il ne s'agisse d'une activité qui entraînerait une mort certaine. Si vous donnez un ordre suicidaire, le sort prend fin.",
          "Vous pouvez mettre fin au sort plus tôt en utilisant une action pour l'annuler. Un sort de suppression de malédiction, de restauration supérieure ou de souhait le met également fin.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 7 ou 8, la durée est de 1 an. Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 9 niveau, le sort dure jusqu'à ce qu'il soit terminé par l'un des sorts mentionnés ci-dessus.",
        ],
      },
    ],
  },
};

export const GREATER_RESTORATION: Spell = {
  name: SpellName.GREATER_RESTORATION,
  level: 5,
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
      en: "Diamond dust worth at least 100gp, which the spell consumes",
      fr: "Poussière de diamant d'une valeur d'au moins 100gp, que le sort consomme",
    },
  },
  duration: { value: 30, unit: TimeUnit.DAY },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.ARTIFICER,
    SubClassName.PEACE_DOMAIN,
    SubClassName.THE_CELESTIAL,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You imbue a creature you touch with positive energy to undo a debilitating effect. You can reduce the target's exhaustion level by one, or end one of the following effects on the target:",
          "<ul className='list-disc  my-2.5 ml-5'><li>One effect that charmed or petrified the target</li><li>One curse, including the target's attunement to a cursed magic item</li><li>Any reduction to one of the target's ability scores</li><li>One effect reducing the target's hit point maximum</li></ul>",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous imprégnez une créature que vous touchez d'énergie positive pour annuler un effet débilitant. Vous pouvez réduire le niveau d'épuisement de la cible de un, ou mettre fin à l'un des effets suivants sur la cible :",
          "<ul className='list-disc my-2.5 ml-5'><li>Un effet qui a charmé ou pétrifié la cible</li><li>Une malédiction, y compris l'harmonisation de la cible avec un objet magique maudit</li><li>Toute réduction de l'une des valeurs de caractéristique de la cible</li><li>Un effet réduisant le maximum de points de vie de la cible</li></ul>",
        ],
      },
    ],
  },
};

export const HALLOW: Spell = {
  name: SpellName.HALLOW,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  area: { distance: 60, type: SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Herbs, oils, and incense worth at least 1,000gp, which the spell consumes",
      fr: "Herbes, huiles et encens d'une valeur d'au moins 1 000gp, que le sort consomme",
    },
  },
  duration: { value: -1 },
  concentration: false,
  school: EVOCATION,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    SubClassName.INQUISITION_DOMAIN,
    SubClassName.KEEPER_DOMAIN,
    SubClassName.THE_FIEND,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a point and infuse an area around it with holy (or unholy) power. The area can have a radius up to 60 feet, and the spell fails if the radius includes an area already under the effect a hallow spell. The affected area is subject to the following effects.",
          "First, celestials, elementals, fey, fiends, and undead can't enter the area, nor can such creatures charm, frighten, or possess creatures within it. Any creature charmed, frightened, or possessed by such a creature is no longer charmed, frightened, or possessed upon entering the area. You can exclude one or more of those types of creatures from this effect.",
          "Second, you can bind an extra effect to the area. Choose the effect from the following list, or choose an effect offered by the DM. Some of these effects apply to creatures in the area; you can designate whether the effect applies to all creatures, creatures that follow a specific deity or leader, or creatures of a specific sort, such as orcs or trolls. When a creature that would be affected enters the spell's area for the first time on a turn or starts its turn there, it can make a Charisma saving throw. On a success, the creature ignores the extra effect until it leaves the area.",
          "<strong>Courage.</strong> Affected creatures can't be frightened while in the area.",
          "<strong>Darkness.</strong> Darkness fills the area. Normal light, as well as magical light created by spells of a lower level than the slot you used to cast this spell, can't illuminate the area.",
          "<strong>Daylight.</strong> Bright light fills the area. Magical darkness created by spells of a lower level than the slot you used to cast this spell can't extinguish the light.",
          "<strong>Energy Protection.</strong> Affected creatures in the area have resistance to one damage type of your choice, except for bludgeoning, piercing, or slashing.",
          "<strong>Energy Vulnerability.</strong> Affected creatures in the area have vulnerability to one damage type of your choice, except for bludgeoning, piercing, or slashing.",
          "<strong>Everlasting Rest.</strong> Dead bodies interred in the area can't be turned into undead.",
          "<strong>Extradimensional Interference.</strong> Affected creatures can't move or travel using teleportation or by extradimensional or interplanar means.",
          "<strong>Fear.</strong> Affected creatures are frightened while in the area.",
          "<strong>Silence.</strong> No sound can emanate from within the area, and no sound can reach into it.",
          "<strong>Tongues.</strong> Affected creatures can communicate with any other creature in the area, even if they don't share a common language.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez un point et imprégnez une zone autour de lui d'un pouvoir sacré (ou impie). La zone peut avoir un rayon allant jusqu'à 60 pieds, et le sort échoue si le rayon inclut une zone déjà sous l'effet d'un sort de sanctification. La zone affectée est sujette aux effets suivants.",
          "Premièrement, les célestes, les élémentaires, les fées, les démons et les morts-vivants ne peuvent pas entrer dans la zone, et ces créatures ne peuvent pas non plus charmer, effrayer ou posséder les créatures qui s'y trouvent. Toute créature charmée, effrayée ou possédée par une telle créature n'est plus charmée, effrayée ou possédée en entrant dans la zone. Vous pouvez exclure un ou plusieurs de ces types de créatures de cet effet.",
          "Deuxièmement, vous pouvez lier un effet supplémentaire à la zone. Choisissez l'effet dans la liste suivante, ou choisissez un effet proposé par le DM. Certains de ces effets s'appliquent aux créatures de la zone ; vous pouvez désigner si l'effet s'applique à toutes les créatures, aux créatures qui suivent une divinité ou un chef spécifique, ou aux créatures d'un type spécifique, comme les orcs ou les trolls. Lorsqu'une créature qui devrait être affectée entre dans la zone du sort pour la première fois au cours d'un tour ou commence son tour là-bas, elle peut effectuer un jet de sauvegarde de Charisme. En cas de réussite, la créature ignore l'effet supplémentaire jusqu'à ce qu'elle quitte la zone.",
          "<strong>Courage.</strong> Les créatures affectées ne peuvent pas être effrayées tant qu'elles se trouvent dans la zone.",
          "<strong>Ténèbres.</strong> Les ténèbres remplissent la zone. La lumière normale, ainsi que la lumière magique créée par des sorts d'un niveau inférieur à celui de l'emplacement que vous avez utilisé pour lancer ce sort, ne peuvent pas éclairer la zone.",
          "<strong>Lumière du jour.</strong> Une lumière vive remplit la zone. Les ténèbres magiques créées par des sorts d'un niveau inférieur à celui de l'emplacement que vous avez utilisé pour lancer ce sort ne peuvent pas éteindre la lumière.",
          "<strong>Protection énergétique.</strong> Les créatures affectées dans la zone ont une résistance à un type de dégâts de votre choix, à l'exception des dégâts contondants, perforants ou tranchants.",
          "<strong>Vulnérabilité énergétique.</strong> Les créatures affectées dans la zone ont une vulnérabilité à un type de dégâts de votre choix, à l'exception des dégâts contondants, perforants ou tranchants.",
          "<strong>Repos éternel.</strong> Les cadavres enterrés dans la zone ne peuvent pas être transformés en morts-vivants.",
          "<strong>Interférence extradimensionnelle.</strong> Les créatures affectées ne peuvent pas se déplacer ou voyager en utilisant la téléportation ou par des moyens extradimensionnels ou interplanaires.",
          "<strong>Peur.</strong> Les créatures affectées sont effrayées lorsqu'elles se trouvent dans la zone.",
          "<strong>Silence.</strong> Aucun son ne peut émaner de la zone, et aucun son ne peut ",
          "<strong>Langues.</strong> Les créatures affectées peuvent communiquer avec n'importe quelle autre créature de la zone, même si elles ne partagent pas une langue commune.",
        ],
      },
    ],
  },
};

export const HOLD_MONSTER: Spell = {
  name: SpellName.HOLD_MONSTER,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 90,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A small, straight piece of iron",
      fr: "Un petit morceau de fer droit",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    SubClassName.WAR_DOMAIN,
    SubClassName.BLOOD_DOMAIN,
    SubClassName.OATH_OF_VENGENCE,
    SubClassName.OATH_OF_REDEMPTION,
    SubClassName.OATH_OF_THE_WATCHERS,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Choose a creature that you can see within range. The target must succeed on a Wisdom saving throw or be paralyzed for the duration. This spell has no effect on undead. At the end of each of its turns, the target can make another Wisdom saving throw. On a success, the spell ends on the target.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 6th level or higher, you can target one additional creature for each slot level above 5th. The creatures must be within 30 feet of each other when you target them.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Choisissez une créature que vous pouvez voir à portée. La cible doit réussir un jet de sauvegarde de Sagesse ou être paralysée pendant la durée. Ce sort n'a aucun effet sur les morts-vivants. À la fin de chacun de ses tours, la cible peut effectuer un autre jet de sauvegarde de Sagesse. En cas de réussite, le sort se termine sur la cible.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 6 ou supérieur, vous pouvez cibler une créature supplémentaire pour chaque niveau d'emplacement au-dessus du niveau 5. Les créatures doivent être à moins de 30 pieds les unes des autres lorsque vous les ciblez.",
        ],
      },
    ],
  },
};

export const INSECT_PLAGUE: Spell = {
  name: SpellName.INSECT_PLAGUE,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 300,
  area: { distance: 20, type: SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A few grains of sugar, some kernels of grain, and a smear of fat",
      fr: "Quelques grains de sucre, quelques grains de céréales et une couche de graisse",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.SORCERER,
    SubClassName.NATURE_DOMAIN,
    SubClassName.TEMPEST_DOMAIN,
    SubClassName.CIRCLE_OF_THE_LAND_DESERT,
    SubClassName.CIRCLE_OF_THE_LAND_GRASSLAND,
    SubClassName.CIRCLE_OF_THE_LAND_SWAMP,
    SubClassName.CIRCLE_OF_THE_LAND_UNDERDARK,
    SubClassName.OATH_OF_ZEAL,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Swarming, biting locusts fill a 20-foot-radius sphere centered on a point you choose within range. The sphere spreads around corners. The sphere remains for the duration, and its area is lightly obscured. The sphere's area is difficult terrain.",
          "When the area appears, each creature in it must make a Constitution saving throw. A creature takes 4d10 piercing damage on a failed save, or half as much damage on a successful one. A creature must also make this saving throw when it enters the spell's area for the first time on a turn or ends its turn there.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 6th level or higher, the damage increases by 1d10 for each slot level above 5th.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Des essaims de sauterelles mordantes remplissent une sphère de 20 pieds de rayon centrée sur un point que vous choisissez à portée. La sphère s'étend dans les coins. La sphère reste en place pendant toute la durée du sort et sa zone est légèrement obscurcie. La zone de la sphère est un terrain difficile.",
          "Lorsque la zone apparaît, chaque créature qui s'y trouve doit effectuer un jet de sauvegarde de Constitution. Une créature subit 4d10 dégâts perforants en cas d'échec, ou la moitié de ces dégâts en cas de réussite. Une créature doit également effectuer ce jet de sauvegarde lorsqu'elle entre dans la zone du sort pour la première fois au cours d'un tour ou y termine son tour.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 6 ou supérieur, les dégâts augmentent de 1d10 pour chaque niveau d'emplacement au-dessus du niveau 5.",
        ],
      },
    ],
  },
};

export const LEGEND_LORE: Spell = {
  name: SpellName.LEGEND_LORE,
  level: 5,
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
      en: "Incense worth at least 250 gp, which the spell consumes, and four ivory strips worth at least 50gp each",
      fr: "De l'encens d'une valeur d'au moins 250 po, que le sort consomme, et quatre bandes d'ivoire d'une valeur d'au moins 50gp chacune",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.WIZARD,
    SubClassName.KNOWLEDGE_DOMAIN,
    SubClassName.THE_UNDYING,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Name or describe a person, place, or object. The spell brings to your mind a brief summary of the significant lore about the thing you named. The lore might consist of current tales, forgotten stories, or even secret lore that has never been widely known. If the thing you named isn't of legendary importance, you gain no information. The more information you already have about the thing, the more precise and detailed the information you receive is.",
          `The information you learn is accurate but might be couched in figurative language. For example, if you have a mysterious magic axe on hand, the spell might yield this information: “Woe to the evildoer whose hand touches the axe, for even the haft slices the hand of the evil ones. Only a true Child of Stone, lover and beloved of Moradin, may awaken the true powers of the axe, and only with the sacred word Rudnogg on the lips."`,
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Nommez ou décrivez une personne, un lieu ou un objet. Le sort vous rappelle un bref résumé des traditions importantes concernant la chose que vous avez nommée. Ces traditions peuvent être constituées de contes actuels, d'histoires oubliées ou même de traditions secrètes qui n'ont jamais été largement connues. Si la chose que vous avez nommée n'a pas d'importance légendaire, vous n'obtenez aucune information. Plus vous avez d'informations sur la chose, plus les informations que vous recevez sont précises et détaillées.",
          `Les informations que vous apprenez sont exactes mais peuvent être formulées dans un langage figuré. Par exemple, si vous avez une mystérieuse hache magique sous la main, le sort peut vous donner cette information : « Malheur au malfaiteur dont la main touche la hache, car même le manche tranche la main des méchants. Seul un véritable Enfant de Pierre, amoureux et bien-aimé de Moradin, peut éveiller les véritables pouvoirs de la hache, et seulement avec le mot sacré Rudnogg sur les lèvres. "`,
        ],
      },
    ],
  },
};

export const MASS_CURE_WOUNDS: Spell = {
  name: SpellName.MASS_CURE_WOUNDS,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  area: { distance: 30, type: SPHERE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    SubClassName.LIFE_DOMAIN,
    SubClassName.COMMUNITY_DOMAIN,
    SubClassName.CIRCLE_OF_WILDFIRE,
    SubClassName.BATTLE_SMITH,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A wave of healing energy washes out from a point of your choice within range. Choose up to six creatures in a 30-foot-radius sphere centered on that point. Each target regains hit points equal to 3d8 + your spellcasting ability modifier. This spell has no effect on undead or constructs.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 6th level or higher, the healing increases by 1d8 for each slot level above 5th.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une vague d'énergie de guérison jaillit d'un point de votre choix à portée. Choisissez jusqu'à six créatures dans une sphère de 30 pieds de rayon centrée sur ce point. Chaque cible récupère des points de vie égaux à 3d8 + votre modificateur de capacité d'incantation. Ce sort n'a aucun effet sur les morts-vivants ou les créatures artificielles.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 6 ou supérieur, les soins augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du niveau 5.",
        ],
      },
    ],
  },
};

export const MISLEAD: Spell = {
  name: SpellName.MISLEAD,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD, SubClassName.TWILIGHT_DOMAIN],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You become invisible at the same time that an illusory double of you appears where you are standing. The double lasts for the duration, but the invisibility ends if you attack or cast a spell.",
          "You can use your action to move your illusory double up to twice your speed and make it gesture, speak, and behave in whatever way you choose.",
          "You can see through its eyes and hear through its ears as if you were located where it is. On each of your turns as a bonus action, you can switch from using its senses to using your own, or back again. While you are using its senses, you are blinded and deafened in regard to your own surroundings.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous devenez invisible en même temps qu'un double illusoire de vous-même apparaît là où vous vous trouvez. Le double dure toute la durée du sort, mais l'invisibilité prend fin si vous attaquez ou lancez un sort.",
          "Vous pouvez utiliser votre action pour déplacer votre double illusoire jusqu'à deux fois votre vitesse et le faire gesticuler, parler et se comporter comme vous le souhaitez.",
          "Vous pouvez voir à travers ses yeux et entendre à travers ses oreilles comme si vous vous trouviez à l'endroit où il se trouve. À chacun de vos tours, en tant qu'action bonus, vous pouvez passer de l'utilisation de ses sens à l'utilisation des vôtres, ou inversement. Pendant que vous utilisez ses sens, vous êtes aveuglé et assourdi par rapport à votre propre environnement.",
        ],
      },
    ],
  },
};

export const MODIFY_MEMORY: Spell = {
  name: SpellName.MODIFY_MEMORY,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD, SubClassName.TRICKERY_DOMAIN],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You attempt to reshape another creature's memories. One creature that you can see must make a Wisdom saving throw. If you are fighting the creature, it has advantage on the saving throw. On a failed save, the target becomes charmed by you for the duration. The charmed target is incapacitated and unaware of its surroundings, though it can still hear you. If it takes any damage or is targeted by another spell, this spell ends, and none of the target's memories are modified.",
          "While this charm lasts, you can affect the target's memory of an event that it experienced within the last 24 hours and that lasted no more than 10 minutes. You can permanently eliminate all memory of the event, allow the target to recall the event with perfect clarity and exacting detail, change its memory of the details of the event, or create a memory of some other event.",
          "You must speak to the target to describe how its memories are affected, and it must be able to understand your language for the modified memories to take root. Its mind fills in any gaps in the details of your description. If the spell ends before you have finished describing the modified memories, the creature's memory isn't altered. Otherwise, the modified memories take hold when the spell ends.",
          "A modified memory doesn't necessarily affect how a creature behaves, particularly if the memory contradicts the creature's natural inclinations, alignment, or beliefs. An illogical modified memory, such as implanting a memory of how much the creature enjoyed dousing itself in acid, is dismissed, perhaps as a bad dream. The DM might deem a modified memory too nonsensical to affect a creature in a significant manner.",
          "A remove curse or greater restoration spell cast on the target restores the creature's true memory.",
          "<strong>At Higher Levels.</strong> If you cast this spell using a spell slot of 6th level or higher, you can alter the target's memories of an event that took place up to 7 days ago (6th level), 30 days ago (7th level), 1 year ago (8th level), or any time in the creature's past (9th level).",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous tentez de remodeler les souvenirs d'une autre créature. Une créature que vous pouvez voir doit réussir un jet de sauvegarde de Sagesse. Si vous combattez la créature, elle a l'avantage sur le jet de sauvegarde. En cas d'échec, la cible est charmée par vous pendant la durée du sort. La cible charmée est neutralisée et inconsciente de son environnement, mais elle peut toujours vous entendre. Si elle subit des dégâts ou est ciblée par un autre sort, ce sort prend fin et aucun des souvenirs de la cible n'est modifié.",
          "Pendant que ce charme dure, vous pouvez affecter la mémoire de la cible d'un événement qu'elle a vécu au cours des dernières 24 heures et qui n'a pas duré plus de 10 minutes. Vous pouvez éliminer définitivement tout souvenir de l'événement, permettre à la cible de se souvenir de l'événement avec une clarté parfaite et des détails précis, modifier sa mémoire des détails de l'événement ou créer un souvenir d'un autre événement.",
          "Vous devez parler à la cible pour lui décrire comment ses souvenirs sont affectés, et elle doit être capable de comprendre votre langue pour que les souvenirs modifiés prennent racine. Son esprit comble les lacunes dans les détails de votre description. Si le sort se termine avant que vous ayez fini de décrire les souvenirs modifiés, la mémoire de la créature n'est pas altérée. Sinon, les souvenirs modifiés prennent le dessus lorsque le sort se termine.",
          "Un souvenir modifié n'affecte pas nécessairement le comportement d'une créature, en particulier si le souvenir contredit les inclinations naturelles, l'alignement ou les croyances de la créature. Un souvenir modifié illogique, comme l'implantation d'un souvenir de combien la créature a aimé s'arroser d'acide, est rejeté, peut-être comme un mauvais rêve. Le DM pourrait considérer qu'un souvenir modifié est trop absurde pour affecter une créature de manière significative.",
          "Un sort de suppression de malédiction ou de restauration supérieure lancé sur la cible restaure la véritable mémoire de la créature.",
          "<strong>Aux niveaux supérieurs.</strong> Si vous lancez ce sort en utilisant un emplacement de sort de niveau 6 ou supérieur, vous pouvez modifier les souvenirs de la cible d'un événement qui a eu lieu il y a 7 jours maximum (niveau 6), 30 jours (niveau 7), 1 an (niveau 8) ou n'importe quel moment dans le passé de la créature (niveau 9).",
        ],
      },
    ],
  },
};

export const PASSWALL: Spell = {
  name: SpellName.PASSWALL,
  level: 5,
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
      en: "A pinch of sesame seeds",
      fr: "Une pincée de graines de sésame",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.WIZARD,
    SubClassName.MOON_DOMAIN,
    SubClassName.CIRCLE_OF_THE_LAND_MOUNTAIN,
    SubClassName.ARMORER,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A passage appears at a point of your choice that you can see on a wooden, plaster, or stone surface (such as a wall, a ceiling, or a floor) within range, and lasts for the duration. You choose the opening's dimensions: up to 5 feet wide, 8 feet tall, and 20 feet deep. The passage creates no instability in a structure surrounding it.",
          "When the opening disappears, any creatures or objects still in the passage created by the spell are safely ejected to an unoccupied space nearest to the surface on which you cast the spell.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un passage apparaît à un endroit de votre choix que vous pouvez voir sur une surface en bois, en plâtre ou en pierre (comme un mur, un plafond ou un sol) à portée, et dure toute la durée du sort. Vous choisissez les dimensions de l'ouverture : jusqu'à 1,50 m de large, 2,40 m de haut et 6 m de profondeur. Le passage ne crée aucune instabilité dans une structure qui l'entoure.",
          "Lorsque l'ouverture disparaît, toutes les créatures ou objets encore présents dans le passage créé par le sort sont éjectés en toute sécurité vers un espace inoccupé le plus proche de la surface sur laquelle vous avez lancé le sort.",
        ],
      },
    ],
  },
};

export const PLANAR_BINDING: Spell = {
  name: SpellName.PLANAR_BINDING,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.HOUR },
  ritual: false,
  range: 60,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A jewel worth at least 1,000gp, which the spell consumes",
      fr: "Un bijou d'une valeur d'au moins 1 000gp, que le sort consomme",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: false,
  school: ABJURATION,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.WIZARD,
    SubClassName.ARCANA_DOMAIN,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "With this spell, you attempt to bind a celestial, an elemental, a fey, or a fiend to your service. The creature must be within range for the entire casting of the spell. (Typically, the creature is first summoned into the center of an inverted magic circle in order to keep it trapped while this spell is cast.) At the completion of the casting, the target must make a Charisma saving throw. On a failed save, it is bound to serve you for the duration. If the creature was summoned or created by another spell, that spell's duration is extended to match the duration of this spell.",
          "A bound creature must follow your instructions to the best of its ability. You might command the creature to accompany you on an adventure, to guard a location, or to deliver a message. The creature obeys the letter of your instructions, but if the creature is hostile to you, it strives to twist your words to achieve its own objectives. If the creature carries out your instructions completely before the spell ends, it travels to you to report this fact if you are on the same plane of existence. If you are on a different plane of existence, it returns to the place where you bound it and remains there until the spell ends.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of a higher level, the duration increases to 10 days with a 6th-level slot, to 30 days with a 7th- level slot, to 180 days with an 8th-level slot, and to a year and a day with a 9th-level spell slot.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Avec ce sort, vous tentez de lier un céleste, un élémentaire, une fée ou un démon à votre service. La créature doit être à portée pendant toute la durée du sort. (En général, la créature est d'abord invoquée au centre d'un cercle magique inversé afin de la maintenir piégée pendant que ce sort est lancé.) À la fin du lancement, la cible doit faire un jet de sauvegarde de Charisme. En cas d'échec, elle est liée à vous servir pendant toute la durée du sort. Si la créature a été invoquée ou créée par un autre sort, la durée de ce sort est prolongée pour correspondre à la durée de ce sort.",
          "Une créature liée doit suivre vos instructions au mieux de ses capacités. Vous pouvez ordonner à la créature de vous accompagner dans une aventure, de garder un lieu ou de délivrer un message. La créature obéit à la lettre de vos instructions, mais si elle vous est hostile, elle s'efforce de déformer vos paroles pour atteindre ses propres objectifs. Si la créature exécute complètement vos instructions avant la fin du sort, elle se rend chez vous pour vous signaler ce fait si vous êtes sur le même plan que lui. existence. Si vous êtes sur un autre plan d'existence, il retourne à l'endroit où vous l'avez lié et y reste jusqu'à la fin du sort.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort d'un niveau supérieur, la durée augmente à 10 jours avec un emplacement de niveau 6, à 30 jours avec un emplacement de niveau 7, à 180 jours avec un emplacement de niveau 8 et à un an et un jour avec un emplacement de sort de niveau 9.",
        ],
      },
    ],
  },
};

export const RAISE_DEAD: Spell = {
  name: SpellName.RAISE_DEAD,
  level: 5,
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
      en: "A diamond worth at least 500gp, which the spell consumes",
      fr: "Un diamant d'une valeur d'au moins 500 po, que le sort consomme",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.PALADIN,
    SubClassName.LIFE_DOMAIN,
    SubClassName.GRAVE_DOMAIN,
    SubClassName.ALCHEMIST,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You return a dead creature you touch to life, provided that it has been dead no longer than 10 days. If the creature's soul is both willing and at liberty to rejoin the body, the creature returns to life with 1 hit point.",
          "This spell also neutralizes any poisons and cures nonmagical diseases that affected the creature at the time it died. This spell doesn't, however, remove magical diseases, curses, or similar effects; if these aren't first removed prior to casting the spell, they take effect when the creature returns to life. The spell can't return an undead creature to life.",
          "This spell closes all mortal wounds, but it doesn't restore missing body parts. If the creature is lacking body parts or organs integral for its survival--its head, for instance--the spell automatically fails.",
          "Coming back from the dead is an ordeal. The target takes a −4 penalty to all attack rolls, saving throws, and ability checks. Every time the target finishes a long rest, the penalty is reduced by 1 until it disappears.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous redonnez la vie à une créature morte que vous touchez, à condition qu'elle ne soit pas morte depuis plus de 10 jours. Si l'âme de la créature est à la fois désireuse et libre de rejoindre le corps, la créature revient à la vie avec 1 point de vie.",
          "Ce sort neutralise également tous les poisons et guérit les maladies non magiques qui affectaient la créature au moment de sa mort. Ce sort ne supprime cependant pas les maladies magiques, les malédictions ou les effets similaires ; si ceux-ci ne sont pas d'abord supprimés avant de lancer le sort, ils prennent effet lorsque la créature revient à la vie. Le sort ne peut pas ramener à la vie une créature morte-vivante.",
          "Ce sort ferme toutes les blessures mortelles, mais il ne restaure pas les parties du corps manquantes. Si la créature manque de parties du corps ou d'organes essentiels à sa survie (sa tête, par exemple), le sort échoue automatiquement.",
          "Revenir d'entre les morts est une épreuve. La cible subit une pénalité de -4 à tous les jets d'attaque, de sauvegarde et de caractéristique. Chaque fois que la cible termine un long repos, la pénalité est réduit de 1 jusqu'à ce qu'il disparaisse.",
        ],
      },
    ],
  },
};

export const RARYS_TELEPTHIC_BOND: Spell = {
  name: SpellName.RARYS_TELEPATHIC_BOND,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: true,
  range: 30,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Pieces of eggshell from two different kinds of creatures",
      fr: "Morceaux de coquille d'œuf provenant de deux espèces différentes de créatures",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You forge a telepathic link among up to eight willing creatures of your choice within range, psychically linking each creature to all the others for the duration. Creatures with Intelligence scores of 2 or less aren’t affected by this spell.",
          "Until the spell ends, the targets can communicate telepathically through the bond whether or not they have a common language. The communication is possible over any distance, though it can’t extend to other planes of existence.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez un lien télépathique entre huit créatures consentantes de votre choix à portée, reliant psychiquement chaque créature à toutes les autres pendant la durée du sort. Les créatures avec des scores d'intelligence de 2 ou moins ne sont pas affectées par ce sort.",
          "Jusqu'à la fin du sort, les cibles peuvent communiquer par télépathie grâce au lien, qu'elles aient ou non une langue commune. La communication est possible sur n'importe quelle distance, bien qu'elle ne puisse pas s'étendre à d'autres plans d'existence.",
        ],
      },
    ],
  },
};

export const REINCARNATE: Spell = {
  name: SpellName.REINCARNATE,
  level: 5,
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
      en: "Rare oils and unguents worth at least 1,000gp, which the spell consumes",
      fr: "Des huiles et onguents rares d'une valeur d'au moins 1 000 po, que le sort consomme",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a dead humanoid or a piece of a dead humanoid. Provided that the creature has been dead no longer than 10 days, the spell forms a new adult body for it and then calls the soul to enter that body. If the target's soul isn't free or willing to do so, the spell fails.",
          "The magic fashions a new body for the creature to inhabit, which likely causes the creature's race to change. The DM rolls a d100 and consults the following table to determine what form the creature takes when restored to life, or the DM chooses a form.",
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px]><th className='py-3 px-5 border border-b-slate-300'>d100</th><th className='py-3 px-5 border border-b-slate-300'>Species</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>01-04</td><td className='py-1 px-5 text-center border border-b-slate-300'>Dragonborn</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>05-13</td><td className='py-1 px-5 text-center border border-b-slate-300'>Dwarf, hill</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>14-21</td><td className='py-1 px-5 text-center border border-b-slate-300'>Dwarf, mountain</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>22-25</td><td className='py-1 px-5 text-center border border-b-slate-300'>Elf, dark</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>26-34</td><td className='py-1 px-5 text-center border border-b-slate-300'>Elf, high</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>35-42</td><td className='py-1 px-5 text-center border border-b-slate-300'>Elf, wood</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>43-46</td><td className='py-1 px-5 text-center border border-b-slate-300'>Gnome, forest</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>47-52</td><td className='py-1 px-5 text-center border border-b-slate-300'>Gnome, rock</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>53-56</td><td className='py-1 px-5 text-center border border-b-slate-300'>Half-elf</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>57-60</td><td className='py-1 px-5 text-center border border-b-slate-300'>Half-orc</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>61-68</td><td className='py-1 px-5 text-center border border-b-slate-300'>Halfling, lightfoot</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>69-76</td><td className='py-1 px-5 text-center border border-b-slate-300'>Halfling, stout</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>77-96</td><td className='py-1 px-5 text-center border border-b-slate-300'>Human</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>97-100</td><td className='py-1 px-5 text-center border border-b-slate-300'>Tiefling</td></tr></tbody></table></div>",
          "The reincarnated creature recalls its former life and experiences. It retains the capabilities it had in its original form, except it exchanges its original race for the new one and changes its racial traits accordingly.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez un humanoïde mort ou un morceau d'humanoïde mort. À condition que la créature ne soit pas morte depuis plus de 10 jours, le sort lui forme un nouveau corps adulte et appelle ensuite l'âme à entrer dans ce corps. Si l'âme de la cible n'est pas libre ou disposée à le faire, le sort échoue.",
          "La magie façonne un nouveau corps pour la créature, ce qui entraîne probablement un changement de race de la créature. Le DM lance un d100 et consulte la table suivante pour déterminer la forme que prend la créature lorsqu'elle revient à la vie, ou le DM choisit une forme.",
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px]><th className='py-3 px-5 border d100</th><th className='py-3 px-5 border border-b-slate-300'>Espèce</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>01-04</td><td className='py-1 px-5 text-center border border-b-slate-300'>Dragonborn</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>05-13</td><td className='py-1 px-5 text-center border border-b-slate-300'>Nain, colline</td></tr><tr><td className='py-1 px-5 text-center border 14-21</td><td className='py-1 px-5 text-center border border-b-slate-300'>Nain, montagne</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>22-25</td><td className='py-1 px-5 text-center border border-b-slate-300'>Elfe, sombre</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>26-34</td><td className='py-1 px-5 text-center border border-b-slate-300'>Elfe, haut</td></tr><tr><td className='py-1 px-5 text-center border 35-42</td><td className='py-1 px-5 text-center border border-b-slate-300'>Elfe, bois</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>43-46</td><td className='py-1 px-5 text-center border border-b-slate-300'>Gnome, forêt</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>47-52</td><td className='py-1 px-5 text-center border border-b-slate-300'>Gnome, rocher</td></tr><tr><td className='py-1 px-5 text-center border 53-56</td><td className='py-1 px-5 text-center border border-b-slate-300'>Demi-elfe</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>57-60</td><td className='py-1 px-5 text-center border border-b-slate-300'>Demi-orque</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>61-68</td><td className='py-1 px-5 text-center border border-b-slate-300'>Halfling, pied-léger</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>69-76</td><td className='py-1 px-5 text-center border border-b-slate-300'>Halfling, robuste</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>77-96</td><td className='py-1 px-5 text-center border border-b-slate-300'>Humain</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>97-100</td><td className='py-1 px-5 text-center border border-b-slate-300'>Tieffling</td></tr></tbody></table></div>",
          "La créature réincarnée se souvient de sa vie antérieure et ses expériences. Il conserve les capacités qu'il avait dans sa forme originale, sauf qu'il échange sa race d'origine contre la nouvelle et change ses traits raciaux en conséquence.",
        ],
      },
    ],
  },
};

export const SCRYING: Spell = {
  name: SpellName.SCRYING,
  level: 5,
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
      en: "A focus worth at least 1,000gp, such as a crystal ball, a silver mirror, or a font filled with holy water",
      fr: "Un objet de concentration valant au moins 1000gp, comme une boule de cristal, un miroir en argent ou une fontaine remplie d'eau bénite",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: DIVINATION,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    SubClassName.KNOWLEDGE_DOMAIN,
    SubClassName.LIGHT_DOMAIN,
    SubClassName.CIRCLE_OF_THE_LAND_COAST,
    SubClassName.CIRCLE_OF_THE_LAND_SWAMP,
    SubClassName.OATH_OF_VENGENCE,
    SubClassName.OATH_OF_THE_WATCHERS,
    SubClassName.OATH_OF_ZEAL,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can see and hear a particular creature you choose that is on the same plane of existence as you. The target must make a Wisdom saving throw, which is modified by how well you know the target and the sort of physical connection you have to it. If a target knows you're casting this spell, it can fail the saving throw voluntarily if it wants to be observed.",
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px]><th className='py-3 px-5 border border-b-slate-300'>Knowledge</th><th className='py-3 px-5 border border-b-slate-300'>Save Modifier</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Secondhand (you have heard of the target)</td><td className='py-1 px-5 text-center border border-b-slate-300'>+5</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Firsthand (you have met the target)</td><td className='py-1 px-5 text-center border border-b-slate-300'>0</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Familiar (you know the target well)</td><td className='py-1 px-5 text-center border border-b-slate-300'>-5</td></tr></tbody></table></div>",
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px]><th className='py-3 px-5 border border-b-slate-300'>Connection</th><th className='py-3 px-5 border border-b-slate-300'>Save Modifier</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Likeness or picture</td><td className='py-1 px-5 text-center border border-b-slate-300'>-2</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Possession or garment</td><td className='py-1 px-5 text-center border border-b-slate-300'>-4</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Body part, lock of hair, bit of nail, or the like</td><td className='py-1 px-5 text-center border border-b-slate-300'>-10</td></tr></tbody></table></div>",
          "On a successful save, the target isn't affected, and you can't use this spell against it again for 24 hours.",
          "On a failed save, the spell creates an invisible sensor within 10 feet of the target. You can see and hear through the sensor as if you were there. The sensor moves with the target, remaining within 10 feet of it for the duration. A creature that can see invisible objects sees the sensor as a luminous orb about the size of your fist.",
          "Instead of targeting a creature, you can choose a location you have seen before as the target of this spell. When you do, the sensor appears at that location and doesn't move.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez voir et entendre une créature particulière que vous choisissez et qui se trouve sur le même plan d'existence que vous. La cible doit effectuer un jet de sauvegarde de Sagesse, qui est modifié par votre connaissance de la cible et le type de connexion physique que vous avez avec elle. Si une cible sait que vous lancez ce sort, elle peut échouer volontairement au jet de sauvegarde si elle veut être observée.",
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px]><th className='py-3 px-5 border border-b-slate-300'>Connaissance</th><th className='py-3 px-5 border border-b-slate-300'>Modificateur de sauvegarde</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>D'occasion (vous avez entendu parler de la cible)</td><td className='py-1 px-5 text-center border border-b-slate-300'>+5</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>De première main (vous avez rencontré la cible)</td><td className='py-1 px-5 text-center border border-b-slate-300'>0</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Familier (vous connaissez bien la cible)</td><td className='py-1 px-5 text-center border border-b-slate-300'>-5</td></tr></tbody></table></div>",
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px]><th className='py-3 px-5 border border-b-slate-300'>Connexion</th><th className='py-3 px-5 border border-b-slate-300'>Modificateur d'enregistrement</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Ressemblance ou image</td><td className='py-1 px-5 text-center border border-b-slate-300'>-2</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Possession ou vêtement</td><td className='py-1 px-5 text-center border border-b-slate-300'>-4</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Partie du corps, mèche de cheveux, morceau d'ongle ou similaire</td><td className='py-1 px-5 text-center border border-b-slate-300'>-10</td></tr></tbody></table></div>",
          "En cas de sauvegarde réussie, la cible n'est pas affectée et vous ne pouvez plus utiliser ce sort contre elle pendant 24 heures.",
          "En cas d'échec, le sort crée un capteur invisible à l'intérieur 10 pieds de la cible. Vous pouvez voir et entendre à travers le capteur comme si vous y étiez. Le capteur se déplace avec la cible, restant à 10 pieds de celle-ci pendant toute la durée du sort. Une créature qui peut voir des objets invisibles voit le capteur comme un orbe lumineux de la taille de votre poing.",
          "Au lieu de cibler une créature, vous pouvez choisir un endroit que vous avez déjà vu comme cible de ce sort. Lorsque vous le faites, le capteur apparaît à cet endroit et ne bouge pas.",
        ],
      },
    ],
  },
};

export const SEEMING: Spell = {
  name: SpellName.SEEMING,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: ILLUSION,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WIZARD,
    SubClassName.NIGHT_DOMAIN,
    SubClassName.THE_ARCHFEY,
    SubClassName.THE_GENIE,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell allows you to change the appearance of any number of creatures that you can see within range. You give each target you choose a new, illusory appearance. An unwilling target can make a Charisma saving throw, and if it succeeds, it is unaffected by this spell.",
          "The spell disguises physical appearance as well as clothing, armor, weapons, and equipment. You can make each creature seem 1 foot shorter or taller and appear thin, fat, or in between. You can't change a target's body type, so you must choose a form that has the same basic arrangement of limbs. Otherwise, the extent of the illusion is up to you. The spell lasts for the duration, unless you use your action to dismiss it sooner.",
          "The changes wrought by this spell fail to hold up to physical inspection. For example, if you use this spell to add a hat to a creature's outfit, objects pass through the hat, and anyone who touches it would feel nothing or would feel the creature's head and hair. If you use this spell to appear thinner than you are, the hand of someone who reaches out to touch you would bump into you while it was seemingly still in midair.",
          "A creature can use its action to inspect a target and make an Intelligence (Investigation) check against your spell save DC. If it succeeds, it becomes aware that the target is disguised.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort vous permet de changer l'apparence de n'importe quel nombre de créatures que vous pouvez voir à portée. Vous donnez à chaque cible que vous choisissez une nouvelle apparence illusoire. Une cible non consentante peut faire un jet de sauvegarde de Charisme, et si elle réussit, elle n'est pas affectée par ce sort.",
          "Le sort dissimule l'apparence physique ainsi que les vêtements, l'armure, les armes et l'équipement. Vous pouvez faire en sorte que chaque créature paraisse plus petite ou plus grande de 1 pied et qu'elle paraisse mince, grosse ou entre les deux. Vous ne pouvez pas changer le type de corps d'une cible, vous devez donc choisir une forme qui a la même disposition de base des membres. Sinon, l'étendue de l'illusion dépend de vous. Le sort dure toute la durée, à moins que vous n'utilisiez votre action pour le dissiper plus tôt.",
          "Les changements apportés par ce sort ne résistent pas à une inspection physique. Par exemple, si vous utilisez ce sort pour ajouter un chapeau à la tenue d'une créature, les objets passent à travers le chapeau et quiconque le touche ne ressentira rien ou sentira la tête et les cheveux de la créature. Si vous utilisez ce sort pour Si vous paraissez plus mince que vous ne l'êtes, la main de quelqu'un qui vous toucherait vous heurterait alors qu'elle semble encore en l'air.",
          "Une créature peut utiliser son action pour inspecter une cible et faire un jet d'Intelligence (Investigation) contre le DC de sauvegarde de votre sort. Si elle réussit, elle se rend compte que la cible est déguisée.",
        ],
      },
    ],
  },
};

export const SWIFT_QUIVER: Spell = {
  name: SpellName.SWIFT_QUIVER,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A quiver containing at least one piece of ammunition",
      fr: "Un carquois contenant au moins une munition",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ILLUSION,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.RANGER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You transmute your quiver so it produces an endless supply of nonmagical ammunition, which seems to leap into your hand when you reach for it.",
          "On each of your turns until the spell ends, you can use a bonus action to make two attacks with a weapon that uses ammunition from the quiver. Each time you make such a ranged attack, your quiver magically replaces the piece of ammunition you used with a similar piece of nonmagical ammunition. Any pieces of ammunition created by this spell disintegrate when the spell ends. If the quiver leaves your possession, the spell ends.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous transmutez votre carquois pour qu'il produise une réserve infinie de munitions non magiques, qui semblent sauter dans votre main lorsque vous les attrapez.",
          "À chacun de vos tours jusqu'à la fin du sort, vous pouvez utiliser une action bonus pour effectuer deux attaques avec une arme qui utilise des munitions du carquois. Chaque fois que vous effectuez une telle attaque à distance, votre carquois remplace magiquement la munition que vous avez utilisée par une munition non magique similaire. Toutes les munitions créées par ce sort se désintègrent lorsque le sort se termine. Si le carquois quitte votre possession, le sort prend fin.",
        ],
      },
    ],
  },
};

export const TELEKINESIS: Spell = {
  name: SpellName.TELEKINESIS,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.SORCERER,
    ClassName.WIZARD,
    SubClassName.THE_GREAT_OLD_ONE,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You gain the ability to move or manipulate creatures or objects by thought. When you cast the spell, and as your action each round for the duration, you can exert your will on one creature or object that you can see within range, causing the appropriate effect below. You can affect the same target round after round, or choose a new one at any time. If you switch targets, the prior target is no longer affected by the spell.",
          "<strong>Creature.</strong> You can try to move a Huge or smaller creature. Make an ability check with your spellcasting ability contested by the creature's Strength check. If you win the contest, you move the creature up to 30 feet in any direction, including upward but not beyond the range of this spell. Until the end of your next turn, the creature is restrained in your telekinetic grip. A creature lifted upward is suspended in mid-air.",
          "On subsequent rounds, you can use your action to attempt to maintain your telekinetic grip on the creature by repeating the contest.",
          "<strong>Object.</strong> You can try to move an object that weighs up to 1,000 pounds. If the object isn't being worn or carried, you automatically move it up to 30 feet in any direction, but not beyond the range of this spell.",
          "If the object is worn or carried by a creature, you must make an ability check with your spellcasting ability contested by that creature's Strength check. If you succeed, you pull the object away from that creature and can move it up to 30 feet in any direction but not beyond the range of this spell.",
          "You can exert fine control on objects with your telekinetic grip, such as manipulating a simple tool, opening a door or a container, stowing or retrieving an item from an open container, or pouring the contents from a vial.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous obtenez la capacité de déplacer ou de manipuler des créatures ou des objets par la pensée. Lorsque vous lancez le sort, et comme action à chaque round pendant sa durée, vous pouvez exercer votre volonté sur une créature ou un objet que vous pouvez voir à portée, provoquant l'effet approprié ci-dessous. Vous pouvez affecter la même cible tour après tour, ou en choisir une nouvelle à tout moment. Si vous changez de cible, la cible précédente n'est plus affectée par le sort.",
          "<strong>Créature.</strong> Vous pouvez essayer de déplacer une créature de taille Géante ou plus petite. Effectuez un test de caractéristique avec votre capacité de lancement de sorts contesté par le test de Force de la créature. Si vous remportez le concours, vous déplacez la créature jusqu'à 30 pieds dans n'importe quelle direction, y compris vers le haut mais pas au-delà de la portée de ce sort. Jusqu'à la fin de votre prochain tour, la créature est retenue par votre emprise télékinétique. Une créature soulevée vers le haut est suspendue dans les airs.",
          "Lors des tours suivants, vous pouvez utiliser votre action pour tenter de maintenir votre emprise télékinétique sur la créature en répétant le concours.",
          "<strong>Objet.</strong> Vous pouvez essayer de déplacer un objet qui pèse jusqu'à 1 000 livres. Si l'objet n'est pas porté ou transporté, vous le déplacez automatiquement jusqu'à 30 pieds dans n'importe quelle direction, mais pas au-delà de la portée de ce sort.",
          "Si l'objet est porté ou transporté par une créature, vous devez faire un test de caractéristique avec votre capacité d'incantation contestée par le test de Force de cette créature. Si vous réussissez, vous éloignez l'objet de cette créature et pouvez le déplacer jusqu'à 30 pieds dans n'importe quelle direction, mais pas au-delà de la portée de ce sort.",
          "Vous pouvez exercer un contrôle précis sur les objets avec votre prise télékinétique, comme manipuler un outil simple, ouvrir une porte ou un conteneur, ranger ou récupérer un objet d'un conteneur ouvert, ou verser le contenu d'une fiole.",
        ],
      },
    ],
  },
};

export const TELEPORTATION_CIRCLE: Spell = {
  name: SpellName.TELEPORTATION_CIRCLE,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 10,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.MATERIAL],
    material: {
      en: "Rare chalks and inks infused with precious gems worth 50gp, which the spell consumes",
      fr: "Craies et encres rares infusées de pierres précieuses d'une valeur de 50gp, que le sort consomme",
    },
  },
  duration: { value: 1, unit: TimeUnit.ROUND },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WIZARD,
    SubClassName.ARCANA_DOMAIN,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "As you cast the spell, you draw a 10-foot-diameter circle on the ground inscribed with sigils that link your location to a permanent teleportation circle of your choice whose sigil sequence you know and that is on the same plane of existence as you. A shimmering portal opens within the circle you drew and remains open until the end of your next turn. Any creature that enters the portal instantly appears within 5 feet of the destination circle or in the nearest unoccupied space if that space is occupied.",
          "Many major temples, guilds, and other important places have permanent teleportation circles inscribed somewhere within their confines. Each such circle includes a unique sigil sequence--a string of magical runes arranged in a particular pattern. When you first gain the ability to cast this spell, you learn the sigil sequences for two destinations on the Material Plane, determined by the DM. You can learn additional sigil sequences during your adventures. You can commit a new sigil sequence to memory after studying it for 1 minute.",
          "You can create a permanent teleportation circle by casting this spell in the same location every day for one year. You need not use the circle to teleport when you cast the spell in this way.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous lancez le sort, vous dessinez un cercle de 10 pieds de diamètre sur le sol, inscrit avec des sceaux qui relient votre emplacement à un cercle de téléportation permanent de votre choix dont vous connaissez la séquence de sceaux et qui se trouve sur le même plan d'existence que vous. Un portail scintillant s'ouvre dans le cercle que vous avez dessiné et reste ouvert jusqu'à la fin de votre prochain tour. Toute créature qui entre dans le portail apparaît instantanément à moins de 5 pieds du cercle de destination ou dans l'espace inoccupé le plus proche si cet espace est occupé.",
          "De nombreux temples, guildes et autres lieux importants ont des cercles de téléportation permanents inscrits quelque part dans leurs limites. Chacun de ces cercles comprend une séquence de sceaux unique - une chaîne de runes magiques disposées selon un motif particulier. Lorsque vous obtenez pour la première fois la capacité de lancer ce sort, vous apprenez les séquences de sceaux pour deux destinations sur le plan matériel, déterminées par le MD. Vous pouvez apprendre des séquences de sceaux supplémentaires au cours de vos aventures. Vous pouvez mémoriser une nouvelle séquence de sceaux après l'avoir étudiée pendant 1 minute.",
          "Vous pouvez créer un cercle de téléportation permanent en lançant ce sort au même endroit tous les jours pendant un an. Vous n'avez pas besoin d'utiliser le cercle pour vous téléporter lorsque vous lancez le sort de cette manière.",
        ],
      },
    ],
  },
};

export const TREE_STRIDE: Spell = {
  name: SpellName.TREE_STRIDE,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.DRUID,
    ClassName.RANGER,
    SubClassName.NATURE_DOMAIN,
    SubClassName.CIRCLE_OF_THE_LAND_FOREST,
    SubClassName.OATH_OF_THE_ANCIENTS,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You gain the ability to enter a tree and move from inside it to inside another tree of the same kind within 500 feet. Both trees must be living and at least the same size as you. You must use 5 feet of movement to enter a tree. You instantly know the location of all other trees of the same kind within 500 feet and, as part of the move used to enter the tree, can either pass into one of those trees or step out of the tree you're in. You appear in a spot of your choice within 5 feet of the destination tree, using another 5 feet of movement. If you have no movement left, you appear within 5 feet of the tree you entered.",
          "You can use this transportation ability once per round for the duration. You must end each turn outside a tree.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous obtenez la capacité d'entrer dans un arbre et de vous déplacer de l'intérieur vers un autre arbre du même type dans un rayon de 500 pieds. Les deux arbres doivent être vivants et au moins de la même taille que vous. Vous devez utiliser 5 pieds de mouvement pour entrer dans un arbre. Vous connaissez instantanément l'emplacement de tous les autres arbres du même type dans un rayon de 500 pieds et, dans le cadre du mouvement utilisé pour entrer dans l'arbre, vous pouvez soit passer dans l'un de ces arbres, soit sortir de l'arbre dans lequel vous vous trouvez. Vous apparaissez à l'endroit de votre choix dans un rayon de 5 pieds de l'arbre de destination, en utilisant 5 pieds de mouvement supplémentaire. Si vous n'avez plus de mouvement, vous apparaissez dans un rayon de 5 pieds de l'arbre dans lequel vous êtes entré.",
          "Vous pouvez utiliser cette capacité de transport une fois par tour pendant toute la durée. Vous devez terminer chaque tour à l'extérieur d'un arbre.",
        ],
      },
    ],
  },
};

export const WALL_OF_FORCE: Spell = {
  name: SpellName.WALL_OF_FORCE,
  level: 5,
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
      en: "A pinch of powder made by crushing a clear gemstone",
      fr: "Une pincée de poudre obtenue en écrasant une pierre précieuse transparente",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.WIZARD,
    SubClassName.OATH_OF_REDEMPTION,
    SubClassName.ARTILLERIST,
    SubClassName.ARMORER,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "An invisible wall of force springs into existence at a point you choose within range. The wall appears in any orientation you choose, as a horizontal or vertical barrier or at an angle. It can be free floating or resting on a solid surface. You can form it into a hemispherical dome or a sphere with a radius of up to 10 feet, or you can shape a flat surface made up of ten 10-foot-by-10-foot panels. Each panel must be contiguous with another panel. In any form, the wall is 1/4 inch thick. It lasts for the duration. If the wall cuts through a creature's space when it appears, the creature is pushed to one side of the wall (your choice which side).",
          "Nothing can physically pass through the wall. It is immune to all damage and can't be dispelled by dispel magic. A disintegrate spell destroys the wall instantly, however. The wall also extends into the Ethereal Plane, blocking ethereal travel through the wall.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un mur de force invisible apparaît à un point que vous choisissez dans la portée. Le mur apparaît dans n'importe quelle orientation que vous choisissez, comme une barrière horizontale ou verticale ou à un angle. Il peut flotter librement ou reposer sur une surface solide. Vous pouvez le former en un dôme hémisphérique ou une sphère avec un rayon allant jusqu'à 10 pieds, ou vous pouvez façonner une surface plane composée de dix panneaux de 10 pieds sur 10 pieds. Chaque panneau doit être contigu à un autre panneau. Quelle que soit sa forme, le mur a une épaisseur de 1/4 de pouce. Il dure toute la durée. Si le mur traverse l'espace d'une créature lorsqu'il apparaît, la créature est poussée d'un côté du mur (votre choix de quel côté).",
          "Rien ne peut physiquement traverser le mur. Il est immunisé contre tous les dégâts et ne peut pas être dissipé par la magie de dissipation. Un sort de désintégration détruit cependant le mur instantanément. Le mur s'étend également dans le plan éthéré, bloquant le voyage éthéré à travers le mur.",
        ],
      },
    ],
  },
};

export const WALL_OF_STONE: Spell = {
  name: SpellName.WALL_OF_STONE,
  level: 5,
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
      en: "A small block of granite",
      fr: "Un petit bloc de granit",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.DRUID,
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
    SubClassName.CIRCLE_OF_THE_LAND_DESERT,
    SubClassName.CIRCLE_OF_THE_LAND_MOUNTAIN,
    SubClassName.THE_GENIE,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A nonmagical wall of solid stone springs into existence at a point you choose within range. The wall is 6 inches thick and is composed of ten 10-foot- by-10-foot panels. Each panel must be contiguous with at least one other panel. Alternatively, you can create 10-foot-by-20-foot panels that are only 3 inches thick.",
          "If the wall cuts through a creature's space when it appears, the creature is pushed to one side of the wall (your choice). If a creature would be surrounded on all sides by the wall (or the wall and another solid surface), that creature can make a Dexterity saving throw. On a success, it can use its reaction to move up to its speed so that it is no longer enclosed by the wall.",
          "The wall can have any shape you desire, though it can't occupy the same space as a creature or object. The wall doesn't need to be vertical or rest on any firm foundation. It must, however, merge with and be solidly supported by existing stone. Thus, you can use this spell to bridge a chasm or create a ramp.",
          "If you create a span greater than 20 feet in length, you must halve the size of each panel to create supports. You can crudely shape the wall to create crenellations, battlements, and so on.",
          "The wall is an object made of stone that can be damaged and thus breached. Each panel has AC 15 and 30 hit points per inch of thickness. Reducing a panel to 0 hit points destroys it and might cause connected panels to collapse at the DM's discretion.",
          "If you maintain your concentration on this spell for its whole duration, the wall becomes permanent and can't be dispelled. Otherwise, the wall disappears when the spell ends.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un mur non magique de pierre solide apparaît à un point que vous choisissez dans la portée. Le mur a une épaisseur de 6 pouces et est composé de dix panneaux de 10 pieds sur 10 pieds. Chaque panneau doit être contigu à au moins un autre panneau. Alternativement, vous pouvez créer des panneaux de 10 pieds sur 20 pieds qui ne font que 3 pouces d'épaisseur.",
          "Si le mur traverse l'espace d'une créature lorsqu'il apparaît, la créature est poussée d'un côté du mur (votre choix). Si une créature est entourée de tous côtés par le mur (ou le mur et une autre surface solide), cette créature peut faire un jet de sauvegarde de Dextérité. En cas de réussite, elle peut utiliser sa réaction pour se déplacer jusqu'à sa vitesse afin de ne plus être enfermée par le mur.",
          "Le mur peut avoir la forme que vous désirez, bien qu'il ne puisse pas occuper le même espace qu'une créature ou un objet. Le mur n'a pas besoin d'être vertical ou de reposer sur une fondation solide. Il doit cependant fusionner avec la pierre existante et être solidement soutenu par elle. Ainsi, vous peut utiliser ce sort pour combler un gouffre ou créer une rampe.",
          "Si vous créez une portée supérieure à 20 pieds de longueur, vous devez réduire de moitié la taille de chaque panneau pour créer des supports. Vous pouvez façonner grossièrement le mur pour créer des créneaux, des remparts, etc.",
          "Le mur est un objet en pierre qui peut être endommagé et donc percé. Chaque panneau a une AC de 15 et 30 points de vie par pouce d'épaisseur. Réduire un panneau à 0 point de vie le détruit et peut provoquer l'effondrement des panneaux connectés à la discrétion du DM.",
          "Si vous maintenez votre concentration sur ce sort pendant toute sa durée, le mur devient permanent et ne peut pas être dissipé. Sinon, le mur disparaît lorsque le sort se termine.",
        ],
      },
    ],
  },
};

export const FIFTH_LEVEL_SPELLS_2014: Spell[] = [
  ANIMATE_OBJECTS,
  ANTILIFE_SHELL,
  AWAKEN,
  BANISHING_SMITE,
  BIGBYS_HAND,
  CIRCLE_OF_POWER,
  CLOUDKILL,
  COMMUNE,
  COMMUNE_WITH_NATURE,
  CONE_OF_COLD,
  CONJURE_ELEMENTAL,
  CONJURE_VOLLEY,
  CONTACT_OTHER_PLANE,
  CONTAGION,
  CREATION,
  DESTRUCTIVE_WAVE,
  DISPEL_EVIL_AND_GOOD,
  DOMINATE_PERSON,
  DREAM,
  FLAME_STRIKE,
  GEAS,
  GREATER_RESTORATION,
  HALLOW,
  HOLD_MONSTER,
  INSECT_PLAGUE,
  LEGEND_LORE,
  MASS_CURE_WOUNDS,
  MISLEAD,
  MODIFY_MEMORY,
  PASSWALL,
  PLANAR_BINDING,
  RAISE_DEAD,
  RARYS_TELEPTHIC_BOND,
  REINCARNATE,
  SCRYING,
  SEEMING,
  SWIFT_QUIVER,
  TELEKINESIS,
  TELEPORTATION_CIRCLE,
  TREE_STRIDE,
  WALL_OF_FORCE,
  WALL_OF_STONE,
];
