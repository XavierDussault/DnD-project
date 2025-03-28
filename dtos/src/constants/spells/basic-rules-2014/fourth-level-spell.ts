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
import { CUBE, CYLINDER, SPHERE } from "../area-shape";
import { SpellComponent } from "~dtos/enums/spells/spellComponents";

export const ARCANE_EYE: Spell = {
  name: SpellName.ARCANE_EYE,
  level: 4,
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
      en: "A bit of bat fur",
      fr: "Un peu de fourrure de chauve-souris",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.WIZARD,
    ClassName.ARTIFICER,
    SubClassName.KNOWLEDGE_DOMAIN,
    SubClassName.ARCANA_DOMAIN,
    SubClassName.INQUISITION_DOMAIN,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create an invisible, magical eye within range that hovers in the air for the duration.",
          "You mentally receive visual information from the eye, which has normal vision and darkvision out to 30 feet. The eye can look in every direction.",
          "As an action, you can move the eye up to 30 feet in any direction. There is no limit to how far away from you the eye can move, but it can't enter another plane of existence. A solid barrier blocks the eye's movement, but the eye can pass through an opening as small as 1 inch in diameter.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un mur de vent fort s'élève du sol à un point que vous choisissez dans la portée. Vous pouvez construire un mur jusqu'à 50 pieds de long, 15 pieds de haut et 1 pied d'épaisseur. Vous pouvez façonner le mur comme vous le souhaitez tant qu'il forme un chemin continu le long du sol. Le mur dure pendant toute la durée.",
          "Lorsque le mur apparaît, chaque créature dans sa zone doit faire un jet de sauvegarde de Force. Une créature subit 3d8 dégâts contondants en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "Le vent fort maintient le brouillard, la fumée et les autres gaz à distance. Les créatures ou objets volants de petite taille ou plus petits ne peuvent pas traverser le mur. Les matériaux légers et en vrac apportés dans le mur volent vers le haut. Les flèches, les carreaux et autres projectiles ordinaires lancés sur des cibles derrière le mur sont déviés vers le haut et ratent automatiquement leur cible. (Les rochers lancés par des géants ou des engins de siège, et les projectiles similaires, ne sont pas affectés.) Les créatures sous forme gazeuse ne peuvent pas le traverser.",
        ],
      },
    ],
  },
};

export const AURA_OF_LIFE: Spell = {
  name: SpellName.AURA_OF_LIFE,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  area: { distance: 30, type: SPHERE },
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.PALADIN],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Life-preserving energy radiates from you in an aura with a 30-foot radius. Until the spell ends, the aura moves with you, centered on you. Each non-hostile creature in the aura (including you) has resistance to necrotic damage, and its hit point maximum can’t be reduced. In addition, a non-hostile, living creature regains 1 hit point when it starts its turn in the aura with 0 hit points.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une énergie vitale émane de vous dans une aura d'un rayon de 30 pieds. Jusqu'à la fin du sort, l'aura se déplace avec vous, centrée sur vous. Chaque créature non hostile dans l'aura (y compris vous) a une résistance aux dégâts nécrotiques, et son maximum de points de vie ne peut pas être réduit. De plus, une créature vivante non hostile récupère 1 point de vie lorsqu'elle commence son tour dans l'aura avec 0 point de vie.",
        ],
      },
    ],
  },
};

export const AURA_OF_PURITY: Spell = {
  name: SpellName.AURA_OF_PURITY,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  area: { distance: 30, type: SPHERE },
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.PALADIN],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Purifying energy radiates from you in an aura with a 30-foot radius. Until the spell ends, the aura moves with you, centered on you. Each non-hostile creature in the aura (including you) can’t become diseased, has resistance to poison damage, and has advantage on saving throws against effects that cause any of the following conditions: blinded, charmed, deafened, frightened, paralyzed, poisoned, and stunned.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une énergie purificatrice émane de vous dans une aura d'un rayon de 30 pieds. Jusqu'à la fin du sort, l'aura se déplace avec vous, centrée sur vous. Chaque créature non hostile dans l'aura (y compris vous) ne peut pas être malade, a une résistance aux dégâts de poison et a un avantage aux jets de sauvegarde contre les effets qui provoquent l'une des conditions suivantes : aveuglement, charme, assourdissement, effroi, paralysie, empoisonnement et étourdissement.",
        ],
      },
    ],
  },
};

export const BANISHMENT: Spell = {
  name: SpellName.BANISHMENT,
  level: 4,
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
      en: "An item distasteful to the target",
      fr: "Un article déplaisant pour la cible",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ABJURATION,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.WIZARD,
    ClassName.ARTIFICER,
    SubClassName.KNOWLEDGE_DOMAIN,
    SubClassName.ARCANA_DOMAIN,
    SubClassName.INQUISITION_DOMAIN,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You attempt to send one creature that you can see within range to another plane of existence. The target must succeed on a Charisma saving throw or be banished.",
          "If the target is native to the plane of existence you’re on, you banish the target to a harmless demiplane. While there, the target is incapacitated. The target remains there until the spell ends, at which point the target reappears in the space it left or in the nearest unoccupied space if that space is occupied.",
          "If the target is native to a different plane of existence than the one you’re on, the target is banished with a faint popping noise, returning to its home plane. If the spell ends before 1 minute has passed, the target reappears in the space it left or in the nearest unoccupied space if that space is occupied. Otherwise, the target doesn’t return.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 5th level or higher, you can target one additional creature for each slot level above 4th.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous tentez d'envoyer une créature que vous pouvez voir à portée vers un autre plan d'existence. La cible doit réussir un jet de sauvegarde de Charisme ou être bannie.",
          "Si la cible est native du plan d'existence sur lequel vous vous trouvez, vous la bannissez vers un demi-plan inoffensif. Pendant qu'elle y est, la cible est neutralisée. La cible y reste jusqu'à la fin du sort, après quoi elle réapparaît dans l'espace qu'elle a quitté ou dans l'espace inoccupé le plus proche si cet espace est occupé.",
          "Si la cible est native d'un plan d'existence différent de celui sur lequel vous vous trouvez, la cible est bannie avec un léger bruit sec, retournant sur son plan d'origine. Si le sort se termine avant qu'une minute ne se soit écoulée, la cible réapparaît dans l'espace qu'elle a quitté ou dans l'espace inoccupé le plus proche si cet espace est occupé. Sinon, la cible ne revient pas.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 5 ou supérieur, vous pouvez cibler une créature supplémentaire pour chaque niveau d'emplacement supérieur 4ème.",
        ],
      },
    ],
  },
};

export const BLIGHT: Spell = {
  name: SpellName.BLIGHT,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: NECROMANCY,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.DRUID,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    SubClassName.DEATH_DOMAIN,
    SubClassName.GRAVE_DOMAIN,
    SubClassName.BLOOD_DOMAIN,
    SubClassName.CIRCLE_OF_THE_LAND_DESERT,
    SubClassName.CIRCLE_OF_SPORES,
    SubClassName.OATHBREAKER,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Necromantic energy washes over a creature of your choice that you can see within range, draining moisture and vitality from it. The target must make a Constitution saving throw. The target takes 8d8 necrotic damage on a failed save, or half as much damage on a successful one. This spell has no effect on undead or constructs.",
          "If you target a plant creature or a magical plant, it makes the saving throw with disadvantage, and the spell deals maximum damage to it.",
          "If you target a nonmagical plant that isn't a creature, such as a tree or shrub, it doesn't make a saving throw; it simply withers and dies.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 5th level or higher, the damage increases by 1d8 for each slot level above 4th.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "L'énergie nécromantique se répand sur une créature de votre choix que vous pouvez voir à portée, lui drainant humidité et vitalité. La cible doit réussir un jet de sauvegarde de Constitution. La cible subit 8d8 dégâts nécrotiques en cas d'échec, ou la moitié de ces dégâts en cas de réussite. Ce sort n'a aucun effet sur les morts-vivants ou les créatures artificielles.",
          "Si vous ciblez une créature végétale ou une plante magique, elle effectue le jet de sauvegarde avec désavantage, et le sort lui inflige le maximum de dégâts.",
          "Si vous ciblez une plante non magique qui n'est pas une créature, comme un arbre ou un arbuste, elle ne fait pas de jet de sauvegarde ; elle se fane et meurt simplement.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 5 ou supérieur, les dégâts augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du niveau 4.",
        ],
      },
    ],
  },
};

export const COMPULSION: Spell = {
  name: SpellName.COMPULSION,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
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
    SubClassName.ORDER_DOMAIN,
    SubClassName.OATH_OF_GLORY,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Creatures of your choice that you can see within range and that can hear you must make a Wisdom saving throw. A target automatically succeeds on this saving throw if it can't be charmed. On a failed save, a target is affected by this spell. Until the spell ends, you can use a bonus action on each of your turns to designate a direction that is horizontal to you.",
          "Each affected target must use as much of its movement as possible to move in that direction on its next turn. It can take its action before it moves. After moving in this way, it can make another Wisdom saving throw to try to end the effect.",
          "A target isn't compelled to move into an obviously deadly hazard, such as a fire or pit, but it will provoke opportunity attacks to move in the designated direction.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les créatures de votre choix que vous pouvez voir à portée et qui peuvent vous entendre doivent effectuer un jet de sauvegarde de Sagesse. Une cible réussit automatiquement ce jet de sauvegarde si elle ne peut pas être charmée. En cas d'échec, une cible est affectée par ce sort. Jusqu'à la fin du sort, vous pouvez utiliser une action bonus à chacun de vos tours pour désigner une direction horizontale par rapport à vous.",
          "Chaque cible affectée doit utiliser autant de son mouvement que possible pour se déplacer dans cette direction lors de son prochain tour. Elle peut effectuer son action avant de se déplacer. Après s'être déplacée de cette manière, elle peut effectuer un autre jet de sauvegarde de Sagesse pour tenter de mettre fin à l'effet.",
          "Une cible n'est pas obligée de se déplacer dans un danger manifestement mortel, comme un feu ou une fosse, mais elle provoquera des attaques d'opportunité pour se déplacer dans la direction désignée.",
        ],
      },
    ],
  },
};

