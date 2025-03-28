import { ClassName } from "~dtos/enums/class-name";
import { Source } from "~dtos/enums/source";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import {
  ABJURATION,
  CONJURATION,
  DIVINATION,
  EVOCATION,
  ILLUSION,
  NECROMANCY,
  TRANSMUTATION,
} from "../school-of-magic";
import Spell from "../spell";
import { Ability } from "~dtos/enums/ability";
import { CONE, CUBE, CYLINDER, LINE, SPHERE } from "../area-shape";
import { SpellComponent } from "~dtos/enums/spells/spellComponents";

export const ANIMATE_DEAD: Spell = {
  name: SpellName.ANIMATE_DEAD,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 10,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A drop of blood, a piece of flesh, and a pinch of bone dust",
      fr: "Une goutte de sang, un morceau de chair et une pincée de poussière d'os",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.WIZARD,
    SubClassName.DEATH_DOMAIN,
    SubClassName.OATHBREAKER,
    SubClassName.CIRCLE_OF_SPORES,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell creates an undead servant. Choose a pile of bones or a corpse of a Medium or Small humanoid within range. Your spell imbues the target with a foul mimicry of life, raising it as an undead creature. The target becomes a skeleton if you chose bones or a zombie if you chose a corpse (the DM has the creature's game statistics).",
          "On each of your turns, you can use a bonus action to mentally command any creature you made with this spell if the creature is within 60 feet of you (if you control multiple creatures, you can command any or all of them at the same time, issuing the same command to each one). You decide what action the creature will take and where it will move during its next turn, or you can issue a general command, such as to guard a particular chamber or corridor. If you issue no commands, the creature only defends itself against hostile creatures. Once given an order, the creature continues to follow it until its task is complete.",
          "The creature is under your control for 24 hours, after which it stops obeying any command you've given it. To maintain control of the creature for another 24 hours, you must cast this spell on the creature again before the current 24-hour period ends. This use of the spell reasserts your control over up to four creatures you have animated with this spell, rather than animating a new one.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 4th level or higher, you animate or reassert control over two additional undead creatures for each slot level above 3rd. Each of the creatures must come from a different corpse or pile of bones.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort crée un serviteur mort-vivant. Choisissez un tas d'os ou le cadavre d'un humanoïde de taille moyenne ou petite à portée. Votre sort imprègne la cible d'une imitation immonde de la vie, l'élevant au rang de créature morte-vivante. La cible devient un squelette si vous avez choisi des os ou un zombie si vous avez choisi un cadavre (le DM a les statistiques de jeu de la créature).",
          "À chacun de vos tours, vous pouvez utiliser une action bonus pour commander mentalement n'importe quelle créature que vous avez créée avec ce sort si la créature est à moins de 60 pieds de vous (si vous contrôlez plusieurs créatures, vous pouvez commander une ou toutes en même temps, en donnant le même ordre à chacune d'elles). Vous décidez quelle action la créature va entreprendre et où elle se déplacera pendant son prochain tour, ou vous pouvez donner un ordre général, comme garder une chambre ou un couloir particulier. Si vous ne donnez aucun ordre, la créature se défend uniquement contre les créatures hostiles. Une fois l'ordre donné, la créature continue de le suivre jusqu'à ce que sa tâche soit accomplie.",
          "La créature est sous votre contrôle pendant 24 heures, après quoi elle s'arrête obéissant à tout ordre que vous lui avez donné. Pour garder le contrôle de la créature pendant 24 heures supplémentaires, vous devez lancer à nouveau ce sort sur la créature avant la fin de la période de 24 heures en cours. Cette utilisation du sort réaffirme votre contrôle sur jusqu'à quatre créatures que vous avez animées avec ce sort, plutôt que d'en animer une nouvelle.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, vous animez ou réaffirmez le contrôle sur deux créatures mortes-vivantes supplémentaires pour chaque niveau d'emplacement au-dessus du niveau 3. Chacune des créatures doit provenir d'un cadavre ou d'un tas d'os différent.",
        ],
      },
    ],
  },
};

export const AURA_OF_VITALITY: Spell = {
  name: SpellName.AURA_OF_VITALITY,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: { distance: 30, type: SPHERE },
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.DRUID, ClassName.PALADIN],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Healing energy radiates from you in an aura with a 30-foot radius. Until the spell ends, the aura moves with you, centered on you. You can use a bonus action to cause one creature in the aura (including you) to regain 2d6 hit points.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "L'énergie de guérison rayonne de vous dans une aura d'un rayon de 30 pieds. Jusqu'à la fin du sort, l'aura se déplace avec vous, centrée sur vous. Vous pouvez utiliser une action bonus pour faire qu'une créature dans l'aura (y compris vous) récupère 2d6 points de vie.",
        ],
      },
    ],
  },
};

export const BEACON_OF_HOPE: Spell = {
  name: SpellName.BEACON_OF_HOPE,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    SubClassName.LIFE_DOMAIN,
    SubClassName.OATH_OF_DEVOTION,
    SubClassName.PEACE_DOMAIN,
    SubClassName.COMMUNITY_DOMAIN,
    SubClassName.KEEPER_DOMAIN,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell bestows hope and vitality. Choose any number of creatures within range. For the duration, each target has advantage on Wisdom saving throws and death saving throws, and regains the maximum number of hit points possible from any healing.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort confère espoir et vitalité. Choisissez n'importe quel nombre de créatures à portée. Pendant la durée du sort, chaque cible bénéficie d'un avantage aux jets de sauvegarde de Sagesse et de Mort, et récupère le maximum de points de vie possible grâce à ses soins.",
        ],
      },
    ],
  },
};

export const BESTOW_CURSE: Spell = {
  name: SpellName.BESTOW_CURSE,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: NECROMANCY,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.WIZARD,
    SubClassName.OATHBREAKER,
    SubClassName.OATH_OF_CONQUEST,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a creature, and that creature must succeed on a Wisdom saving throw or become cursed for the duration of the spell. When you cast this spell, choose the nature of the curse from the following options:",
          "<ul className='list-disc  my-2.5 ml-5'> <li>Choose one ability score. While cursed, the target has disadvantage on ability checks and saving throws made with that ability score.</li><li>While cursed, the target has disadvantage on attack rolls against you.</li><li>While cursed, the target must make a Wisdom saving throw at the start of each of its turns. If it fails, it wastes its action that turn doing nothing.</li><li>While the target is cursed, your attacks and spells deal an extra 1d8 necrotic damage to the target.</li></ul>",
          "A remove curse spell ends this effect. At the DM's option, you may choose an alternative curse effect, but it should be no more powerful than those described above. The DM has final say on such a curse's effect.",
          "<strong>At Higher Levels.</strong> If you cast this spell using a spell slot of 4th level or higher, the duration is concentration, up to 10 minutes. If you use a spell slot of 5th level or higher, the duration is 8 hours. If you use a spell slot of 7th level or higher, the duration is 24 hours. If you use a 9th level spell slot, the spell lasts until it is dispelled. Using a spell slot of 5th level or higher grants a duration that doesn't require concentration.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature, et cette créature doit réussir un jet de sauvegarde de Sagesse ou devenir maudite pendant la durée du sort. Lorsque vous lancez ce sort, choisissez la nature de la malédiction parmi les options suivantes :",
          "<ul className='list-disc my-2.5 ml-5'> <li>Choisissez une valeur de caractéristique. Tant qu'elle est maudite, la cible a un désavantage sur les tests de caractéristique et les jets de sauvegarde effectués avec cette valeur de caractéristique.</li><li>Tant qu'elle est maudite, la cible a un désavantage sur les jets d'attaque contre vous.</li><li>Tant qu'elle est maudite, la cible doit faire un jet de sauvegarde de Sagesse au début de chacun de ses tours. Si elle échoue, elle gâche son action ce tour-là sans rien faire.</li><li>Tant que la cible est maudite, vos attaques et sorts infligent 1d8 dégâts nécrotiques supplémentaires à la cible.</li></ul>",
          "Un sort de suppression de malédiction met fin à cet effet. Au choix du MD, vous pouvez choisir un effet de malédiction alternatif, mais il ne doit pas être plus puissant que ceux-ci décrit ci-dessus. Le DM a le dernier mot sur l'effet d'une telle malédiction.",
          "<strong>Aux niveaux supérieurs.</strong> Si vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, la durée est la concentration, jusqu'à 10 minutes. Si vous utilisez un emplacement de sort de niveau 5 ou supérieur, la durée est de 8 heures. Si vous utilisez un emplacement de sort de niveau 7 ou supérieur, la durée est de 24 heures. Si vous utilisez un emplacement de sort de niveau 9, le sort dure jusqu'à ce qu'il soit dissipé. L'utilisation d'un emplacement de sort de niveau 5 ou supérieur confère une durée qui ne nécessite pas de concentration.",
        ],
      },
    ],
  },
};

export const BLINDING_SMITE: Spell = {
  name: SpellName.BLINDING_SMITE,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.PALADIN],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "The next time you hit a creature with a melee weapon attack during this spell’s duration, you weapon flares with a bright light, and the attack deals an extra 3d8 radiant damage to the target. Additionally, the target must succeed on a Constitution saving throw or be blinded until the spell ends.",
          "A creature blinded by this spell makes another Constitution saving throw at the end of each of its turns. On a successful save, it is no longer blinded.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "La prochaine fois que vous frappez une créature avec une attaque d'arme de mêlée pendant la durée de ce sort, votre arme s'illumine d'une lumière vive et l'attaque inflige 3d8 dégâts radiants supplémentaires à la cible. De plus, la cible doit réussir un jet de sauvegarde de Constitution ou être aveuglée jusqu'à la fin du sort.",
          "Une créature aveuglée par ce sort effectue un autre jet de sauvegarde de Constitution à la fin de chacun de ses tours. En cas de réussite, elle n'est plus aveuglée.",
        ],
      },
    ],
  },
};

export const BLINK: Spell = {
  name: SpellName.BLINK,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
    SubClassName.TRICKERY_DOMAIN,
    SubClassName.THE_ARCHFEY,
    SubClassName.THE_HEXBLADE,
    SubClassName.CIRCLE_OF_SHADOWS,
    SubClassName.SHADOW_DOMAIN,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Roll a d20 at the end of each of your turns for the duration of the spell. On a roll of 11 or higher, you vanish from your current plane of existence and appear in the Ethereal Plane (the spell fails and the casting is wasted if you were already on that plane). At the start of your next turn, and when the spell ends if you are on the Ethereal Plane, you return to an unoccupied space of your choice that you can see within 10 feet of the space you vanished from. If no unoccupied space is available within that range, you appear in the nearest unoccupied space (chosen at random if more than one space is equally near). You can dismiss this spell as an action.",
          "While on the Ethereal Plane, you can see and hear the plane you originated from, which is cast in shades of gray, and you can't see anything there more than 60 feet away. You can only affect and be affected by other creatures on the Ethereal Plane. Creatures that aren't there can't perceive you or interact with you, unless they have the ability to do so.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lancez un d20 à la fin de chacun de vos tours pendant toute la durée du sort. Sur un résultat de 11 ou plus, vous disparaissez de votre plan d'existence actuel et apparaissez dans le Plan Éthéré (le sort échoue et l'incantation est perdue si vous étiez déjà sur ce plan). Au début de votre prochain tour, et lorsque le sort se termine si vous êtes sur le Plan Éthéré, vous revenez dans un espace inoccupé de votre choix que vous pouvez voir à 10 pieds ou moins de l'espace d'où vous avez disparu. Si aucun espace inoccupé n'est disponible dans cette portée, vous apparaissez dans l'espace inoccupé le plus proche (choisi au hasard si plusieurs espaces sont également proches). Vous pouvez annuler ce sort par une action.",
          "Lorsque vous êtes sur le Plan Éthéré, vous pouvez voir et entendre le plan d'où vous êtes originaire, qui est lancé en nuances de gris, et vous ne pouvez rien y voir à plus de 60 pieds. Vous ne pouvez affecter et être affecté que par d'autres créatures sur le Plan Éthéré. Les créatures qui ne sont pas sur le Plan Éthéré ils ne peuvent pas vous percevoir ni interagir avec vous, à moins qu'ils n'aient la capacité de le faire.",
        ],
      },
    ],
  },
};

