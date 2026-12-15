import Equipment from "~dtos/constants/equipment/equipment";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { MoneyType } from "~dtos/enums/money-type";
import { Source } from "~dtos/enums/source";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";

const base = (
  descriptionEn: string[],
  descriptionFr: string[],
  isContainer = false,
) => ({
  isContainer,
  image:
    "https://www.dndbeyond.com/content/1-1-108-0/skins/waterdeep/images/icons/equipment/adventuring-gear.jpg",
  canStack: true,
  equipmentType: EquipmentType.ADVENTURING_GEAR,
  rarity: Rarity.COMMON,
  isMagical: false,
  requireAttunement: { needsAttunement: false },
  source: Source.PLAYER_HANDBOOK,
  edition: 2014 as const,
  descriptionEn: {
    paragraphs: [{ content: descriptionEn }],
  },
  descriptionFr: {
    paragraphs: [{ content: descriptionFr }],
  },
});

export const ADVENTURING_GEARS_2014: Equipment[] = [
  {
    ...base(
      ["A standard tool used to make calculations."],
      ["Un outil standard utilisé pour effectuer des calculs."],
    ),
    name: EquipmentName.ABACUS,
    weight: 2,
    cost: { value: 2, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "As an action, you can splash the contents of this vial onto a creature within 5 feet of you or throw the vial up to 20 feet, shattering it on impact. In either case, make a ranged attack against a creature or object, treating the acid as an improvised weapon. On a hit, the target takes 2d6 acid damage.",
      ],
      [
        "Comme action, vous pouvez projeter le contenu de cette fiole sur une créature à 5 pieds ou la lancer jusqu'à 20 pieds, la brisant à l'impact. Dans les deux cas, effectuez une attaque à distance contre une créature ou un objet, en traitant l'acide comme une arme improvisée. En cas de succès, la cible subit 2d6 dégâts d'acide.",
      ],
    ),
    name: EquipmentName.ACID_VIAL,
    weight: 1,
    cost: { value: 25, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "This sticky, adhesive fluid ignites when exposed to air. As an action, you can throw this flask up to 20 feet, shattering it on impact. Make a ranged attack against a creature or object, treating the alchemist's fire as an improvised weapon. On a hit, the target takes 1d4 fire damage at the start of each of its turns. A creature can end this damage by using its action to make a DC 10 Dexterity check to extinguish the flames.",
      ],
      [
        "Ce fluide collant et adhésif s'enflamme au contact de l'air. Comme action, vous pouvez lancer cette fiole jusqu'à 20 pieds de distance, la brisant à l'impact. Lancez une attaque à distance contre une créature ou un objet, en considérant le feu de l'alchimiste comme une arme improvisée. En cas de succès, la cible subit 1d4 dégâts de feu au début de chacun de ses tours. Une créature peut mettre fin à ces dégâts en effectuant par son action un jet de Dextérité DC 10 pour éteindre les flammes.",
      ],
    ),
    name: EquipmentName.ALCHEMISTS_FIRE,
    weight: 1,
    cost: { value: 50, currency: MoneyType.GOLD },
  },
  {
    ...base(
      ["A small box for alms, typically found in a priest's pack."],
      [
        "Une petite boîte pour les aumônes, que l'on trouve généralement dans le sac d'un prêtre.",
      ],
    ),
    name: EquipmentName.ALMS_BOX,
    weight: 0,
    isContainer: true,
    canStack: false,
  },
  {
    ...base(
      [
        "A creature that drinks this vial of liquid gains advantage on saving throws against poison for 1 hour. It confers no benefit to undead or constructs.",
      ],
      [
        "Une créature qui boit cette fiole de liquide bénéficie d'un avantage aux jets de sauvegarde contre le poison pendant 1 heure. Elle ne confère aucun avantage aux morts-vivants ni aux constructions.",
      ],
    ),
    name: EquipmentName.ANTITOXIN,
    weight: 0,
    cost: { value: 50, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "A backpack is a leather pack carried on the back, typically with straps to secure it. A backpack can hold 1 cubic foot / 30 pounds of gear.",
        "You can also strap items, such as a bedroll or a coil of rope, to the outside of a backpack.",
      ],
      [
        "Un sac à dos est un sac en cuir porté sur le dos, généralement muni de sangles pour le fixer. Il peut contenir 1 pied cube (30 livres) de matériel.",
        "Vous pouvez également attacher des objets, comme un sac de couchage ou une bobine de corde, à l'extérieur d'un sac à dos.",
      ],
      true,
    ),
    name: EquipmentName.BACKPACK,
    weight: 5,
    cost: { value: 2, currency: MoneyType.GOLD },
    isContainer: true,
    canStack: false,
    capacity: 30,
  },
  {
    ...base(
      [
        "As an action, you can spill these tiny metal balls from their pouch to cover a level, square area that is 10 feet on a side. A creature moving across the covered area must succeed on a DC 10 Dexterity saving throw or fall prone. A creature moving through the area at half speed doesn't need to make the save.",
      ],
      [
        "Comme action, vous pouvez répandre ces minuscules boules de métal hors de leur poche pour couvrir une zone carrée et plane de 10 pieds de côté. Une créature traversant la zone doit réussir un jet de sauvegarde de Dextérité DC 10 pour ne pas tomber à terre. Une créature traversant la zone à vitesse réduite n'a pas besoin de ce jet.",
      ],
    ),
    name: EquipmentName.BALL_BEARINGS,
    weight: 0.002,
    cost: { value: 0.001, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "Barding is armor designed to protect an animal’s head, neck, chest, and body. Any type of armor can be purchased as barding. The cost is four times the equivalent armor made for humanoids, and it weighs twice as much.",
        "<strong>Applicable Armor:</strong>",
        createDescriptionTable(
          ["Name", "Type", "AC", "Strength", "--"],
          [
            ["Padded", "Light", "11 + Dex modifier", "--", "Disadvantage"],
            ["Leather", "Light", "11 + Dex modifier", "--", "--"],
            [
              "Studded Leather",
              "Light",
              "12 + Dex modifier",
              "--",
              "Disadvantage",
            ],
            ["Hide", "Medium", " 12 + Dex modifier (max 2)", "--", "--"],
            ["Chain Shirt", "Medium", " 13 + Dex modifier (max 2)", "--", "--"],
            [
              "Scale Mail",
              "Medium",
              " 14 + Dex modifier (max 2)",
              "--",
              "Disadvantage",
            ],
            ["Breastplate", "Medium", " 14 + Dex modifier (max 2)", "--", "--"],
            [
              "Half plate",
              "Medium",
              " 15 + Dex modifier (max 2)",
              "--",
              "Disadvantage",
            ],
            ["Ring Mail", "Heavy", "14", "--", "Disadvantage"],
            ["Chain Mail", "Heavy", "16", "Strength 15", "Disadvantage"],
            ["Splint", "Heavy", "17", "Strength 15", "Disadvantage"],
            ["Plate", "Heavy", "18", "Strength 15", "Disadvantage"],
          ],
        ),
      ],
      [
        "La barde est une armure conçue pour protéger la tête, le cou, le torse et le corps d'un animal. N'importe quel type d'armure peut être acheté comme barde. Son coût est quatre fois supérieur à celui d'une armure humanoïde équivalente, et son poids est deux fois supérieur.",
        "<strong>Armure applicable:</strong>",
        createDescriptionTable(
          ["Nom", "Type", "CA", "Force", "--"],
          [
            [
              "Armure matelassée",
              "Légère",
              "11 + modificateur de Dex",
              "--",
              "Désavantage",
            ],
            ["Leather", "Légère", "11 + modificateur de Dex", "--", "--"],
            [
              "Armure de cuir clouté",
              "Légère",
              "12 + modificateur de Dex",
              "--",
              "--",
            ],
            [
              "Armure de peau",
              "Moyenne",
              " 12 + modificateur de Dex (max 2)",
              "--",
              "--",
            ],
            [
              "Armure de mailles",
              "Moyenne",
              " 13 + modificateur de Dex (max 2)",
              "--",
              "--",
            ],
            [
              "Armure d'écailles",
              "Moyenne",
              " 14 + modificateur de Dex (max 2)",
              "--",
              "Désavantage",
            ],
            [
              "Cuirasse",
              "Moyenne",
              " 14 + modificateur de Dex (max 2)",
              "--",
              "--",
            ],
            [
              "Armure de demi-plate",
              "Moyenne",
              " 15 + modificateur de Dex (max 2)",
              "--",
              "Désavantage",
            ],
            ["Broigne", "Lourde", "14", "--", "Désavantage"],
            ["Armure de mailles", "Lourde", "16", "Force 15", "Désavantage"],
            ["Clibanion", "Lourde", "17", "Force 15", "Désavantage"],
            ["Harnois", "Lourde", "18", "Force 15", "Désavantage"],
          ],
        ),
      ],
    ),
    name: EquipmentName.BARDING,
    weight: 0,
  },
  {
    ...base(
      [
        "A barrel can hold 40 gallons of liquid, or 4 cubic feet of solid material.",
      ],
      [
        "Un baril peut contenir 40 gallons de liquide ou 4 pieds cubes de matière solide.",
      ],
      true,
    ),
    name: EquipmentName.BARREL,
    weight: 70,
    cost: { value: 2, currency: MoneyType.GOLD },
    isContainer: true,
    canStack: false,
  },
  {
    ...base(
      ["A basket can hold 2 cubic feet/40 pounds of gear."],
      ["Un panier peut contenir 2 pieds cubes/40 livres d’équipement."],
      true,
    ),
    name: EquipmentName.BASKET,
    weight: 2,
    cost: { value: 4, currency: MoneyType.SILVER },
    isContainer: true,
    canStack: false,
    capacity: 40,
  },
  {
    ...base(
      [
        "You never know where you’re going to sleep, and a bedroll helps you get better sleep in a hayloft or on the cold ground. A bedroll consists of bedding and a blanket thin enough to be rolled up and tied. In an emergency, it can double as a stretcher.",
      ],
      [
        "On ne sait jamais où l'on va dormir, et un sac de couchage vous aide à mieux dormir, que ce soit dans un grenier à foin ou sur le sol froid. Un sac de couchage est composé de literie et d'une couverture suffisamment fine pour être enroulée et nouée. En cas d'urgence, il peut également servir de civière.",
      ],
    ),
    name: EquipmentName.BEDROLL,
    weight: 7,
    cost: { value: 1, currency: MoneyType.GOLD },
  },
  {
    ...base(
      ["A standard bell that rings, typically used for signaling."],
      [
        "Une cloche standard qui sonne, généralement utilisée pour la signalisation.",
      ],
    ),
    name: EquipmentName.BELL,
    weight: 0,
    cost: { value: 1, currency: MoneyType.GOLD },
  },
  {
    ...base(
      ["Standard equipment used to direct a mount."],
      ["Équipement standard utilisé pour diriger une monture."],
    ),
    name: EquipmentName.BIT_AND_BRIDLE,
    weight: 1,
    cost: { value: 2, currency: MoneyType.GOLD },
  },
  {
    ...base(
      ["A thick, quilted, blanket made to keep you warm in cold weather."],
      [
        "Une couverture épaisse et matelassée conçue pour vous garder au chaud par temps froid.",
      ],
    ),
    name: EquipmentName.BLANKET,
    weight: 0,
    cost: { value: 5, currency: MoneyType.SILVER },
  },
  {
    ...base(
      [
        "A set of pulleys with a cable threaded through them and a hook to attach to objects, a block and tackle allows you to hoist up to four times the weight you can normally lift.",
      ],
      [
        "Un ensemble de poulies avec un câble enfilé à travers elles et un crochet pour attacher aux objets, un palan vous permet de soulever jusqu'à quatre fois le poids que vous pouvez normalement soulever.",
      ],
    ),
    name: EquipmentName.BLOCK_AND_TACKLE,
    weight: 5,
    cost: { value: 1, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "As an action, a character can light this bomb and throw it at a point up to 60 feet away. Each creature within 5 feet of that point must succeed on a DC 12 Dexterity saving throw or take 3d6 fire damage.",
      ],
      [
        "Comme action, un personnage peut allumer cette bombe et la lancer jusqu'à 60 pieds de distance. Chaque créature à moins de 5 pieds de ce point doit réussir un jet de sauvegarde de Dextérité DC 12 sous peine de subir 3d6 dégâts de feu.",
      ],
    ),
    name: EquipmentName.BLOCK_OF_INCENSE,
    weight: 0,
  },
  {
    ...base(
      ["A block of incense, typically found in a priest's pack."],
      ["Un bloc d'encens, généralement trouvé dans le sac d'un prêtre."],
    ),
    name: EquipmentName.BOMB,
    weight: 1,
    cost: { value: 150, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "A book might contain poetry, historical accounts, information pertaining to a particular field of lore, diagrams and notes on gnomish contraptions, or just about anything else that can be represented using text or pictures. A book of spells is a spellbook.",
      ],
      [
        "Un livre peut contenir de la poésie, des récits historiques, des informations relatives à un domaine particulier du savoir, des diagrammes et des notes sur des engins gnomes, ou tout autre élément pouvant être représenté par du texte ou des images. Un livre de sorts est un grimoire.",
      ],
    ),
    name: EquipmentName.BOOK,
    weight: 5,
    cost: { value: 25, currency: MoneyType.GOLD },
  },
  {
    ...base(
      ["A pair of boots - included as part of most sets of clothing."],
      [
        "Une paire de bottes – incluse dans la plupart des ensembles de vêtements.",
      ],
    ),
    name: EquipmentName.BOOTS,
    weight: 0,
  },
  {
    ...base(
      ["A bottle can hold 1 1/2 pints of liquid."],
      ["Une bouteille peut contenir 1 1/2 pinte de liquide."],
    ),
    name: EquipmentName.BOTTLE_GLASS,
    weight: 2,
    cost: { value: 2, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "A bucket can hold 3 gallons of liquid, or 1/2 cubic foot of solid material.",
      ],
      [
        "Un seau peut contenir 3 gallons de liquide ou 1/2 pied cube de matière solide.",
      ],
      true,
    ),
    name: EquipmentName.BUCKET,
    weight: 2,
    cost: { value: 5, currency: MoneyType.COPPER },
    isContainer: true,
    canStack: false,
  },
  {
    ...base(
      [
        "As an action, you can spread a bag of caltrops to cover a square area that is 5 feet on a side. Any creature that enters the area must succeed on a DC 15 Dexterity saving throw or stop moving this turn and take 1 piercing damage. Taking this damage reduces the creature's walking speed by 10 feet until the creature regains at least 1 hit point. A creature moving through the area at half speed doesn't need to make the save.",
      ],
      [
        "Comme action, vous pouvez déployer un sac de chausse-trappes pour couvrir une zone carrée de 5 pieds de côté. Toute créature qui pénètre dans la zone doit réussir un jet de sauvegarde de Dextérité DC 15, sous peine de s'immobiliser ce tour-ci et de subir 1 dégât perforant. Subir ces dégâts réduit sa vitesse de marche de 10 pieds jusqu'à ce qu'elle récupère au moins 1 point de vie. Une créature se déplaçant à la moitié de sa vitesse n'a pas besoin de faire ce jet de sauvegarde.",
      ],
    ),
    name: EquipmentName.CALTROPS,
    weight: 2,
    cost: { value: 0.05, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "For 1 hour, a candle sheds bright light in a 5-foot radius and dim light for an additional 5 feet.",
      ],
      [
        "Pendant 1 heure, une bougie diffuse une lumière vive dans un rayon de 5 pieds et une lumière tamisée sur un rayon de 5 pieds supplémentaire.",
      ],
    ),
    name: EquipmentName.CANDLE,
    weight: 0,
    cost: { value: 1, currency: MoneyType.COPPER },
  },
  {
    ...base(
      ["This wooden case can hold up to twenty crossbow bolts."],
      ["Ce coffret en bois peut contenir jusqu'à vingt carreaux d'arbalète."],
      true,
    ),
    name: EquipmentName.CASE_CROSSBOW_BOLTS,
    weight: 1,
    isContainer: true,
    canStack: false,
  },
  {
    ...base(
      [
        "This cylindrical leather case can hold up to ten rolled-up sheets of paper or five rolled-up sheets of parchment.",
      ],
      [
        "Cet étui cylindrique en cuir peut contenir jusqu'à dix feuilles de papier enroulées ou cinq feuilles de parchemin enroulées.",
      ],
      true,
    ),
    name: EquipmentName.CASE_MAP_OR_SCROLL,
    weight: 1,
    cost: { value: 1, currency: MoneyType.GOLD },
    isContainer: true,
    canStack: false,
  },
  {
    ...base(
      ["A censer, typically found in a priest's pack."],
      ["Un encensoir, généralement trouvé dans le sac d'un prêtre."],
    ),
    name: EquipmentName.CENSER,
    weight: 0,
  },
  {
    ...base(
      [
        "A chain has 10 hit points. It can be burst with a successful DC 20 Strength check.",
      ],
      [
        "Une chaîne possède 10 points de vie. Elle peut être détruite par un test de Force DC 20 réussi.",
      ],
    ),
    name: EquipmentName.CHAIN,
    weight: 10,
    cost: { value: 5, currency: MoneyType.GOLD },
  },
  {
    ...base(
      ["A piece of chalk used for writing and marking on various surfaces."],
      [
        "Un morceau de craie utilisé pour écrire et marquer sur diverses surfaces.",
      ],
    ),
    name: EquipmentName.CHALK,
    weight: 0,
    cost: { value: 1, currency: MoneyType.COPPER },
  },
  {
    ...base(
      ["A chest can hold 12 cubic feet/ 300 pounds of gear."],
      ["Un coffre peut contenir 12 pieds cubes/300 livres d’équipement."],
      true,
    ),
    name: EquipmentName.CHEST,
    weight: 25,
    cost: { value: 5, currency: MoneyType.GOLD },
    isContainer: true,
    canStack: false,

    capacity: 25,
  },
  {
    ...base(
      [
        "A climber's kit includes special pitons, boot tips, gloves, and a harness. You can use the climber's kit as an action to anchor yourself; when you do, you can't fall more than 25 feet from the point where you anchored yourself, and you can't climb more than 25 feet away from that point without undoing the anchor.",
      ],
      [
        "Le kit d'escalade comprend des pitons spéciaux, des embouts de chaussures, des gants et un harnais. Vous pouvez l'utiliser pour vous ancrer ; dans ce cas, vous ne pouvez pas chuter à plus de 25 pieds du point d'ancrage, ni remonter à plus de 25 pieds de ce point sans défaire l'ancrage.",
      ],
    ),
    name: EquipmentName.CLIMBERS_KIT,
    weight: 12,
    cost: { value: 25, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "This set of clothes could consist of a loose shirt and baggy breeches, or a loose shirt and skirt or overdress. Cloth wrappings are used for shoes.",
      ],
      [
        "Cet ensemble vestimentaire peut être composé d'une chemise ample et d'une culotte ample, ou d'une chemise ample et d'une jupe, voire d'une robe. Des bandes de tissu sont utilisées pour les chaussures.",
      ],
    ),
    name: EquipmentName.CLOTHES_COMMON,
    weight: 3,
    cost: { value: 5, currency: MoneyType.SILVER },
  },
  {
    ...base(
      [
        "This set of clothes is fashioned after a particular costume, typically meant for entertaining.",
      ],
      [
        "Cet ensemble de vêtements est confectionné d'après un costume particulier, généralement destiné au divertissement.",
      ],
    ),
    name: EquipmentName.CLOTHES_COSTUME,
    weight: 4,
    cost: { value: 5, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "This set of clothes is designed specifically to be expensive and to show it, including fancy, tailored clothes in whatever fashion happens to be the current style in the courts of the nobles. Precious metals and gems could be worked into the clothing.",
      ],
      [
        "Cet ensemble de vêtements est conçu pour être luxueux et le mettre en valeur, notamment des tenues élégantes et sur mesure, selon la mode en vogue à la cour des nobles. Des métaux précieux et des pierres précieuses pouvaient être incorporés à ces vêtements.",
      ],
    ),
    name: EquipmentName.CLOTHES_FINE,
    weight: 6,
    cost: { value: 15, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "This set of clothes could consist of boots, a wool skirt or breeches, a sturdy belt, a shirt (perhaps with a vest or jacket), and an ample cloak with a hood.",
      ],
      [
        "Cet ensemble de vêtements pouvait être composé de bottes, d'une jupe ou d'une culotte en laine, d'une ceinture solide, d'une chemise (peut-être avec un gilet ou une veste) et d'un grand manteau avec une capuche.",
      ],
    ),
    name: EquipmentName.CLOTHES_TRAVELER,
    weight: 4,
    cost: { value: 2, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "A component pouch is a small, watertight leather belt pouch that has compartments to hold all the material components and other special items you need to cast your spells, except for those components that have a specific cost (as indicated in a spell's description).",
      ],
      [
        "Une pochette de composants est une petite pochette de ceinture en cuir étanche qui comporte des compartiments pour contenir tous les composants matériels et autres objets spéciaux dont vous avez besoin pour lancer vos sorts, à l'exception des composants qui ont un coût spécifique (comme indiqué dans la description d'un sort).",
      ],
      true,
    ),
    name: EquipmentName.COMPONENT_POUCH,
    weight: 2,
    cost: { value: 25, currency: MoneyType.GOLD },
    isContainer: true,
    canStack: false,
  },
  {
    ...base(
      [
        "Using a crowbar grants advantage to Strength checks where the crowbar's leverage can be applied.",
      ],
      [
        "L'utilisation d'un pied-de-biche confère un avantage aux tests de Force où l'effet de levier du pied-de-biche peut être appliqué.",
      ],
    ),
    name: EquipmentName.CROWBAR,
    weight: 5,
    cost: { value: 2, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "As an action, a creature can light a stick of dynamite and throw it at a point up to 60 feet away. Each creature within 5 feet of that point must make a DC 12 Dexterity saving throw, taking 3d6 bludgeoning damage on a failed save, or half as much damage on a successful one.",
        "A character can bind sticks of dynamite together so they explode at the same time. Each additional stick increases the damage by 1d6 (to a maximum of 10d6) and the burst radius by 5 feet (to a maximum of 20 feet).",
        "Dynamite can be rigged with a longer fuse to explode after a set amount of time, usually 1 to 6 rounds. Roll initiative for the dynamite. After the set number of rounds goes by, the dynamite explodes on that initiative.",
      ],
      [
        "Comme action, une créature peut allumer un bâton de dynamite et le lancer vers un point situé à 60 pieds maximum. Chaque créature à 5 pieds ou moins de ce point doit effectuer un jet de sauvegarde de Dextérité DC 12, subissant 3d6 dégâts contondants en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
        "Un personnage peut lier des bâtons de dynamite pour qu'ils explosent simultanément. Chaque bâton supplémentaire augmente les dégâts de 1d6 (jusqu'à un maximum de 10d6) et le rayon d'explosion de 5 pieds (jusqu'à un maximum de 20 pieds).",
        "La dynamite peut être équipée d'une mèche plus longue pour exploser après un temps déterminé, généralement de 1 à 6 rounds. Lancez l'initiative pour la dynamite. Une fois le nombre de rounds écoulé, la dynamite explose à cette initiative.",
      ],
    ),
    name: EquipmentName.DYNAMITE,
    weight: 1,
  },
  {
    ...base(
      ["Standard feed typically consumed by a mount per day."],
      ["Aliment standard généralement consommé par une monture par jour."],
    ),
    name: EquipmentName.FEED,
    weight: 10,
    cost: { value: 5, currency: MoneyType.COPPER },
  },
  {
    ...base(
      [
        "This kit includes a wooden rod, silken line, corkwood bobbers, steel hooks, lead sinkers, velvet lures, and narrow netting.",
      ],
      [
        "Ce kit comprend une canne en bois, une ligne en soie, des flotteurs en liège, des hameçons en acier, des plombs en plomb, des leurres en velours et un filet étroit.",
      ],
    ),
    name: EquipmentName.FICHING_TACKLE,
    weight: 4,
    cost: { value: 1, currency: MoneyType.GOLD },
  },
  {
    ...base(
      ["A flask or tankard can hold 1 pint of liquid."],
      ["Une fiole ou une chope peut contenir 1 pinte de liquide."],
    ),
    name: EquipmentName.FLASK_OR_TANKARD,
    weight: 1,
    cost: { value: 2, currency: MoneyType.COPPER },
  },
  {
    ...base(
      [
        "When tied to the end of a rope, a grappling hook can secure the rope to a battlement, window ledge, tree limb, or other protrusion.",
      ],
      [
        "Lorsqu'il est attaché à l'extrémité d'une corde, un grappin peut fixer la corde à un créneau, un rebord de fenêtre, une branche d'arbre ou une autre saillie.",
      ],
    ),
    name: EquipmentName.GRAPPLING_HOOK,
    weight: 4,
    cost: { value: 2, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "As an action, a character can throw a grenade at a point up to 60 feet away. With a grenade launcher, the character can propel the grenade up to 120 feet away.",
      ],
      [
        "Comme action, un personnage peut lancer une grenade jusqu'à 60 pieds de distance. Avec un lance-grenades, il peut propulser la grenade jusqu'à 120 pieds de distance.",
      ],
    ),
    name: EquipmentName.GRENADE_LAUNCHER,
    weight: 7,
  },
  {
    ...base(
      [
        "As an action, a character can throw a grenade at a point up to 60 feet away. With a grenade launcher, the character can propel the grenade up to 120 feet away.",
        "Each creature within 20 feet of an exploding fragmentation grenade must make a DC 15 Dexterity saving throw, taking 5d6 piercing damage on a failed save, or half as much damage on a successful one.",
      ],
      [
        "Comme action, un personnage peut lancer une grenade jusqu'à 60 pieds de distance. Avec un lance-grenades, il peut propulser la grenade jusqu'à 60 pieds de distance.",
        "Chaque créature se trouvant à moins de 20 pieds d'une grenade à fragmentation explosive doit effectuer un jet de sauvegarde de Dextérité DC 15, subissant 5d6 dégâts perforants en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
      ],
    ),
    name: EquipmentName.GRENADE_FRAGMENTATION,
    weight: 1,
  },
  {
    ...base(
      [
        "As an action, a character can throw a grenade at a point up to 60 feet away. With a grenade launcher, the character can propel the grenade up to 120 feet away.",
        "One round after a smoke grenade lands, it emits a cloud of smoke that creates a heavily obscured area in a 20-foot radius. A moderate wind (at least 10 miles per hour) disperses the smoke in 4 rounds; a strong wind (20 or more miles per hour) disperses it in 1 round.",
      ],
      [
        "Comme action, un personnage peut lancer une grenade jusqu'à 60 pieds de distance. Avec un lance-grenades, il peut propulser la grenade jusqu'à 60 pieds de distance.",
        "Un coup après l'impact d'une grenade fumigène, celle-ci émet un nuage de fumée qui crée une zone fortement obscurcie dans un rayon de 20pieds. Un vent modéré (au moins 10 miles par heure) disperse la fumée en 4 tours ; un vent fort (20 miles ou plus par heure) le disperse en 1 round.",
      ],
    ),
    name: EquipmentName.GRENADE_SMOKE,
    weight: 2,
  },
  {
    ...base(
      [
        "Gunpowder is chiefly used to propel a bullet out of the barrel of a pistol or rifle, or it is formed into a bomb. Gunpowder is sold in small wooden kegs and in water-resistant powder horns.",
        "Setting fire to a container full of gunpowder can cause it to explode, dealing fire damage to creatures within 10 feet of it (3d6 for a powder horn, 7d6 for a keg). A successful DC 12 Dexterity saving throw halves the damage. Setting fire to an ounce of gunpowder causes it to flare for 1 round, shedding bright light in a 30-foot radius and dim light for an additional 30 feet.",
      ],
      [
        "La poudre à canon est principalement utilisée pour propulser une balle hors du canon d'un pistolet ou d'un fusil, ou pour fabriquer une bombe. Elle est vendue dans de petits fûts en bois et dans des cornes à poudre résistantes à l'eau.",
        "Mettre le feu à un récipient rempli de poudre à canon peut le faire exploser, infligeant des dégâts de feu aux créatures à moins de 10 pieds (3d6 pour une corne à poudre, 7d6 pour un tonneau). Un jet de sauvegarde de Dextérité DC 12 réussi divise par deux les dégâts. Mettre le feu à 30 grammes de poudre à canon la fait flamboyer pendant 1 round, projetant une lumière vive dans un rayon de 30 pieds et une faible lumière sur 30 pieds supplémentaires.",
      ],
    ),
    name: EquipmentName.GUNPOWDER_KEG,
    weight: 20,
    cost: { value: 250, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "Gunpowder is chiefly used to propel a bullet out of the barrel of a pistol or rifle, or it is formed into a bomb. Gunpowder is sold in small wooden kegs and in water-resistant powder horns.",
        "Setting fire to a container full of gunpowder can cause it to explode, dealing fire damage to creatures within 10 feet of it (3d6 for a powder horn, 7d6 for a keg). A successful DC 12 Dexterity saving throw halves the damage. Setting fire to an ounce of gunpowder causes it to flare for 1 round, shedding bright light in a 30-foot radius and dim light for an additional 30 feet.",
      ],
      [
        "La poudre à canon est principalement utilisée pour propulser une balle hors du canon d'un pistolet ou d'un fusil, ou pour fabriquer une bombe. Elle est vendue dans de petits fûts en bois et dans des cornes à poudre résistantes à l'eau.",
        "Mettre le feu à un récipient rempli de poudre à canon peut le faire exploser, infligeant des dégâts de feu aux créatures à moins de 10 pieds (3d6 pour une corne à poudre, 7d6 pour un tonneau). Un jet de sauvegarde de Dextérité DC 12 réussi divise par deux les dégâts. Mettre le feu à 30 grammes de poudre à canon la fait flamboyer pendant 1 round, projetant une lumière vive dans un rayon de 30 pieds et une faible lumière sur 30 pieds supplémentaires.",
      ],
    ),
    name: EquipmentName.GUNPOWDER_POWDER_HORN,
    weight: 2,
    cost: { value: 35, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "This one-handed hammer with an iron head is useful for pounding pitons into a wall.",
      ],
      [
        "Ce marteau à une main avec une tête en fer est utile pour enfoncer des pitons dans un mur.",
      ],
    ),
    name: EquipmentName.HAMMER,
    weight: 3,
    cost: { value: 1, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "This two-handed, iron-headed hammer is good for smashing open treasure chests.",
      ],
      [
        "Ce marteau à deux mains et à tête de fer est idéal pour briser les coffres au trésor.",
      ],
    ),
    name: EquipmentName.HAMMER_SLEDGE,
    weight: 10,
    cost: { value: 2, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "This kit is a leather pouch containing bandages, salves, and splints. The kit has ten uses. As an action, you can expend one use of the kit to stabilize a creature that has 0 hit points, without needing to make a Wisdom (Medicine) check.",
      ],
      [
        "Ce kit est une pochette en cuir contenant des bandages, des baumes et des attelles. Il a dix utilisations. Comme action, vous pouvez utiliser une utilisation du kit pour stabiliser une créature à 0 point de vie, sans avoir à effectuer de test de Sagesse (Médecine).",
      ],
    ),
    name: EquipmentName.HEALERS_KIT,
    weight: 3,
    cost: { value: 5, currency: MoneyType.GOLD },
  },
  {
    ...base(
      ["A helm - included as part of most sets of armor."],
      ["Un casque - inclus dans la plupart des ensembles d'armures."],
    ),
    name: EquipmentName.HELM,
    weight: 0,
  },
  {
    ...base(
      [
        "As an action, you can splash the contents of this flask onto a creature within 5 feet of you or throw it up to 20 feet, shattering it on impact. In either case, make a ranged attack against a target creature, treating the holy water as an improvised weapon. If the target is a fiend or undead, it takes 2d6 radiant damage.",
        "A cleric or paladin may create holy water by performing a special ritual. The ritual takes 1 hour to perform, uses 25 gp worth of powdered silver, and requires the caster to expend a 1st-level spell slot.",
      ],
      [
        "Comme action, vous pouvez asperger une créature à 5 pieds ou la lancer jusqu'à 20 pieds, la brisant à l'impact. Dans les deux cas, effectuez une attaque à distance contre une créature ciblée, en traitant l'eau bénite comme une arme improvisée. Si la cible est un démon ou un mort-vivant, elle subit 2d6 dégâts radiants.",
        "Un prêtre ou un paladin peut créer de l'eau bénite en accomplissant un rituel spécial. Ce rituel dure 1 heure, utilise 25 po de poudre d'argent et nécessite que le lanceur dépense un emplacement de sort de niveau 1.",
      ],
    ),
    name: EquipmentName.HOLY_WATER_FLASK,
    weight: 1,
    cost: { value: 25, currency: MoneyType.GOLD },
  },
  {
    ...base(
      ["A standard hourglass used to measure the passage of time."],
      ["Un sablier standard utilisé pour mesurer le passage du temps."],
    ),
    name: EquipmentName.HOURGLASS,
    weight: 1,
    cost: { value: 25, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "When you use your action to set it, this trap forms a saw-toothed steel ring that snaps shut when a creature steps on a pressure plate in the center. The trap is affixed by a heavy chain to an immobile object, such as a tree or a spike driven into the ground. A creature that steps on the plate must succeed on a DC 13 Dexterity saving throw or take 1d4 piercing damage and stop moving. Thereafter, until the creature breaks free of the trap, its movement is limited by the length of the chain (typically 3 feet long). A creature can use its action to make a DC 13 Strength check, freeing itself or another creature within its reach on a success. Each failed check deals 1 piercing damage to the trapped creature.",
      ],
      [
        "Lorsque vous utilisez votre action pour le poser, ce piège forme un anneau d'acier dentelé qui se referme lorsqu'une créature marche sur une plaque de pression centrale. Le piège est fixé par une lourde chaîne à un objet immobile, comme un arbre ou une pique plantée dans le sol. Une créature qui marche sur la plaque doit réussir un jet de sauvegarde de Dextérité DC 13 sous peine de subir 1d4 dégâts perforants et de s'immobiliser. Par la suite, jusqu'à ce qu'elle se libère du piège, ses déplacements sont limités par la longueur de la chaîne (généralement 3 pieds). Une créature peut utiliser son action pour effectuer un jet de Force DC 13, se libérant ou libérant une autre créature à sa portée en cas de réussite. Chaque jet raté inflige 1 dégât perforant à la créature piégée.",
      ],
    ),
    name: EquipmentName.HUNTING_TRAP,
    weight: 25,
    cost: { value: 5, currency: MoneyType.GOLD },
  },
  {
    ...base(
      ["Ink is typically used with an ink pen to write."],
      ["L'encre est généralement utilisée avec un stylo à encre pour écrire."],
    ),
    name: EquipmentName.INK,
    weight: 0,
    cost: { value: 10, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "An ink pen is a wooden stick with a special tip on the end. The tip draws ink in when dipped in a vial and leaves an ink trail when drawn across a surface.",
      ],
      [
        "Un stylo à encre est un bâtonnet en bois muni d'une pointe spéciale. La pointe aspire l'encre lorsqu'elle est plongée dans un flacon et laisse une trace lorsqu'elle est tracée sur une surface.",
      ],
    ),
    name: EquipmentName.INK_PEN,
    weight: 0,
    cost: { value: 2, currency: MoneyType.COPPER },
  },
  {
    ...base(
      ["A jug or pitcher can hold 1 gallon of liquid."],
      ["Une cruche ou un pichet peut contenir 1 gallon de liquide."],
    ),
    name: EquipmentName.JUG_OR_PITCHER,
    weight: 4,
    cost: { value: 2, currency: MoneyType.COPPER },
  },
  {
    ...base(
      ["This item is a straight, simple wooden ladder."],
      ["Cet article est une échelle en bois droite et simple."],
    ),
    name: EquipmentName.LADDER,
    weight: 25,
    cost: { value: 1, currency: MoneyType.SILVER },
  },
  {
    ...base(
      [
        "A lamp casts bright light in a 15-foot radius and dim light for an additional 30 feet. Once lit, it burns for 6 hours on a flask (1 pint) of oil.",
      ],
      [
        "Une lampe diffuse une lumière vive dans un rayon de 15 pieds et une lumière tamisée dans un rayon de 30 pieds supplémentaires. Une fois allumée, elle brûle pendant 6 heures avec une fiole (1 pinte) d'huile.",
      ],
    ),
    name: EquipmentName.LAMP,
    weight: 1,
    cost: { value: 5, currency: MoneyType.SILVER },
  },
  {
    ...base(
      [
        "A bullseye lantern casts bright light in a 60-foot cone and dim light for an additional 60 feet. Once lit, it burns for 6 hours on a flask (1 pint) of oil.",
      ],
      [
        "Une lanterne en œil de bœuf projette une lumière vive dans un cône de 60 pieds et une lumière tamisée sur 60 pieds supplémentaires. Une fois allumée, elle brûle pendant 6 heures avec une fiole (1 pinte) d'huile.",
      ],
    ),
    name: EquipmentName.LANTERN_BULLSEYE,
    weight: 2,
    cost: { value: 10, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "A hooded lantern casts bright light in a 30-foot radius and dim light for an additional 30 feet. Once lit, it burns for 6 hours on a flask (1 pint) of oil. As an action, you can lower the hood, reducing the light to dim light in a 5-foot radius.",
      ],
      [
        "Une lanterne à capuchon diffuse une lumière vive dans un rayon de 30 pieds et une faible sur 30 pieds supplémentaires. Une fois allumée, elle brûle pendant 6 heures avec une fiole (1 pinte) d'huile. Vous pouvez abaisser le capuchon pour réduire la lumière à une faible luminosité dans un rayon de 5 pieds.",
      ],
    ),
    name: EquipmentName.LANTERN_HOODED,
    weight: 2,
    cost: { value: 5, currency: MoneyType.GOLD },
  },
  {
    ...base(
      ["A small bag of sand, typically found in a scholar's pack."],
      ["Un petit sac de sable, généralement trouvé dans le sac d'un érudit."],
    ),
    name: EquipmentName.LITTLE_BAG_OF_SAND,
    weight: 0,
  },
  {
    ...base(
      [
        "A key is provided with the lock. Without the key, a creature proficient with thieves' tools can pick this lock with a successful DC 15 Dexterity check. Your DM may decide that better locks are available for higher prices.",
      ],
      [
        "Une clé est fournie avec la serrure. Sans elle, une créature experte en outils de vol peut la crocheter avec un test de Dextérité DC 15 réussi. Votre DM peut décider que de meilleures serrures sont disponibles à des prix plus élevés.",
      ],
    ),
    name: EquipmentName.LOCK,
    weight: 1,
    cost: { value: 10, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "This lens allows a closer look at small objects. It is also useful as a substitute for flint and steel when starting fires. Lighting a fire with a magnifying glass requires light as bright as sunlight to focus, tinder to ignite, and about 5 minutes for the fire to ignite. A magnifying glass grants advantage on any ability check made to appraise or inspect an item that is small or highly detailed.",
      ],
      [
        "Cette loupe permet d'observer de plus près les petits objets. Elle remplace également le silex et l'acier pour allumer un feu. Allumer un feu avec une loupe nécessite une lumière aussi intense que la lumière du soleil pour focaliser, de l'amadou pour allumer et environ 5 minutes pour que le feu s'allume. Une loupe confère un avantage à tout test de capacité effectué pour évaluer ou inspecter un objet petit ou très détaillé.",
      ],
    ),
    name: EquipmentName.MAGNIFYING_GLASS,
    weight: 0,
    cost: { value: 100, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "These metal restraints can bind a Small or Medium creature. Escaping the manacles requires a successful DC 20 Dexterity check. Breaking them requires a successful DC 20 Strength check. Each set of manacles comes with one key. Without the key, a creature proficient with thieves' tools can pick the manacles' lock with a successful DC 15 Dexterity check. Manacles have 15 hit points.",
      ],
      [
        "Ces entraves métalliques peuvent entraver une créature de petite ou moyenne taille. Pour s'en libérer, il faut réussir un test de Dextérité DC 20. Pour les briser, il faut réussir un test de Force DC 20. Chaque paire de menottes est fournie avec une clé. Sans cette clé, une créature experte en outils de vol peut crocheter la serrure des menottes avec un test de Dextérité DC 15. Les menottes ont 15 points de vie.",
      ],
    ),
    name: EquipmentName.MANACLES,
    weight: 6,
    cost: { value: 2, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "This tin box contains a cup and simple cutlery. The box clamps together, and one side can be used as a cooking pan and the other as a plate or shallow bowl.",
      ],
      [
        "Cette boîte en fer blanc contient une tasse et des couverts simples. La boîte se fixe ensemble et un côté peut être utilisé comme casserole de cuisson et l'autre comme assiette ou bol peu profond.",
      ],
    ),
    name: EquipmentName.MESS_KIT,
    weight: 1,
    cost: { value: 2, currency: MoneyType.SILVER },
  },
  {
    ...base(
      [
        "A steel mirror is handy when you want to look around corners, signal friends with reflected sunlight, keep an eye on a medusa, make sure that you look good enough to present yourself to the queen, or examine wounds that you’ve received on hard-to-see parts of your body.",
      ],
      [
        "Un miroir en acier est pratique lorsque vous souhaitez regarder dans les coins, signaler à vos amis avec la lumière du soleil réfléchie, garder un œil sur une méduse, vous assurer que vous avez l'air suffisamment bien pour vous présenter à la reine ou examiner les blessures que vous avez reçues sur des parties difficiles à voir de votre corps.",
      ],
    ),
    name: EquipmentName.MIRROR_STEEL,
    weight: 0.5,
    cost: { value: 5, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "Oil usually comes in a clay flask that holds 1 pint. As an action, you can splash the oil in this flask onto a creature within 5 feet of you or throw it up to 20 feet, shattering it on impact. Make a ranged attack against a target creature or object, treating the oil as an improvised weapon. On a hit, the target is covered in oil. If the target takes any fire damage before the oil dries (after 1 minute), the target takes an additional 5 fire damage from the burning oil. You can also pour a flask of oil on the ground to cover a 5-foot-square area, provided that the surface is level. If lit, the oil burns for 2 rounds and deals 5 fire damage to any creature that enters the area or ends its turn in the area. A creature can take this damage only once per turn.",
      ],
      [
        "L'huile se présente généralement dans une fiole en argile d'une contenance d'une pinte. Comme action, vous pouvez asperger une créature à 5 pieds ou la lancer jusqu'à 20 pieds, la brisant à l'impact. Lancez une attaque à distance contre une cible, créature ou objet, en traitant l'huile comme une arme improvisée. En cas de succès, la cible est recouverte d'huile. Si la cible subit des dégâts de feu avant que l'huile ne sèche (après 1 minute), elle subit 5 dégâts de feu supplémentaires dus à la combustion de l'huile. Vous pouvez également verser une fiole d'huile sur le sol pour couvrir une zone de 5 pieds carré, à condition que la surface soit plane. Si elle est allumée, l'huile brûle pendant 2 rounds et inflige 5 dégâts de feu à toute créature qui entre dans la zone ou y termine son tour. Une créature ne peut subir ces dégâts qu'une fois par tour.",
      ],
    ),
    name: EquipmentName.OIL_FLASK,
    weight: 1,
    cost: { value: 1, currency: MoneyType.SILVER },
  },
  {
    ...base(
      ["A sheet of standard paper is made from cloth fibers."],
      [
        "Une feuille de papier standard est fabriquée à partir de fibres de tissu.",
      ],
    ),
    name: EquipmentName.PAPER,
    weight: 0,
    cost: { value: 2, currency: MoneyType.SILVER },
  },
  {
    ...base(
      [
        "A sheet of parchment is a piece of goat hide or sheepskin that has been prepared for writing on.",
      ],
      [
        "Une feuille de parchemin est un morceau de peau de chèvre ou de mouton qui a été préparé pour écrire.",
      ],
    ),
    name: EquipmentName.PARCHMENT,
    weight: 0,
    cost: { value: 1, currency: MoneyType.SILVER },
  },
  {
    ...base(
      ["A fragrant commodity typically used by the wealthy."],
      ["Un produit parfumé généralement utilisé par les riches."],
    ),
    name: EquipmentName.PERFUME,
    weight: 0,
    cost: { value: 5, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "A miner's pick is designed to concentrate the force of its blow on a small area.",
      ],
      [
        "Une pioche de mineur est conçue pour concentrer la force de son coup sur une petite zone.",
      ],
    ),
    name: EquipmentName.PICK_MINER,
    weight: 10,
    cost: { value: 2, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "When a wall doesn’t offer handholds and footholds, you can make your own. A piton is a steel spike with an eye through which you can loop a rope.",
      ],
      [
        "Lorsqu'un mur ne propose pas de prises pour les mains et les pieds, vous pouvez en fabriquer vous-même. Un piton est une pointe en acier munie d'un œillet permettant d'y passer une corde.",
      ],
    ),
    name: EquipmentName.PITON,
    weight: 0.025,
    cost: { value: 5, currency: MoneyType.COPPER },
  },
  {
    ...base(
      [
        "When you suspect a trap, you can put the end of your 10-foot pole through that hole in the wall instead of reaching in with your hand.",
      ],
      [
        "Lorsque vous soupçonnez un piège, vous pouvez insérer l’extrémité de votre perche de 10 pieds dans ce trou dans le mur au lieu d’y passer la main.",
      ],
    ),
    name: EquipmentName.POLE,
    weight: 7,
    cost: { value: 5, currency: MoneyType.COPPER },
  },
  {
    ...base(
      ["An iron pot can hold 1 gallon of liquid."],
      ["Un pot en fer peut contenir 1 gallon de liquide."],
    ),
    name: EquipmentName.POT_IRON,
    weight: 10,
    cost: { value: 2, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "A cloth or leather pouch can hold 1/5 cubic foot/ 6 pounds of gear - or up to 20 sling bullets or 50 blowgun needles, among other things. A compartmentalized pouch for holding spell components is called a component pouch.",
      ],
      [
        "Une pochette en tissu ou en cuir peut contenir 6 livres d'équipement, ou jusqu'à 20 balles de fronde ou 50 aiguilles de sarbacane, entre autres. Une pochette compartimentée destinée à contenir des composants de sorts est appelée pochette à composants.",
      ],
      true,
    ),
    name: EquipmentName.POUCH,
    weight: 1,
    cost: { value: 5, currency: MoneyType.SILVER },
    isContainer: true,
    canStack: false,
    capacity: 6,
  },
  {
    ...base(
      ["A quiver can hold up to 20 arrows."],
      ["Un carquois peut contenir jusqu'à 20 flèches."],
      true,
    ),
    name: EquipmentName.QUIVER,
    weight: 1,
    cost: { value: 1, currency: MoneyType.GOLD },
    isContainer: true,
    canStack: false,
  },
  {
    ...base(
      [
        "You can use a portable ram to break down doors. When doing so, you gain a +4 bonus on the Strength check. One other character can help you use the ram, giving you advantage on this check.",
      ],
      [
        "Vous pouvez utiliser un bélier portable pour enfoncer des portes. Ce faisant, vous obtenez un bonus de +4 au test de Force. Un autre personnage peut vous aider à utiliser le bélier, ce qui vous confère un avantage sur ce test.",
      ],
    ),
    name: EquipmentName.RAM_PORTABLE,
    weight: 35,
    cost: { value: 4, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "Rations consist of dry foods suitable for extended travel, including jerky, dried fruit, hardtack, and nuts.",
      ],
      [
        "Les rations se composent d'aliments secs adaptés aux voyages prolongés, notamment de la viande séchée, des fruits secs, des biscuits de mer et des noix.",
      ],
    ),
    name: EquipmentName.RATION,
    weight: 2,
    cost: { value: 5, currency: MoneyType.SILVER },
  },
  {
    ...base(["A standard set of robes."], ["Un ensemble standard de robes."]),
    name: EquipmentName.ROBES,
    weight: 4,
    cost: { value: 1, currency: MoneyType.GOLD },
  },
  {
    ...base(
      ["Rope, has 2 hit points and can be burst with a DC 17 Strength check."],
      [
        "Corde, possède 2 points de vie et peut être détruite avec un test de Force DC 17.",
      ],
    ),
    name: EquipmentName.ROPE_HEMPEN,
    weight: 10,
    cost: { value: 1, currency: MoneyType.GOLD },
  },
  {
    ...base(
      ["Rope, has 2 hit points and can be burst with a DC 17 Strength check."],
      [
        "Corde, possède 2 points de vie et peut être détruite avec un test de Force DC 17.",
      ],
    ),
    name: EquipmentName.ROPE_SILK,
    weight: 5,
    cost: { value: 10, currency: MoneyType.GOLD },
  },
  {
    ...base(
      ["A sack can hold 1 cubic foot/ 30 pounds of gear."],
      ["Un sac peut contenir 1 pied cube/30 livres d’équipement."],
      true,
    ),
    name: EquipmentName.SACK,
    weight: 0.5,
    cost: { value: 1, currency: MoneyType.COPPER },
    isContainer: true,
    canStack: false,
    capacity: 30,
  },
  {
    ...base(
      ["An exotic saddle is required for riding any aquatic or flying mount."],
      [
        "Une selle exotique est nécessaire pour monter n'importe quelle monture aquatique ou volante.",
      ],
    ),
    name: EquipmentName.SADDLE_EXOTIC,
    weight: 40,
    cost: { value: 60, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "A military saddle braces the rider, helping you keep your seat on an active mount in battle. It gives you advantage on any check you make to remain mounted.",
      ],
      [
        "Une selle militaire soutient le cavalier et lui permet de rester en selle sur une monture active au combat. Elle vous confère un avantage lors de tous vos tests pour rester en selle.",
      ],
    ),
    name: EquipmentName.SADDLE_MILITARY,
    weight: 30,
    cost: { value: 20, currency: MoneyType.GOLD },
  },
  {
    ...base(
      ["A standard saddle for a pack mount."],
      ["Une selle standard pour paqueter une monture."],
    ),
    name: EquipmentName.SADDLE_PACK,
    weight: 15,
    cost: { value: 5, currency: MoneyType.GOLD },
  },
  {
    ...base(
      ["A standard saddle for a riding mount."],
      ["Une selle standard pour une monture d'équitation."],
    ),
    name: EquipmentName.SADDLE_RIDING,
    weight: 25,
    cost: { value: 10, currency: MoneyType.GOLD },
  },
  {
    ...base(
      ["Standard saddlebags that can be attached to a mount's saddle."],
      ["Sacoches standards pouvant être fixées sur la selle d'une monture."],
      true,
    ),
    name: EquipmentName.SADDLEBAGS,
    weight: 8,
    cost: { value: 4, currency: MoneyType.GOLD },
    isContainer: true,
    canStack: false,
  },
  {
    ...base(
      [
        "A scale includes a small balance, pans, and a suitable assortment of weights up to 2 pounds. With it, you can measure the exact weight of small objects, such as raw precious metals or trade goods, to help determine their worth.",
      ],
      [
        "Une balance comprend une petite balance, des plateaux et un assortiment de poids allant jusqu'à 2 livres. Elle permet de mesurer le poids exact de petits objets, tels que des métaux précieux bruts ou des marchandises, afin d'en déterminer la valeur.",
      ],
    ),
    name: EquipmentName.SCALE_MERCHANTS,
    weight: 3,
    cost: { value: 5, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "When you press a signet ring into warm sealing wax, you leave an identifying mark.",
      ],
      [
        "Lorsque vous enfoncez une chevalière dans de la cire à cacheter chaude, vous laissez une marque d'identification.",
      ],
    ),
    name: EquipmentName.SEALING_WAX,
    weight: 0,
    cost: { value: 5, currency: MoneyType.SILVER },
  },
  {
    ...base(
      ["A standard shovel used for digging."],
      ["Une pelle standard utilisée pour creuser."],
    ),
    name: EquipmentName.SHOVEL,
    weight: 5,
    cost: { value: 2, currency: MoneyType.GOLD },
  },
  {
    ...base(
      ["A small whistle used for signaling."],
      ["Un petit sifflet utilisé pour signaler."],
    ),
    name: EquipmentName.SIGNAL_WHISTLE,
    weight: 0,
    cost: { value: 5, currency: MoneyType.COPPER },
  },
  {
    ...base(
      [
        "Each signet ring has a distinctive design carved into it. When you press this ring into warm sealing wax, you leave an identifying mark.",
      ],
      [
        "Chaque chevalière est ornée d'un motif distinctif gravé. En la pressant dans de la cire à cacheter chaude, vous y laisserez une marque distinctive.",
      ],
    ),
    name: EquipmentName.SIGNET_RING,
    weight: 0,
    cost: { value: 5, currency: MoneyType.GOLD },
  },
  {
    ...base(
      ["A small knife, typically found in a scholar's pack."],
      ["Un petit couteau, généralement trouvé dans le sac d'un érudit."],
    ),
    name: EquipmentName.SMALL_KNIFE,
    weight: 0,
  },
  {
    ...base(
      ["A commodity used for bathing."],
      ["Un produit utilisé pour le bain."],
    ),
    name: EquipmentName.SOAP,
    weight: 0,
    cost: { value: 2, currency: MoneyType.COPPER },
  },
  {
    ...base(
      [
        "Essential for wizards, a spellbook is a leather-bound tome with 100 blank vellum pages suitable for recording spells.",
      ],
      [
        "Essentiel pour les sorciers, un livre de sorts est un tome relié en cuir avec 100 pages vierges en vélin adaptées à l'enregistrement des sorts.",
      ],
    ),
    name: EquipmentName.SPELLBOOK,
    weight: 3,
    cost: { value: 50, currency: MoneyType.GOLD },
  },
  {
    ...base(
      ["Standard iron spikes typically used with a hammer."],
      ["Pointes en fer standard généralement utilisées avec un marteau."],
    ),
    name: EquipmentName.SPIKES_IRON,
    weight: 0.5,
    cost: { value: 0.1, currency: MoneyType.GOLD },
  },
  {
    ...base(
      ["Objects viewed through a spyglass are magnified to twice their size."],
      [
        "Les objets observés à travers une longue-vue sont agrandis jusqu’à deux fois leur taille.",
      ],
    ),
    name: EquipmentName.SPYGLASS,
    weight: 1,
    cost: { value: 1000, currency: MoneyType.GOLD },
  },
  {
    ...base(
      ["Stakes made out of wood, typically found in a monster hunter's pack."],
      [
        "Piquets en bois, généralement trouvés dans le sac d'un chasseur de monstres.",
      ],
    ),
    name: EquipmentName.STAKE_WOODEN,
    weight: 0,
  },
  {
    ...base(
      ["A 10-foot length of string, typically found in a burglar's pack."],
      [
        "Une longueur de ficelle de 10 pieds, généralement trouvée dans le sac d'un cambrioleur.",
      ],
    ),
    name: EquipmentName.STRING,
    weight: 0,
  },
  {
    ...base(
      ["A simple and portable canvas shelter, a tent sleeps two."],
      [
        "Un abri en toile simple et portable, une tente pouvant accueillir deux personnes.",
      ],
    ),
    name: EquipmentName.TENT_TWO_PERSON,
    weight: 20,
    cost: { value: 2, currency: MoneyType.GOLD },
  },
  {
    ...base(
      [
        "This small container holds flint, fire steel, and tinder (usually dry cloth soaked in light oil) used to kindle a fire. Using it to light a torch -- or anything else with abundant, exposed fuel -- takes an action. Lighting any other fire takes 1 minute.",
      ],
      [
        "Ce petit récipient contient du silex, du briquet et de l'amadou (généralement un chiffon sec imbibé d'huile légère) utilisés pour allumer un feu. Son utilisation pour allumer une torche – ou tout autre objet contenant du combustible abondant et exposé – nécessite une action. Allumer tout autre feu prend 1 minute.",
      ],
    ),
    name: EquipmentName.TINDERBOX,
    weight: 1,
    cost: { value: 5, currency: MoneyType.SILVER },
  },
  {
    ...base(
      [
        "A torch burns for 1 hour, providing bright light in a 20-foot radius and dim light for an additional 20 feet. If you make a melee attack with a burning torch and hit, it deals 1 fire damage.",
      ],
      [
        "Une torche brûle pendant 1 heure, offrant une lumière vive dans un rayon de 20 pieds et une faible lumière dans un rayon supplémentaire de 20 pieds. Si vous effectuez une attaque au corps à corps avec une torche enflammée et touchez, elle inflige 1 point de dégâts de feu.",
      ],
    ),
    name: EquipmentName.TORCH,
    weight: 1,
    cost: { value: 1, currency: MoneyType.COPPER },
  },
  {
    ...base(
      ["Religious clothing, typically found in a priest's pack."],
      ["Vêtements religieux, généralement trouvés dans le sac d'un prêtre."],
    ),
    name: EquipmentName.VESTMENTS,
    weight: 0,
  },
  {
    ...base(
      ["A vial can hold 4 ounces of liquid."],
      ["Un flacon peut contenir 4 onces de liquide."],
    ),
    name: EquipmentName.VIAL,
    weight: 0,
    cost: { value: 1, currency: MoneyType.GOLD },
  },
  {
    ...base(
      ["A waterskin can hold 4 pints of liquid."],
      ["Une outre peut contenir 4 pintes de liquide."],
    ),
    name: EquipmentName.WATERSKIN,
    weight: 5,
    cost: { value: 2, currency: MoneyType.SILVER },
  },
  {
    ...base(
      ["A standard whetstone used to sharpen blades."],
      ["Une pierre à aiguiser standard utilisée pour affûter les lames."],
    ),
    name: EquipmentName.WHETSTONE,
    weight: 1,
    cost: { value: 1, currency: MoneyType.COPPER },
  },
];