export const CONFUSION: Spell = {
  name: SpellName.CONFUSION,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 90,
  area: { distance: 10, type: SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Three nut shells",
      fr: "Trois coquilles de noix",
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
    SubClassName.ORDER_DOMAIN,
    SubClassName.OATH_OF_GLORY,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell assaults and twists creatures' minds, spawning delusions and provoking uncontrolled action. Each creature in a 10-foot-radius sphere centered on a point you choose within range must succeed on a Wisdom saving throw when you cast this spell or be affected by it.",
          "An affected target can't take reactions and must roll a d10 at the start of each of its turns to determine its behavior for that turn.",
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px] ><th className='py-3 px-5 border border-b-slate-300'>d10</th><th className='py-3 px-5 border border-b-slate-300'>Behavior</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1</td><td className='py-1 px-5 border border-b-slate-300'>The creature uses all its movement to move in a random direction. To determine the direction, roll a d8 and assign a direction to each die face. The creature doesn't take an action this turn.</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>2-6</td><td className='py-1 px-5 border border-b-slate-300'>The creature doesn't move or take actions this turn.</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>7-8</td><td className='py-1 px-5 border border-b-slate-300'>The creature uses its action to make a melee attack against a randomly determined creature within its reach. If there is no creature within its reach, the creature does nothing this turn.</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>9-10</td><td className='py-1 px-5 border border-b-slate-300'>The creature can act and move normally.</td></tr></tbody></table></div>",
          "At the end of each of its turns, an affected target can make a Wisdom saving throw. If it succeeds, this effect ends for that target.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 5th level or higher, the radius of the sphere increases by 5 feet for each slot level above 4th.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort agresse et déforme l'esprit des créatures, engendrant des illusions et provoquant des actions incontrôlées. Chaque créature dans une sphère de 10 pieds de rayon centrée sur un point que vous choisissez à portée doit réussir un jet de sauvegarde de Sagesse lorsque vous lancez ce sort ou être affectée par celui-ci.",
          "Une cible affectée ne peut pas prendre de réactions et doit lancer un d10 au début de chacun de ses tours pour déterminer son comportement pour ce tour.",
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px] ><th className='py-3 px-5 border border-b-slate-300'>d10</th><th className='py-3 px-5 border border-b-slate-300'>Comportement</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1</td><td className='py-1 px-5 border border-b-slate-300'>La créature utilise tous ses mouvements pour se déplacer dans une direction aléatoire. Pour déterminer la direction, lancez un d8 et attribuez une direction à chaque face du dé. La créature n'effectue aucune action ce tour-ci.</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>2-6</td><td className='py-1 px-5 border border-b-slate-300'>La créature ne bouge pas et n'effectue aucune action ce tour-ci.</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>7-8</td><td className='py-1 px-5 border border-b-slate-300'> La créature utilise son action pour effectuer une attaque au corps à corps contre une créature déterminée aléatoirement à sa portée. Si aucune créature n'est à sa portée, la créature ne fait rien ce tour-ci.</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>9-10</td><td className='py-1 px-5 border border-b-slate-300'>La créature peut agir et se déplacer normalement.</td></tr></tbody></table></div>",
          "À la fin de chacun de ses tours, une cible affectée peut effectuer un jet de sauvegarde de Sagesse. Si elle réussit, cet effet prend fin pour cette cible.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 5 ou supérieur, le rayon de la sphère augmente de 5 pieds pour chaque niveau d'emplacement au-dessus du niveau 4.",
        ],
      },
    ],
  },
};

export const CONJURE_MINOR_ELEMENTALS: Spell = {
  name: SpellName.CONJURE_MINOR_ELEMENTALS,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 90,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You summon elementals that appear in unoccupied spaces that you can see within range. You choose one the following options for what appears:",
          "<ul className='list-disc  my-2.5 ml-5'> <li>One elemental of challenge rating 2 or lower</li><li>Two elementals of challenge rating 1 or lower</li><li>Four elementals of challenge rating 1/2 or lower</li><li>Eight elementals of challenge rating 1/4 or lower.</li></ul>",
          "An elemental summoned by this spell disappears when it drops to 0 hit points or when the spell ends.",
          "The summoned creatures are friendly to you and your companions. Roll initiative for the summoned creatures as a group, which has its own turns. They obey any verbal commands that you issue to them (no action required by you). If you don't issue any commands to them, they defend themselves from hostile creatures, but otherwise take no actions.",
          "The DM has the creatures' statistics.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 5th level or higher, the radius of the sphere increases by 5 feet for each slot level above 4th.",
          "<strong>Sample Elementals</strong>",
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px] ><th className='py-3 px-5 border border-b-slate-300'>CR</th><th className='py-3 px-5 border border-b-slate-300'>Monster</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1/4</td><td className='py-1 px-5 border border-b-slate-300'>Steam Mephit</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1/2</td><td className='py-1 px-5 border border-b-slate-300'>Dust Mephit, Ice Mephit, Magma Mephit, Magmin</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>2</td><td className='py-1 px-5 border border-b-slate-300'>Azer, Gargoyle</td></tr></tbody></table></div>",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous invoquez des élémentaires qui apparaissent dans des espaces inoccupés que vous pouvez voir à portée. Vous choisissez l'une des options suivantes pour ce qui apparaît :",
          "<ul className='list-disc my-2.5 ml-5'> <li>Un élémentaire de niveau de défi 2 ou moins</li><li>Deux élémentaires de niveau de défi 1 ou moins</li><li>Quatre élémentaires de niveau de défi 1/2 ou moins</li><li>Huit élémentaires de niveau de défi 1/4 ou moins.</li></ul>",
          "Un élémentaire invoqué par ce sort disparaît lorsqu'il tombe à 0 point de vie ou lorsque le sort se termine.",
          "Les créatures invoquées sont amicales envers vous et vos compagnons. Lancez l'initiative pour les créatures invoquées en tant que groupe, qui a ses propres tours. Elles obéissent à tous les ordres verbaux que vous leur donnez (aucune action requise de votre part). Si vous ne leur donnez aucun ordre, elles se défendent contre les créatures hostiles, mais sinon, elles n'entreprennent aucune action.",
          "Le DM a le statistiques des créatures.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 5 ou supérieur, le rayon de la sphère augmente de 5 pieds pour chaque niveau d'emplacement au-dessus du niveau 4.",
          "<strong>Échantillons d'élémentaires</strong>",
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px] ><th className='py-3 px-5 border border-b-slate-300'>CR</th><th className='py-3 px-5 border border-b-slate-300'>Monstre</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border 1/4</td><td className='py-1 px-5 border border-b-slate-300'>Méphite de vapeur</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1/2</td><td className='py-1 px-5 border border-b-slate-300'>Méphite de poussière, Méphite de glace, Méphite de magma, Magmin</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>2</td><td className='py-1 px-5 border border-b-slate-300'>Azer, Gargouille</td></tr></tbody></table></div>",
        ],
      },
    ],
  },
};