export const CALL_LIGHTNING: Spell = {
  name: SpellName.CALL_LIGHTNING,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  area: { distance: 60, type: CYLINDER },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.DRUID,
    SubClassName.TEMPEST_DOMAIN,
    SubClassName.CIRCLE_OF_THE_LAND_FOREST,
    SubClassName.OATH_OF_THE_OPEN_SEA,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A storm cloud appears in the shape of a cylinder that is 10 feet tall with a 60-foot radius, centered on a point you can see within range directly above you. The spell fails if you can’t see a point in the air where the storm cloud could appear (for example, if you are in a room that can’t accommodate the cloud).",
          "When you cast the spell, choose a point you can see under the cloud. A bolt of lightning flashes down from the cloud to that point. Each creature within 5 feet of that point must make a Dexterity saving throw. A creature takes 3d10 lightning damage on a failed save, or half as much damage on a successful one. On each of your turns until the spell ends, you can use your action to call down lightning in this way again, targeting the same point or a different one.",
          "If you are outdoors in stormy conditions when you cast this spell, the spell gives you control over the existing storm instead of creating a new one. Under such conditions, the spell’s damage increases by 1d10.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 4th or higher level, the damage increases by 1d10 for each slot level above 3rd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un nuage d'orage apparaît sous la forme d'un cylindre de 10 pieds de haut et de 60 pieds de rayon, centré sur un point que vous pouvez voir à portée directement au-dessus de vous. Le sort échoue si vous ne pouvez pas voir un point dans l'air où le nuage d'orage pourrait apparaître (par exemple, si vous êtes dans une pièce qui ne peut pas accueillir le nuage).",
          "Lorsque vous lancez le sort, choisissez un point que vous pouvez voir sous le nuage. Un éclair descend du nuage jusqu'à ce point. Chaque créature à 5 pieds de ce point doit effectuer un jet de sauvegarde de Dextérité. Une créature subit 3d10 dégâts de foudre en cas d'échec, ou la moitié de ces dégâts en cas de réussite. À chacun de vos tours jusqu'à la fin du sort, vous pouvez utiliser votre action pour invoquer à nouveau la foudre de cette manière, en ciblant le même point ou un autre.",
          "Si vous êtes à l'extérieur dans des conditions orageuses lorsque vous lancez ce sort, le sort vous donne le contrôle de la tempête existante au lieu d'en créer une nouvelle. Dans de telles conditions, les dégâts du sort augmentent de 1d10.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, les dégâts augmentent de 1d10 pour chaque niveau d'emplacement au-dessus du niveau 3. ",
        ],
      },
    ],
  },
};

export const CLAIRVOYANCE: Spell = {
  name: SpellName.CLAIRVOYANCE,
  level: 3,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 5280,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A focus worth at least 100gp, either a jeweled horn for hearing or a glass eye for seeing",
      fr: "Un focus d'une valeur d'au moins 100gp, soit une corne sertie de joyaux pour entendre, soit un œil de verre pour voir",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.SORCERER,
    ClassName.WIZARD,
    SubClassName.THE_GREAT_OLD_ONE,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create an invisible sensor within range in a location familiar to you (a place you have visited or seen before) or in an obvious location that is unfamiliar to you (such as behind a door, around a corner, or in a grove of trees). The sensor remains in place for the duration, and it can't be attacked or otherwise interacted with.",
          "When you cast the spell, you choose seeing or hearing. You can use the chosen sense through the sensor as if you were in its space. As your action, you can switch between seeing and hearing.",
          "A creature that can see the sensor (such as a creature benefiting from see invisibility or truesight) sees a luminous, intangible orb about the size of your fist.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez un capteur invisible à portée dans un endroit qui vous est familier (un endroit que vous avez visité ou vu auparavant) ou dans un endroit évident qui vous est inconnu (comme derrière une porte, dans un coin ou dans un bosquet d'arbres). Le capteur reste en place pendant toute la durée du sort, et il ne peut pas être attaqué ou interagir avec lui.",
          "Lorsque vous lancez le sort, vous choisissez de voir ou d'entendre. Vous pouvez utiliser le sens choisi à travers le capteur comme si vous étiez dans son espace. En tant qu'action, vous pouvez basculer entre la vue et l'ouïe.",
          "Une créature qui peut voir le capteur (comme une créature bénéficiant de la vision invisible ou de la vision pure) voit un orbe lumineux et intangible de la taille de votre poing.",
        ],
      },
    ],
  },
};

export const CONJURE_ANIMALS: Spell = {
  name: SpellName.CONJURE_ANIMALS,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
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
          "You summon fey spirits that take the form of beasts and appear in unoccupied spaces that you can see within range. Choose one of the following options for what appears:",
          "<ul className='list-disc  my-2.5 ml-5'> <li>One beast of challenge rating 2 or lower</li><li>Two beasts of challenge rating 1 or lower</li><li>Four beasts of challenge rating 1/2 or lower</li><li>Eight beasts of challenge rating 1/4 or lower</li></ul>",
          "Each beast is also considered fey, and it disappears when it drops to 0 hit points or when the spell ends.",
          "The summoned creatures are friendly to you and your companions. Roll initiative for the summoned creatures as a group, which has its own turns. They obey any verbal commands that you issue to them (no action required by you). If you don't issue any commands to them, they defend themselves from hostile creatures, but otherwise take no actions.",
          "The DM has the creatures' statistics. Sample creatures can be found below.",
          "<strong>At Higher Levels.</strong> When you cast this spell using certain higher-level spell slots, you choose one of the summoning options above, and more creatures appear: twice as many with a 5th-level slot, three times as many with a 7th-level slot, and four times as many with a 9th-level slot.",
          "<strong>Sample Creatures</strong>",
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px] ><th className='py-3 px-5 border border-b-slate-300'>CR</th><th className='py-3 px-5 border border-b-slate-300'>Creature Name</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>0</td><td className='py-1 px-5 border border-b-slate-300'>Frog, Sea Horse, Baboon, Badger, Bat, Cat, Crab, Deer, Eagle, Giant Fire Beetle, Goat, Hawk, Hyena, Jackal, Lizard, Octopus, Owl, Quipper, Rat, Raven, Scorpion, Spider, Vulture, Weasel</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1/8</td><td className='py-1 px-5 border border-b-slate-300'>Blood Hawk, Camel, Flying Snake, Giant Crab, Giant Rat, Giant Weasel, Mastiff, Mule, Poisonous Snake, Pony, Stirge</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1/4</td><td className='py-1 px-5 border border-b-slate-300'>Axe Beak, Boar, Constrictor Snake, Draft Horse, Elk, Giant Badger, Giant Bat, Giant Centipede, Giant Frog, Giant Lizard, Giant Owl, Giant Poisonous Snake, Giant Wolf Spider, Panther, Riding Horse, Wolf</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1/2</td><td className='py-1 px-5 border border-b-slate-300'>Ape, Black Bear, Crocodile, Giant Goat, Giant Sea Horse, Giant Wasp, Reef Shark, Warhorse</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1</td><td className='py-1 px-5 border border-b-slate-300'>Brown Bear, Dire Wolf, Giant Eagle, Giant Hyena, Giant Octopus, Giant Spider, Giant Toad, Giant Vulture, Lion, Tiger</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>2</td><td className='py-1 px-5 border border-b-slate-300'>Giant Boar, Giant Constrictor Snake, Giant Elk, Hunter Shark, Plesiosaurus, Polar Bear, Rhinoceros, Saber-toothed Tiger</td></tr></tbody></table></div>",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous invoquez des esprits féeriques qui prennent la forme de bêtes et apparaissent dans des espaces inoccupés que vous pouvez voir à portée. Choisissez l'une des options suivantes pour ce qui apparaît :",
          "<ul className='list-disc my-2.5 ml-5'> <li>Une bête de niveau de défi 2 ou moins</li><li>Deux bêtes de niveau de défi 1 ou moins</li><li>Quatre bêtes de niveau de défi 1/2 ou moins</li><li>Huit bêtes de niveau de défi 1/4 ou moins</li></ul>",
          "Chaque bête est également considérée comme féerique, et elle disparaît lorsqu'elle tombe à 0 point de vie ou lorsque le sort se termine.",
          "Les créatures invoquées sont amicales envers vous et vos compagnons. Lancez l'initiative pour les créatures invoquées en tant que groupe, qui a ses propres tours. Elles obéissent à tous les ordres verbaux que vous leur donnez (aucune action requise de votre part). Si vous ne leur donnez aucun ordre, elles se défendent contre les créatures hostiles, mais sinon, elles n'entreprennent aucune action.",
          "Le DM a les statistiques des créatures. Des exemples de créatures peuvent être trouvés ci-dessous.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant certains emplacements de sorts de niveau supérieur, vous choisissez l'une des options d'invocation ci-dessus, et davantage de créatures apparaissent : deux fois plus avec un emplacement de niveau 5, trois fois plus avec un emplacement de niveau 7 et quatre fois plus avec un emplacement de niveau 9.",
          "<strong>Exemples de créatures</strong>",
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px] ><th className='py-3 px-5 border border-b-slate-300'>CR</th><th className='py-3 px-5 border border-b-slate-300'>Nom de la créature</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>0</td><td className='py-1 px-5 border border-b-slate-300'>Grenouille, Hippocampe, Babouin, Blaireau, Chauve-souris, Chat, Crabe, Cerf, Aigle, Scarabée de feu géant, Chèvre, Faucon, Hyène, Chacal, Lézard, Poulpe, Hibou, Quipper, Rat, Corbeau, Scorpion, Araignée, Vautour, Belette</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1/8</td><td className='py-1 px-5 border border-b-slate-300'>Faucon de sang, Chameau, Serpent volant, Crabe géant, Rat géant, Belette géante, Mastiff, Mule, Serpent venimeux, Poney, Stirge</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1/4</td><td className='py-1 px-5 border border-b-slate-300'>Bec de hache, Sanglier, Serpent constricteur, Cheval de trait, Élan, Blaireau géant, Chauve-souris géante, Géant Mille-pattes, grenouille géante, lézard géant, hibou géant, serpent venimeux géant, araignée-loup géante, panthère, cheval de selle, loup</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1/2</td><td className='py-1 px-5 border border-b-slate-300'>singe, ours noir, crocodile, chèvre géante, hippocampe géant, guêpe géante, requin de récif, cheval de guerre</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>1</td><td className='py-1 px-5 border border-b-slate-300'>ours brun, loup redoutable, aigle géant, hyène géante, pieuvre géante, araignée géante, crapaud géant, vautour géant, lion, tigre</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>2</td><td className='py-1 px-5 border border-b-slate-300'>Sanglier géant, serpent constricteur géant, élan géant, requin chasseur, plésiosaure, ours polaire, rhinocéros, tigre à dents de sabre</td></tr></tbody></table></div>",
        ],
      },
    ],
  },
};

