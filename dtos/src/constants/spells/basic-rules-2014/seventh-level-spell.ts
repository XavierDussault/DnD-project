import { ClassName } from "~dtos/enums/class-name";
import { Source } from "~dtos/enums/source";
import { TimeUnit } from "~dtos/enums/time-unit";
import {
  ABJURATION,
  CONJURATION,
  EVOCATION,
  ILLUSION,
  NECROMANCY,
  TRANSMUTATION,
} from "../school-of-magic";
import Spell from "../spell";
import { SpellName } from "./spell-name";
import { CONE, CUBE, CYLINDER, SPHERE, SQUARE } from "../area-shape";
import { Ability } from "~dtos/enums/ability";
import { SpellComponent } from "~dtos/enums/spells/spellComponents";

export const CONJURE_CELESTIAL: Spell = {
  name: SpellName.CONJURE_CELESTIAL,
  level: 7,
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
  available: [ClassName.CLERIC],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You summon a celestial of challenge rating 4 or lower, which appears in an unoccupied space that you can see within range. The celestial disappears when it drops to 0 hit points or when the spell ends.",
          "The celestial is friendly to you and your companions for the duration. Roll initiative for the celestial, which has its own turns. It obeys any verbal commands that you issue to it (no action required by you), as long as they don't violate its alignment. If you don't issue any commands to the celestial, it defends itself from hostile creatures but otherwise takes no actions.",
          "The DM has the celestial's statistics. (Sample: Pegasus)",
          "<strong>At Higher Levels.</strong> When you cast this spell using a 9th-level spell slot, you summon a celestial of challenge rating 5 or lower.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous invoquez un céleste de niveau de défiance 4 ou moins, qui apparaît dans un espace inoccupé que vous pouvez voir à portée. Le céleste disparaît lorsqu'il tombe à 0 point de vie ou lorsque le sort se termine.",
          "Le céleste est amical envers vous et vos compagnons pendant toute la durée du sort. Lancez l'initiative pour le céleste, qui a ses propres tours. Il obéit à tous les ordres verbaux que vous lui donnez (aucune action requise de votre part), tant qu'ils ne violent pas son alignement. Si vous ne donnez aucun ordre au céleste, il se défend contre les créatures hostiles mais n'entreprend aucune autre action.",
          "Le DM a les statistiques du céleste. (Exemple : Pégase)",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 9, vous invoquez un céleste de niveau de défiance 5 ou moins.",
        ],
      },
    ],
  },
};

export const DELAYED_BLAST_FIREBALL: Spell = {
  name: SpellName.DELAYED_BLAST_FIREBALL,
  level: 7,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 150,
  area: { distance: 20, type: SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A tiny ball of bat guano and sulfur",
      fr: "Une petite boule de guano de chauve-souris et de soufre",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A beam of yellow light flashes from your pointing finger, then condenses to linger at a chosen point within range as a glowing bead for the duration. When the spell ends, either because your concentration is broken or because you decide to end it, the bead blossoms with a low roar into an explosion of flame that spreads around corners. Each creature in a 20-foot-radius sphere centered on that point must make a Dexterity saving throw. A creature takes fire damage equal to the total accumulated damage on a failed save, or half as much damage on a successful one.",
          "The spell's base damage is 12d6. If at the end of your turn the bead has not yet detonated, the damage increases by 1d6.",
          "If the glowing bead is touched before the interval has expired, the creature touching it must make a Dexterity saving throw. On a failed save, the spell ends immediately, causing the bead to erupt in flame. On a successful save, the creature can throw the bead up to 40 feet. When it strikes a creature or a solid object, the spell ends, and the bead explodes.",
          "The fire damages objects in the area and ignites flammable objects that aren't being worn or carried.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 8th level or higher, the base damage increases by 1d6 for each slot level above 7th.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un rayon de lumière jaune jaillit de votre index, puis se condense pour rester à un point choisi à portée sous forme de perle lumineuse pendant toute la durée du sort. Lorsque le sort se termine, soit parce que votre concentration est rompue, soit parce que vous décidez d'y mettre fin, la perle s'épanouit avec un grondement sourd en une explosion de flammes qui se propage dans les coins. Chaque créature dans une sphère de 20 pieds de rayon centrée sur ce point doit effectuer un jet de sauvegarde de Dextérité. Une créature subit des dégâts de feu égaux au total des dégâts accumulés en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "Les dégâts de base du sort sont de 12d6. Si à la fin de votre tour, la perle n'a pas encore explosé, les dégâts augmentent de 1d6.",
          "Si la perle lumineuse est touchée avant l'expiration de l'intervalle, la créature qui la touche doit effectuer un jet de sauvegarde de Dextérité. En cas d'échec, le sort se termine immédiatement, provoquant l'explosion de la perle en flammes. En cas de réussite, la créature peut lancer la perle jusqu'à 40 pieds. Lorsqu'il touche une créature ou un objet solide, le sort prend fin et la perle explose.",
          "Le feu endommage les objets dans la zone et enflamme les objets inflammables qui ne sont pas portés ou transportés.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 8 ou supérieur, les dégâts de base augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du niveau 7.",
        ],
      },
    ],
  },
};

export const DIVINE_WORD: Spell = {
  name: SpellName.DIVINE_WORD,
  level: 7,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You utter a divine word, imbued with the power that shaped the world at the dawn of creation. Choose any number of creatures you can see within range. Each creature that can hear you must make a Charisma saving throw. On a failed save, a creature suffers an effect based on its current hit points:",
          "<ul className='list-disc  my-2.5 ml-5'><li>50 hit points or fewer: deafened for 1 minute</li><li>40 hit points or fewer: deafened and blinded for 10 minutes</li><li>30 hit points or fewer: blinded, deafened, and stunned for 1 hour</li><li>20 hit points or fewer: killed instantly</li></ul>",
          "Regardless of its current hit points, a celestial, an elemental, a fey, or a fiend that fails its save is forced back to its plane of origin (if it isn't there already) and can't return to your current plane for 24 hours by any means short of a wish spell.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous prononcez une parole divine, imprégnée du pouvoir qui a façonné le monde à l'aube de la création. Choisissez n'importe quel nombre de créatures que vous pouvez voir à portée. Chaque créature qui peut vous entendre doit faire un jet de sauvegarde de Charisme. En cas d'échec, une créature subit un effet basé sur ses points de vie actuels :",
          "<ul className='list-disc my-2.5 ml-5'><li>50 points de vie ou moins : rendu sourd pendant 1 minute</li><li>40 points de vie ou moins : rendu sourd et aveuglé pendant 10 minutes</li><li>30 points de vie ou moins : aveuglé, rendu sourd et étourdi pendant 1 heure</li><li>20 points de vie ou moins : tué instantanément</li></ul>",
          "Quels que soient ses points de vie actuels, un céleste, un élémentaire, une fée ou un démon qui échoue à son jet de sauvegarde est renvoyé dans son plan d'origine (s'il n'y est pas déjà) et ne peut pas retourner dans votre plan actuel pendant 24 heures par tous les moyens, à l'exception d'un sort de souhait.",
        ],
      },
    ],
  },
};