export const CONJURE_WOODLAND_BEINGS: Spell = {
  name: SpellName.CONJURE_WOODLAND_BEINGS,
  level: 4,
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
      en: "One holly berry per creature summoned",
      fr: "Une baie de houx par créature invoquée",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.RANGER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You summon fey creatures that appear in unoccupied spaces that you can see within range. Choose one of the following options for what appears:",
          "<ul className='list-disc  my-2.5 ml-5'> <li>One fey creature of challenge rating 2 or lower</li><li>Two fey creatures of challenge rating 1 or lower</li><li>Four fey creatures of challenge rating 1/2 or lower</li><li>Eight fey creatures of challenge rating 1/4 or lower</li></ul>",
          "An elemental summoned by this spell disappears when it drops to 0 hit points or when the spell ends.",
          "The summoned creatures are friendly to you and your companions. Roll initiative for the summoned creatures as a group, which has its own turns. They obey any verbal commands that you issue to them (no action required by you). If you don't issue any commands to them, they defend themselves from hostile creatures, but otherwise take no actions.",
          "The DM has the creatures' statistics.",
          "<strong>At Higher Levels.</strong> When you cast this spell using certain higher-level spell slots, you choose one of the summoning options above, and more creatures appear: twice as many with a 6th-level slot and three times as many with an 8th-level slot.",
          "<strong>Sample Elementals</strong>",
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px] ><th className='py-3 px-5 border border-b-slate-300'>CR</th><th className='py-3 px-5 border border-b-slate-300'>Creature</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1/4</td><td className='py-1 px-5 border border-b-slate-300'>Blink Dog, Sprite</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1/2</td><td className='py-1 px-5 border border-b-slate-300'>Satyr</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1</td><td className='py-1 px-5 border border-b-slate-300'>Dryad</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>2</td><td className='py-1 px-5 border border-b-slate-300'>Sea Hag</td></tr></tbody></table></div>",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous invoquez des créatures féeriques qui apparaissent dans des espaces inoccupés que vous pouvez voir à portée. Choisissez l'une des options suivantes pour ce qui apparaît :",
          "<ul className='list-disc my-2.5 ml-5'> <li>Une créature féerique de niveau de défi 2 ou moins</li><li>Deux créatures féeriques de niveau de défi 1 ou moins</li><li>Quatre créatures féeriques de niveau de défi 1/2 ou moins</li><li>Huit créatures féeriques de niveau de défi 1/4 ou moins</li></ul>",
          "Un élémentaire invoqué par ce sort disparaît lorsqu'il tombe à 0 point de vie ou lorsque le sort se termine.",
          "Les créatures invoquées sont amicales envers vous et vos compagnons. Lancez l'initiative pour les créatures invoquées en tant que groupe, qui a ses propres tours. Elles obéissent à tous les ordres verbaux que vous leur donnez (aucune action requise de votre part). Si vous ne leur donnez aucun ordre, elles se défendent contre les créatures hostiles, mais ne font autrement aucune action.",
          "Le DM a les statistiques des créatures.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant certains emplacements de sorts de niveau supérieur, vous choisissez l'une des options d'invocation ci-dessus, et davantage de créatures apparaissent : deux fois plus avec un emplacement de niveau 6 et trois fois plus avec un emplacement de niveau 8.",
          "<strong>Échantillons d'élémentaires</strong>",
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px] ><th className='py-3 px-5 border border-b-slate-300'>CR</th><th className='py-3 px-5 border Créature</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1/4</td><td className='py-1 px-5 border border-b-slate-300'>Chien clignotant, Sprite</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1/2</td><td className='py-1 px-5 border border-b-slate-300'>Satyre</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1</td><td className='py-1 px-5 border Dryade</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>2</td><td className='py-1 px-5 border border-b-slate-300'>Sorcière des mers</td></tr></tbody></table></div>",
        ],
      },
    ],
  },
};

export const CONTROL_WATER: Spell = {
  name: SpellName.CONTROL_WATER,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 300,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A drop of water and a pinch of dust",
      fr: "Une goutte d'eau et une pincée de poussière",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  save: Ability.STRENGTH,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.WIZARD,
    SubClassName.TEMPEST_DOMAIN,
    SubClassName.CIRCLE_OF_THE_LAND_COAST,
    SubClassName.OATH_OF_THE_OPEN_SEA,
    SubClassName.THE_GENIE,
    SubClassName.THE_FATHOMLESS,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Until the spell ends, you control any freestanding water inside an area you choose that is a cube up to 100 feet on a side. You can choose from any of the following effects when you cast this spell. As an action on your turn, you can repeat the same effect or choose a different one.",
          "<strong>Flood.</strong> You cause the water level of all standing water in the area to rise by as much as 20 feet. If the area includes a shore, the flooding water spills over onto dry land.",
          "If you choose an area in a large body of water, you instead create a 20-foot tall wave that travels from one side of the area to the other and then crashes down. Any Huge or smaller vehicles in the wave's path are carried with it to the other side. Any Huge or smaller vehicles struck by the wave have a 25 percent chance of capsizing.",
          "The water level remains elevated until the spell ends or you choose a different effect. If this effect produced a wave, the wave repeats on the start of your next turn while the flood effect lasts.",
          "<strong>Part Water.</strong> You cause water in the area to move apart and create a trench. The trench extends across the spell's area, and the separated water forms a wall to either side. The trench remains until the spell ends or you choose a different effect. The water then slowly fills in the trench over the course of the next round until the normal water level is restored.",
          "<strong>Redirect Flow.</strong> You cause flowing water in the area to move in a direction you choose, even if the water has to flow over obstacles, up walls, or in other unlikely directions. The water in the area moves as you direct it, but once it moves beyond the spell's area, it resumes its flow based on the terrain conditions. The water continues to move in the direction you chose until the spell ends or you choose a different effect.",
          "<strong>Whirlpool.</strong> This effect requires a body of water at least 50 feet square and 25 feet deep. You cause a whirlpool to form in the center of the area. The whirlpool forms a vortex that is 5 feet wide at the base, up to 50 feet wide at the top, and 25 feet tall. Any creature or object in the water and within 25 feet of the vortex is pulled 10 feet toward it. A creature can swim away from the vortex by making a Strength (Athletics) check against your spell save DC.",
          "When a creature enters the vortex for the first time on a turn or starts its turn there, it must make a Strength saving throw. On a failed save, the creature takes 2d8 bludgeoning damage and is caught in the vortex until the spell ends. On a successful save, the creature takes half damage, and isn't caught in the vortex. A creature caught in the vortex can use its action to try to swim away from the vortex as described above, but has disadvantage on the Strength (Athletics) check to do so.",
          "The first time each turn that an object enters the vortex, the object takes 2d8 bludgeoning damage; this damage occurs each round it remains in the vortex.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Jusqu'à la fin du sort, vous contrôlez toute eau stagnante dans une zone que vous choisissez qui est un cube de 100 pieds de côté maximum. Vous pouvez choisir l'un des effets suivants lorsque vous lancez ce sort. En tant qu'action à votre tour, vous pouvez répéter le même effet ou en choisir un différent.",
          "<strong>Inondation.</strong> Vous faites monter le niveau d'eau de toutes les eaux stagnantes de la zone jusqu'à 20 pieds. Si la zone comprend un rivage, l'eau de l'inondation se déverse sur la terre ferme.",
          "Si vous choisissez une zone dans une grande étendue d'eau, vous créez à la place une vague de 20 pieds de haut qui se déplace d'un côté de la zone à l'autre puis s'écrase. Tous les véhicules de taille énorme ou plus petits sur le chemin de la vague sont emportés avec elle de l'autre côté. Tous les véhicules de taille énorme ou plus petits touchés par la vague ont 25 pour cent de chances de chavirer.",
          "Le niveau de l'eau reste élevé jusqu'à la fin du sort ou jusqu'à ce que vous choisissiez un effet différent. Si cet effet a produit une vague, la vague se répète au début de votre prochain sort. tourner tant que dure l'effet d'inondation.",
          "<strong>Eau séparée.</strong> Vous faites en sorte que l'eau de la zone se sépare et crée une tranchée. La tranchée s'étend sur toute la zone du sort, et l'eau séparée forme un mur de chaque côté. La tranchée reste en place jusqu'à la fin du sort ou jusqu'à ce que vous choisissiez un effet différent. L'eau remplit ensuite lentement la tranchée au cours du tour suivant jusqu'à ce que le niveau d'eau normal soit rétabli.",
          "<strong>Redirect Flow.</strong> Vous faites en sorte que l'eau qui coule dans la zone se déplace dans la direction que vous choisissez, même si l'eau doit s'écouler par-dessus des obstacles, sur des murs ou dans d'autres directions improbables. L'eau de la zone se déplace selon vos instructions, mais une fois qu'elle dépasse la zone du sort, elle reprend son écoulement en fonction des conditions du terrain. L'eau continue de se déplacer dans la direction que vous avez choisie jusqu'à la fin du sort ou jusqu'à ce que vous choisissiez un effet différent.",
          "<strong>Whirlpool.</strong> Cet effet nécessite une étendue d'eau d'au moins 50 pieds carrés et 25 pieds de profondeur. Vous faites en sorte qu'un tourbillon se forme au centre de la zone. Le tourbillon forme un vortex de 1,50 m de large à la base, jusqu'à 15 m de large au sommet et 7,50 m de haut. Toute créature ou objet dans l'eau et à moins de 7,50 m du vortex est attiré de 3 m vers lui. Une créature peut s'éloigner du vortex en faisant un jet de Force (Athlétisme) contre le DC de sauvegarde de votre sort.",
          "Lorsqu'une créature entre dans le vortex pour la première fois au cours d'un tour ou commence son tour là-bas, elle doit faire un jet de sauvegarde de Force. En cas d'échec, la créature subit 2d8 dégâts contondants et est prise dans le vortex jusqu'à la fin du sort. En cas de réussite, la créature subit la moitié des dégâts et n'est pas prise dans le vortex. Une créature prise dans le vortex peut utiliser son action pour essayer de s'éloigner du vortex comme décrit ci-dessus, mais elle a un désavantage sur le test de Force (Athlétisme) pour le faire.",
          "La première fois à chaque tour où un objet entre dans le vortex, l'objet subit 2d8 dégâts contondants ; ces dégâts se produisent à chaque tour où il reste dans le vortex.",
        ],
      },
    ],
  },
};

export const DEATH_WARD: Spell = {
  name: SpellName.DEATH_WARD,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.PALADIN,
    SubClassName.LIFE_DOMAIN,
    SubClassName.THE_UNDYING,
    SubClassName.DEATH_DOMAIN,
    SubClassName.GRAVE_DOMAIN,
    SubClassName.ALCHEMIST,
    SubClassName.THE_UNDEAD,
    SubClassName.KEEPER_DOMAIN,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a creature and grant it a measure of protection from death.",
          "The first time the target would drop to 0 hit points as a result of taking damage, the target instead drops to 1 hit point, and the spell ends.",
          "If the spell is still in effect when the target is subjected to an effect that would kill it instantaneously without dealing damage, that effect is instead negated against the target, and the spell ends.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature et lui accordez une certaine protection contre la mort.",
          "La première fois que la cible tomberait à 0 point de vie à la suite de dégâts subis, la cible tombe à 1 point de vie et le sort prend fin.",
          "Si le sort est toujours en vigueur lorsque la cible est soumise à un effet qui la tuerait instantanément sans lui infliger de dégâts, cet effet est annulé contre la cible et le sort prend fin.",
        ],
      },
    ],
  },
};