export const CONJURE_BARRAGE: Spell = {
  name: SpellName.CONJURE_BARRAGE,
  level: 3,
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
      en: "One piece of ammunition or a thrown weapon",
      fr: "Une munition ou une arme de jet",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.RANGER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You throw a nonmagical weapon or fire a piece of nonmagical ammunition into the air to create a cone of identical weapons that shoot forward and then disappear. Each creature in a 60-foot cone must succeed on a Dexterity saving throw. A creature takes 3d8 damage on a failed save, or half as much damage on a successful one. The damage type is the same as that of the weapon or ammunition used as a component.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous lancez une arme non magique ou tirez une munition non magique dans les airs pour créer un cône d'armes identiques qui tirent vers l'avant puis disparaissent. Chaque créature dans un cône de 60 pieds doit réussir un jet de sauvegarde de Dextérité. Une créature subit 3d8 dégâts en cas d'échec, ou la moitié de ces dégâts en cas de réussite. Le type de dégâts est le même que celui de l'arme ou de la munition utilisée comme composant.",
        ],
      },
    ],
  },
};

export const COUNTERSPELL: Spell = {
  name: SpellName.COUNTERSPELL,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.REACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    SubClassName.OATH_OF_REDEMPTION,
    SubClassName.OATH_OF_THE_WATCHERS,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You attempt to interrupt a creature in the process of casting a spell. If the creature is casting a spell of 3rd level or lower, its spell fails and has no effect. If it is casting a spell of 4th level or higher, make an ability check using your spellcasting ability. The DC equals 10 + the spell's level. On a success, the creature's spell fails and has no effect.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 4th level or higher, the interrupted spell has no effect if its level is less than or equal to the level of the spell slot you used.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous tentez d'interrompre une créature en train de lancer un sort. Si la créature lance un sort de niveau 3 ou inférieur, son sort échoue et n'a aucun effet. Si elle lance un sort de niveau 4 ou supérieur, faites un test de caractéristique en utilisant votre capacité de lancement de sorts. Le DC est égal à 10 + le niveau du sort. En cas de réussite, le sort de la créature échoue et n'a aucun effet.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, le sort interrompu n'a aucun effet si son niveau est inférieur ou égal au niveau de l'emplacement de sort que vous avez utilisé.",
        ],
      },
    ],
  },
};

export const CREATE_FOOD_AND_WATER: Spell = {
  name: SpellName.CREATE_FOOD_AND_WATER,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: true,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.PALADIN,
    ClassName.ARTIFICER,
    SubClassName.CIRCLE_OF_THE_LAND_DESERT,
    SubClassName.THE_GENIE,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create 45 pounds of food and 30 gallons of water on the ground or in containers within range, enough to sustain up to fifteen humanoids or five steeds for 24 hours. The food is bland but nourishing, and spoils if uneaten after 24 hours. The water is clean and doesn't go bad.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez 45 livres de nourriture et 30 gallons d'eau sur le sol ou dans des récipients à portée, assez pour nourrir jusqu'à quinze humanoïdes ou cinq destriers pendant 24 heures. La nourriture est fade mais nourrissante, et se gâte si elle n'est pas consommée après 24 heures. L'eau est propre et ne se gâte pas.",
        ],
      },
    ],
  },
};

export const CRUSADERS_MANTLE: Spell = {
  name: SpellName.CRUSADERS_MANTLE,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.PALADIN],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Holy power radiates from you in an aura with a 30-foot radius, awakening boldness in friendly creatures. Until the spell ends, the aura moves with you, centered on you. While in the aura, each non-hostile creature in the aura (including you) deals an extra 1d4 radiant damage when it hits with a weapon attack.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Votre pouvoir sacré rayonne dans une aura d'un rayon de 30 pieds, éveillant l'audace chez les créatures amies. Jusqu'à la fin du sort, l'aura se déplace avec vous, centrée sur vous. Tant que vous êtes dans l'aura, chaque créature non hostile (y compris vous) inflige 1d4 points de dégâts radiants supplémentaires lorsqu'elle touche un personnage avec une arme.",
        ],
      },
    ],
  },
};

export const DAYLIGHT: Spell = {
  name: SpellName.DAYLIGHT,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  area: { distance: 60, type: SPHERE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.PALADIN,
    ClassName.RANGER,
    ClassName.SORCERER,
    SubClassName.LIGHT_DOMAIN,
    SubClassName.CIRCLE_OF_THE_LAND_GRASSLAND,
    SubClassName.THE_CELESTIAL,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A 60-foot-radius sphere of light spreads out from a point you choose within range. The sphere is bright light and sheds dim light for an additional 60 feet.",
          "If you chose a point on an object you are holding or one that isn't being worn or carried, the light shines from the object and moves with it. Completely covering the affected object with an opaque object, such as a bowl or a helm, blocks the light.",
          "If any of this spell's area overlaps with an area of darkness created by a spell of 3rd level or lower, the spell that created the darkness is dispelled.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une sphère de lumière de 60 pieds de rayon se propage à partir d'un point que vous choisissez à portée. La sphère est une lumière vive et diffuse une lumière tamisée sur 60 pieds supplémentaires.",
          "Si vous avez choisi un point sur un objet que vous tenez ou qui n'est pas porté ou transporté, la lumière brille depuis l'objet et se déplace avec lui. Recouvrir complètement l'objet affecté avec un objet opaque, comme un bol ou un casque, bloque la lumière.",
          "Si une partie de la zone de ce sort chevauche une zone d'obscurité créée par un sort de niveau 3 ou inférieur, le sort qui a créé l'obscurité est dissipé.",
        ],
      },
    ],
  },
};

export const DISPEL_MAGIC: Spell = {
  name: SpellName.DISPEL_MAGIC,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.DRUID,
    ClassName.PALADIN,
    ClassName.RANGER,
    ClassName.ARTIFICER,
    SubClassName.OATH_OF_DEVOTION,
    SubClassName.TRICKERY_DOMAIN,
    SubClassName.ARCANA_DOMAIN,
    SubClassName.INQUISITION_DOMAIN,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Choose one creature, object, or magical effect within range. Any spell of 3rd level or lower on the target ends. For each spell of 4th level or higher on the target, make an ability check using your spellcasting ability. The DC equals 10 + the spell's level. On a successful check, the spell ends.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 4th level or higher, you automatically end the effects of a spell on the target if the spell's level is equal to or less than the level of the spell slot you used.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Choisissez une créature, un objet ou un effet magique à portée. Tout sort de niveau 3 ou inférieur sur la cible prend fin. Pour chaque sort de niveau 4 ou supérieur sur la cible, effectuez un test de caractéristique en utilisant votre capacité de lancement de sorts. Le DC est égal à 10 + le niveau du sort. En cas de test réussi, le sort prend fin.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, vous mettez automatiquement fin aux effets d'un sort sur la cible si le niveau du sort est égal ou inférieur au niveau de l'emplacement de sort que vous avez utilisé.",
        ],
      },
    ],
  },
};

export const ELEMENTAL_WEAPON: Spell = {
  name: SpellName.ELEMENTAL_WEAPON,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.DRUID,
    ClassName.PALADIN,
    ClassName.RANGER,
    ClassName.ARTIFICER,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A nonmagical weapon you touch becomes a magic weapon. Choose one of the following damage types: acid, cold, fire, lightning, or thunder. For the duration, the weapon has a +1 bonus to attack rolls and deals an extra 1d4 damage of the chosen type when it hits.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 5th or 6th level, the bonus to attack rolls increases to +2 and the extra damage increases to 2d4. When you use a spell slot of 7th level or higher, the bonus increases to +3 and the extra damage increases to 3d4.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une arme non magique que vous touchez devient une arme magique. Choisissez l'un des types de dégâts suivants : acide, froid, feu, foudre ou tonnerre. Pendant la durée de l'effet, l'arme a un bonus de +1 aux jets d'attaque et inflige 1d4 dégâts supplémentaires du type choisi lorsqu'elle touche.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 5 ou 6, le bonus aux jets d'attaque augmente à +2 et les dégâts supplémentaires augmentent à 2d4. Lorsque vous utilisez un emplacement de sort de niveau 7 ou supérieur, le bonus augmente à +3 et les dégâts supplémentaires augmentent à 3d4.",
        ],
      },
    ],
  },
};

export const FEAR: Spell = {
  name: SpellName.FEAR,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: {
    distance: 30,
    type: CONE,
  },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A white feather or the heart of a hen",
      fr: "Une plume blanche ou le cœur d'une poule",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ILLUSION,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    SubClassName.OATH_OF_CONQUEST,
    SubClassName.OATH_OF_ZEAL,
    SubClassName.CIRCLE_OF_SHADOWS,
    SubClassName.SHADOW_DOMAIN,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You project a phantasmal image of a creature’s worst fears. Each creature in a 30-foot cone must succeed on a Wisdom saving throw or drop whatever it is holding and become frightened for the duration.",
          "While frightened by this spell, a creature must take the Dash action and move away from you by the safest available route on each of its turns, unless there is nowhere to move. If the creature ends its turn in a location where it doesn’t have line of sight to you, the creature can make a Wisdom saving throw. On a successful save, the spell ends for that creature.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous projetez une image fantasmatique des pires peurs d'une créature. Chaque créature dans un cône de 30 pieds doit réussir un jet de sauvegarde de Sagesse ou laisser tomber ce qu'elle tient et devenir effrayée pendant la durée.",
          "Tant qu'elle est effrayée par ce sort, une créature doit effectuer l'action de se précipiter et s'éloigner de vous par le chemin le plus sûr disponible à chacun de ses tours, à moins qu'il n'y ait nulle part où se déplacer. Si la créature termine son tour dans un endroit où elle n'a pas de ligne de vue vers vous, elle peut faire un jet de sauvegarde de Sagesse. En cas de réussite, le sort prend fin pour cette créature.",
        ],
      },
    ],
  },
};

export const FEIGN_DEATH: Spell = {
  name: SpellName.FEIGN_DEATH,
  level: 3,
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
      en: "A pinch of graveyard dirt",
      fr: "Une pincée de terre de cimetière",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.WIZARD,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a willing creature and put it into a cataleptic state that is indistinguishable from death.",
          "For the spell’s duration, or until you use an action to touch the target and dismiss the spell, the target appears dead to all outward inspection and to spells used to determine the target’s status. The target is blinded and incapacitated, and its speed drops to 0. The target has resistance to all damage except psychic damage. If the target is diseased or poisoned when you cast the spell, or becomes diseased or poisoned while under the spell’s effect, the disease and poison have no effect until the spell ends.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature consentante et la mettez dans un état cataleptique qui est impossible à distinguer de la mort.",
          "Pendant la durée du sort, ou jusqu'à ce que vous utilisiez une action pour toucher la cible et annuler le sort, la cible semble morte à toute inspection extérieure et aux sorts utilisés pour déterminer l'état de la cible. La cible est aveuglée et neutralisée, et sa vitesse tombe à 0. La cible a une résistance à tous les dégâts sauf les dégâts psychiques. Si la cible est malade ou empoisonnée lorsque vous lancez le sort, ou devient malade ou empoisonnée alors qu'elle est sous l'effet du sort, la maladie et le poison n'ont aucun effet jusqu'à la fin du sort.",
        ],
      },
    ],
  },
};