export const ETHEREALNESS: Spell = {
  name: SpellName.ETHEREALNESS,
  level: 7,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You step into the border regions of the Ethereal Plane, in the area where it overlaps with your current plane. You remain in the Border Ethereal for the duration or until you use your action to dismiss the spell. During this time, you can move in any direction. If you move up or down, every foot of movement costs an extra foot. You can see and hear the plane you originated from, but everything there looks gray, and you can't see anything more than 60 feet away.",
          "While on the Ethereal Plane, you can only affect and be affected by other creatures on that plane. Creatures that aren't on the Ethereal Plane can't perceive you and can't interact with you, unless a special ability or magic has given them the ability to do so.",
          "You ignore all objects and effects that aren't on the Ethereal Plane, allowing you to move through objects you perceive on the plane you originated from.",
          "When the spell ends, you immediately return to the plane you originated from in the spot you currently occupy. If you occupy the same spot as a solid object or creature when this happens, you are immediately shunted to the nearest unoccupied space that you can occupy and take force damage equal to twice the number of feet you are moved.",
          "This spell has no effect if you cast it while you are on the Ethereal Plane or a plane that doesn't border it, such as one of the Outer Planes.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 8th level or higher, you can target up to three willing creatures (including you) for each slot level above 7th. The creatures must be within 10 feet of you when you cast the spell.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous entrez dans les régions frontalières du Plan Éthéré, dans la zone où il chevauche votre plan actuel. Vous restez dans la Frontière Éthérée pendant toute la durée du sort ou jusqu'à ce que vous utilisiez votre action pour annuler. Pendant ce temps, vous pouvez vous déplacer dans n'importe quelle direction. Si vous vous déplacez vers le haut ou vers le bas, chaque pied de déplacement coûte un pied supplémentaire. Vous pouvez voir et entendre le plan d'où vous êtes originaire, mais tout semble gris et vous ne pouvez rien voir à plus de 60 pieds de distance.",
          "Lorsque vous êtes sur le Plan Éthéré, vous ne pouvez affecter et être affecté que par les autres créatures de ce plan. Les créatures qui ne sont pas sur le Plan Éthéré ne peuvent pas vous percevoir et ne peuvent pas interagir avec vous, à moins qu'une capacité spéciale ou une magie ne leur ait donné la capacité de le faire.",
          "Vous ignorez tous les objets et effets qui ne sont pas sur le Plan Éthéré, ce qui vous permet de vous déplacer à travers les objets que vous percevez sur le plan d'où vous êtes originaire.",
          "Lorsque le sort se termine, vous revenez immédiatement au plan d'où vous êtes originaire à l'endroit que vous occupez actuellement. Si vous occupez le même emplacement qu'un objet solide ou une créature lorsque cela se produit, vous êtes immédiatement dirigé vers l'espace inoccupé le plus proche que vous pouvez occuper et subissez des dégâts de force égaux à deux fois le nombre de pieds que vous avez déplacés.",
          "Ce sort n'a aucun effet si vous le lancez alors que vous êtes sur le plan éthéré ou sur un plan qui ne le borde pas, comme l'un des plans extérieurs.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 8 ou supérieur, vous pouvez cibler jusqu'à trois créatures consentantes (y compris vous) pour chaque niveau d'emplacement supérieur au niveau 7. Les créatures doivent être à 10 pieds ou moins de vous lorsque vous lancez le sort.",
        ],
      },
    ],
  },
};

export const FINGER_OF_DEATH: Spell = {
  name: SpellName.FINGER_OF_DEATH,
  level: 7,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: NECROMANCY,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WARLOCK, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You send negative energy coursing through a creature that you can see within range, causing it searing pain. The target must make a Constitution saving throw. It takes 7d8 + 30 necrotic damage on a failed save, or half as much damage on a successful one.",
          "A humanoid killed by this spell rises at the start of your next turn as a zombie that is permanently under your command, following your verbal orders to the best of its ability.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous envoyez de l'énergie négative à travers une créature que vous pouvez voir à portée, lui causant une douleur brûlante. La cible doit réussir un jet de sauvegarde de Constitution. Elle subit 7d8 + 30 dégâts nécrotiques en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "Un humanoïde tué par ce sort se lève au début de votre prochain tour sous la forme d'un zombie qui est en permanence sous votre commandement, suivant vos ordres verbaux du mieux qu'il peut.",
        ],
      },
    ],
  },
};

export const FIRE_STORM: Spell = {
  name: SpellName.FIRE_STORM,
  level: 7,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 150,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WARLOCK, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A storm made up of sheets of roaring flame appears in a location you choose within range. The area of the storm consists of up to ten 10-foot cubes, which you can arrange as you wish. Each cube must have at least one face adjacent to the face of another cube. Each creature in the area must make a Dexterity saving throw. It takes 7d10 fire damage on a failed save, or half as much damage on a successful one.",
          "The fire damages objects in the area and ignites flammable objects that aren't being worn or carried. If you choose, plant life in the area is unaffected by this spell.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une tempête composée de nappes de flammes rugissantes apparaît à un endroit que vous choisissez à portée. La zone de la tempête se compose de dix cubes de 10 pieds maximum, que vous pouvez disposer comme vous le souhaitez. Chaque cube doit avoir au moins une face adjacente à la face d'un autre cube. Chaque créature dans la zone doit effectuer un jet de sauvegarde de Dextérité. Elle subit 7d10 dégâts de feu en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "Le feu endommage les objets dans la zone et enflamme les objets inflammables qui ne sont pas portés ou transportés. Si vous le souhaitez, la vie végétale dans la zone n'est pas affectée par ce sort.",
        ],
      },
    ],
  },
};

export const FORECAGE: Spell = {
  name: SpellName.FORECAGE,
  level: 7,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 100,
  area: { distance: 0, type: CUBE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Ruby dust worth 1500GP",
      fr: "Poussière de rubis d'une valeur de 1500GP",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: EVOCATION,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WARLOCK, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "An immobile, invisible, cube-shaped prison composed of magical force springs into existence around an area you choose within range. The prison can be a cage or a solid box, as you choose.",
          "A prison in the shape of a cage can be up to 20 feet on a side and is made from 1/2-inch diameter bars spaced 1/2 inch apart.",
          "A prison in the shape of a box can be up to 10 feet on a side, creating a solid barrier that prevents any matter from passing through it and blocking any spells cast into or out from the area.",
          "When you cast the spell, any creature that is completely inside the cage's area is trapped. Creatures only partially within the area, or those too large to fit inside the area, are pushed away from the center of the area until they are completely outside the area.",
          "A creature inside the cage can't leave it by nonmagical means. If the creature tries to use teleportation or interplanar travel to leave the cage, it must first make a Charisma saving throw. On a success, the creature can use that magic to exit the cage. On a failure, the creature can't exit the cage and wastes the use of the spell or effect. The cage also extends into the Ethereal Plane, blocking ethereal travel.",
          "This spell can't be dispelled by dispel magic.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une prison immobile, invisible et en forme de cube, composée de force magique, apparaît autour d'une zone que vous choisissez à portée. La prison peut être une cage ou une boîte solide, au choix.",
          "Une prison en forme de cage peut mesurer jusqu'à 20 pieds de côté et est faite de barres de 1/2 pouce de diamètre espacées de 1/2 pouce.",
          "Une prison en forme de boîte peut mesurer jusqu'à 10 pieds de côté, créant une barrière solide qui empêche toute matière de la traverser et bloque tous les sorts lancés dans ou hors de la zone.",
          "Lorsque vous lancez le sort, toute créature qui se trouve entièrement à l'intérieur de la zone de la cage est piégée. Les créatures qui ne se trouvent que partiellement dans la zone, ou celles qui sont trop grandes pour tenir à l'intérieur de la zone, sont repoussées du centre de la zone jusqu'à ce qu'elles soient complètement hors de la zone.",
          "Une créature à l'intérieur de la cage ne peut pas la quitter par des moyens non magiques. Si la créature essaie d'utiliser la téléportation ou le voyage interplanaire pour quitter la cage, elle doit d'abord faire un jet de sauvegarde de Charisme. En cas de réussite, la créature peut utiliser cette magie pour sortir de la cage. En cas d'échec, la créature ne peut pas sortir de la cage et perd l'utilisation du sort ou de l'effet. La cage s'étend également dans le plan éthéré, bloquant les déplacements éthérés.",
          "Ce sort ne peut pas être dissipé par la dissipation de la magie.",
        ],
      },
    ],
  },
};

