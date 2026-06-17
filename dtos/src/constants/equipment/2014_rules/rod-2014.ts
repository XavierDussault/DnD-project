import Equipment from "~dtos/constants/equipment/equipment";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { Character } from "~dtos/dto/character-dto";
import { ClassName } from "~dtos/enums/class-name";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { SkillName } from "~dtos/enums/skill-name";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { meetsClassAtunementCondition } from "~dtos/utils/equipmentBuilderUtils";

const base = (
  rarity: Rarity,
  descriptionEn: string[],
  descriptionFr: string[],
) => ({
  rarity,
  image: "https://www.dndbeyond.com/attachments/2/669/rod.jpg",
  canStack: false,
  weight: 0,
  equipmentType: EquipmentType.ROD,
  isContainer: false,
  isMagical: true,
  source: Source.DUNGEON_MASTER_GUIDE,
  edition: 2014 as const,
  descriptionEn: {
    paragraphs: [
      {
        content: descriptionEn,
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: descriptionFr,
      },
    ],
  },
});

export const RODS_2014: Equipment[] = [
  {
    ...base(
      Rarity.UNCOMMON,
      [
        "This flat iron rod has a button on one end. You can use an action to press the button, which causes the rod to become magically fixed in place. Until you or another creature uses an action to push the button again, the rod doesn't move, even if it is defying gravity. The rod can hold up to 8,000 pounds of weight. More weight causes the rod to deactivate and fall. A creature can use an action to make a DC 30 Strength check, moving the fixed rod up to 10 feet on a success.",
      ],
      [
        "Cette tige de fer plate possède un bouton à une extrémité. Une action permet d'appuyer sur le bouton, ce qui la fixe magiquement. Tant que vous ou une autre créature n'utilisez pas une action pour appuyer à nouveau sur le bouton, la tige reste immobile, même en défiant la gravité. Elle peut supporter jusqu'à 3 600 kg. Un poids supérieur la désactive et la fait tomber. Une créature peut utiliser une action pour effectuer un jet de Force DC 30, déplaçant la tige fixe jusqu'à 10 pieds en cas de réussite.",
      ],
    ),
    name: EquipmentName.IMMOVABLE_ROD,
    requireAttunement: { needsAttunement: false },
  },
  {
    ...base(
      Rarity.VERY_RARE,
      [
        "While holding this rod, you can take a Reaction to absorb a spell that is targeting only you and doesn’t create an area of effect. The absorbed spell’s effect is canceled, and the spell’s energy—not the spell itself— is stored in the rod. The energy has the same level as the spell when it was cast. A canceled spell dissipates with no effect, and any resources used to cast it are wasted. The rod can absorb and store up to 50 levels of energy over the course of its existence. Once the rod absorbs 50 levels of energy, it can’t absorb more. If you are targeted by a spell that the rod can’t store, the rod has no effect on that spell.",
        "When you become attuned to the rod, you know how many levels of energy the rod has absorbed over the course of its existence and how many levels of spell energy it currently has stored.",
        "If you are a spellcaster holding the rod, you can convert energy stored in it into spell slots to cast spells you have prepared or know. You can create spell slots only of a level equal to or lower than your own spell slots, up to a maximum of level 5. You use the stored levels in place of your slots but otherwise cast the spell as normal. For example, you can use 3 levels stored in the rod as a level 3 spell slot.",
        "A newly found rod typically has 1d10 levels of spell energy stored in it. A rod that can no longer absorb spell energy and has no energy remaining becomes nonmagical.",
      ],
      [
        "En tenant ce sceptre, vous pouvez effectuer une réaction pour absorber un sort qui vous cible uniquement et ne crée pas de zone d'effet. L'effet du sort absorbé est annulé et l'énergie du sort, et non le sort lui-même, est stockée dans le sceptre. L'énergie a le même niveau que le sort au moment de son lancement. Un sort annulé se dissipe sans effet et toutes les ressources utilisées pour le lancer sont gaspillées. Le sceptre peut absorber et stocker jusqu'à 50 niveaux d'énergie au cours de son existence. Une fois 50 niveaux absorbés, il ne peut plus en absorber davantage. Si vous êtes la cible d'un sort que le sceptre ne peut pas stocker, il n'a aucun effet sur ce sort.",
        "Lorsque vous vous accordez à le sceptre, vous savez combien de niveaux d'énergie la baguette a absorbés au cours de son existence et combien de niveaux d'énergie magique elle a actuellement stockés.",
        "Si vous êtes un lanceur de sorts et que vous possédez le sceptre, vous pouvez convertir l'énergie qu'il contient en emplacements de sorts pour lancer des sorts que vous avez préparés ou que vous connaissez. Vous ne pouvez créer que des emplacements de sorts d'un niveau égal ou inférieur aux vôtres, jusqu'à un maximum de niveau 5. Vous utilisez les niveaux stockés à la place de vos emplacements, mais vous lancez le sort normalement. Par exemple, vous pouvez utiliser 3 niveaux stockés dans le sceptre comme emplacement de sort de niveau 3.",
        "Un sceptre nouvellement trouvée contient généralement 1d10 niveaux d'énergie magique stockée. Un sceptre qui ne peut plus absorber d'énergie magique et qui n'en a plus devient non magique.",
      ],
    ),
    name: EquipmentName.ROD_OF_ABSOPTION,
    requireAttunement: { needsAttunement: true },
  },
  {
    ...base(
      Rarity.VERY_RARE,
      [
        "This rod has a flanged head and the following properties.",
        "<strong>Alertness.</strong> While holding the rod, you have advantage on Wisdom (Perception) checks and on rolls for initiative.",
        "<strong>Spells.</strong> While holding the rod, you can use an action to cast one of the following spells from it: Detect Evil and Good, Detect Magic, Detect Poison and Disease, or See Invisibility.",
        "<strong>Protective Aura.</strong> As an action, you can plant the haft end of the rod in the ground, whereupon the rod's head sheds bright light in a 60-foot radius and dim light for an additional 60 feet. While in that bright light, you and any creature that is friendly to you gain a +1 bonus to AC and saving throws and can sense the location of any invisible hostile creature that is also in the bright light.",
        "The rod's head stops glowing and the effect ends after 10 minutes, or when a creature uses an action to pull the rod from the ground. This property can't be used again until the next dawn.",
      ],
      [
        "Ce sceptre a une tête à bride et les propriétés suivantes.",
        "<strong>Vigilance.</strong> Lorsque vous tenez le sceptre, vous avez l'avantage aux tests de Sagesse (Perception) et aux jets d'initiative.",
        "<strong>Sorts.</strong> Pendant que vous tenez le sceptre, vous pouvez utiliser une action pour lancer l'un des sorts suivants : Détection du mal et du bien, Détection de la magie, Détection du poison et des maladies ou Voir l'invisible.",
        "<strong>Aura protectrice.</strong> Comme action, vous pouvez planter l'extrémité du sceptre dans le sol. La tête du sceptre projette alors une lumière vive dans un rayon de 60 pieds et une lumière tamisée sur un rayon supplémentaire de 60 pieds. Sous cette lumière vive, vous et toute créature amie bénéficiez d'un bonus de +1 à la CA et aux jets de sauvegarde, et pouvez détecter la position de toute créature hostile invisible se trouvant également dans cette lumière vive.",
        "La tête du sceptre cesse de briller et l'effet prend fin après 10 minutes, ou lorsqu'une créature utilise une action pour retirer le sceptre du sol. Cette propriété ne peut plus être utilisée avant l'aube suivante.",
      ],
    ),
    name: EquipmentName.ROD_OF_ALERTNESS,
    uses: { amount: 1, recharge: SlotRecharge.DAY, rechargeAmount: "all" },
    spells: [
      { name: SpellName.DETECT_EVIL_AND_GOOD, cost: 0 },
      { name: SpellName.DETECT_MAGIC, cost: 0 },
      { name: SpellName.DETECT_POISON_AND_DISEASE, cost: 0 },
      { name: SpellName.SEE_INVISIBILITY, cost: 0 },
    ],
    initiativeAdvantage: true,
    skillAdvantage: [{ name: SkillName.PERCEPTION }],
    requireAttunement: { needsAttunement: true },
  },
  {
    ...base(
      Rarity.LEGENDARY,
      [
        "This rod has a flanged head, and it functions as a magic mace that grants a +3 bonus to attack and damage rolls made with it. The rod has properties associated with six different buttons that are set in a row along the haft. It has three other properties as well, detailed below.",
        "<strong>Six Buttons.</strong> You can press one of the rod's six buttons as a bonus action. A button's effect lasts until you push a different button or until you push the same button again, which causes the rod to revert to its normal form.",
        "If you press <strong>button 1</strong>, the rod becomes a flame tongue, as a fiery blade sprouts from the end opposite the rod's flanged head (you choose the type of sword).",
        "If you press <strong>button 2</strong>, the rod's flanged head folds down and two crescent-shaped blades spring out, transforming the rod into a magic battleaxe that grants a +3 bonus to attack and damage rolls made with it.",
        "If you press <strong>button 3</strong>, the rod's flanged head folds down, a spear point springs from the rod's tip, and the rod's handle lengthens into a 6-foot haft, transforming the rod into a magic spear that grants a +3 bonus to attack and damage rolls made with it.",
        "If you press <strong>button 4</strong>, the rod transforms into a climbing pole up to 50 feet long, as you specify. In surfaces as hard as granite, a spike at the bottom and three hooks at the top anchor the pole. Horizontal bars 3 inches long fold out from the sides, 1 foot apart, forming a ladder. The pole can bear up to 4,000 pounds. More weight or lack of solid anchoring causes the rod to revert to its normal form.",
        "If you press <strong>button 5</strong>, the rod transforms into a handheld battering ram and grants its user a +10 bonus to Strength checks made to break through doors, barricades, and other barriers.",
        "If you press <strong>button 6</strong>, the rod assumes or remains in its normal form and indicates magnetic north. (Nothing happens if this function of the rod is used in a location that has no magnetic north.) The rod also gives you knowledge of your approximate depth beneath the ground or your height above it.",
        "<strong>Drain Life.</strong> When you hit a creature with a melee attack using the rod, you can force the target to make a DC 17 Constitution saving throw. On a failure, the target takes an extra 4d6 necrotic damage, and you regain a number of hit points equal to half that necrotic damage. This property can't be used again until the next dawn.",
        "<strong>Paralyze.</strong> When you hit a creature with a melee attack using the rod, you can force the target to make a DC 17 Strength saving throw. On a failure, the target is paralyzed for 1 minute. The target can repeat the saving throw at the end of each of its turns, ending the effect on a success. This property can't be used again until the next dawn.",
        "<strong>Terrify.</strong> While holding the rod, you can use an action to force each creature you can see within 30 feet of you to make a DC 17 Wisdom saving throw. On a failure, a target is frightened of you for 1 minute. A frightened target can repeat the saving throw at the end of each of its turns, ending the effect on itself on a success. This property can't be used again until the next dawn.",
      ],

      [
        "Cette baguette possède une tête à bride et fonctionne comme une masse magique, conférant un bonus de +3 aux jets d'attaque et de dégâts effectués avec. Ses propriétés sont associées à six boutons alignés le long du manche. Elle possède également trois autres propriétés, détaillées ci-dessous.",
        "<strong>Six boutons.</strong> Vous pouvez appuyer sur l'un des six boutons de la canne comme action bonus. L'effet d'un bouton dure jusqu'à ce que vous appuyiez sur un autre bouton ou jusqu'à ce que vous appuyiez à nouveau sur le même bouton, ce qui ramène la canne à sa forme normale.",
        "Si vous appuyez sur le <strong>bouton 1</strong>, le sceptre se transforme en épée adente, tandis qu'une lame ardente jaillit de l'extrémité opposée à la tête à bride de la tige (vous choisissez le type d'épée).",
        "Si vous appuyez sur le <strong>bouton 2</strong>, la tête à bride du sceptre se replie et deux lames en forme de croissant en sortent, transformant la tige en une hache de combat magique qui accorde un bonus de +3 aux jets d'attaque et de dégâts effectués avec elle.",
        "Si vous appuyez sur le <strong>bouton 3</strong>, la tête à bride du sceptre se replie, une pointe de lance jaillit de la pointe de la canne et le manche de la canne s'allonge en un manche de 1,80 m, transformant la canne en une lance magique qui accorde un bonus de +3 aux jets d'attaque et de dégâts effectués avec elle.",
        "Si vous appuyez sur le <strong>bouton 4</strong>, le sceptre se transforme en poteau d'escalade pouvant atteindre 50 pieds de long, selon vos spécifications. Sur des surfaces aussi dures que le granit, un pic à la base et trois crochets au sommet fixent le poteau. Des barres horizontales de 7,5 cm de long se déplient sur les côtés, espacées de 30 cm, formant une échelle. Le poteau peut supporter jusqu'à 1 800 kg. Un poids supplémentaire ou un manque d'ancrage solide font que la perche reprend sa forme normale.",
        "Si vous appuyez sur le <strong>bouton 5</strong>, le sceptre se transforme en bélier portatif et confère à son utilisateur un bonus de +10 aux tests de Force effectués pour franchir les portes, les barricades et autres barrières.",
        "Si vous appuyez sur le <strong>bouton 5</strong>, le sceptre reprend sa forme normale et indique le nord magnétique. (Rien ne se passe si cette fonction de la canne est utilisée dans un endroit dépourvu de nord magnétique.) La canne vous indique également votre profondeur approximative sous terre ou votre hauteur au-dessus.",
        "<strong>Drain de vie.</strong> Lorsque vous touchez une créature au corps à corps avec le sceptre, vous pouvez forcer la cible à effectuer un jet de sauvegarde de Constitution DC 17. En cas d'échec, la cible subit 4d6 dégâts nécrotiques supplémentaires et vous récupérez un nombre de points de vie égal à la moitié de ces dégâts nécrotiques. Cette propriété ne peut plus être utilisée avant l'aube suivante.",
        "<strong>Paralysie.</strong> Lorsque vous touchez une créature au corps à corps avec le sceptre, vous pouvez forcer la cible à effectuer un jet de sauvegarde de Force DC 17. En cas d'échec, la cible est paralysée pendant 1 minute. Elle peut retenter le jet de sauvegarde à la fin de chacun de ses tours, mettant fin à l'effet en cas de réussite. Cette propriété ne peut être réutilisée avant l'aube suivante.",
        "<strong>Terrifier.</strong> En tenant le sceptre, vous pouvez utiliser une action pour forcer chaque créature visible à moins de 30 pieds de vous à effectuer un jet de sauvegarde de Sagesse DC 17. En cas d'échec, la cible est effrayée par vous pendant 1 minute. Une cible effrayée peut retenter son jet de sauvegarde à la fin de chacun de ses tours, mettant fin à l'effet en cas de réussite. Cette propriété ne peut être réutilisée avant l'aube suivante.",
      ],
    ),
    name: EquipmentName.ROD_OF_LORDLY_MIGHT,
    attackBonus: 3,
    damageBonus: 3,
    requireAttunement: { needsAttunement: true },
  },
  {
    ...base(
      Rarity.LEGENDARY,
      [
        "The rod has 5 charges. While you hold it, you can use an action to cast one of the following spells from it: Heal (expends 1 charge) or Resurrection (expends 5 charges).",
        "The rod regains 1 expended charge daily at dawn. If the rod is reduced to 0 charges, roll a d20. On a 1, the rod disappears in a burst of radiance.",
      ],
      [
        "Le sceptre possède 5 charges. Tant que vous le tenez, vous pouvez utiliser une action pour lancer l'un des sorts suivants: Guérison (dépense 1 charge) ou Résurrection (dépense 5 charges).",
        "Le sceptre récupère 1 charge dépensée chaque jour à l'aube. Si le bâton est réduit à 0 charge, lancez un d20. Sur un 1, le sceptre disparaît dans un éclat radieux.",
      ],
    ),
    name: EquipmentName.ROD_OF_RESURRECTION,
    uses: { amount: 5, recharge: SlotRecharge.DAY, rechargeAmount: 1 },
    spells: [
      { name: SpellName.HEAL, cost: 1 },
      { name: SpellName.RESURRECTION, cost: 5 },
    ],
    requireAttunement: {
      needsAttunement: true,
      condition: (character) =>
        meetsClassAtunementCondition(character, [
          ClassName.CLERIC,
          ClassName.DRUID,
          ClassName.PALADIN,
        ]),
      en: "(requires attunement by a cleric, druid, or paladin)",
      fr: "(harmonisation requise avec un clerc, un druide ou un paladin)",
    },
  },
  {
    ...base(
      Rarity.RARE,
      [
        "You can use an action to present the rod and command obedience from each creature of your choice that you can see within 120 feet of you. Each target must succeed on a DC 15 Wisdom saving throw or be charmed by you for 8 hours. While charmed in this way, the creature regards you as its trusted leader. If harmed by you or your companions, or commanded to do something contrary to its nature, a target ceases to be charmed in this way. The rod can't be used again until the next dawn.",
      ],
      [
        "Vous pouvez utiliser une action pour présenter le sceptre et ordonner l'obéissance à chaque créature de votre choix visible dans un rayon de 120 pieds. Chaque cible doit réussir un jet de sauvegarde de Sagesse DC 15 ou être charmée par vous pendant 8 heures. Tant qu'elle est charmée de cette manière, la créature vous considère comme son chef de confiance. Si vous ou vos compagnons lui infligez des blessures, ou si elle reçoit l'ordre d'agir contre sa nature, elle cesse d'être charmée de cette manière. Le sceptre ne peut plus être utilisé avant l'aube suivante.",
      ],
    ),
    name: EquipmentName.ROD_OF_RULERSHIP,
    requireAttunement: {
      needsAttunement: true,
    },
  },
  {
    ...base(
      Rarity.VERY_RARE,
      [
        "While holding this rod, you can use an action to activate it. The rod then instantly transports you and up to 199 other willing creatures you can see to a paradise that exists in an extraplanar space. You choose the form that the paradise takes. It could be a tranquil garden, lovely glade, cheery tavern, immense palace, tropical island, fantastic carnival, or whatever else you can imagine. Regardless of its nature, the paradise contains enough water and food to sustain its visitors. Everything else that can be interacted with inside the extraplanar space can exist only there. For example, a flower picked from a garden in the paradise disappears if it is taken outside the extraplanar space.",
        "For each hour spent in the paradise, a visitor regains hit points as if it had spent 1 Hit Die. Also, creatures don't age while in the paradise, although time passes normally. Visitors can remain in the paradise for up to 200 days divided by the number of creatures present (round down).",
        "When the time runs out or you use an action to end it, all visitors reappear in the location they occupied when you activated the rod, or an unoccupied space nearest that location. The rod can't be used again until ten days have passed.",
      ],
      [
        "En tenant ce sceptre, vous pouvez l'activer comme action. Elle vous transporte instantanément, ainsi que jusqu'à 199 autres créatures consentantes, vers un paradis situé dans un espace extraplanaire. Vous choisissez la forme de ce paradis: un jardin paisible, une charmante clairière, une taverne animée, un immense palais, une île tropicale, un carnaval fantastique, ou tout ce que vous pouvez imaginer. Quelle que soit sa nature, le paradis contient suffisamment d'eau et de nourriture pour subvenir aux besoins de ses visiteurs. Tout ce qui peut être interagi dans l'espace extraplanaire ne peut exister que là. Par exemple, une fleur cueillie dans un jardin du paradis disparaît si elle est emportée hors de l'espace extraplanaire.",
        "Pour chaque heure passée au paradis, un visiteur regagne des points de vie comme s'il avait dépensé 1 dé de vie. De plus, les créatures ne vieillissent pas au paradis, bien que le temps s'écoule normalement. Les visiteurs peuvent y rester jusqu'à 200 jours, divisés par le nombre de créatures présentes (arrondi à l'inférieur).",
        "Lorsque le temps est écoulé ou que vous utilisez une action pour y mettre fin, tous les visiteurs réapparaissent à l'emplacement qu'ils occupaient lorsque vous avez activé le bâton, ou sur un emplacement inoccupé le plus proche. Le bâton ne peut être réutilisé qu'après dix jours.",
      ],
    ),
    name: EquipmentName.ROD_OF_SECURITY,
    requireAttunement: {
      needsAttunement: false,
    },
  },
  ...[
    { rarity: Rarity.UNCOMMON, attackBonus: 1, damageBonus: 1 },
    { rarity: Rarity.RARE, attackBonus: 2, damageBonus: 2 },
    { rarity: Rarity.VERY_RARE, attackBonus: 3, damageBonus: 3 },
  ].map((buff) => ({
    ...base(
      buff.rarity,
      [
        `While holding this rod, you gain a bonus to spell attack rolls and to the saving throw DCs of your warlock spells. The bonus is +${buff.attackBonus} for this rod.`,
        "In addition, you can regain one warlock spell slot as an action while holding the rod. You can't use this property again until you finish a long rest.",
      ],
      [
        `Lorsque vous tenez ce sceptre, vous bénéficiez d'un bonus aux jets d'attaque des sorts et aux DC des jets de sauvegarde de vos sorts de sorcier. Ce bonus est de +${buff.attackBonus} pour ce sceptre.`,
        "De plus, vous pouvez regagner un emplacement de sort de sorcier comme action lorsque vous tenez le sceptre. Vous ne pouvez pas réutiliser cette propriété avant d'avoir terminé un long repos.",
      ],
    ),
    name: EquipmentName.ROD_OF_THE_PACT_KEEPER,
    attackBonus: buff.attackBonus,
    damageBonus: buff.damageBonus,
    requireAttunement: {
      needsAttunement: true,
      condition: (character: Character) =>
        meetsClassAtunementCondition(character, [ClassName.WARLOCK]),
      en: "(requires attunement by a warlock)",
      fr: "(harmonisation requise avec un démoniste)",
    },
  })),
  {
    ...base(
      Rarity.VERY_RARE,
      [
        "Made by the drow, this rod is a magic weapon that end in three rubbery tentacles. While holding the rod, you can use an action to direct each tentacle to attack a creature you can see within 15 feet of you. Each tentacle makes a melee attack roll with a +9 bonus. On a hit, the tentacle deals 1d6 bludgeoning damage. If you hit a target with all three tentacles, it must make a DC 15 Constitution saving throw. On a failure, the creature's speed is halved, it has disadvantage on Dexterity saving throws, and it can't use reactions for 1 minute. Moreover, on each of its turns, it can take either an action or a bonus action, but not both. At the end of each of its turns, it can repeat the saving throw, ending the effect on itself on a success.",
      ],
      [
        "Fabriquée par les drows, ce sceptre est une arme magique terminée par trois tentacules caoutchouteux. En la tenant, vous pouvez utiliser une action pour diriger chaque tentacule afin qu'il attaque une créature visible à moins de 15 pieds de vous. Chaque tentacule effectue un jet d'attaque au corps à corps avec un bonus de +9. En cas de succès, la tentacule inflige 1d6 dégâts contondants. Si vous touchez une cible avec ses trois tentacules, elle doit effectuer un jet de sauvegarde de Constitution DC 15. En cas d'échec, la vitesse de la créature est divisée par deux, elle subit un désavantage aux jets de sauvegarde de Dextérité et ne peut utiliser aucune réaction pendant 1 minute. De plus, à chacun de ses tours, elle peut effectuer une action ou une action bonus, mais pas les deux. À la fin de chacun de ses tours, elle peut refaire son jet de sauvegarde, mettant fin à l'effet sur elle-même en cas de réussite.",
      ],
    ),
    name: EquipmentName.TENTACLE_ROD,
    requireAttunement: {
      needsAttunement: true,
    },
    attackBonus: 9,
  },
];