export const FIREBALL: Spell = {
  name: SpellName.FIREBALL,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 150,
  area: {
    distance: 20,
    type: SPHERE,
  },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A tiny ball of bat guano and sulfur",
      fr: "Une petite boule d'excrément de chauve-souris et de soufre",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.SORCERER,
    ClassName.WIZARD,
    SubClassName.THE_FIEND,
    SubClassName.LIGHT_DOMAIN,
    SubClassName.ARTILLERIST,
    SubClassName.THE_GENIE,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A bright streak flashes from your pointing finger to a point you choose within range and then blossoms with a low roar into an explosion of flame. Each creature in a 20-foot-radius sphere centered on that point must make a Dexterity saving throw. A target takes 8d6 fire damage on a failed save, or half as much damage on a successful one.",
          "The fire spreads around corners. It ignites flammable objects in the area that aren't being worn or carried.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 4th level or higher, the damage increases by 1d6 for each slot level above 3rd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une traînée lumineuse jaillit de votre index jusqu'à un point que vous choisissez à portée, puis s'épanouit avec un grondement sourd en une explosion de flammes. Chaque créature dans une sphère de 20 pieds de rayon centrée sur ce point doit effectuer un jet de sauvegarde de Dextérité. Une cible subit 8d6 dégâts de feu en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "Le feu se propage dans les coins. Il enflamme les objets inflammables dans la zone qui ne sont pas portés ou transportés.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, les dégâts augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du niveau 3.",
        ],
      },
    ],
  },
};

export const FLY: Spell = {
  name: SpellName.FLY,
  level: 3,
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
      en: "A wing feather from any bird",
      fr: "Une plume d'aile de n'importe quel oiseau",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a willing creature. The target gains a flying speed of 60 feet for the duration. When the spell ends, the target falls if it is still aloft, unless it can stop the fall.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 4th level or higher, you can target one additional creature for each slot level above 3rd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature consentante. La cible gagne une vitesse de vol de 60 pieds pendant la durée du sort. Lorsque le sort se termine, la cible tombe si elle est toujours en l'air, à moins qu'elle ne puisse arrêter sa chute.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, vous pouvez cibler une créature supplémentaire pour chaque niveau d'emplacement au-dessus du niveau 3.",
        ],
      },
    ],
  },
};

export const GASEOUS_FORM: Spell = {
  name: SpellName.GASEOUS_FORM,
  level: 3,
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
      en: "A bit of gauze and a wisp of smoke",
      fr: "Un peu de gaze et un filet de fumée",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    SubClassName.CIRCLE_OF_THE_LAND_UNDERDARK,
    SubClassName.CIRCLE_OF_SPORES,
    SubClassName.ALCHEMIST,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You transform a willing creature you touch, along with everything it's wearing and carrying, into a misty cloud for the duration. The spell ends if the creature drops to 0 hit points. An incorporeal creature isn't affected.",
          "While in this form, the target's only method of movement is a flying speed of 10 feet. The target can enter and occupy the space of another creature. The target has resistance to nonmagical damage, and it has advantage on Strength, Dexterity, and Constitution saving throws. The target can pass through small holes, narrow openings, and even mere cracks, though it treats liquids as though they were solid surfaces. The target can't fall and remains hovering in the air even when stunned or otherwise incapacitated.",
          "While in the form of a misty cloud, the target can't talk or manipulate objects, and any objects it was carrying or holding can't be dropped, used, or otherwise interacted with. The target can't attack or cast spells.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous transformez une créature consentante que vous touchez, ainsi que tout ce qu'elle porte et transporte, en un nuage brumeux pendant la durée du sort. Le sort prend fin si la créature tombe à 0 point de vie. Une créature incorporelle n'est pas affectée.",
          "Sous cette forme, la seule méthode de déplacement de la cible est une vitesse de vol de 10 pieds. La cible peut entrer et occuper l'espace d'une autre créature. La cible a une résistance aux dégâts non magiques et a un avantage aux jets de sauvegarde de Force, de Dextérité et de Constitution. La cible peut passer à travers de petits trous, des ouvertures étroites et même de simples fissures, bien qu'elle traite les liquides comme s'il s'agissait de surfaces solides. La cible ne peut pas tomber et reste en suspension dans les airs même lorsqu'elle est étourdie ou autrement neutralisée.",
          "Sous la forme d'un nuage brumeux, la cible ne peut pas parler ou manipuler d'objets, et les objets qu'elle portait ou tenait ne peuvent pas être lâchés, utilisés ou avec lesquels on peut interagir. La cible ne peut pas attaquer ni lancer de sorts.",
        ],
      },
    ],
  },
};

export const GLYPH_OF_WARDING: Spell = {
  name: SpellName.GLYPH_OF_WARDING,
  level: 3,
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
      en: "Incense and powdered diamond worth at least 200gp, which the spell consumes",
      fr: "Encens et poudre de diamant d'une valeur d'au moins 200gp, que le sort consomme",
    },
  },
  duration: { value: -2 },
  concentration: false,
  school: ABJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you cast this spell, you inscribe a glyph that later unleashes a magical effect. You inscribe it either on a surface (such as a table or a section of floor or wall) or within an object that can be closed (such as a book, a scroll, or a treasure chest) to conceal the glyph. The glyph can cover an area no larger than 10 feet in diameter. If the surface or object is moved more than 10 feet from where you cast this spell, the glyph is broken, and the spell ends without being triggered.",
          "The glyph is nearly invisible and requires a successful Intelligence (Investigation) check against your spell save DC to be found.",
          "You decide what triggers the glyph when you cast the spell. For glyphs inscribed on a surface, the most typical triggers include touching or standing on the glyph, removing another object covering the glyph, approaching within a certain distance of the glyph, or manipulating the object on which the glyph is inscribed. For glyphs inscribed within an object, the most common triggers include opening that object, approaching within a certain distance of the object, or seeing or reading the glyph. Once a glyph is triggered, this spell ends.",
          "You can further refine the trigger so the spell activates only under certain circumstances or according to physical characteristics (such as height or weight), creature kind (for example, the ward could be set to affect aberrations or drow), or alignment. You can also set conditions for creatures that don’t trigger the glyph, such as those who say a certain password.",
          "When you inscribe the glyph, choose explosive runes or a spell glyph.",
          "<strong>Explosive Runes.</strong> When triggered, the glyph erupts with magical energy in a 20-foot-radius sphere centered on the glyph. The sphere spreads around corners. Each creature in the area must make a Dexterity saving throw. A creature takes 5d8 acid, cold, fire, lightning, or thunder damage on a failed saving throw (your choice when you create the glyph), or half as much damage on a successful one.",
          "<strong>Spell Glyph.</strong> You can store a prepared spell of 3rd level or lower in the glyph by casting it as part of creating the glyph. The spell must target a single creature or an area. The spell being stored has no immediate effect when cast in this way. When the glyph is triggered, the stored spell is cast. If the spell has a target, it targets the creature that triggered the glyph. If the spell affects an area, the area is centered on that creature. If the spell summons hostile creatures or creates harmful objects or traps, they appear as close as possible to the intruder and attack it. If the spell requires concentration, it lasts until the end of its full duration.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 4th level or higher, the damage of an explosive runes glyph increases by 1d8 for each slot level above 3rd. If you create a spell glyph, you can store any spell of up to the same level as the slot you use for the glyph of warding.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous lancez ce sort, vous inscrivez un glyphe qui déclenche plus tard un effet magique. Vous l'inscrivez soit sur une surface (comme une table ou une section de sol ou de mur) soit dans un objet qui peut être fermé (comme un livre, un parchemin ou un coffre au trésor) pour cacher le glyphe. Le glyphe peut couvrir une zone ne dépassant pas 10 pides de diamètre. Si la surface ou l'objet est déplacé à plus de 10 pieds de l'endroit où vous lancez ce sort, le glyphe est brisé et le sort se termine sans être déclenché.",
          "Le glyphe est presque invisible et nécessite un test d'Intelligence (Investigation) réussi contre le DC de sauvegarde de votre sort pour être trouvé.",
          "Vous décidez ce qui déclenche le glyphe lorsque vous lancez le sort. Pour les glyphes inscrits sur une surface, les déclencheurs les plus courants incluent le fait de toucher ou de se tenir debout sur le glyphe, de retirer un autre objet recouvrant le glyphe, de s'approcher à une certaine distance du glyphe ou de manipuler l'objet sur lequel le glyphe est inscrit. Pour les glyphes inscrits dans un objet, les déclencheurs les plus courants Les déclencheurs incluent l'ouverture de cet objet, l'approche à une certaine distance de l'objet, ou la vue ou la lecture du glyphe. Une fois qu'un glyphe est déclenché, ce sort prend fin.",
          "Vous pouvez affiner davantage le déclencheur afin que le sort ne s'active que dans certaines circonstances ou en fonction de caractéristiques physiques (comme la taille ou le poids), du type de créature (par exemple, la protection peut être configurée pour affecter les aberrations ou les drows) ou de l'alignement. Vous pouvez également définir des conditions pour les créatures qui ne déclenchent pas le glyphe, comme celles qui prononcent un certain mot de passe.",
          "Lorsque vous inscrivez le glyphe, choisissez des runes explosives ou un glyphe de sort.",
          "<strong>Runes explosives</strong>. Lorsqu'il est déclenché, le glyphe explose avec de l'énergie magique dans une sphère de 20 pieds de rayon centrée sur le glyphe. La sphère s'étend dans les coins. Chaque créature dans la zone doit effectuer un jet de sauvegarde de Dextérité. Une créature subit 5d8 dégâts d'acide, de froid, de feu, de foudre ou de tonnerre en cas d'échec d'un jet de sauvegarde (votre choix lorsque vous créez le glyphe), ou la moitié de ces dégâts en cas de réussite.",
          "<strong>Glyphe de sort.</strong> Vous pouvez stocker un sort préparé de niveau 3 ou inférieur dans le glyphe en le lançant dans le cadre de la création du glyphe. Le sort doit cibler une seule créature ou une zone. Le sort stocké n'a aucun effet immédiat lorsqu'il est lancé de cette manière. Lorsque le glyphe est déclenché, le sort stocké est lancé. Si le sort a une cible, il cible la créature qui a déclenché le glyphe. Si le sort affecte une zone, la zone est centrée sur cette créature. Si le sort invoque des créatures hostiles ou crée des objets ou des pièges nuisibles, ils apparaissent aussi près que possible de l'intrus et l'attaquent. Si le sort nécessite de la concentration, il dure jusqu'à la fin de sa durée totale.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, les dégâts d'un glyphe de runes explosives augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du niveau 3. Si vous créez un glyphe de sort, vous pouvez stocker n'importe quel sort jusqu'au même niveau que l'emplacement que vous utilisez pour le glyphe de protection.",
        ],
      },
    ],
  },
};

export const HASTE: Spell = {
  name: SpellName.HASTE,
  level: 3,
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
      en: "A shaving of licorice root",
      fr: "Un copeau de racine de réglisse",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
    SubClassName.OATH_OF_VENGENCE,
    SubClassName.CIRCLE_OF_THE_LAND_GRASSLAND,
    SubClassName.OATH_OF_GLORY,
    SubClassName.BLOOD_DOMAIN,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Choose a willing creature that you can see within range. Until the spell ends, the target’s speed is doubled, it gains a +2 bonus to AC, it has advantage on Dexterity saving throws, and it gains an additional action on each of its turns. That action can be used only to take the Attack (one weapon attack only), Dash, Disengage, Hide, or action.",
          "When the spell ends, the target can’t move or take actions until after its next turn, as a wave of lethargy sweeps over it.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Choisissez une créature consentante que vous pouvez voir à portée. Jusqu'à la fin du sort, la vitesse de la cible est doublée, elle gagne un bonus de +2 à la AC, elle a un avantage aux jets de sauvegarde de Dextérité et elle gagne une action supplémentaire à chacun de ses tours. Cette action ne peut être utilisée que pour effectuer l'Attaque (une seule attaque d'arme), la Course, le Désengagement, la Dissimulation ou l'action.",
          "Lorsque le sort se termine, la cible ne peut ni se déplacer ni entreprendre d'actions avant son prochain tour, car une vague de léthargie s'abat sur elle.",
        ],
      },
    ],
  },
};