export const MIRAGE_ARCANE: Spell = {
  name: SpellName.MIRAGE_ARCANE,
  level: 7,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: false,
  range: -2,
  area: { distance: 5280, type: SQUARE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.DAY },
  concentration: false,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.DRUID, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You make terrain in an area up to 1 mile square look, sound, smell, and even feel like some other sort of terrain. The terrain's general shape remains the same, however. Open fields or a road could be made to resemble a swamp, hill, crevasse, or some other difficult or impassable terrain. A pond can be made to seem like a grassy meadow, a precipice like a gentle slope, or a rock-strewn gully like a wide and smooth road.",
          "Similarly, you can alter the appearance of structures, or add them where none are present. The spell doesn't disguise, conceal, or add creatures.",
          "The illusion includes audible, visual, tactile, and olfactory elements, so it can turn clear ground into difficult terrain (or vice versa) or otherwise impede movement through the area. Any piece of the illusory terrain (such as a rock or stick) that is removed from the spell's area disappears immediately.",
          "Creatures with truesight can see through the illusion to the terrain's true form; however, all other elements of the illusion remain, so while the creature is aware of the illusion's presence, the creature can still physically interact with the illusion.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez faire en sorte que le terrain d'une zone allant jusqu'à 1 mile carré ressemble, sonne, sente et même se sente comme un autre type de terrain. La forme générale du terrain reste cependant la même. Des champs ouverts ou une route peuvent être faits pour ressembler à un marais, une colline, une crevasse ou un autre terrain difficile ou impraticable. Un étang peut ressembler à une prairie herbeuse, un précipice à une pente douce ou un ravin jonché de rochers à une route large et lisse.",
          "De la même manière, vous pouvez modifier l'apparence des structures ou en ajouter là où il n'y en a pas. Le sort ne déguise pas, ne cache pas et n'ajoute pas de créatures.",
          "L'illusion comprend des éléments audibles, visuels, tactiles et olfactifs, de sorte qu'elle peut transformer un terrain dégagé en terrain difficile (ou vice versa) ou entraver les déplacements dans la zone. Tout élément du terrain illusoire (comme un rocher ou un bâton) qui est retiré de la zone du sort disparaît immédiatement.",
          "Les créatures dotées de la vision pure peuvent voir à travers le illusion de la véritable forme du terrain ; cependant, tous les autres éléments de l'illusion demeurent, donc même si la créature est consciente de la présence de l'illusion, elle peut toujours interagir physiquement avec l'illusion.",
        ],
      },
    ],
  },
};

export const MORDENKAINENS_MAGNIFICIENT_MANSION: Spell = {
  name: SpellName.MORDENKAINENS_MAGNIFICIENT_MANSION,
  level: 7,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 300,
  area: { distance: 0, type: CUBE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A miniature portal carved from ivory, a small piece of polished marble, and a tiny silver spoon, each item worth at least 5GP",
      fr: "Un portail miniature sculpté dans de l'ivoire, un petit morceau de marbre poli et une petite cuillère en argent, chaque objet valant au moins 5GP",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You conjure an extradimensional dwelling in range that lasts for the duration. You choose where its one entrance is located. The entrance shimmers faintly and is 5 feet wide and 10 feet tall. You and any creature you designate when you cast the spell can enter the extradimensional dwelling as long as the portal remains open. You can open or close the portal if you are within 30 feet of it. While closed, the portal is invisible.",
          "Beyond the portal is a magnificent foyer with numerous chambers beyond. The atmosphere is clean, fresh, and warm.",
          "You can create any floor plan you like, but the space can’t exceed 50 cubes, each cube being 10 feet on each side. The place is furnished and decorated as you choose. It contains sufficient food to serve a nine-course banquet for up to 100 people. A staff of 100 near-transparent servants attends all who enter. You decide the visual appearance of these servants and their attire. They are completely obedient to your orders. Each servant can perform any task a normal human servant could perform, but they can’t attack or take any action that would directly harm another creature. Thus the servants can fetch things, clean, mend, fold clothes, light fires, serve food, pour wine, and so on. The servants can go anywhere in the mansion but can’t leave it. Furnishings and other objects created by this spell dissipate into smoke if removed from the mansion. When the spell ends, any creatures or objects left inside the extradimensional space are expelled into the open spaces nearest to the entrance.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous invoquez une demeure extradimensionnelle à portée qui dure toute la durée du sort. Vous choisissez où se trouve son entrée unique. L'entrée scintille faiblement et mesure 5 pieds de large et 10 pieds de haut. Vous et toute créature que vous désignez lorsque vous lancez le sort pouvez entrer dans la demeure extradimensionnelle tant que le portail reste ouvert. Vous pouvez ouvrir ou fermer le portail si vous êtes à moins de 30 pieds de celui-ci. Lorsqu'il est fermé, le portail est invisible.",
          "Au-delà du portail se trouve un magnifique hall d'entrée avec de nombreuses chambres au-delà. L'atmosphère est propre, fraîche et chaleureuse.",
          "Vous pouvez créer le plan d'étage que vous souhaitez, mais l'espace ne peut pas dépasser 50 cubes, chaque cube mesurant 10 pieds de côté. L'endroit est meublé et décoré selon vos choix. Il contient suffisamment de nourriture pour servir un banquet de neuf plats pour un maximum de 100 personnes. Un personnel de 100 serviteurs presque transparents s'occupe de tous ceux qui entrent. Vous décidez de l'apparence visuelle de ces serviteurs et de leur tenue. Ils sont totalement obéissants à vos ordres. Chaque serviteur peut effectuer n'importe quelle tâche qu'un humain normal Les serviteurs peuvent effectuer des tâches, mais ils ne peuvent pas attaquer ou entreprendre une action qui pourrait directement nuire à une autre créature. Ainsi, les serviteurs peuvent aller chercher des choses, nettoyer, réparer, plier des vêtements, allumer des feux, servir de la nourriture, verser du vin, etc. Les serviteurs peuvent aller n'importe où dans le manoir mais ne peuvent pas le quitter. Les meubles et autres objets créés par ce sort se dissipent en fumée s'ils sont retirés du manoir. Lorsque le sort se termine, toutes les créatures ou objets laissés à l'intérieur de l'espace extradimensionnel sont expulsés dans les espaces ouverts les plus proches de l'entrée. ",
        ],
      },
    ],
  },
};

export const MORDENKAINENS_SWORD: Spell = {
  name: SpellName.MORDENKAINENS_SWORD,
  level: 7,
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
      en: "A miniature platinum sword with a grip and pommel of copper and zinc, worth 250GP",
      fr: "Une épée miniature en platine avec une poignée et un pommeau en cuivre et en zinc, d'une valeur de 250GP",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create a sword-shaped plane of force that hovers within range. It lasts for the duration.",
          "When the sword appears, you make a melee spell attack against a target of your choice within 5 feet of the sword. On a hit, the target takes 3d10 force damage. Until the spell ends, you can use a bonus action on each of your turns to move the sword up to 20 feet to a spot you can see and repeat this attack against the same target or a different one.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez un plan de force en forme d'épée qui plane à portée. Il dure toute la durée.",
          "Lorsque l'épée apparaît, vous effectuez une attaque de sort au corps à corps contre une cible de votre choix à moins de 5 pieds de l'épée. En cas de coup, la cible subit 3d10 dégâts de force. Jusqu'à la fin du sort, vous pouvez utiliser une action bonus à chacun de vos tours pour déplacer l'épée jusqu'à 20 pieds jusqu'à un endroit que vous pouvez voir et répéter cette attaque contre la même cible ou une autre.",
        ],
      },
    ],
  },
};