export const DIMENSION_DOOR: Spell = {
  name: SpellName.DIMENSION_DOOR,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 500,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    SubClassName.TRICKERY_DOMAIN,
    SubClassName.OATH_OF_VENGENCE,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          `You teleport yourself from your current location to any other spot within range. You arrive at exactly the spot desired. It can be a place you can see, one you can visualize, or one you can describe by stating distance and direction, such as "200 feet straight downward" or "upward to the northwest at a 45- degree angle, 300 feet."`,
          "You can bring along objects as long as their weight doesn't exceed what you can carry. You can also bring one willing creature of your size or smaller who is carrying gear up to its carrying capacity. The creature must be within 5 feet of you when you cast this spell.",
          "If you would arrive in a place already occupied by an object or a creature, you and any creature traveling with you each take 4d6 force damage, and the spell fails to teleport you.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous vous téléportez de votre position actuelle vers n'importe quel autre endroit à portée. Vous arrivez exactement à l'endroit souhaité. Il peut s'agir d'un endroit que vous pouvez voir, que vous pouvez visualiser ou que vous pouvez décrire en indiquant la distance et la direction, comme « 200 pieds tout droit vers le bas » ou « vers le haut vers le nord-ouest à un angle de 45 degrés, 300 pieds ».",
          "Vous pouvez emporter des objets tant que leur poids ne dépasse pas ce que vous pouvez porter. Vous pouvez également amener une créature consentante de votre taille ou plus petite qui porte du matériel jusqu'à sa capacité de charge. La créature doit être à 5 pieds de vous lorsque vous lancez ce sort.",
          "Si vous arrivez dans un endroit déjà occupé par un objet ou une créature, vous et toute créature voyageant avec vous subissez chacun 4d6 dégâts de force, et le sort échoue à vous téléporter.",
        ],
      },
    ],
  },
};

export const DIVINATION_SPELL: Spell = {
  name: SpellName.DIVINATION,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: true,
  range: -1,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Incense and a sacrificial offering appropriate to your religion, together worth at least 25gp, which the spell consumes",
      fr: "De l'encens et une offrande sacrificielle adaptée à votre religion, valant ensemble au moins 25gp, que le sort consomme",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    SubClassName.CIRCLE_OF_THE_LAND_FOREST,
    SubClassName.CIRCLE_OF_THE_LAND_GRASSLAND,
    SubClassName.NIGHT_DOMAIN,
    SubClassName.OATH_OF_ZEAL,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Your magic and an offering put you in contact with a god or a god's servants. You ask a single question concerning a specific goal, event, or activity to occur within 7 days. The DM offers a truthful reply. The reply might be a short phrase, a cryptic rhyme, or an omen.",
          "The spell doesn't take into account any possible circumstances that might change the outcome, such as the casting of additional spells or the loss or gain of a companion.",
          "If you cast the spell two or more times before finishing your next long rest, there is a cumulative 25 percent chance for each casting after the first that you get a random reading. The DM makes this roll in secret.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Votre magie et une offrande vous mettent en contact avec un dieu ou ses serviteurs. Vous posez une question unique concernant un objectif, un événement ou une activité spécifique qui doit se produire dans les 7 jours. Le DM vous offre une réponse honnête. La réponse peut être une courte phrase, une rime cryptique ou un présage.",
          "Le sort ne prend pas en compte les circonstances possibles qui pourraient changer le résultat, comme le lancement de sorts supplémentaires ou la perte ou le gain d'un compagnon.",
          "Si vous lancez le sort deux fois ou plus avant de terminer votre prochain long repos, il y a 25% de chances cumulatives pour chaque lancement après le premier que vous obteniez une lecture aléatoire. Le DM fait ce jet en secret.",
        ],
      },
    ],
  },
};

export const DOMINATE_BEAST: Spell = {
  name: SpellName.DOMINATE_BEAST,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ENCHANTMENT,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.DRUID,
    ClassName.SORCERER,
    SubClassName.NATURE_DOMAIN,
    SubClassName.OATH_OF_CONQUEST,
    SubClassName.THE_ARCHFEY,
    SubClassName.THE_GREAT_OLD_ONE,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You attempt to beguile a beast that you can see within range. It must succeed on a Wisdom saving throw or be charmed by you for the duration. If you or creatures that are friendly to you are fighting it, it has advantage on the saving throw.",
          `The spell doesn't take into account any possible circumstances that might change the outcome, such as the casting of additional spells or the loss or gain of a companion.`,
          "You can use your action to take total and precise control of the target. Until the end of your next turn, the creature takes only the actions you choose, and doesn't do anything that you don't allow it to do. During this time, you can also cause the creature to use a reaction, but this requires you to use your own reaction as well.",
          "Each time the target takes damage, it makes a new Wisdom saving throw against the spell. If the saving throw succeeds, the spell ends.",
          "<strong>At Higher Levels.</strong> When you cast this spell with a 5th-level spell slot, the duration is concentration, up to 10 minutes. When you use a 6th-level spell slot, the duration is concentration, up to 1 hour. When you use a spell slot of 7th level or higher, the duration is concentration, up to 8 hours.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous tentez de séduire une bête que vous pouvez voir à portée. Elle doit réussir un jet de sauvegarde de Sagesse ou être charmée par vous pendant la durée du sort. Si vous ou des créatures qui vous sont amies la combattez, elle a l'avantage au jet de sauvegarde.",
          `Le sort ne prend pas en compte les circonstances possibles qui pourraient changer le résultat, comme le lancement de sorts supplémentaires ou la perte ou le gain d'un compagnon.`,
          "Vous pouvez utiliser votre action pour prendre le contrôle total et précis de la cible. Jusqu'à la fin de votre prochain tour, la créature n'entreprend que les actions que vous choisissez et ne fait rien que vous ne lui permettez pas de faire. Pendant ce temps, vous pouvez également faire en sorte que la créature utilise une réaction, mais cela nécessite également que vous utilisiez votre propre réaction.",
          "Chaque fois que la cible subit des dégâts, elle effectue un nouveau jet de sauvegarde de Sagesse contre le sort. Si le jet de sauvegarde réussit, le sort prend fin.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort avec un emplacement de sort de niveau 5, la durée est concentration, jusqu'à 10 minutes. Lorsque vous utilisez un emplacement de sort de niveau 6, la durée est concentration, jusqu'à 1 heure. Lorsque vous utilisez un emplacement de sort de niveau 7 ou supérieur, la durée est concentration, jusqu'à 8 heures.",
        ],
      },
    ],
  },
};

export const EVARDS_BLACK_TENTACLES: Spell = {
  name: SpellName.EVARDS_BLACK_TENTACLES,
  level: 4,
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
      en: "A piece of tentacle from a giant octopus or a giant squid",
      fr: "Un morceau de tentacule d'une pieuvre géante ou d'un calmar géant",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Squirming, ebony tentacles fill a 20-foot square on ground that you can see within range. For the duration, these tentacles turn the ground in the area into difficult terrain.",
          "When a creature enters the affected area for the first time on a turn or starts its turn there, the creature must succeed on a Dexterity saving throw or take 3d6 bludgeoning damage and be restrained by the tentacles until the spell ends. A creature that starts its turn in the area and is already restrained by the tentacles takes 3d6 bludgeoning damage.",
          "A creature restrained by the tentacles can use its action to make a Strength or Dexterity check (its choice) against your spell save DC. On a success, it frees itself.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Des tentacules d'ébène se tortillant remplissent une zone de 20 pieds sur le sol que vous pouvez voir à portée. Pendant la durée du sort, ces tentacules transforment le sol de la zone en terrain difficile.",
          "Lorsqu'une créature entre dans la zone affectée pour la première fois au cours d'un tour ou commence son tour là-bas, la créature doit réussir un jet de sauvegarde de Dextérité ou subir 3d6 dégâts contondants et être entravée par les tentacules jusqu'à la fin du sort. Une créature qui commence son tour dans la zone et est déjà entravée par les tentacules subit 3d6 dégâts contondants.",
          "Une créature entravée par les tentacules peut utiliser son action pour faire un test de Force ou de Dextérité (au choix) contre le DC de sauvegarde de votre sort. En cas de réussite, elle se libère.",
        ],
      },
    ],
  },
};