export const HUNGER_OF_HADAR: Spell = {
  name: SpellName.HUNGER_OF_HADAR,
  level: 3,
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
      en: "A pickled octopus tentacle",
      fr: "Un tentacule de poulpe mariné",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WARLOCK],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You open a gateway to the dark between the stars, a region infested with unknown horrors. A 20-foot-radius sphere of blackness and bitter cold appears, centered on a point within range and lasting for the duration. This void is filled with a cacophony of soft whispers and slurping noises that can be heard up to 30 feet away. No light, magical or otherwise, can illuminate the area, and creatures fully within the area are blinded.",
          "The void creates a warp in the fabric of space, and the area is difficult terrain. Any creature that starts its turn in the area takes 2d6 cold damage. Any creature that ends its turn in the area must succeed on a Dexterity saving throw or take 2d6 acid damage as milky, otherworldly tentacles rub against it.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous ouvrez un portail vers l'obscurité entre les étoiles, une région infestée d'horreurs inconnues. Une sphère de 20 pieds de rayon de noirceur et de froid glacial apparaît, centrée sur un point à portée et qui dure toute la durée de l'effet. Ce vide est rempli d'une cacophonie de doux murmures et de bruits de succion qui peuvent être entendus jusqu'à 30 pieds de distance. Aucune lumière, magique ou autre, ne peut éclairer la zone, et les créatures entièrement présentes dans la zone sont aveuglées.",
          "Le vide crée une déformation dans la structure de l'espace, et la zone est un terrain difficile. Toute créature qui commence son tour dans la zone subit 2d6 dégâts de froid. Toute créature qui termine son tour dans la zone doit réussir un jet de sauvegarde de Dextérité ou subir 2d6 dégâts d'acide lorsque des tentacules laiteux d'un autre monde se frottent contre elle.",
        ],
      },
    ],
  },
};

export const HYPNOTIC_PATTERN: Spell = {
  name: SpellName.HYPNOTIC_PATTERN,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  area: { distance: 30, type: CUBE },
  components: {
    values: [SpellComponent.SOMMATIC, SpellComponent.MATERIAL],
    material: {
      en: "A glowing stick of incense or a crystal vial filled with phosphorescent material",
      fr: "Un bâton d'encens lumineux ou une fiole en cristal remplie de matière phosphorescente",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ILLUSION,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    SubClassName.OATH_OF_REDEMPTION,
    SubClassName.ARMORER,
    SubClassName.MOON_DOMAIN,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create a twisting pattern of colors that weaves through the air inside a 30-foot cube within range. The pattern appears for a moment and vanishes. Each creature in the area who sees the pattern must make a Wisdom saving throw. On a failed save, the creature becomes charmed for the duration. While charmed by this spell, the creature is incapacitated and has a speed of 0.",
          "The spell ends for an affected creature if it takes any damage or if someone else uses an action to shake the creature out of its stupor.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez un motif de couleurs qui se tord dans l'air à l'intérieur d'un cube de 30 pieds à portée. Le motif apparaît pendant un moment et disparaît. Chaque créature dans la zone qui voit le motif doit faire un jet de sauvegarde de Sagesse. En cas d'échec, la créature devient charmée pendant la durée du sort. Tant qu'elle est charmée par ce sort, la créature est incapable d'agir et a une vitesse de 0.",
          "Le sort se termine pour une créature affectée si elle subit des dégâts ou si quelqu'un d'autre utilise une action pour la sortir de sa stupeur.",
        ],
      },
    ],
  },
};

export const LEOMUNDS_TINY_HUT: Spell = {
  name: SpellName.LEOMUNDS_TINY_HUT,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: true,
  range: -1,
  area: { distance: 10, type: SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A crystal bead",
      fr: "Une perle de cristal",
    },
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD, SubClassName.TWILIGHT_DOMAIN],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A 10-foot Emanation springs into existence around you and remains stationary for the duration. The spell fails when you cast it if the Emanation isn’t big enough to fully encapsulate all creatures in its area.",
          "Creatures and objects within the Emanation when you cast the spell can move through it freely. All other creatures and objects are barred from passing through it. Spells of level 3 or lower can’t be cast through it, and the effects of such spells can’t extend into it.",
          "The atmosphere inside the Emanation is comfortable and dry, regardless of the weather outside. Until the spell ends, you can command the interior to have Dim Light or Darkness (no action required). The Emanation is opaque from the outside and of any color you choose, but it’s transparent from the inside.",
          "The spell ends early if you leave the Emanation or if you cast it again.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une émanation de 10 pieds de diamètre apparaît autour de vous et reste immobile pendant toute la durée du sort. Le sort échoue lorsque vous le lancez si l'émanation n'est pas assez grande pour encapsuler complètement toutes les créatures dans sa zone.",
          "Les créatures et objets à l'intérieur de l'émanation lorsque vous lancez le sort peuvent la traverser librement. Toutes les autres créatures et objets ne peuvent pas la traverser. Les sorts de niveau 3 ou inférieur ne peuvent pas être lancés à travers elle, et les effets de tels sorts ne peuvent pas s'y étendre.",
          "L'atmosphère à l'intérieur de l'émanation est confortable et sèche, quel que soit le temps qu'il fait à l'extérieur. Jusqu'à la fin du sort, vous pouvez ordonner à l'intérieur d'avoir une lumière tamisée ou des ténèbres (aucune action requise). L'émanation est opaque de l'extérieur et de la couleur de votre choix, mais elle est transparente de l'intérieur.",
          "Le sort se termine plus tôt si vous quittez l'émanation ou si vous la relancez.",
        ],
      },
    ],
  },
};

export const LIGHTNING_ARROW: Spell = {
  name: SpellName.LIGHTNING_ARROW,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.RANGER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "The next time you make a ranged weapon attack during the spell’s duration, the weapon’s ammunition, or the weapon itself if it’s a thrown weapon, transforms into a bolt of lightning. Make the attack roll as normal. The target takes 4d8 lightning damage on a hit, or half as much damage on a miss, instead of the weapon’s normal damage.",
          "Whether you hit or miss, each creature within 10 feet of the target must make a Dexterity saving throw. Each of these creatures takes 2d8 lightning damage on a failed save, or half as much damage on a successful one.",
          "The piece of ammunition or weapon then returns to its normal form.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 4th level or higher, the damage for both effects of the spell increases by 1d8 for each slot level above 3rd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "La prochaine fois que vous effectuez une attaque d'arme à distance pendant la durée du sort, les munitions de l'arme, ou l'arme elle-même s'il s'agit d'une arme de jet, se transforment en éclair. Effectuez le jet d'attaque normalement. La cible subit 4d8 dégâts de foudre en cas de réussite, ou la moitié de ces dégâts en cas d'échec, au lieu des dégâts normaux de l'arme.",
          "Que vous réussissiez ou non, chaque créature à 10 pieds ou moins de la cible doit effectuer un jet de sauvegarde de Dextérité. Chacune de ces créatures subit 2d8 dégâts de foudre en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "La munition ou l'arme reprend alors sa forme normale.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, les dégâts des deux effets du sort augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du niveau 3.",
        ],
      },
    ],
  },
};

export const LIGHTNING_BOLT: Spell = {
  name: SpellName.LIGHTNING_BOLT,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: { distance: 100, type: LINE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A bit of fur and a rod of amber, crystal, or glass",
      fr: "Un peu de fourrure et une tige d'ambre, de cristal ou de verre",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.SORCERER,
    ClassName.WIZARD,
    SubClassName.CIRCLE_OF_THE_LAND_MOUNTAIN,
    SubClassName.ARMORER,
    SubClassName.THE_FATHOMLESS,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A stroke of lightning forming a line 100 feet long and 5 feet wide blasts out from you in a direction you choose. Each creature in the line must make a Dexterity saving throw. A creature takes 8d6 lightning damage on a failed save, or half as much damage on a successful one.",
          "The lightning ignites flammable objects in the area that aren't being worn or carried.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 4th level or higher, the damage increases by 1d6 for each slot level above 3rd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un éclair formant une ligne de 100 pieds de long et 5 pieds de large jaillit de vous dans une direction que vous choisissez. Chaque créature sur la ligne doit réussir un jet de sauvegarde de Dextérité. Une créature subit 8d6 dégâts de foudre en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "L'éclair enflamme les objets inflammables dans la zone qui ne sont pas portés ou transportés.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, les dégâts augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du niveau 3.",
        ],
      },
    ],
  },
};

export const MAGIC_CIRCLE: Spell = {
  name: SpellName.MAGIC_CIRCLE,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 10,
  area: { distance: 10, type: CYLINDER },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Holy water or powdered silver and iron worth at least 100gp, which the spell consumes",
      fr: "De l'eau bénite ou de la poudre d'argent et de fer d'une valeur d'au moins 100gp, que le sort consomme",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: ABJURATION,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.PALADIN,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    SubClassName.ARCANA_DOMAIN,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create a 10-foot-radius, 20-foot-tall cylinder of magical energy centered on a point on the ground that you can see within range. Glowing runes appear wherever the cylinder intersects with the floor or other surface.",
          "Choose one or more of the following types of creatures: celestials, elementals, fey, fiends, or undead. The circle affects a creature of the chosen type in the following ways:",
          "The creature can’t willingly enter the cylinder by nonmagical means. If the creature tries to use teleportation or interplanar travel to do so, it must first succeed on a Charisma saving throw.",
          "<ul className='list-disc my-2.5 ml-5'><li>The creature has disadvantage on attack rolls against targets within the cylinder.</li><li>Targets within the cylinder can’t be charmed, frightened, or possessed by the creature.</li><li>When you cast this spell, you can elect to cause its magic to operate in the reverse direction, preventing a creature of the specified type from leaving the cylinder and protecting targets outside it.</li></ul>",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 4th level or higher, the duration increases by 1 hour for each slot level above 3rd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez un cylindre d'énergie magique de 10 pieds de rayon et 20 pieds de haut centré sur un point du sol que vous pouvez voir à portée. Des runes brillantes apparaissent partout où le cylindre croise le sol ou une autre surface.",
          "Choisissez un ou plusieurs des types de créatures suivants : célestes, élémentaires, fées, fiélons ou morts-vivants. Le cercle affecte une créature du type choisi des manières suivantes :",
          "La créature ne peut pas entrer volontairement dans le cylindre par des moyens non magiques. Si la créature essaie d'utiliser la téléportation ou le voyage interplanaire pour le faire, elle doit d'abord réussir un jet de sauvegarde de Charisme.",
          "<ul className='list-disc my-2.5 ml-5'><li>La créature a un désavantage sur les jets d'attaque contre les cibles dans le cylindre.</li><li>Les cibles dans le cylindre ne peuvent pas être charmées, effrayées ou possédées par la créature.</li><li>Lorsque vous lancez ce sort, vous pouvez choisir de fait fonctionner sa magie dans la direction inverse, empêchant une créature du type spécifié de quitter le cylindre et protégeant les cibles à l'extérieur de celui-ci.</li></ul>",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, la durée augmente d'une heure pour chaque niveau d'emplacement au-dessus du niveau 3.",
        ],
      },
    ],
  },
};