export const PLANE_SHIFT: Spell = {
  name: SpellName.PLANE_SHIFT,
  level: 7,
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
      en: "A forked, metal rod worth at least 250GP, attuned to a particular plane of existence",
      fr: "Une tige métallique fourchue d'une valeur d'au moins 250 GP, adaptée à un plan d'existence particulier",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: CONJURATION,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You and up to eight willing creatures who link hands in a circle are transported to a different plane of existence. You can specify a target destination in general terms, such as the City of Brass on the Elemental Plane of Fire or the palace of Dispater on the second level of the Nine Hells, and you appear in or near that destination. If you are trying to reach the City of Brass, for example, you might arrive in its Street of Steel, before its Gate of Ashes, or looking at the city from across the Sea of Fire, at the DM's discretion.",
          "Alternatively, if you know the sigil sequence of a teleportation circle on another plane of existence, this spell can take you to that circle. If the teleportation circle is too small to hold all the creatures you transported, they appear in the closest unoccupied spaces next to the circle.",
          "You can use this spell to banish an unwilling creature to another plane. Choose a creature within your reach and make a melee spell attack against it. On a hit, the creature must make a Charisma saving throw. If the creature fails this save, it is transported to a random location on the plane of existence you specify. A creature so transported must find its own way back to your current plane of existence.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous et jusqu'à huit créatures consentantes qui se donnent la main pour former un cercle êtes transportés vers un autre plan d'existence. Vous pouvez spécifier une destination cible en termes généraux, comme la Cité d'Airain sur le Plan Élémentaire du Feu ou le palais de Dispater au deuxième niveau des Neuf Enfers, et vous apparaissez dans ou à proximité de cette destination. Si vous essayez d'atteindre la Cité d'Airain, par exemple, vous pouvez arriver dans sa Rue d'Acier, avant sa Porte des Cendres, ou regarder la ville de l'autre côté de la Mer de Feu, à la discrétion du DM.",
          "Alternativement, si vous connaissez la séquence de sceaux d'un cercle de téléportation sur un autre plan d'existence, ce sort peut vous emmener vers ce cercle. Si le cercle de téléportation est trop petit pour contenir toutes les créatures que vous avez transportées, elles apparaissent dans les espaces inoccupés les plus proches à côté du cercle.",
          "Vous pouvez utiliser ce sort pour bannir une créature réticente vers un autre plan. Choisissez une créature à votre portée et lancez une attaque de sort de mêlée contre elle. En cas de succès, la créature doit effectuer un jet de sauvegarde de Charisme. Si la créature échoue à ce jet, elle est transportée vers un endroit aléatoire sur le plan d'existence que vous spécifiez. Une créature ainsi transportée doit trouver son propre chemin pour retourner vers votre plan d'existence actuel.",
        ],
      },
    ],
  },
};

export const PRISMATIC_SPRAY: Spell = {
  name: SpellName.PRISMATIC_SPRAY,
  level: 7,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  area: { distance: 60, type: CONE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Eight multicolored rays of light flash from your hand. Each ray is a different color and has a different power and purpose. Each creature in a 60-foot cone must make a Dexterity saving throw. For each target, roll a d8 to determine which color ray affects it.",
          "<ol className='list-disc  my-2.5 ml-5'><li><strong>Red.</strong> The target takes 10d6 fire damage on a failed save, or half as much damage on a successful one.</li><li><strong>Orange.</strong> The target takes 10d6 acid damage on a failed save, or half as much damage on a successful one.</li><li><strong>Yellow.</strong> The target takes 10d6 lightning damage on a failed save, or half as much damage on a successful one.</li><li><strong>Green.</strong> The target takes 10d6 poison damage on a failed save, or half as much damage on a successful one.</li><li><strong>Blue.</strong> The target takes 10d6 cold damage on a failed save, or half as much damage on a successful one.</li><l<li><strong>Indigo.</strong> On a failed save, the target is restrained. It must then make a Constitution saving throw at the end of each of its turns. If it successfully saves three times, the spell ends. If it fails its save three times, it permanently turns to stone and is subjected to the petrified condition. The successes and failures don't need to be consecutive; keep track of both until the target collects three of a kind.</li><li><strong>Violet.</strong> On a failed save, the target is blinded. It must then make a Wisdom saving throw at the start of your next turn. A successful save ends the blindness. If it fails that save, the creature is transported to another plane of existence of the GM's choosing and is no longer blinded. (Typically, a creature that is on a plane that isn't its home plane is banished home, while other creatures are usually cast into the Astral or Ethereal planes.) </li><li><strong>Special.</strong> The target is struck by two rays. Roll twice more, rerolling any 8.</li></ol>",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Huit rayons de lumière multicolores jaillissent de votre main. Chaque rayon est d'une couleur différente et possède un pouvoir et un but différents. Chaque créature dans un cône de 60 pieds doit effectuer un jet de sauvegarde de Dextérité. Pour chaque cible, lancez un d8 pour déterminer quel rayon de couleur l'affecte.",
          "<ol className='list-disc my-2.5 ml-5'><li><strong>Rouge.</strong> La cible subit 10d6 dégâts de feu en cas d'échec, ou la moitié de ces dégâts en cas de réussite.</li><li><strong>Orange.</strong> La cible subit 10d6 dégâts d'acide en cas d'échec, ou la moitié de ces dégâts en cas de réussite.</li><li><strong>Jaune.</strong> La cible subit 10d6 dégâts de foudre en cas d'échec, ou la moitié de ces dégâts en cas de réussite.</li><li><strong>Vert.</strong> La cible subit 10d6 dégâts de poison en cas d'échec, ou la moitié de ces dégâts en cas de réussite. un.</li><li><strong>Bleu.</strong> La cible subit 10d6 dégâts de froid en cas d'échec, ou la moitié de ces dégâts en cas de réussite.</li><l<li><strong>Indigo.</strong> En cas d'échec, la cible est entravée. Elle doit alors effectuer un jet de sauvegarde de Constitution à la fin de chacun de ses tours. Si elle réussit trois fois son jet de sauvegarde, le sort prend fin. Si elle échoue trois fois son jet de sauvegarde, elle se transforme définitivement en pierre et est soumise à l'état pétrifié. Les succès et les échecs n'ont pas besoin d'être consécutifs ; gardez la trace des deux jusqu'à ce que la cible obtienne trois exemplaires identiques.</li><li><strong>Violet.</strong> En cas d'échec, la cible est aveuglée. Elle doit alors effectuer un jet de sauvegarde de Sagesse au début de votre prochain tour. Un jet de sauvegarde réussi met fin à la cécité. Si elle échoue à ce jet de sauvegarde, la créature est transportée sur un autre plan d'existence choisi par le DM et n'est plus aveuglée. (En général, une créature qui se trouve sur un plan autre que son plan d'origine est bannie dans son plan d'origine, tandis que les autres créatures sont généralement envoyées dans les plans astral ou éthéré.) </li><li><strong>Spécial.</strong> La cible est frappée par deux rayons. Lancez deux fois de plus, en relançant n'importe quel 8.</li></ol>",
        ],
      },
    ],
  },
};

export const PROJECT_IMAGE: Spell = {
  name: SpellName.PROJECT_IMAGE,
  level: 7,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 2640000,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A small replica of you made from materials worth at least 5GP",
      fr: "Une petite réplique de vous réalisée à partir de matériaux valant au moins 5GP",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: true,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create an illusory copy of yourself that lasts for the duration. The copy can appear at any location within range that you have seen before, regardless of intervening obstacles. The illusion looks and sounds like you but is intangible. If the illusion takes any damage, it disappears, and the spell ends.",
          "You can use your action to move this illusion up to twice your speed, and make it gesture, speak, and behave in whatever way you choose. It mimics your mannerisms perfectly.",
          "You can see through its eyes and hear through its ears as if you were in its space. On your turn as a bonus action, you can switch from using its senses to using your own, or back again. While you are using its senses, you are blinded and deafened in regard to your own surroundings.",
          "Physical interaction with the image reveals it to be an illusion, because things can pass through it. A creature that uses its action to examine the image can determine that it is an illusion with a successful Intelligence (Investigation) check against your spell save DC. If a creature discerns the illusion for what it is, the creature can see through the image, and any noise it makes sounds hollow to the creature.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez une copie illusoire de vous-même qui dure toute la durée du sort. La copie peut apparaître à n'importe quel endroit à portée que vous avez déjà vu, quels que soient les obstacles. L'illusion ressemble à vous et émet des sons similaires, mais elle est intangible. Si l'illusion subit des dégâts, elle disparaît et le sort prend fin.",
          "Vous pouvez utiliser votre action pour déplacer cette illusion jusqu'à deux fois votre vitesse, et la faire gesticuler, parler et se comporter comme vous le souhaitez. Elle imite parfaitement vos manières.",
          "Vous pouvez voir à travers ses yeux et entendre à travers ses oreilles comme si vous étiez dans son espace. À votre tour, en tant qu'action bonus, vous pouvez passer de l'utilisation de ses sens aux vôtres, ou inversement. Pendant que vous utilisez ses sens, vous êtes aveuglé et assourdi par rapport à votre propre environnement.",
          "L'interaction physique avec l'image révèle qu'il s'agit d'une illusion, car des choses peuvent la traverser. Une créature qui utilise son action pour examiner l'image peut déterminer qu'il s'agit d'une illusion en réussissant un test d'Intelligence (Investigation) contre votre DC du jet de sauvegarde contre les sorts. Si une créature discerne l'illusion pour ce qu'elle est, elle peut voir à travers l'image, et tout bruit qu'elle émet lui semble creux. ",
        ],
      },
    ],
  },
};