export const FABRICATE: Spell = {
  name: SpellName.FABRICATE,
  level: 4,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 120,
  area: { distance: 0, type: CUBE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD, ClassName.ARTIFICER, SubClassName.FORGE_DOMAIN],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You convert raw materials into products of the same material. For example, you can fabricate a wooden bridge from a clump of trees, a rope from a patch of hemp, and clothes from flax or wool.",
          "Choose raw materials that you can see within range. You can fabricate a Large or smaller object (contained within a 10-foot cube, or eight connected 5-foot cubes), given a sufficient quantity of raw material. If you are working with metal, stone, or another mineral substance, however, the fabricated object can be no larger than Medium (contained within a single 5-foot cube). The quality of objects made by the spell is commensurate with the quality of the raw materials.",
          "Creatures or magic items can’t be created or transmuted by this spell. You also can’t use it to create items that ordinarily require a high degree of craftsmanship, such as jewelry, weapons, glass, or armor, unless you have proficiency with the type of artisan’s tools used to craft such objects.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous transformez des matières premières en produits du même matériau. Par exemple, vous pouvez fabriquer un pont en bois à partir d'un bouquet d'arbres, une corde à partir d'un morceau de chanvre et des vêtements à partir de lin ou de laine.",
          "Choisissez des matières premières que vous pouvez voir à portée. Vous pouvez fabriquer un objet de grande taille ou plus petit (contenu dans un cube de 10 pieds ou huit cubes de 5 pieds connectés), à condition d'avoir une quantité suffisante de matière première. Si vous travaillez avec du métal, de la pierre ou une autre substance minérale, cependant, l'objet fabriqué ne peut pas être plus grand que moyen (contenu dans un seul cube de 5 pieds). La qualité des objets fabriqués par le sort est proportionnelle à la qualité des matières premières.",
          "Les créatures ou les objets magiques ne peuvent pas être créés ou transmutés par ce sort. Vous ne pouvez pas non plus l'utiliser pour créer des objets qui nécessitent normalement un haut degré d'artisanat, tels que des bijoux, des armes, du verre ou des armures, à moins que vous ne maîtrisiez le type d'outils d'artisan utilisés pour fabriquer de tels objets.",
        ],
      },
    ],
  },
};

export const FIRE_SHIELD: Spell = {
  name: SpellName.FIRE_SHIELD,
  level: 4,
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
      en: "A bit of phosphorus or a firefly",
      fr: "Un peu de phosphore ou une luciole",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.WIZARD,
    SubClassName.CIRCLE_OF_WILDFIRE,
    SubClassName.THE_FIEND,
    SubClassName.THE_GENIE,
    SubClassName.BATTLE_SMITH,
    SubClassName.ARMORER,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Thin and wispy flames wreathe your body for the duration, shedding bright light in a 10-foot radius and dim light for an additional 10 feet. You can end the spell early by using an action to dismiss it.",
          "The flames provide you with a warm shield or a chill shield, as you choose. The warm shield grants you resistance to cold damage, and the chill shield grants you resistance to fire damage.",
          "In addition, whenever a creature within 5 feet of you hits you with a melee attack, the shield erupts with flame. The attacker takes 2d8 fire damage from a warm shield, or 2d8 cold damage from a chill shield.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Des flammes fines et vaporeuses encerclent votre corps pendant toute la durée du sort, répandant une lumière vive dans un rayon de 10 pieds et une lumière tamisée sur 10 pieds supplémentaires. Vous pouvez mettre fin au sort plus tôt que prévu en utilisant une action pour le dissiper.",
          "Les flammes vous fournissent un bouclier chaud ou un bouclier glacial, selon votre choix. Le bouclier chaud vous confère une résistance aux dégâts de froid, et le bouclier glacial vous confère une résistance aux dégâts de feu.",
          "De plus, chaque fois qu'une créature à moins de 5 piedse de vous vous frappe avec une attaque au corps à corps, le bouclier explose de flammes. L'attaquant subit 2d8 dégâts de feu d'un bouclier chaud, ou 2d8 dégâts de froid d'un bouclier glacial.",
        ],
      },
    ],
  },
};

export const FREEDOM_OF_MOVEMENT: Spell = {
  name: SpellName.FREEDOM_OF_MOVEMENT,
  level: 4,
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
      en: "A leather strap, bound around the arm or a similar appendage",
      fr: "Une lanière de cuir, attachée autour du bras ou d'un appendice similaire",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.RANGER,
    ClassName.ARTIFICER,
    SubClassName.OATH_OF_DEVOTION,
    SubClassName.WAR_DOMAIN,
    SubClassName.CIRCLE_OF_THE_LAND_ARTIC,
    SubClassName.CIRCLE_OF_THE_LAND_COAST,
    SubClassName.CIRCLE_OF_THE_LAND_FOREST,
    SubClassName.CIRCLE_OF_THE_LAND_GRASSLAND,
    SubClassName.CIRCLE_OF_THE_LAND_SWAMP,
    SubClassName.OATH_OF_THE_OPEN_SEA,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a willing creature. For the duration, the target’s movement is unaffected by difficult terrain, and spells and other magical effects can neither reduce the target’s speed nor cause the target to be paralyzed or restrained.",
          "The target can also spend 5 feet of movement to automatically escape from nonmagical restraints, such as manacles or a creature that has it grappled. Finally, being underwater imposes no penalties on the target’s movement or attacks.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature consentante. Pendant la durée de l'effet, le mouvement de la cible n'est pas affecté par les obstacles, et les sorts et autres effets magiques ne peuvent ni réduire la vitesse de la cible ni provoquer sa paralysie ou son entrave.",
          "La cible peut également dépenser 5 pieds de mouvement pour s'échapper automatiquement des entraves non magiques, telles que des menottes ou une créature qui l'agrippe. Enfin, être sous l'eau n'impose aucune pénalité au mouvement ou aux attaques de la cible.",
        ],
      },
    ],
  },
};

export const GIANT_INSECT: Spell = {
  name: SpellName.GIANT_INSECT,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You transform up to ten centipedes, three spiders, five wasps, or one scorpion within range into giant versions of their natural forms for the duration. A centipede becomes a giant centipede, a spider becomes a giant spider, a wasp becomes a giant wasp, and a scorpion becomes a giant scorpion.",
          "Each creature obeys your verbal commands, and in combat, they act on your turn each round. The DM has the statistics for these creatures and resolves their actions and movement.",
          "A creature remains in its giant size for the duration, until it drops to 0 hit points, or until you use an action to dismiss the effect on it.",
          "The DM might allow you to choose different targets. For example, if you transform a bee, its giant version might have the same statistics as a giant wasp.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous transformez jusqu'à dix mille-pattes, trois araignées, cinq guêpes ou un scorpion à portée en versions géantes de leurs formes naturelles pendant la durée. Un mille-pattes devient un mille-pattes géant, une araignée devient une araignée géante, une guêpe devient une guêpe géante et un scorpion devient un scorpion géant.",
          "Chaque créature obéit à vos ordres verbaux et, en combat, elles agissent à votre tour à chaque tour. Le DM a les statistiques de ces créatures et résout leurs actions et leurs mouvements.",
          "Une créature reste dans sa taille géante pendant la durée, jusqu'à ce qu'elle tombe à 0 point de vie, ou jusqu'à ce que vous utilisiez une action pour annuler l'effet sur elle.",
          "Le DM peut vous permettre de choisir des cibles différentes. Par exemple, si vous transformez une abeille, sa version géante peut avoir les mêmes statistiques qu'une guêpe géante.",
        ],
      },
    ],
  },
};

export const GRASPING_VINE: Spell = {
  name: SpellName.GRASPING_VINE,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.RANGER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You conjure a vine that sprouts from the ground in an unoccupied space of your choice that you can see within range. When you cast this spell, you can direct the vine to lash out at a creature within 30 feet of it that you can see. That creature must succeed on a Dexterity saving throw or be pulled 20 feet directly toward the vine.",
          "Until the spell ends, you can direct the vine to lash out at the same creature or another one as a bonus action on each of your turns.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous invoquez une vigne qui pousse du sol dans un espace inoccupé de votre choix que vous pouvez voir à portée. Lorsque vous lancez ce sort, vous pouvez ordonner à la vigne de s'en prendre à une créature à moins de 30 pieds d'elle que vous pouvez voir. Cette créature doit réussir un jet de sauvegarde de Dextérité ou être tirée à 20 pieds directement vers la vigne.",
          "Jusqu'à la fin du sort, vous pouvez ordonner à la vigne de s'en prendre à la même créature ou à une autre en tant qu'action bonus à chacun de vos tours.",
        ],
      },
    ],
  },
};

export const GREATER_INVISIBILITY: Spell = {
  name: SpellName.GREATER_INVISIBILITY,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WIZARD,
    SubClassName.THE_ARCHFEY,
    SubClassName.CIRCLE_OF_THE_LAND_UNDERDARK,
    SubClassName.ARMORER,
    SubClassName.THE_GENIE,
    SubClassName.TWILIGHT_DOMAIN,
    SubClassName.THE_UNDEAD,
    SubClassName.MOON_DOMAIN,
    SubClassName.MOTHER_OF_SORROWS,
    SubClassName.CIRCLE_OF_SHADOWS,
    SubClassName.SHADOW_DOMAIN,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You or a creature you touch becomes invisible until the spell ends. Anything the target is wearing or carrying is invisible as long as it is on the target's person.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous ou une créature que vous touchez devenez invisible jusqu'à la fin du sort. Tout ce que la cible porte ou transporte est invisible tant qu'il est sur la personne de la cible.",
        ],
      },
    ],
  },
};