export const MAJOR_IMAGE: Spell = {
  name: SpellName.MAJOR_IMAGE,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  area: { distance: 20, type: CUBE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A bit of fleece",
      fr: "Un peu de toison",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    SubClassName.MOON_DOMAIN,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create the image of an object, a creature, or some other visible phenomenon that is no larger than a 20-foot cube. The image appears at a spot that you can see within range and lasts for the duration. It seems completely real, including sounds, smells, and temperature appropriate to the thing depicted. You can't create sufficient heat or cold to cause damage, a sound loud enough to deal thunder damage or deafen a creature, or a smell that might sicken a creature (like a troglodyte's stench).",
          "As long as you are within range of the illusion, you can use your action to cause the image to move to any other spot within range. As the image changes location, you can alter its appearance so that its movements appear natural for the image. For example, if you create an image of a creature and move it, you can alter the image so that it appears to be walking. Similarly, you can cause the illusion to make different sounds at different times, even making it carry on a conversation, for example.",
          "Physical interaction with the image reveals it to be an illusion, because things can pass through it. A creature that uses its action to examine the image can determine that it is an illusion with a successful Intelligence (Investigation) check against your spell save DC. If a creature discerns the illusion for what it is, the creature can see through the image, and its other sensory qualities become faint to the creature.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 6th level or higher, the spell lasts until dispelled, without requiring your concentration.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez l'image d'un objet, d'une créature ou d'un autre phénomène visible qui n'est pas plus grand qu'un cube de 20 pieds. L'image apparaît à un endroit que vous pouvez voir à portée et dure toute la durée. Elle semble complètement réelle, y compris les sons, les odeurs et la température appropriés à la chose représentée. Vous ne pouvez pas créer suffisamment de chaleur ou de froid pour causer des dégâts, un son suffisamment fort pour infliger des dégâts de tonnerre ou assourdir une créature, ou une odeur qui pourrait rendre une créature malade (comme la puanteur d'un troglodyte).",
          "Tant que vous êtes à portée de l'illusion, vous pouvez utiliser votre action pour déplacer l'image vers n'importe quel autre endroit à portée. Lorsque l'image change d'emplacement, vous pouvez modifier son apparence afin que ses mouvements semblent naturels pour l'image. Par exemple, si vous créez une image d'une créature et la déplacez, vous pouvez modifier l'image pour qu'elle semble marcher. De même, vous pouvez faire en sorte que l'illusion émette des sons différents à différents moments, voire la faire tenir une conversation, par exemple.",
          "L'interaction physique avec l'image la révèle être une illusion, car des choses peuvent la traverser. Une créature qui utilise son action pour examiner l'image peut déterminer qu'il s'agit d'une illusion en réussissant un test d'Intelligence (Investigation) contre le DC de sauvegarde de votre sort. Si une créature discerne l'illusion pour ce qu'elle est, elle peut voir à travers l'image, et ses autres qualités sensorielles deviennent faibles pour elle.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 6 ou supérieur, le sort dure jusqu'à ce qu'il soit dissipé, sans nécessiter votre concentration.",
        ],
      },
    ],
  },
};

export const MASS_HEALING_WORD: Spell = {
  name: SpellName.MASS_HEALING_WORD,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    SubClassName.ORDER_DOMAIN,
    SubClassName.ALCHEMIST,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "As you call out words of restoration, up to six creatures of your choice that you can see within range regain hit points equal to 1d4 + your spellcasting ability modifier. This spell has no effect on undead or constructs.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 4th level or higher, the healing increases by 1d4 for each slot level above 3rd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous prononcez des paroles de restauration, jusqu'à six créatures de votre choix que vous pouvez voir à portée récupèrent des points de vie égaux à 1d4 + votre modificateur de capacité d'incantation. Ce sort n'a aucun effet sur les morts-vivants ou les créatures artificielles.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, les soins augmentent de 1d4 pour chaque niveau d'emplacement au-dessus du niveau 3.",
        ],
      },
    ],
  },
};

export const MELD_INTO_STONE: Spell = {
  name: SpellName.MELD_INTO_STONE,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: true,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.DRUID,
    SubClassName.CIRCLE_OF_THE_LAND_MOUNTAIN,
    SubClassName.THE_GENIE,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You step into a stone object or surface large enough to fully contain your body, melding yourself and all the equipment you carry with the stone for the duration. Using your movement, you step into the stone at a point you can touch. Nothing of your presence remains visible or otherwise detectable by nonmagical senses.",
          "While merged with the stone, you can't see what occurs outside it, and any Wisdom (Perception) checks you make to hear sounds outside it are made with disadvantage. You remain aware of the passage of time and can cast spells on yourself while merged in the stone. You can use your movement to leave the stone where you entered it, which ends the spell. You otherwise can't move.",
          "Minor physical damage to the stone doesn't harm you, but its partial destruction or a change in its shape (to the extent that you no longer fit within it) expels you and deals 6d6 bludgeoning damage to you. The stone's complete destruction (or transmutation into a different substance) expels you and deals 50 bludgeoning damage to you. If expelled, you fall prone in an unoccupied space closest to where you first entered.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous entrez dans un objet ou une surface en pierre suffisamment grand pour contenir entièrement votre corps, vous fusionnant avec la pierre pendant la durée de l'action, vous et tout l'équipement que vous portez. En utilisant votre mouvement, vous entrez dans la pierre à un point que vous pouvez toucher. Rien de votre présence ne reste visible ou autrement détectable par des sens non magiques.",
          "Lorsque vous fusionnez avec la pierre, vous ne pouvez pas voir ce qui se passe à l'extérieur, et tous les tests de Sagesse (Perception) que vous faites pour entendre des sons à l'extérieur sont effectués avec désavantage. Vous restez conscient du passage du temps et pouvez lancer des sorts sur vous-même pendant que vous fusionnez avec la pierre. Vous pouvez utiliser votre mouvement pour quitter la pierre là où vous y êtes entré, ce qui met fin au sort. Vous ne pouvez pas bouger autrement.",
          "Des dégâts physiques mineurs à la pierre ne vous blessent pas, mais sa destruction partielle ou un changement de sa forme (au point que vous ne puissiez plus y entrer) vous expulse et vous inflige 6d6 dégâts contondants. La destruction complète de la pierre (ou sa transmutation en une substance différente) vous expulse et vous inflige 50 dégâts contondants vous causer des dommages. Si vous êtes expulsé, vous tombez à plat ventre dans un espace inoccupé le plus proche de l'endroit où vous êtes entré en premier.",
        ],
      },
    ],
  },
};

export const NONDETECTION: Spell = {
  name: SpellName.NONDETECTION,
  level: 3,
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
      en: "A pinch of diamond dust worth 25gp sprinkled over the target, which the spell consumes",
      fr: "Une pincée de poussière de diamant d'une valeur de 25gp saupoudrée sur la cible, que le sort consomme",
    },
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.RANGER,
    ClassName.WIZARD,
    SubClassName.KNOWLEDGE_DOMAIN,
    SubClassName.NIGHT_DOMAIN,
    SubClassName.OATH_OF_DEVOTION,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "For the duration, you hide a target that you touch from divination magic. The target can be a willing creature or a place or an object no larger than 10 feet in any dimension. The target can't be targeted by any divination magic or perceived through magical scrying sensors.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Pendant la durée du sort, vous cachez une cible que vous touchez à la magie de divination. La cible peut être une créature consentante ou un lieu ou un objet ne dépassant pas 10 pieds dans n'importe quelle dimension. La cible ne peut être ciblée par aucune magie de divination ou perçue par des capteurs de divination magique.",
        ],
      },
    ],
  },
};

export const PHANTOM_STEED: Spell = {
  name: SpellName.PHANTOM_STEED,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: true,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD, SubClassName.THE_UNDEAD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A Large quasi-real, horselike creature appears on the ground in an unoccupied space of your choice within range. You decide the creature's appearance, but it is equipped with a saddle, bit, and bridle. Any of the equipment created by the spell vanishes in a puff of smoke if it is carried more than 10 feet away from the steed.",
          "For the duration, you or a creature you choose can ride the steed. The creature uses the statistics for a riding horse, except it has a speed of 100 feet and can travel 10 miles in an hour, or 13 miles at a fast pace. When the spell ends, the steed gradually fades, giving the rider 1 minute to dismount. The spell ends if you use an action to dismiss it or if the steed takes any damage.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une grande créature quasi-réelle, semblable à un cheval, apparaît sur le sol dans un espace inoccupé de votre choix à portée. Vous décidez de l'apparence de la créature, mais elle est équipée d'une selle, d'un mors et d'une bride. Tout l'équipement créé par le sort disparaît dans une bouffée de fumée s'il est transporté à plus de 10 pieds du destrier.",
          "Pendant la durée du sort, vous ou une créature de votre choix pouvez monter le destrier. La créature utilise les statistiques d'un cheval de selle, sauf qu'elle a une vitesse de 100 pieds et peut parcourir 10 miles en une heure, ou 13 miles à un rythme rapide. Lorsque le sort se termine, le destrier disparaît progressivement, donnant au cavalier 1 minute pour descendre de sa monture. Le sort se termine si vous utilisez une action pour le renvoyer ou si le destrier subit des dégâts.",
        ],
      },
    ],
  },
};

export const PLANT_GROWTH: Spell = {
  name: SpellName.PLANT_GROWTH,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.SPECIAL },
  ritual: false,
  range: 150,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.DRUID,
    ClassName.RANGER,
    SubClassName.OATH_OF_THE_ANCIENTS,
    SubClassName.THE_ARCHFEY,
    SubClassName.CIRCLE_OF_THE_LAND_FOREST,
    SubClassName.CIRCLE_OF_WILDFIRE,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell channels vitality into plants within a specific area. There are two possible uses for the spell, granting either immediate or long-term benefits.",
          "If you cast this spell using 1 action, choose a point within range. All normal plants in a 100-foot radius centered on that point become thick and overgrown. A creature moving through the area must spend 4 feet of movement for every 1 foot it moves.",
          "You can exclude one or more areas of any size within the spell's area from being affected.",
          "If you cast this spell over 8 hours, you enrich the land. All plants in a half-mile radius centered on a point within range become enriched for 1 year. The plants yield twice the normal amount of food when harvested.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort canalise la vitalité dans les plantes d'une zone spécifique. Il existe deux utilisations possibles du sort, accordant des bénéfices immédiats ou à long terme.",
          "Si vous lancez ce sort en utilisant 1 action, choisissez un point à portée. Toutes les plantes normales dans un rayon de 100 pieds centré sur ce point deviennent épaisses et envahissantes. Une créature se déplaçant dans la zone doit effectuer 4 pieds de mouvement pour chaque pied qu'elle déplace.",
          "Vous pouvez exclure une ou plusieurs zones de n'importe quelle taille dans la zone du sort de l'effet.",
          "Si vous lancez ce sort pendant 8 heures, vous enrichissez la terre. Toutes les plantes dans un rayon d'un demi-mile centré sur un point à portée deviennent enrichies pendant 1 an. Les plantes produisent deux fois la quantité normale de nourriture lorsqu'elles sont récoltées.",
        ],
      },
    ],
  },
};