export const REGENERATE: Spell = {
  name: SpellName.REGENERATE,
  level: 7,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A prayer wheel and holy water",
      fr: "Un moulin à prières et de l'eau bénite",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.CLERIC, ClassName.DRUID],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a creature and stimulate its natural healing ability. The target regains 4d8 + 15 hit points. For the duration of the spell, the target regains 1 hit point at the start of each of its turns (10 hit points each minute).",
          "The target's severed body members (fingers, legs, tails, and so on), if any, are restored after 2 minutes. If you have the severed part and hold it to the stump, the spell instantaneously causes the limb to knit to the stump.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature et stimulez sa capacité naturelle de guérison. La cible récupère 4d8 + 15 points de vie. Pendant la durée du sort, la cible récupère 1 point de vie au début de chacun de ses tours (10 points de vie par minute).",
          "Les membres du corps sectionnés de la cible (doigts, jambes, queue, etc.), s'il y en a, sont restaurés après 2 minutes. Si vous avez la partie sectionnée et que vous la maintenez contre le moignon, le sort fait instantanément se souder le membre au moignon.",
        ],
      },
    ],
  },
};

export const RESURRECTION: Spell = {
  name: SpellName.RESURRECTION,
  level: 7,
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
      en: "A diamond worth at least 1000GP, which the spell consumes",
      fr: "Un diamant d'une valeur d'au moins 1000GP, que le sort consomme",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.CLERIC],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a dead creature that has been dead for no more than a century, that didn't die of old age, and that isn't undead. If its soul is free and willing, the target returns to life with all its hit points.",
          "This spell neutralizes any poisons and cures normal diseases afflicting the creature when it died. It doesn't, however, remove magical diseases, curses, and the like; if such effects aren't removed prior to casting the spell, they afflict the target on its return to life.",
          "This spell closes all mortal wounds and restores any missing body parts.",
          "Coming back from the dead is an ordeal. The target takes a -4 penalty to all attack rolls, saving throws, and ability checks. Every time the target finishes a long rest, the penalty is reduced by 1 until it disappears.",
          "Casting this spell to restore life to a creature that has been dead for one year or longer taxes you greatly. Until you finish a long rest, you can't cast spells again, and you have disadvantage on all attack rolls, ability checks, and saving throws.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature morte depuis moins d'un siècle, qui n'est pas morte de vieillesse et qui n'est pas morte-vivante. Si son âme est libre et consentante, la cible revient à la vie avec tous ses points de vie.",
          "Ce sort neutralise tous les poisons et guérit les maladies normales qui affligent la créature lorsqu'elle est morte. Il ne supprime cependant pas les maladies magiques, les malédictions et autres ; si de tels effets ne sont pas supprimés avant de lancer le sort, ils affligent la cible à son retour à la vie.",
          "Ce sort ferme toutes les blessures mortelles et restaure toutes les parties du corps manquantes.",
          "Revenir d'entre les morts est une épreuve. La cible subit une pénalité de -4 à tous les jets d'attaque, de sauvegarde et de caractéristique. Chaque fois que la cible termine un long repos, la pénalité est réduite de 1 jusqu'à ce qu'elle disparaisse.",
          "Lancer ce sort pour redonner vie à une créature morte depuis un an ou plus vous impose de lourdes charges. Tant que vous n'avez pas terminé un long repos, vous ne pouvez plus lancer de sorts, et vous avez un désavantage sur tous les jets d'attaque, tests de caractéristique et jets de sauvegarde.",
        ],
      },
    ],
  },
};

export const REVERSE_GRAVITY: Spell = {
  name: SpellName.REVERSE_GRAVITY,
  level: 7,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 100,
  area: { distance: 50, type: CYLINDER },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A lodestone and iron filings",
      fr: "Une pierre d'aimant et de la limaille de fer",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.SORCERER, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell reverses gravity in a 50-foot-radius, 100- foot high cylinder centered on a point within range. All creatures and objects that aren't somehow anchored to the ground in the area fall upward and reach the top of the area when you cast this spell. A creature can make a Dexterity saving throw to grab onto a fixed object it can reach, thus avoiding the fall.",
          "If some solid object (such as a ceiling) is encountered in this fall, falling objects and creatures strike it just as they would during a normal downward fall. If an object or creature reaches the top of the area without striking anything, it remains there, oscillating slightly, for the duration.",
          "At the end of the duration, affected objects and creatures fall back down.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort inverse la gravité dans un cylindre de 50 pieds de rayon et de 100 pieds de haut centré sur un point à portée. Toutes les créatures et tous les objets qui ne sont pas ancrés au sol dans la zone tombent vers le haut et atteignent le sommet de la zone lorsque vous lancez ce sort. Une créature peut faire un jet de sauvegarde de Dextérité pour s'agripper à un objet fixe qu'elle peut atteindre, évitant ainsi la chute.",
          "Si un objet solide (comme un plafond) est rencontré lors de cette chute, les objets et créatures qui tombent le heurtent comme ils le feraient lors d'une chute normale vers le bas. Si un objet ou une créature atteint le sommet de la zone sans rien heurter, il y reste, oscillant légèrement, pendant la durée.",
          "À la fin de la durée, les objets et créatures affectés retombent.",
        ],
      },
    ],
  },
};

export const SEQUESTER: Spell = {
  name: SpellName.SEQUESTER,
  level: 7,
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
      en: "A powder composed of diamond, emerald, ruby, and sapphire dust worth at least 5000GP, which the spell consumes",
      fr: "Une poudre composée de poussière de diamant, d'émeraude, de rubis et de saphir d'une valeur d'au moins 5000GP, que le sort consomme",
    },
  },
  duration: { value: -1 },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "By means of this spell, a willing creature or an object can be hidden away, safe from detection for the duration. When you cast the spell and touch the target, it becomes invisible and can't be targeted by divination spells or perceived through scrying sensors created by divination spells.",
          "If the target is a creature, it falls into a state of suspended animation. Time ceases to flow for it, and it doesn't grow older.",
          `You can set a condition for the spell to end early. The condition can be anything you choose, but it must occur or be visible within 1 mile of the target. Examples include "after 1,000 years" or "when the tarrasque awakens." This spell also ends if the target takes any damage.`,
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Grâce à ce sort, une créature consentante ou un objet peut être caché, à l'abri de toute détection pendant la durée du sort. Lorsque vous lancez le sort et touchez la cible, elle devient invisible et ne peut pas être ciblée par des sorts de divination ou perçue par des capteurs de divination créés par des sorts de divination.",
          "Si la cible est une créature, elle tombe dans un état d'animation suspendue. Le temps cesse de s'écouler pour elle et elle ne vieillit pas.",
          `Vous pouvez définir une condition pour que le sort se termine plus tôt que prévu. La condition peut être n'importe laquelle de votre choix, mais elle doit se produire ou être visible à moins de 1 mile de la cible. Les exemples incluent "après 1 000 ans" ou "quand la tarasque se réveille". Ce sort se termine également si la cible subit des dégâts.`,
        ],
      },
    ],
  },
};