export const GUARDIAN_OF_FAITH: Spell = {
  name: SpellName.GUARDIAN_OF_FAITH,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    SubClassName.LIFE_DOMAIN,
    SubClassName.LIGHT_DOMAIN,
    SubClassName.KEEPER_DOMAIN,
    SubClassName.OATH_OF_DEVOTION,
    SubClassName.OATH_OF_THE_CROWN,
    SubClassName.THE_CELESTIAL,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A Large spectral guardian appears and hovers for the duration in an unoccupied space of your choice that you can see within range. The guardian occupies that space and is indistinct except for a gleaming sword and shield emblazoned with the symbol of your deity.",
          "Any creature hostile to you that moves to a space within 10 feet of the guardian for the first time on a turn must succeed on a Dexterity saving throw. The creature takes 20 radiant damage on a failed save, or half as much damage on a successful one. The guardian vanishes when it has dealt a total of 60 damage.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un grand gardien spectral apparaît et flotte pendant la durée de l'effet dans un espace inoccupé de votre choix que vous pouvez voir à portée. Le gardien occupe cet espace et est indistinct à l'exception d'une épée et d'un bouclier étincelants arborant le symbole de votre divinité.",
          "Toute créature hostile à vous qui se déplace dans un espace à 10 pieds ou moins du gardien pour la première fois au cours d'un tour doit réussir un jet de sauvegarde de Dextérité. La créature subit 20 dégâts radiants en cas d'échec, ou la moitié de ces dégâts en cas de réussite. Le gardien disparaît lorsqu'il a infligé un total de 60 dégâts.",
        ],
      },
    ],
  },
};

export const HALLUCINATORY_TERRAIN: Spell = {
  name: SpellName.HALLUCINATORY_TERRAIN,
  level: 4,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 300,
  area: { distance: 150, type: CUBE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A stone, a twig, and a bit of green plant",
      fr: "Une pierre, une brindille et un peu de plante verte",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: false,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.DRUID,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    SubClassName.MOON_DOMAIN,
    SubClassName.CIRCLE_OF_THE_LAND_DESERT,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You make natural terrain in a 150-foot cube in range look, sound, and smell like some other sort of natural terrain. Thus, open fields or a road can be made to resemble a swamp, hill, crevasse, or some other difficult or impassable terrain. A pond can be made to seem like a grassy meadow, a precipice like a gentle slope, or a rock-strewn gully like a wide and smooth road. Manufactured structures, equipment, and creatures within the area aren't changed in appearance.",
          "The tactile characteristics of the terrain are unchanged, so creatures entering the area are likely to see through the illusion. If the difference isn't obvious by touch, a creature carefully examining the illusion can attempt an Intelligence (Investigation) check against your spell save DC to disbelieve it. A creature who discerns the illusion for what it is, sees it as a vague image superimposed on the terrain.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous faites en sorte que le terrain naturel dans un cube de 150 pieds de portée ressemble, émette et sente comme un autre type de terrain naturel. Ainsi, des champs ouverts ou une route peuvent être transformés en marais, colline, crevasse ou tout autre terrain difficile ou impraticable. Un étang peut être transformé en prairie herbeuse, un précipice en pente douce ou un ravin jonché de rochers en route large et lisse. Les structures, équipements et créatures fabriqués dans la zone ne changent pas d'apparence.",
          "Les caractéristiques tactiles du terrain sont inchangées, donc les créatures entrant dans la zone sont susceptibles de voir à travers l'illusion. Si la différence n'est pas évidente au toucher, une créature examinant attentivement l'illusion peut tenter un test d'Intelligence (Investigation) contre le DC de sauvegarde de votre sort pour ne pas y croire. Une créature qui discerne l'illusion pour ce qu'elle est, la voit comme une image vague superposée sur le terrain.",
        ],
      },
    ],
  },
};

export const ICE_STORM: Spell = {
  name: SpellName.ICE_STORM,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 300,
  area: { distance: 20, type: CYLINDER },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A pinch of dust and a few drops of water",
      fr: "Une pincée de poussière et quelques gouttes d'eau",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.DRUID,
    ClassName.SORCERER,
    ClassName.WIZARD,
    SubClassName.TEMPEST_DOMAIN,
    SubClassName.CIRCLE_OF_THE_LAND_ARTIC,
    SubClassName.OATH_OF_THE_ANCIENTS,
    SubClassName.ARTILLERIST,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A hail of rock-hard ice pounds to the ground in a 20-foot-radius, 40-foot-high cylinder centered on a point within range. Each creature in the cylinder must make a Dexterity saving throw. A creature takes 2d8 bludgeoning damage and 4d6 cold damage on a failed save, or half as much damage on a successful one.",
          "Hailstones turn the storm's area of effect into difficult terrain until the end of your next turn.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 5th level or higher, the bludgeoning damage increases by 1d8 for each slot level above 4th.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une grêle de glace dure comme la pierre s'abat sur le sol dans un cylindre de 20 pieds de rayon et 40 pieds de haut centré sur un point à portée. Chaque créature dans le cylindre doit réussir un jet de sauvegarde de Dextérité. Une créature subit 2d8 dégâts contondants et 4d6 dégâts de froid en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "Les grêlons transforment la zone d'effet de la tempête en terrain difficile jusqu'à la fin de votre prochain tour.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 5 ou supérieur, les dégâts contondants augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du niveau 4.",
        ],
      },
    ],
  },
};

export const LEOMUNDS_SECRET_CHEST: Spell = {
  name: SpellName.LEOMUNDS_SECRET_CHEST,
  level: 4,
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
      en: "An exquisite chest, 3 feet by 2 feet by 2 feet, constructed from rare materials worth at least 5,000 gp, and a Tiny replica made from the same materials worth at least 50 gp",
      fr: "Un coffre exquis, mesurant 3 pieds sur 2 pieds sur 2 pieds, construit à partir de matériaux rares valant au moins 5 000 po, et une réplique minuscule fabriquée à partir des mêmes matériaux valant au moins 50 po",
    },
  },
  duration: { value: 0 },
  concentration: true,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD, ClassName.ARTIFICER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You hide a chest, and all its contents, on the Ethereal Plane. You must touch the chest and the miniature replica that serves as a material component for the spell. The chest can contain up to 12 cubic feet of nonliving material (3 feet by 2 feet by 2 feet).",
          "While the chest remains on the Ethereal Plane, you can use an action and touch the replica to recall the chest. It appears in an unoccupied space on the ground within 5 feet of you. You can send the chest back to the Ethereal Plane by using an action and touching both the chest and the replica.",
          "After 60 days, there is a cumulative 5 percent chance per day that the spell’s effect ends. This effect ends if you cast this spell again, if the smaller replica chest is destroyed, or if you choose to end the spell as an action. If the spell ends and the larger chest is on the Ethereal Plane, it is irretrievably lost.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous cachez un coffre et tout son contenu sur le plan éthéré. Vous devez toucher le coffre et la réplique miniature qui sert de composant matériel pour le sort. Le coffre peut contenir jusqu'à 12 pieds cubes de matière non vivante (3 pieds sur 2 pieds sur 2 pieds).",
          "Tant que le coffre reste sur le plan éthéré, vous pouvez utiliser une action et toucher la réplique pour rappeler le coffre. Il apparaît dans un espace inoccupé au sol à moins de 5 pieds de vous. Vous pouvez renvoyer le coffre sur le plan éthéré en utilisant une action et en touchant à la fois le coffre et la réplique.",
          "Après 60 jours, il y a 5 pour cent de chances cumulatives par jour que l'effet du sort prenne fin. Cet effet prend fin si vous lancez à nouveau ce sort, si la réplique plus petite du coffre est détruite ou si vous choisissez de mettre fin au sort par une action. Si le sort prend fin et que le plus grand coffre se trouve sur le plan éthéré, il est irrémédiablement perdu.",
        ],
      },
    ],
  },
};

export const LOCATE_CREATURE: Spell = {
  name: SpellName.LOCATE_CREATURE,
  level: 4,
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
      en: "A bit of fur from a bloodhound",
      fr: "Un peu de fourrure d'un chien de Saint-Hubert",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.PALADIN,
    ClassName.RANGER,
    ClassName.WIZARD,
    SubClassName.ORDER_DOMAIN,
    SubClassName.INQUISITION_DOMAIN,
    SubClassName.CIRCLE_OF_THE_LAND_SWAMP,
    SubClassName.OATH_OF_ZEAL,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Describe or name a creature that is familiar to you. You sense the direction to the creature's location, as long as that creature is within 1,000 feet of you. If the creature is moving, you know the direction of its movement.",
          "The spell can locate a specific creature known to you, or the nearest creature of a specific kind (such as a human or a unicorn), so long as you have seen such a creature up close--within 30 feet--at least once. If the creature you described or named is in a different form, such as being under the effects of a polymorph spell, this spell doesn't locate the creature.",
          "This spell can't locate a creature if running water at least 10 feet wide blocks a direct path between you and the creature.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Décrivez ou nommez une créature qui vous est familière. Vous sentez la direction de l'emplacement de la créature, tant que cette créature est à moins de 1 000 pieds de vous. Si la créature se déplace, vous connaissez la direction de son mouvement.",
          "Le sort peut localiser une créature spécifique que vous connaissez, ou la créature la plus proche d'une espèce spécifique (comme un humain ou une licorne), tant que vous avez vu une telle créature de près - à moins de 30 pieds - au moins une fois. Si la créature que vous avez décrite ou nommée est sous une forme différente, par exemple sous les effets d'un sort de polymorphisme, ce sort ne localise pas la créature.",
          "Ce sort ne peut pas localiser une créature si de l'eau courante d'au moins 10 pieds de large bloque un chemin direct entre vous et la créature.",
        ],
      },
    ],
  },
};