export const PROTECTION_FROM_ENERGY: Spell = {
  name: SpellName.PROTECTION_FROM_ENERGY,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.RANGER,
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
    SubClassName.OATH_OF_THE_ANCIENTS,
    SubClassName.OATH_OF_VENGENCE,
    SubClassName.CIRCLE_OF_THE_LAND_DESERT,
    SubClassName.FORGE_DOMAIN,
    SubClassName.OATH_OF_GLORY,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "For the duration, the willing creature you touch has resistance to one damage type of your choice: acid, cold, fire, lightning, or thunder.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Pendant toute la durée, la créature consentante que vous touchez a une résistance à un type de dégâts de votre choix : acide, froid, feu, foudre ou tonnerre.",
        ],
      },
    ],
  },
};

export const REMOVE_CURSE: Spell = {
  name: SpellName.REMOVE_CURSE,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.PALADIN,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
    SubClassName.INQUISITION_DOMAIN,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "At your touch, all curses affecting one creature or object end. If the object is a cursed magic item, its curse remains, but the spell breaks its owner’s attunement to the object so it can be removed or discarded.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "À votre contact, toutes les malédictions affectant une créature ou un objet prennent fin. Si l'objet est un objet magique maudit, sa malédiction demeure, mais le sort brise l'harmonisation de son propriétaire avec l'objet afin qu'il puisse être retiré ou défaussé.",
        ],
      },
    ],
  },
};

export const REVIVIFY: Spell = {
  name: SpellName.REVIVIFY,
  level: 3,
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
      en: "Diamonds worth 300gp, which the spell consumes",
      fr: "Des diamants d'une valeur de 300gp, que le sort consomme",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.PALADIN,
    ClassName.ARTIFICER,
    SubClassName.LIFE_DOMAIN,
    SubClassName.THE_CELESTIAL,
    SubClassName.GRAVE_DOMAIN,
    SubClassName.CIRCLE_OF_WILDFIRE,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a creature that has died within the last minute. That creature returns to life with 1 hit point. This spell can't return to life a creature that has died of old age, nor can it restore any missing body parts.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature qui est morte dans la dernière minute. Cette créature revient à la vie avec 1 point de vie. Ce sort ne peut pas ramener à la vie une créature morte de vieillesse, ni restaurer les parties du corps manquantes.",
        ],
      },
    ],
  },
};

export const SENDING: Spell = {
  name: SpellName.SENDING,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -2,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A short piece of fine copper wire",
      fr: "Un petit morceau de fil de cuivre fin",
    },
  },
  duration: { value: 1, unit: TimeUnit.ROUND },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.WIZARD,
    SubClassName.THE_GREAT_OLD_ONE,
    SubClassName.PEACE_DOMAIN,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You send a short message of twenty-five words or less to a creature with which you are familiar. The creature hears the message in its mind, recognizes you as the sender if it knows you, and can answer in a like manner immediately. The spell enables creatures with Intelligence scores of at least 1 to understand the meaning of your message.",
          "You can send the message across any distance and even to other planes of existence, but if the target is on a different plane than you, there is a 5 percent chance that the message doesn't arrive.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous envoyez un court message de vingt-cinq mots ou moins à une créature que vous connaissez. La créature entend le message dans son esprit, vous reconnaît comme l'expéditeur si elle vous connaît et peut répondre de la même manière immédiatement. Le sort permet aux créatures avec des scores d'Intelligence d'au moins 1 de comprendre la signification de votre message.",
          "Vous pouvez envoyer le message à n'importe quelle distance et même vers d'autres plans d'existence, mais si la cible est sur un plan différent du vôtre, il y a 5 pour cent de chances que le message n'arrive pas.",
        ],
      },
    ],
  },
};

export const SLEET_STORM: Spell = {
  name: SpellName.SLEET_STORM,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 150,
  area: { distance: 40, type: CYLINDER },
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
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.DRUID,
    ClassName.SORCERER,
    ClassName.WIZARD,
    SubClassName.TEMPEST_DOMAIN,
    SubClassName.CIRCLE_OF_THE_LAND_ARTIC,
    SubClassName.THE_GENIE,
    SubClassName.THE_FATHOMLESS,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Until the spell ends, freezing rain and sleet fall in a 20-foot-tall cylinder with a 40-foot radius centered on a point you choose within range. The area is heavily obscured, and exposed flames in the area are doused.",
          "The ground in the area is covered with slick ice, making it difficult terrain. When a creature enters the spell's area for the first time on a turn or starts its turn there, it must make a Dexterity saving throw. On a failed save, it falls prone.",
          "If a creature starts its turn in the spell's area and is concentrating on a spell, the creature must make a successful Constitution saving throw against your spell save DC or lose concentration.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Jusqu'à la fin du sort, de la pluie verglaçante et de la neige fondante tombent dans un cylindre de 20 pieds de haut et de 40 pieds de rayon centré sur un point que vous choisissez à portée. La zone est fortement obscurcie et les flammes exposées dans la zone sont étouffées.",
          "Le sol de la zone est recouvert de glace glissante, ce qui en fait un terrain difficile. Lorsqu'une créature entre dans la zone du sort pour la première fois au cours d'un tour ou commence son tour là-bas, elle doit faire un jet de sauvegarde de Dextérité. En cas d'échec, elle tombe à terre.",
          "Si une créature commence son tour dans la zone du sort et se concentre sur un sort, elle doit réussir un jet de sauvegarde de Constitution contre le DC de sauvegarde de votre sort ou perdre sa concentration.",
        ],
      },
    ],
  },
};

export const SLOW: Spell = {
  name: SpellName.SLOW,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: true,
  range: 120,
  area: { distance: 40, type: CUBE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A drop of molasses",
      fr: "Une goutte de mélasse",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.SORCERER,
    ClassName.WIZARD,
    SubClassName.CIRCLE_OF_THE_LAND_ARTIC,
    SubClassName.ORDER_DOMAIN,
    SubClassName.BLOOD_DOMAIN,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You alter time around up to six creatures of your choice in a 40-foot cube within range. Each target must succeed on a Wisdom saving throw or be affected by this spell for the duration.",
          "An affected target's speed is halved, it takes a −2 penalty to AC and Dexterity saving throws, and it can't use reactions. On its turn, it can use either an action or a bonus action, not both. Regardless of the creature's abilities or magic items, it can't make more than one melee or ranged attack during its turn.",
          "If the creature attempts to cast a spell with a casting time of 1 action, roll a d20. On an 11 or higher, the spell doesn't take effect until the creature's next turn, and the creature must use its action on that turn to complete the spell. If it can't, the spell is wasted.",
          "A creature affected by this spell makes another Wisdom saving throw at the end of each of its turns. On a successful save, the effect ends for it.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous modifiez le temps autour de six créatures de votre choix dans un cube de 40 pieds à portée. Chaque cible doit réussir un jet de sauvegarde de Sagesse ou être affectée par ce sort pendant la durée.",
          "La vitesse d'une cible affectée est divisée par deux, elle subit une pénalité de -2 aux jets de sauvegarde de AC et de Dextérité, et elle ne peut pas utiliser de réactions. À son tour, elle peut utiliser soit une action, soit une action bonus, mais pas les deux. Quelles que soient les capacités ou les objets magiques de la créature, elle ne peut pas effectuer plus d'une attaque au corps à corps ou à distance pendant son tour.",
          "Si la créature tente de lancer un sort avec un temps d'incantation de 1 action, lancez un d20. Sur un résultat de 11 ou plus, le sort ne prend effet qu'au prochain tour de la créature, et la créature doit utiliser son action à ce tour pour terminer le sort. Si elle ne le peut pas, le sort est gaspillé.",
          "Une créature affectée par ce sort effectue un autre jet de sauvegarde de Sagesse à la fin de chacun de ses tours. En cas de réussite, l'effet prend fin pour cela.",
        ],
      },
    ],
  },
};

export const SPEAK_WITH_DEAD: Spell = {
  name: SpellName.SPEAK_WITH_DEAD,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 10,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Burning incense",
      fr: "De l'encens qui brûle",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    SubClassName.KNOWLEDGE_DOMAIN,
    SubClassName.THE_UNDYING,
    SubClassName.THE_UNDEAD,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You grant the semblance of life and intelligence to a corpse of your choice within range, allowing it to answer the questions you pose. The corpse must still have a mouth and can't be undead. The spell fails if the corpse was the target of this spell within the last 10 days.",
          "Until the spell ends, you can ask the corpse up to five questions. The corpse knows only what it knew in life, including the languages it knew. Answers are usually brief, cryptic, or repetitive, and the corpse is under no compulsion to offer a truthful answer if you are hostile to it or it recognizes you as an enemy. This spell doesn't return the creature's soul to its body, only its animating spirit. Thus, the corpse can't learn new information, doesn't comprehend anything that has happened since it died, and can't speculate about future events.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous accordez un semblant de vie et d'intelligence à un cadavre de votre choix à portée, lui permettant de répondre aux questions que vous lui posez. Le cadavre doit toujours avoir une bouche et ne peut pas être mort-vivant. Le sort échoue si le cadavre a été la cible de ce sort au cours des 10 derniers jours.",
          "Jusqu'à la fin du sort, vous pouvez poser au cadavre jusqu'à cinq questions. Le cadavre ne sait que ce qu'il savait de son vivant, y compris les langues qu'il connaissait. Les réponses sont généralement brèves, cryptiques ou répétitives, et le cadavre n'est pas obligé de donner une réponse honnête si vous lui êtes hostile ou s'il vous reconnaît comme un ennemi. Ce sort ne renvoie pas l'âme de la créature dans son corps, seulement son esprit animant. Ainsi, le cadavre ne peut pas apprendre de nouvelles informations, ne comprend rien de ce qui s'est passé depuis sa mort et ne peut pas spéculer sur les événements futurs.",
        ],
      },
    ],
  },
};

export const SPEAK_WITH_PLANTS: Spell = {
  name: SpellName.SPEAK_WITH_PLANTS,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.CLERIC, ClassName.RANGER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You imbue plants within 30 feet of you with limited sentience and animation, giving them the ability to communicate with you and follow your simple commands. You can question plants about events in the spell’s area within the past day, gaining information about creatures that have passed, weather, and other circumstances.",
          "You can also turn difficult terrain caused by plant growth (such as thickets and undergrowth) into ordinary terrain that lasts for the duration. Or you can turn ordinary terrain where plants are present into difficult terrain that lasts for the duration, causing vines and branches to hinder pursuers, for example.",
          "Plants might be able to perform other tasks on your behalf, at the DM’s discretion. The spell doesn’t enable plants to uproot themselves and move about, but they can freely move branches, tendrils, and stalks.",
          "If a plant creature is in the area, you can communicate with it as if you shared a common language, but you gain no magical ability to influence it.",
          "This spell can cause the plants created by the entangle spell to release a restrained creature.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous imprégnez les plantes situées à moins de 30 pieds de vous d'une sensibilité et d'une animation limitées, leur donnant la capacité de communiquer avec vous et de suivre vos ordres simples. Vous pouvez interroger les plantes sur les événements survenus dans la zone du sort au cours de la journée écoulée, obtenant ainsi des informations sur les créatures qui sont passées, la météo et d'autres circonstances.",
          "Vous pouvez également transformer un terrain difficile causé par la croissance des plantes (comme les bosquets et les sous-bois) en terrain ordinaire qui dure toute la durée du sort. Ou vous pouvez transformer un terrain ordinaire où des plantes sont présentes en terrain difficile qui dure toute la durée du sort, ce qui fait que les vignes et les branches gênent les poursuivants, par exemple.",
          "Les plantes peuvent être en mesure d'effectuer d'autres tâches à votre place, à la discrétion du DM. Le sort ne permet pas aux plantes de se déraciner et de se déplacer, mais elles peuvent déplacer librement des branches, des vrilles et des tiges.",
          "Si une créature végétale se trouve dans la zone, vous pouvez communiquer avec elle comme si vous partagiez une langue commune, mais vous n'obtenez aucune capacité magique pour l'influencer.",
          "Ce sort peut provoquer les plantes créées par l'enchevêtrement sort pour libérer une créature retenue.",
        ],
      },
    ],
  },
};