export const SIMULACRUM: Spell = {
  name: SpellName.SIMULACRUM,
  level: 7,
  castingTime: { value: 12, unit: TimeUnit.HOUR },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Snow or ice in quantities sufficient to make a life-size copy of the duplicated creature; some hair, fingernail clippings, or other piece of that creature's body placed inside the snow or ice; and powdered ruby worth 1500GP, sprinkled over the duplicate and consumed by the spell",
      fr: "De la neige ou de la glace en quantité suffisante pour faire une copie grandeur nature de la créature dupliquée ; des cheveux, des coupures d'ongles ou un autre morceau du corps de cette créature placés à l'intérieur de la neige ou de la glace; et du rubis en poudre d'une valeur de 1500GP, saupoudré sur la copie et consommé par le sort",
    },
  },
  duration: { value: -1 },
  concentration: false,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You shape an illusory duplicate of one beast or humanoid that is within range for the entire casting time of the spell. The duplicate is a creature, partially real and formed from ice or snow, and it can take actions and otherwise be affected as a normal creature. It appears to be the same as the original, but it has half the creature's hit point maximum and is formed without any equipment. Otherwise, the illusion uses all the statistics of the creature it duplicates, except that it is a construct.",
          "The simulacrum is friendly to you and creatures you designate. It obeys your spoken commands, moving and acting in accordance with your wishes and acting on your turn in combat. The simulacrum lacks the ability to learn or become more powerful, so it never increases its level or other abilities, nor can it regain expended spell slots.",
          "If the simulacrum is damaged, you can repair it in an alchemical laboratory, using rare herbs and minerals worth 100 gp per hit point it regains. The simulacrum lasts until it drops to 0 hit points, at which point it reverts to snow and melts instantly.",
          "If you cast this spell again, any duplicate you created with this spell is instantly destroyed.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous façonnez un double illusoire d'une bête ou d'un humanoïde qui se trouve à portée pendant toute la durée d'incantation du sort. Le double est une créature, partiellement réelle et formée de glace ou de neige, et elle peut effectuer des actions et être affectée comme une créature normale. Elle semble être identique à l'originale, mais elle a la moitié du maximum de points de vie de la créature et est formée sans aucun équipement. Sinon, l'illusion utilise toutes les statistiques de la créature qu'elle duplique, sauf qu'il s'agit d'une construction.",
          "Le simulacre est amical envers vous et les créatures que vous désignez. Il obéit à vos ordres parlés, se déplaçant et agissant selon vos souhaits et agissant à votre tour en combat. Le simulacre n'a pas la capacité d'apprendre ou de devenir plus puissant, il n'augmente donc jamais son niveau ou ses autres capacités, et ne peut pas non plus regagner les emplacements de sorts dépensés.",
          "Si le simulacre est endommagé, vous pouvez le réparer dans un laboratoire alchimique, en utilisant des herbes et des minéraux rares valant 100GP par point de vie qu'il récupère. Le simulacre dure jusqu'à ce qu'il tombe à 0 point de vie, moment auquel il se transforme en neige et fond instantanément.",
          "Si vous lancez à nouveau ce sort, tout doublon que vous avez créé avec ce sort est instantanément détruit.",
        ],
      },
    ],
  },
};

export const SYMBOL: Spell = {
  name: SpellName.SYMBOL,
  level: 7,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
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
      en: "Mercury, phosphorus, and powdered diamond and opal with a total value of at least 1000GP, which the spell consumes",
      fr: "Mercure, phosphore, poudre de diamant et d'opale d'une valeur totale d'au moins 1000GP, que le sort consomme",
    },
  },
  duration: { value: -2 },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.CLERIC, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you cast this spell, you inscribe a harmful glyph either on a surface (such as a section of floor, a wall, or a table) or within an object that can be closed to conceal the glyph (such as a book, a scroll, or a treasure chest). If you choose a surface, the glyph can cover an area of the surface no larger than 10 feet in diameter. If you choose an object, that object must remain in its place; if the object is moved more than 10 feet from where you cast this spell, the glyph is broken, and the spell ends without being triggered.",
          "The glyph is nearly invisible, requiring an Intelligence (Investigation) check against your spell save DC to find it.",
          "You decide what triggers the glyph when you cast the spell. For glyphs inscribed on a surface, the most typical triggers include touching or stepping on the glyph, removing another object covering it, approaching within a certain distance of it, or manipulating the object that holds it. For glyphs inscribed within an object, the most common triggers are opening the object, approaching within a certain distance of it, or seeing or reading the glyph.",
          "You can further refine the trigger so the spell is activated only under certain circumstances or according to a creature's physical characteristics (such as height or weight), or physical kind (for example, the ward could be set to affect hags or shapechangers). You can also specify creatures that don't trigger the glyph, such as those who say a certain password.",
          "When you inscribe the glyph, choose one of the options below for its effect. Once triggered, the glyph glows, filling a 60-foot-radius sphere with dim light for 10 minutes, after which time the spell ends. Each creature in the sphere when the glyph activates is targeted by its effect, as is a creature that enters the sphere for the first time on a turn or ends its turn there.",
          "<strong>Death.</strong> Each target must make a Constitution saving throw, taking 10d10 necrotic damage on a failed save, or half as much damage on a successful save.",
          "<strong>Discord.</strong> Each target must make a Constitution saving throw. On a failed save, a target bickers and argues with other creatures for 1 minute. During this time, it is incapable of meaningful communication and has disadvantage on attack rolls and ability checks.",
          "<strong>Fear.</strong> Each target must make a Wisdom saving throw and becomes frightened for 1 minute on a failed save. While frightened, the target drops whatever it is holding and must move at least 30 feet away from the glyph on each of its turns, if able.",
          "<strong>Hopelessness.</strong> Each target must make a Charisma saving throw. On a failed save, the target is overwhelmed with despair for 1 minute. During this time, it can't attack or target any creature with harmful abilities, spells, or other magical effects.",
          "<strong>Insanity.</strong> Each target must make an Intelligence saving throw. On a failed save, the target is driven insane for 1 minute. An insane creature can't take actions, can't understand what other creatures say, can't read, and speaks only in gibberish. The DM controls its movement, which is erratic.",
          "<strong>Pain.</strong> Each target must make a Constitution saving throw and becomes incapacitated with excruciating pain for 1 minute on a failed save.",
          "<strong>Sleep.</strong> Each target must make a Wisdom saving throw and falls unconscious for 10 minutes on a failed save. A creature awakens if it takes damage or if someone uses an action to shake or slap it awake.",
          "<strong>Stunning.</strong> Each target must make a Wisdom saving throw and becomes stunned for 1 minute on a failed save.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous lancez ce sort, vous inscrivez un glyphe nocif soit sur une surface (comme une section de sol, un mur ou une table) soit dans un objet qui peut être fermé pour cacher le glyphe (comme un livre, un parchemin ou un coffre au trésor). Si vous choisissez une surface, le glyphe peut couvrir une zone de la surface ne dépassant pas 10 pieds de diamètre. Si vous choisissez un objet, cet objet doit rester à sa place ; si l'objet est déplacé de plus de 10 pieds de l'endroit où vous avez lancé ce sort, le glyphe est brisé et le sort se termine sans être déclenché.",
          "Le glyphe est presque invisible, nécessitant un test d'Intelligence (Investigation) contre votre DC de sauvegarde de sort pour le trouver.",
          "Vous décidez ce qui déclenche le glyphe lorsque vous lancez le sort. Pour les glyphes inscrits sur une surface, les déclencheurs les plus courants incluent le fait de toucher ou de marcher sur le glyphe, de retirer un autre objet qui le recouvre, de s'approcher à une certaine distance de celui-ci ou de manipuler l'objet qui le contient. Pour les glyphes inscrits dans un objet, les déclencheurs les plus courants Les déclencheurs sont l'ouverture de l'objet, l'approche à une certaine distance de celui-ci, ou la vue ou la lecture du glyphe.",
          "Vous pouvez affiner davantage le déclencheur afin que le sort ne soit activé que dans certaines circonstances ou en fonction des caractéristiques physiques d'une créature (comme la taille ou le poids), ou de son type physique (par exemple, la protection peut être configurée pour affecter les sorcières ou les métamorphes). Vous pouvez également spécifier des créatures qui ne déclenchent pas le glyphe, comme celles qui prononcent un certain mot de passe.",
          "Lorsque vous inscrivez le glyphe, choisissez l'une des options ci-dessous pour son effet. Une fois déclenché, le glyphe brille, remplissant une sphère de 60 pieds de rayon d'une faible lumière pendant 10 minutes, après quoi le sort se termine. Chaque créature présente dans la sphère lorsque le glyphe s'active est ciblée par son effet, de même qu'une créature qui entre dans la sphère pour la première fois au cours d'un tour ou qui y termine son tour.",
          "<strong>Mort.</strong> Chaque cible doit effectuer un jet de sauvegarde de Constitution, subissant 10d10 dégâts nécrotiques en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "<strong>Discorde.</strong> Chaque cible doit effectuer un jet de sauvegarde de Constitution. En cas d'échec, la cible se dispute avec d'autres créatures pendant 1 minute. Pendant ce temps, elle est incapable de communiquer de manière significative et subit un désavantage aux jets d'attaque et aux tests de caractéristique.",
          "<strong>Peur.</strong> Chaque cible doit effectuer un jet de sauvegarde de Sagesse et devient effrayée pendant 1 minute en cas d'échec. Tant qu'elle est effrayée, la cible laisse tomber ce qu'elle tient et doit s'éloigner d'au moins 30 pieds du glyphe à chacun de ses tours, si elle le peut.",
          "<strong>Désespoir.</strong> Chaque cible doit effectuer un jet de sauvegarde de Charisme. En cas d'échec, la cible est submergée par le désespoir pendant 1 minute. Pendant ce temps, elle ne peut pas attaquer ni cibler une créature dotée de capacités, de sorts ou d'autres effets magiques nuisibles.",
          "<strong>Folie.</strong> Chaque cible doit effectuer un jet de sauvegarde d'Intelligence. En cas d'échec, la cible devient folle pendant 1 minute. Une créature folle ne peut pas entreprendre d'actions, ne peut pas comprendre ce que disent les autres créatures, ne peut pas lire et ne parle qu'en charabia. Le DM contrôle ses mouvements, qui sont erratiques.",
          "<strong>Douleur.</strong> Chaque cible doit effectuer un jet de sauvegarde de Constitution et devient paralysée par une douleur atroce pendant 1 minute en cas d'échec.",
          "<strong>Sommeil.</strong> Chaque cible doit effectuer un jet de sauvegarde de Sagesse et tombe inconsciente pendant 10 minutes en cas d'échec. Une créature se réveille si elle subit des dégâts ou si quelqu'un utilise une action pour la secouer ou la gifler pour la réveiller.",
          "<strong>Étourdissement.</strong> Chaque cible doit effectuer un jet de sauvegarde de Sagesse et devient étourdie pendant 1 minute en cas d'échec.",
        ],
      },
    ],
  },
};