export const MORDENKAINENS_FAITHFUL_HOUND: Spell = {
  name: SpellName.MORDENKAINENS_FAITHFUL_HOUND,
  level: 4,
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
      en: "A tiny silver whistle, a piece of bone, and a thread",
      fr: "Un petit sifflet en argent, un morceau d'os et un fil",
    },
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD, ClassName.ARTIFICER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You conjure a phantom watchdog in an unoccupied space that you can see within range, where it remains for the duration, until you dismiss it as an action, or until you move more than 100 feet away from it.",
          "The hound is invisible to all creatures except you and can’t be harmed. When a Small or larger creature comes within 30 feet of it without first speaking the password that you specify when you cast this spell, the hound starts barking loudly. The hound sees invisible creatures and can see into the Ethereal Plane. It ignores illusions.",
          "At the start of each of your turns, the hound attempts to bite one creature within 5 feet of it that is hostile to you. The hound’s attack bonus is equal to your spellcasting ability modifier + your proficiency bonus. On a hit, it deals 4d8 piercing damage.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous invoquez un chien de garde fantôme dans un espace inoccupé que vous pouvez voir à portée, où il reste pendant toute la durée, jusqu'à ce que vous le renvoyiez par une action, ou jusqu'à ce que vous vous éloigniez de plus de 100 pieds de lui.",
          "Le chien est invisible pour toutes les créatures sauf vous et ne peut pas être blessé. Lorsqu'une créature de petite taille ou plus s'approche à moins de 30 pieds de lui sans avoir d'abord prononcé le mot de passe que vous avez spécifié lorsque vous avez lancé ce sort, le chien commence à aboyer bruyamment. Le chien voit les créatures invisibles et peut voir dans le plan éthéré. Il ignore les illusions.",
          "Au début de chacun de vos tours, le chien tente de mordre une créature à 5 pieds de lui ou moins qui vous est hostile. Le bonus d'attaque du chien est égal à votre modificateur de capacité d'incantation + votre bonus de maîtrise. Sur un coup, il inflige 4d8 dégâts perforants.",
        ],
      },
    ],
  },
};

export const MORDENKAINENS_PRIVATE_SANCTUM: Spell = {
  name: SpellName.MORDENKAINENS_PRIVATE_SANCTUM,
  level: 4,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 120,
  area: { distance: 0, type: CUBE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A thin sheet of lead, a piece of opaque glass, a wad of cotton or cloth, and powdered chrysolite",
      fr: "Une fine feuille de plomb, un morceau de verre opaque, une boule de coton ou de tissu et de la chrysolite en poudre",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You make an area within range magically secure. The area is a cube that can be as small as 5 feet to as large as 100 feet on each side. The spell lasts for the duration or until you use an action to dismiss it.",
          "When you cast the spell, you decide what sort of security the spell provides, choosing any or all of the following properties:",
          "<ul className='list-disc  my-2.5 ml-5'><li>Sound can't pass through the barrier at the edge of the warded area.</li><li>The barrier of the warded area appears dark and foggy, preventing vision (including darkvision) through it.</li><li>Sensors created by divination spells can't appear inside the protected area or pass through the barrier at its perimeter.</li><li>Creatures in the area can't be targeted by divination spells.</li><li>Nothing can teleport into or out of the warded area.</li><li>Planar travel is blocked within the warded area.</li></ul>",
          "Casting this spell on the same spot every day for a year makes this effect permanent.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 5th level or higher, you can increase the size of the cube by 100 feet for each slot level beyond 4th. Thus you could protect a cube that can be up to 200 feet on one side by using a spell slot of 5th level.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez une zone à portée de protection magique. La zone est un cube qui peut mesurer entre 5 pieds et 100 pieds de côté. Le sort dure pendant toute la durée du sort ou jusqu'à ce que vous utilisiez une action pour le désactiver.",
          "Lorsque vous lancez le sort, vous décidez du type de sécurité qu'il offre, en choisissant l'une ou l'ensemble des propriétés suivantes :",
          "<ul className='list-disc my-2.5 ml-5'><li>Le son ne peut pas traverser la barrière au bord de la zone protégée.</li><li>La barrière de la zone protégée semble sombre et brumeuse, empêchant la vision (y compris la vision dans le noir) à travers elle.</li><li>Les capteurs créés par les sorts de divination ne peuvent pas apparaître à l'intérieur de la zone protégée ni traverser la barrière à son périmètre.</li><li>Les créatures dans la zone ne peuvent pas être ciblées par des sorts de divination.</li><li>Rien ne peut se téléporter dans ou hors de la zone protégée.</li><li>Les déplacements planaires sont bloqués dans la zone protégée.</li></ul>",
          "Lancer ce sort au même endroit tous les jours pendant un an rend cet effet permanent.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 5 ou supérieur, vous pouvez augmenter la taille du cube de 100 pieds pour chaque niveau d'emplacement au-delà du 4. Ainsi, vous pouvez protéger un cube pouvant mesurer jusqu'à 200 pieds d'un côté en utilisant un emplacement de sort de niveau 5.",
        ],
      },
    ],
  },
};

export const OTILUKES_RESILIENT_SPHERE: Spell = {
  name: SpellName.OTILUKES_RESILIENT_SPHERE,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  area: { distance: 0, type: SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A hemispherical piece of clear crystal and a matching hemispherical piece of gum arabic",
      fr: "Un morceau hémisphérique de cristal clair et un morceau hémisphérique assorti de gomme arabique",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD, SubClassName.OATH_OF_REDEMPTION],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A sphere of shimmering force encloses a creature or object of Large size or smaller within range. An unwilling creature must make a Dexterity saving throw. On a failed save, the creature is enclosed for the duration.",
          "Nothing--not physical objects, energy, or other spell effects--can pass through the barrier, in or out, though a creature in the sphere can breathe there. The sphere is immune to all damage, and a creature or object inside can't be damaged by attacks or effects originating from outside, nor can a creature inside the sphere damage anything outside it.",
          "The sphere is weightless and just large enough to contain the creature or object inside. An enclosed creature can use its action to push against the sphere's walls and thus roll the sphere at up to half the creature's speed. Similarly, the globe can be picked up and moved by other creatures.",
          "A disintegrate spell targeting the globe destroys it without harming anything inside it.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une sphère de force chatoyante enferme une créature ou un objet de grande taille ou plus petit à portée. Une créature non consentante doit effectuer un jet de sauvegarde de Dextérité. En cas d'échec, la créature est enfermée pour la durée de l'enfermement.",
          "Rien - ni les objets physiques, ni l'énergie, ni les autres effets de sorts - ne peut traverser la barrière, ni à l'intérieur ni à l'extérieur, bien qu'une créature dans la sphère puisse y respirer. La sphère est immunisée contre tous les dégâts, et une créature ou un objet à l'intérieur ne peut pas être endommagé par des attaques ou des effets provenant de l'extérieur, et une créature à l'intérieur de la sphère ne peut pas non plus endommager quoi que ce soit à l'extérieur.",
          "La sphère est sans poids et juste assez grande pour contenir la créature ou l'objet à l'intérieur. Une créature enfermée peut utiliser son action pour pousser contre les parois de la sphère et ainsi faire rouler la sphère à une vitesse allant jusqu'à la moitié de la vitesse de la créature. De même, le globe peut être ramassé et déplacé par d'autres créatures.",
          "Un sort de désintégration ciblant le globe le détruit sans rien blesser à l'intérieur.",
        ],
      },
    ],
  },
};

export const PHANTASMAL_KILLER: Spell = {
  name: SpellName.PHANTASMAL_KILLER,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ILLUSION,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.WIZARD,
    SubClassName.THE_HEXBLADE,
    SubClassName.THE_GENIE,
    SubClassName.MOTHER_OF_SORROWS,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You tap into the nightmares of a creature you can see within range and create an illusory manifestation of its deepest fears, visible only to that creature. The target must make a Wisdom saving throw. On a failed save, the target becomes frightened for the duration. At the end of each of the target's turns before the spell ends, the target must succeed on a Wisdom saving throw or take 4d10 psychic damage. On a successful save, the spell ends.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 5th level or higher, the damage increases by 1d10 for each slot level above 4th.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous puisez dans les cauchemars d'une créature que vous pouvez voir à portée et créez une manifestation illusoire de ses peurs les plus profondes, visible uniquement pour cette créature. La cible doit réussir un jet de sauvegarde de Sagesse. En cas d'échec, la cible est effrayée pendant la durée du sort. À la fin de chacun des tours de la cible avant la fin du sort, la cible doit réussir un jet de sauvegarde de Sagesse ou subir 4d10 dégâts psychiques. En cas de réussite, le sort prend fin.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 5 ou supérieur, les dégâts augmentent de 1d10 pour chaque niveau d'emplacement au-dessus du niveau 4.",
        ],
      },
    ],
  },
};