export const SPIRIT_GUARDIANS: Spell = {
  name: SpellName.SPIRIT_GUARDIANS,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: {
    distance: 15,
    type: SPHERE,
  },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A holy symbol",
      fr: "Un symbole sacré",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    SubClassName.WAR_DOMAIN,
    SubClassName.OATH_OF_THE_CROWN,
    SubClassName.COMMUNITY_DOMAIN,
    SubClassName.KEEPER_DOMAIN,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You call forth spirits to protect you. They flit around you to a distance of 15 feet for the duration. If you are good or neutral, their spectral form appears angelic or fey (your choice). If you are evil, they appear fiendish.",
          "When you cast this spell, you can designate any number of creatures you can see to be unaffected by it. An affected creature's speed is halved in the area, and when the creature enters the area for the first time on a turn or starts its turn there, it must make a Wisdom saving throw. On a failed save, the creature takes 3d8 radiant damage (if you are good or neutral) or 3d8 necrotic damage (if you are evil). On a successful save, the creature takes half as much damage.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 4th level or higher, the damage increases by 1d8 for each slot level above 3rd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous invoquez des esprits pour vous protéger. Ils voltigent autour de vous à une distance de 15 pieds pendant la durée du sort. Si vous êtes bon ou neutre, leur forme spectrale apparaît angélique ou féerique (au choix). Si vous êtes mauvais, ils apparaissent diaboliques.",
          "Lorsque vous lancez ce sort, vous pouvez désigner n'importe quel nombre de créatures que vous pouvez voir comme non affectées par celui-ci. La vitesse d'une créature affectée est divisée par deux dans la zone, et lorsque la créature entre dans la zone pour la première fois au cours d'un tour ou commence son tour là-bas, elle doit effectuer un jet de sauvegarde de Sagesse. En cas d'échec, la créature subit 3d8 dégâts radiants (si vous êtes bon ou neutre) ou 3d8 dégâts nécrotiques (si vous êtes mauvais). En cas de réussite, la créature subit la moitié de ces dégâts.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, les dégâts augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du niveau 3.",
        ],
      },
    ],
  },
};

export const STINKING_CLOUD: Spell = {
  name: SpellName.STINKING_CLOUD,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 90,
  area: {
    distance: 20,
    type: SPHERE,
  },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A rotten egg or several skunk cabbage leaves",
      fr: "Un œuf pourri ou plusieurs feuilles de chou puant",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WIZARD,
    SubClassName.THE_FIEND,
    SubClassName.CIRCLE_OF_THE_LAND_SWAMP,
    SubClassName.CIRCLE_OF_THE_LAND_UNDERDARK,
    SubClassName.MOTHER_OF_SORROWS,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create a 20-foot-radius sphere of yellow, nauseating gas centered on a point within range. The cloud spreads around corners, and its area is heavily obscured. The cloud lingers in the air for the duration.",
          "Each creature that is completely within the cloud at the start of its turn must make a Constitution saving throw against poison. On a failed save, the creature spends its action that turn retching and reeling. Creatures that don't need to breathe or are immune to poison automatically succeed on this saving throw.",
          "A moderate wind (at least 10 miles per hour) disperses the cloud after 4 rounds. A strong wind (at least 20 miles per hour) disperses it after 1 round.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez une sphère de 20 pieds de rayon de gaz jaune nauséabond centrée sur un point à portée. Le nuage se répand dans les coins et sa zone est fortement obscurcie. Le nuage persiste dans l'air pendant toute la durée.",
          "Chaque créature qui est complètement dans le nuage au début de son tour doit faire un jet de sauvegarde de Constitution contre le poison. En cas d'échec, la créature passe son action de ce tour à vomir et à chanceler. Les créatures qui n'ont pas besoin de respirer ou qui sont immunisées contre le poison réussissent automatiquement ce jet de sauvegarde.",
          "Un vent modéré (au moins 10 miles/h) disperse le nuage après 4 rounds. Un vent fort (au moins 20 miles/h) le disperse après 1 round.",
        ],
      },
    ],
  },
};

export const TONGUES: Spell = {
  name: SpellName.TONGUES,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.MATERIAL],
    material: {
      en: "A small clay model of a ziggurat",
      fr: "Un petit modèle en argile d'une ziggourat",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    SubClassName.OATH_OF_ZEAL,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell grants the creature you touch the ability to understand any spoken language it hears. Moreover, when the target speaks, any creature that knows at least one language and can hear the target understands what it says.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort confère à la créature que vous touchez la capacité de comprendre toute langue parlée qu'elle entend. De plus, lorsque la cible parle, toute créature qui connaît au moins une langue et peut entendre la cible comprend ce qu'elle dit.",
        ],
      },
    ],
  },
};

export const VAMPIRIC_TOUCH: Spell = {
  name: SpellName.VAMPIRIC_TOUCH,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.WARLOCK,
    ClassName.WIZARD,
    SubClassName.DEATH_DOMAIN,
    SubClassName.GRAVE_DOMAIN,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "The touch of your shadow-wreathed hand can siphon life force from others to heal your wounds. Make a melee spell attack against a creature within your reach. On a hit, the target takes 3d6 necrotic damage, and you regain hit points equal to half the amount of necrotic damage dealt. Until the spell ends, you can make the attack again on each of your turns as an action.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 4th level or higher, the damage increases by 1d6 for each slot level above 3rd.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Le contact de votre main enveloppée d'ombre peut siphonner la force vitale des autres pour soigner vos blessures. Lancez une attaque de sort au corps à corps contre une créature à votre portée. En cas de succès, la cible subit 3d6 dégâts nécrotiques et vous récupérez des points de vie égaux à la moitié des dégâts nécrotiques infligés. Jusqu'à la fin du sort, vous pouvez effectuer à nouveau l'attaque à chacun de vos tours en tant qu'action.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, les dégâts augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du niveau 3.",
        ],
      },
    ],
  },
};

export const WATER_BREATING: Spell = {
  name: SpellName.WATER_BREATING,
  level: 3,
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
      en: "A short reed or piece of straw",
      fr: "Un roseau court ou un morceau de paille",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.DRUID,
    ClassName.RANGER,
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
    SubClassName.CIRCLE_OF_THE_LAND_COAST,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell grants up to ten willing creatures you can see within range the ability to breathe underwater until the spell ends. Affected creatures also retain their normal mode of respiration.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort confère à un maximum de dix créatures consentantes que vous pouvez voir à portée la capacité de respirer sous l'eau jusqu'à la fin du sort. Les créatures affectées conservent également leur mode de respiration normal.",
        ],
      },
    ],
  },
};

export const WATER_WALK: Spell = {
  name: SpellName.WATER_WALK,
  level: 3,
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
      en: "A piece of cork",
      fr: "Un morceau de liège",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.RANGER,
    ClassName.SORCERER,
    ClassName.ARTIFICER,
    SubClassName.CIRCLE_OF_THE_LAND_COAST,
    SubClassName.CIRCLE_OF_THE_LAND_SWAMP,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell grants the ability to move across any liquid surface--such as water, acid, mud, snow, quicksand, or lava--as if it were harmless solid ground (creatures crossing molten lava can still take damage from the heat). Up to ten willing creatures you can see within range gain this ability for the duration.",
          "If you target a creature submerged in a liquid, the spell carries the target to the surface of the liquid at a rate of 60 feet per round.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort confère la capacité de se déplacer sur n'importe quelle surface liquide, comme l'eau, l'acide, la boue, la neige, les sables mouvants ou la lave, comme s'il s'agissait d'un sol solide et inoffensif (les créatures traversant la lave en fusion peuvent toujours subir des dégâts dus à la chaleur). Jusqu'à dix créatures consentantes que vous pouvez voir à portée bénéficient de cette capacité pendant la durée du sort.",
          "Si vous ciblez une créature immergée dans un liquide, le sort porte la cible à la surface du liquide à une vitesse de 60 pieds par round.",
        ],
      },
    ],
  },
};

export const WIND_WALL: Spell = {
  name: SpellName.WIND_WALL,
  level: 3,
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
      en: "A tiny fan and a feather of exotic origin",
      fr: "Un petit éventail et une plume d'origine exotique",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.STRENGTH,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.DRUID,
    ClassName.RANGER,
    SubClassName.NATURE_DOMAIN,
    SubClassName.ARTILLERIST,
    SubClassName.THE_GENIE,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A wall of strong wind rises from the ground at a point you choose within range. You can make the wall up to 50 feet long, 15 feet high, and 1 foot thick. You can shape the wall in any way you choose so long as it makes one continuous path along the ground. The wall lasts for the duration.",
          "When the wall appears, each creature within its area must make a Strength saving throw. A creature takes 3d8 bludgeoning damage on a failed save, or half as much damage on a successful one.",
          "The strong wind keeps fog, smoke, and other gases at bay. Small or smaller flying creatures or objects can't pass through the wall. Loose, lightweight materials brought into the wall fly upward. Arrows, bolts, and other ordinary projectiles launched at targets behind the wall are deflected upward and automatically miss. (Boulders hurled by giants or siege engines, and similar projectiles, are unaffected.) Creatures in gaseous form can't pass through it.",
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

export const THIRD_LEVEL_SPELLS_2014: Spell[] = [
  ANIMATE_DEAD,
  AURA_OF_VITALITY,
  BEACON_OF_HOPE,
  BESTOW_CURSE,
  BLINDING_SMITE,
  BLINK,
  CALL_LIGHTNING,
  CLAIRVOYANCE,
  CONJURE_ANIMALS,
  CONJURE_BARRAGE,
  COUNTERSPELL,
  CREATE_FOOD_AND_WATER,
  CRUSADERS_MANTLE,
  DAYLIGHT,
  DISPEL_MAGIC,
  ELEMENTAL_WEAPON,
  FEAR,
  FEIGN_DEATH,
  FIREBALL,
  FLY,
  GASEOUS_FORM,
  GLYPH_OF_WARDING,
  HASTE,
  HUNGER_OF_HADAR,
  HYPNOTIC_PATTERN,
  LEOMUNDS_TINY_HUT,
  LIGHTNING_ARROW,
  LIGHTNING_BOLT,
  MAGIC_CIRCLE,
  MAJOR_IMAGE,
  MASS_HEALING_WORD,
  MELD_INTO_STONE,
  NONDETECTION,
  PHANTOM_STEED,
  PLANT_GROWTH,
  PROTECTION_FROM_ENERGY,
  REMOVE_CURSE,
  REVIVIFY,
  SENDING,
  SLEET_STORM,
  SLOW,
  SPEAK_WITH_DEAD,
  SPEAK_WITH_PLANTS,
  SPIRIT_GUARDIANS,
  STINKING_CLOUD,
  TONGUES,
  VAMPIRIC_TOUCH,
  WATER_BREATING,
  WATER_WALK,
  WIND_WALL,
];