export const TELEPORT: Spell = {
  name: SpellName.TELEPORT,
  level: 7,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 10,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.SORCERER, ClassName.WIZARD],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell instantly transports you and up to eight willing creatures of your choice that you can see within range, or a single object that you can see within range, to a destination you select. If you target an object, it must be able to fit entirely inside a 10-foot cube, and it can't be held or carried by an unwilling creature.",
          "The destination you choose must be known to you, and it must be on the same plane of existence as you. Your familiarity with the destination determines whether you arrive there successfully. The DM rolls d100 and consults the table.",
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px]><th className='py-3 px-5 border border-b-slate-300'>Familiarity</th><th className='py-3 px-5 border border-b-slate-300'>Mishap</th><th className='py-3 px-5 border border-b-slate-300'>Similar Area</th><th className='py-3 px-5 border border-b-slate-300'>Off Target</th><th className='py-3 px-5 border border-b-slate-300'>On Target</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Permanent circle</td><td className='py-1 px-5 text-center border border-b-slate-300'>-</td><td className='py-1 px-5 text-center border border-b-slate-300'>-</td><td className='py-1 px-5 text-center border border-b-slate-300'>-</td><td className='py-1 px-5 text-center border border-b-slate-300'>01-100</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Associated object</td><td className='py-1 px-5 text-center border border-b-slate-300'>-</td><td className='py-1 px-5 text-center border border-b-slate-300'>-</td><td className='py-1 px-5 text-center border border-b-slate-300'>-</td><td className='py-1 px-5 text-center border border-b-slate-300'>01-100</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Very familiar</td><td className='py-1 px-5 text-center border border-b-slate-300'>01-05</td><td className='py-1 px-5 text-center border border-b-slate-300'>06-13</td><td className='py-1 px-5 text-center border border-b-slate-300'>14-24</td><td className='py-1 px-5 text-center border border-b-slate-300'>25-100</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Seen casually</td><td className='py-1 px-5 text-center border border-b-slate-300'>01-33</td><td className='py-1 px-5 text-center border border-b-slate-300'>34-43</td><td className='py-1 px-5 text-center border border-b-slate-300'>44-53</td><td className='py-1 px-5 text-center border border-b-slate-300'>54-100</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Viewed once</td><td className='py-1 px-5 text-center border border-b-slate-300'>01-43</td><td className='py-1 px-5 text-center border border-b-slate-300'>44-53</td><td className='py-1 px-5 text-center border border-b-slate-300'>54-73</td><td className='py-1 px-5 text-center border border-b-slate-300'>74-100</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Description</td><td className='py-1 px-5 text-center border border-b-slate-300'>01-43</td><td className='py-1 px-5 text-center border border-b-slate-300'>44-53</td><td className='py-1 px-5 text-center border border-b-slate-300'>54-73</td><td className='py-1 px-5 text-center border border-b-slate-300'>74-100</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>False destination</td><td className='py-1 px-5 text-center border border-b-slate-300'>01-50</td><td className='py-1 px-5 text-center border border-b-slate-300'>51-100</td><td className='py-1 px-5 text-center border border-b-slate-300'>-</td><td className='py-1 px-5 text-center border border-b-slate-300'>-</td></tr></tbody></table></div>",
          `<strong>Familiarity.</strong> "Permanent circle" means a permanent teleportation circle whose sigil sequence you know. "Associated object" means that you possess an object taken from the desired destination within the last six months, such as a book from a wizard's library, bed linen from a royal suite, or a chunk of marble from a lich's secret tomb.`,
          `"Very familiar" is a place you have been very often, a place you have carefully studied, or a place you can see when you cast the spell. "Seen casually" is someplace you have seen more than once but with which you aren't very familiar. "Viewed once" is a place you have seen once, possibly using magic. "Description" is a place whose location and appearance you know through someone else's description, perhaps from a map.`,
          `"False destination" is a place that doesn't exist. Perhaps you tried to scry an enemy's sanctum but instead viewed an illusion, or you are attempting to teleport to a familiar location that no longer exists.`,
          "<strong>On Target.</strong> You and your group (or the target object) appear where you want to.",
          "<strong>Off Target.</strong> You and your group (or the target object) appear a random distance away from the destination in a random direction. Distance off target is 1d10 × 1d10 percent of the distance that was to be traveled. For example, if you tried to travel 120 miles, landed off target, and rolled a 5 and 3 on the two d10s, then you would be off target by 15 percent, or 18 miles. The DM determines the direction off target randomly by rolling a d8 and designating 1 as north, 2 as northeast, 3 as east, and so on around the points of the compass. If you were teleporting to a coastal city and wound up 18 miles out at sea, you could be in trouble.",
          "<strong>Similar Area.</strong> You and your group (or the target object) wind up in a different area that's visually or thematically similar to the target area. If you are heading for your home laboratory, for example, you might wind up in another wizard's laboratory or in an alchemical supply shop that has many of the same tools and implements as your laboratory. Generally, you appear in the closest similar place, but since the spell has no range limit, you could conceivably wind up anywhere on the plane.",
          "<strong>Mishap.</strong> You and your group (or the target object) appear where you want to.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort vous transporte instantanément, ainsi que jusqu'à huit créatures consentantes de votre choix que vous pouvez voir à portée, ou un seul objet que vous pouvez voir à portée, vers une destination que vous sélectionnez. Si vous ciblez un objet, il doit pouvoir tenir entièrement dans un cube de 10 pieds, et il ne peut pas être tenu ou porté par une créature réticente.",
          "La destination que vous choisissez doit vous être connue et elle doit se trouver sur le même plan d'existence que vous. Votre familiarité avec la destination détermine si vous y parvenez avec succès. Le DM lance un d100 et consulte la table.",
          "Vous décidez ce qui déclenche le glyphe lorsque vous lancez le sort. Pour les glyphes inscrits sur une surface, les déclencheurs les plus courants incluent le fait de toucher ou de marcher sur le glyphe, de retirer un autre objet qui le recouvre, de s'approcher à une certaine distance de celui-ci ou de manipuler l'objet qui le contient. Pour les glyphes inscrits dans un objet, les déclencheurs les plus courants Les déclencheurs sont l'ouverture de l'objet, l'approche à une certaine distance de celui-ci, ou la vue ou la lecture du glyphe.",
          "<div className='overflow-x-auto mb-4'><table className='table-auto w-full my-2.5 leading-6 border-none'><thead className='border-b-2 border-b-slate-300 '><tr h-[45px]><th className='py-3 px-5 border border-b-slate-300'>Familiarité</th><th className='py-3 px-5 border border-b-slate-300'>Malheur</th><th className='py-3 px-5 border border-b-slate-300'>Zone similaire</th><th className='py-3 px-5 border border-b-slate-300'>Hors cible</th><th className='py-3 px-5 border border-b-slate-300'>Ciblé</th></tr></thead><tbody><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Cercle permanent</td><td className='py-1 px-5 text-center border border-b-slate-300'>-</td><td className='py-1 px-5 text-center border border-b-slate-300'>-</td><td className='py-1 px-5 text-center border border-b-slate-300'>01-100</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Objet associé</td><td className='py-1 px-5 text-center border border-b-slate-300'>-</td><td className='py-1 px-5 text-center border border-b-slate-300'>-</td><td className='py-1 px-5 text-center border border-b-slate-300'>-</td><td className='py-1 px-5 text-center border border-b-slate-300'>01-100</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Très familier</td><td className='py-1 px-5 text-center border border-b-slate-300'>01-05</td><td className='py-1 px-5 text-center border 06-13</td><td className='py-1 px-5 text-center border border-b-slate-300'>14-24</td><td className='py-1 px-5 text-center border border-b-slate-300'>25-100</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Vu avec désinvolture</td><td className='py-1 px-5 text-center border border-b-slate-300'>01-33</td><td className='py-1 px-5 text-center border border-b-slate-300'>34-43</td><td className='py-1 px-5 text-center border 44-53</td><td className='py-1 px-5 text-center border border-b-slate-300'>54-100</td></tr><tr><td className='py-1 px-5 text-center border <td className='py-1 px-5 text-center border border-b-slate-300'>01-43</td><td className='py-1 px-5 text-center border border-b-slate-300'>44-53</td><td className='py-1 px-5 text-center border border-b-slate-300'>54-73</td><td className='py-1 px-5 text-center border 74-100</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Description</td><td className='py-1 px-5 text-center border border-b-slate-300'>01-43</td><td 44-53</td><td className='py-1 px-5 text-center border border-b-slate-300'>54-73</td><td className='py-1 px-5 text-center border border-b-slate-300'>74-100</td></tr><tr><td className='py-1 px-5 text-center border border-b-slate-300'>Fausse destination</td><td className='py-1 px-5 text-center border border-b-slate-300'>01-50</td><td className='py-1 px-5 text-center border border-b-slate-300'>51-100</td><td className='py-1 px-5 text-center border bordure-b-slate-300'>-</td><td className='py-1 px-5 text-center border bordure-b-slate-300'>-</td></tr></tbody></table></div>",
          `<strong>Familiarité.</strong> "Cercle permanent" signifie un cercle de téléportation permanent dont vous connaissez la séquence de sceaux. "Objet associé" signifie que vous possédez un objet pris à la destination souhaitée au cours des six derniers mois, comme un livre de la bibliothèque d'un sorcier, du linge de lit d'une suite royale ou un morceau de marbre de la tombe secrète d'une liche.`,
          `"Très familier" est un endroit où vous êtes allé très souvent, un endroit que vous avez soigneusement étudié ou un endroit que vous pouvez voir lorsque vous lancez le sort. "Vu par hasard" est un endroit que vous avez vu plus d'une fois mais qui ne vous est pas très familier. "Vu une fois" est un endroit que vous avez vu une fois, éventuellement en utilisant la magie. "Description" est un endroit dont vous connaissez l'emplacement et l'apparence grâce à la description de quelqu'un d'autre, peut-être à partir d'une carte.`,
          `"Fausse destination" est un endroit qui n'existe pas. Peut-être avez-vous essayé de scruter le sanctuaire d'un ennemi mais avez-vous vu une illusion, ou tentez-vous de vous téléporter vers un endroit familier qui n'existe plus. `,
          "<strong>Ciblé.</strong> Vous et votre groupe (ou l'objet ciblé) apparaissez où vous le souhaitez.",
          "<strong>Hors cible.</strong> Vous et votre groupe (ou l'objet ciblé) apparaissez à une distance aléatoire de la destination dans une direction aléatoire. La distance hors cible est de 1d10 × 1d10 pour cent de la distance à parcourir. Par exemple, si vous essayez de parcourir 120 miles, atterrissez hors cible et obtenez un 5 et un 3 sur les deux d10, alors vous serez hors cible de 15 pour cent, soit 18 miles. Le DM détermine la direction hors cible de manière aléatoire en lançant un d8 et en désignant 1 comme le nord, 2 comme le nord-est, 3 comme l'est, et ainsi de suite autour des points cardinaux. Si vous vous téléportiez vers une ville côtière et que vous vous retrouviez à 18 miles au large, vous pourriez avoir des ennuis.",
          "<strong>Zone similaire.</strong> Vous et votre groupe (ou l'objet ciblé) vous retrouvez dans une zone différente qui est visuellement ou thématiquement similaire à la zone ciblée. Si vous vous dirigez vers votre laboratoire d'origine, par exemple, vous pourriez vous retrouver dans le laboratoire d'un autre sorcier ou dans un magasin de fournitures alchimiques qui possède de nombreux outils et instruments identiques à ceux de votre laboratoire. En général, vous apparaissez à l'endroit similaire le plus proche, mais comme le sort n'a pas de limite de portée, vous pourriez éventuellement vous retrouver n'importe où sur le plan.",
          "<strong>Malheur.</strong> Vous et votre groupe (ou l'objet ciblé) apparaissez où vous le souhaitez.",
        ],
      },
    ],
  },
};

export const SEVENTH_LEVEL_SPELLS_2014: Spell[] = [
  CONJURE_CELESTIAL,
  DELAYED_BLAST_FIREBALL,
  DIVINE_WORD,
  ETHEREALNESS,
  FINGER_OF_DEATH,
  FIRE_STORM,
  FORECAGE,
  MIRAGE_ARCANE,
  MORDENKAINENS_MAGNIFICIENT_MANSION,
  MORDENKAINENS_SWORD,
  PLANE_SHIFT,
  PRISMATIC_SPRAY,
  PROJECT_IMAGE,
  REGENERATE,
  RESURRECTION,
  REVERSE_GRAVITY,
  SEQUESTER,
  SIMULACRUM,
  SYMBOL,
  TELEPORT,
];