export const POLYMORPH: Spell = {
  name: SpellName.POLYMORPH,
  level: 4,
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
      en: "A caterpillar cocoon",
      fr: "Un cocon de chenille",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.DRUID,
    ClassName.SORCERER,
    ClassName.WIZARD,
    SubClassName.TRICKERY_DOMAIN,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell transforms a creature that you can see within range into a new form. An unwilling creature must make a Wisdom saving throw to avoid the effect. The spell has no effect on a shapechanger or a creature with 0 hit points.",
          "The transformation lasts for the duration, or until the target drops to 0 hit points or dies. The new form can be any beast whose challenge rating is equal to or less than the target's (or the target's level, if it doesn't have a challenge rating). The target's game statistics, including mental ability scores, are replaced by the statistics of the chosen beast. It retains its alignment and personality.",
          "The target assumes the hit points of its new form. When it reverts to its normal form, the creature returns to the number of hit points it had before it transformed. If it reverts as a result of dropping to 0 hit points, any excess damage carries over to its normal form. As long as the excess damage doesn't reduce the creature's normal form to 0 hit points, it isn't knocked unconscious.",
          "The creature is limited in the actions it can perform by the nature of its new form, and it can't speak, cast spells, or take any other action that requires hands or speech.",
          "The target's gear melds into the new form. The creature can't activate, use, wield, or otherwise benefit from any of its equipment.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort transforme une créature visible à portée en une nouvelle forme. Une créature non consentante doit réussir un jet de sauvegarde de Sagesse pour éviter l'effet. Le sort n'a aucun effet sur un métamorphe ou une créature avec 0 point de vie.",
          "La transformation dure pendant toute la durée du sort, ou jusqu'à ce que la cible tombe à 0 point de vie ou meure. La nouvelle forme peut être n'importe quelle bête dont le niveau de défi est égal ou inférieur à celui de la cible (ou au niveau de la cible, si elle n'a pas de niveau de défi). Les statistiques de jeu de la cible, y compris les scores de capacité mentale, sont remplacées par les statistiques de la bête choisie. Elle conserve son alignement et sa personnalité.",
          "La cible reprend les points de vie de sa nouvelle forme. Lorsqu'elle revient à sa forme normale, la créature retrouve le nombre de points de vie qu'elle avait avant sa transformation. Si elle revient à sa forme normale à cause d'une chute à 0 point de vie, tout excès de dégâts est reporté sur sa forme normale. Tant que l'excès de dégâts ne réduit pas la forme normale de la créature à 0 point de vie, elle n'est pas renversée inconscient.",
          "La créature est limitée dans les actions qu'elle peut effectuer par la nature de sa nouvelle forme, et elle ne peut pas parler, lancer de sorts ou effectuer toute autre action nécessitant des mains ou la parole.",
          "L'équipement de la cible se fond dans la nouvelle forme. La créature ne peut pas activer, utiliser, manier ou bénéficier de quelque manière que ce soit de son équipement.",
        ],
      },
    ],
  },
};

export const STAGGERING_SMITE: Spell = {
  name: SpellName.STAGGERING_SMITE,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.PALADIN],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "The next time you hit a creature with a melee weapon attack during this spell’s duration, your weapon pierces both body and mind, and the attack deals an extra 4d6 psychic damage to the target. The target must make a Wisdom saving throw. On a failed save, it has disadvantage on attack rolls and ability checks, and can’t take reactions, until the end of its next turn.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "La prochaine fois que vous frappez une créature avec une attaque d'arme de mêlée pendant la durée de ce sort, votre arme transperce à la fois le corps et l'esprit, et l'attaque inflige 4d6 dégâts psychiques supplémentaires à la cible. La cible doit faire un jet de sauvegarde de Sagesse. En cas d'échec, elle subit un désavantage aux jets d'attaque et de caractéristique, et ne peut pas prendre de réactions, jusqu'à la fin de son prochain tour.",
        ],
      },
    ],
  },
};

export const STONE_SHAPE: Spell = {
  name: SpellName.STONE_SHAPE,
  level: 4,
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
      en: "Soft clay, which must be worked into roughly the desired shape of the stone object",
      fr: "Argile molle, qui doit être travaillée pour obtenir approximativement la forme souhaitée de l'objet en pierre",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
    SubClassName.CIRCLE_OF_THE_LAND_MOUNTAIN,
    SubClassName.CIRCLE_OF_THE_LAND_UNDERDARK,
    SubClassName.THE_UNDEAD,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a stone object of Medium size or smaller or a section of stone no more than 5 feet in any dimension and form it into any shape that suits your purpose. So, for example, you could shape a large rock into a weapon, idol, or coffer, or make a small passage through a wall, as long as the wall is less than 5 feet thick. You could also shape a stone door or its frame to seal the door shut. The object you create can have up to two hinges and a latch, but finer mechanical detail isn't possible.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez un objet en pierre de taille moyenne ou plus petit ou une section de pierre ne dépassant pas 5 pieds dans n'importe quelle dimension et lui donnez la forme qui convient à votre objectif. Ainsi, par exemple, vous pouvez façonner un gros rocher en une arme, une idole ou un coffre, ou faire un petit passage à travers un mur, à condition que le mur ait moins de 5 pieds d'épaisseur. Vous pouvez également façonner une porte en pierre ou son cadre pour sceller la porte. L'objet que vous créez peut avoir jusqu'à deux charnières et un loquet, mais des détails mécaniques plus fins ne sont pas possibles.",
        ],
      },
    ],
  },
};

export const STONESKIN: Spell = {
  name: SpellName.STONESKIN,
  level: 4,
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
      en: "Diamond dust worth 100gp, which the spell consumes",
      fr: "Poussière de diamant d'une valeur de 100gp, que le sort consomme",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.DRUID,
    ClassName.RANGER,
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
    SubClassName.WAR_DOMAIN,
    SubClassName.BLOOD_DOMAIN,
    SubClassName.CIRCLE_OF_THE_LAND_MOUNTAIN,
    SubClassName.OATH_OF_THE_ANCIENTS,
    SubClassName.OATH_OF_CONQUEST,
    SubClassName.OATH_OF_REDEMPTION,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell turns the flesh of a willing creature you touch as hard as stone. Until the spell ends, the target has resistance to nonmagical bludgeoning, piercing, and slashing damage.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort rend la chair d'une créature consentante que vous touchez aussi dure que la pierre. Jusqu'à la fin du sort, la cible a une résistance aux dégâts contondants, perforants et tranchants non magiques.",
        ],
      },
    ],
  },
};

export const WALL_OF_FIRE: Spell = {
  name: SpellName.WALL_OF_FIRE,
  level: 4,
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
      en: "A small piece of phosphorus",
      fr: "Un petit morceau de phosphore",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.DRUID,
    ClassName.SORCERER,
    ClassName.WIZARD,
    SubClassName.THE_FIEND,
    SubClassName.LIFE_DOMAIN,
    SubClassName.THE_CELESTIAL,
    SubClassName.FORGE_DOMAIN,
    SubClassName.ARTILLERIST,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create a wall of fire on a solid surface within range. You can make the wall up to 60 feet long, 20 feet high, and 1 foot thick, or a ringed wall up to 20 feet in diameter, 20 feet high, and 1 foot thick. The wall is opaque and lasts for the duration.",
          "When the wall appears, each creature within its area must make a Dexterity saving throw. On a failed save, a creature takes 5d8 fire damage, or half as much damage on a successful save.",
          "One side of the wall, selected by you when you cast this spell, deals 5d8 fire damage to each creature that ends its turn within 10 feet of that side or inside the wall. A creature takes the same damage when it enters the wall for the first time on a turn or ends its turn there. The other side of the wall deals no damage.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 5th level or higher, the damage increases by 1d8 for each slot level above 4th.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez un mur de feu sur une surface solide à portée. Vous pouvez faire un mur jusqu'à 60 pieds de long, 20 pieds de haut et 1 pied d'épaisseur, ou un mur en anneau jusqu'à 20 pieds de diamètre, de haut et 1 pied d'épaisseur. Le mur est opaque et dure toute la durée.",
          "Lorsque le mur apparaît, chaque créature dans sa zone doit faire un jet de sauvegarde de Dextérité. En cas d'échec, une créature subit 5d8 dégâts de feu, ou la moitié de ces dégâts en cas de réussite.",
          "Un côté du mur, sélectionné par vous lorsque vous lancez ce sort, inflige 5d8 dégâts de feu à chaque créature qui termine son tour à 5 pieds ou moins de ce côté ou à l'intérieur du mur. Une créature subit les mêmes dégâts lorsqu'elle entre dans le mur pour la première fois au cours d'un tour ou y termine son tour. L'autre côté du mur n'inflige aucun dégât.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 5 ou supérieur, les dégâts augmentent de 1d8 pour chaque niveau d'emplacement supérieur au 4. ",
        ],
      },
    ],
  },
};

export const FOURTH_LEVEL_SPELLS_2014: Spell[] = [
  ARCANE_EYE,
  AURA_OF_LIFE,
  AURA_OF_PURITY,
  BANISHMENT,
  BLIGHT,
  COMPULSION,
  CONFUSION,
  CONJURE_MINOR_ELEMENTALS,
  CONJURE_WOODLAND_BEINGS,
  CONTROL_WATER,
  DEATH_WARD,
  DIMENSION_DOOR,
  DIVINATION_SPELL,
  DOMINATE_BEAST,
  EVARDS_BLACK_TENTACLES,
  FABRICATE,
  FIRE_SHIELD,
  FREEDOM_OF_MOVEMENT,
  GIANT_INSECT,
  GRASPING_VINE,
  GREATER_INVISIBILITY,
  GUARDIAN_OF_FAITH,
  HALLUCINATORY_TERRAIN,
  ICE_STORM,
  LEOMUNDS_SECRET_CHEST,
  LOCATE_CREATURE,
  MORDENKAINENS_FAITHFUL_HOUND,
  MORDENKAINENS_PRIVATE_SANCTUM,
  OTILUKES_RESILIENT_SPHERE,
  PHANTASMAL_KILLER,
  POLYMORPH,
  STAGGERING_SMITE,
  STONE_SHAPE,
  STONESKIN,
  WALL_OF_FIRE,
];
