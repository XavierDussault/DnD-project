import { EquipmentType } from '~dtos/enums/equipment/equipment-type';
import { Rarity } from '~dtos/enums/equipment/rarity';
import { Source } from '~dtos/enums/source';
import Equipment from '../../../equipment';
import { EquipmentName } from '~dtos/enums/equipment/equipment-name';
import { rechargeChargesBasedOnDiceRoll } from '../../../equipment-utils';
import { SlotRecharge } from '~dtos/enums/slot-recharge';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { Character } from 'src/character/domain/character';
import { createDescriptionTable } from '~dtos/utils/descriptionsUtils';

const base = (
  descriptionEn: string[],
  descriptionFr: string[],
  needsAttunement = false,
  attunement?: {
    condition?: (character: Character) => boolean;
    en?: string;
    fr?: string;
  },
) => ({
  rarity: Rarity.LEGENDARY,
  weight: 0,
  equipmentType: EquipmentType.WONDROUS_ITEM,
  isContainer: false,
  isMagical: true,
  requireAttunement: {
    needsAttunement,
    ...attunement,
  },
  damageResistance: [],
  damageImmunity: [],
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

export const LEGENDARY_ITEMS: Equipment[] = [
  {
    ...base([], []),
    name: EquipmentName.APPARATUS_OF_KWALISH,
    descriptionEn: {
      paragraphs: [
        {
          content: [
            'This item first appears to be a Large sealed iron barrel weighing 500 pounds. The barrel has a hidden catch, which can be found with a successful DC 20 Intelligence (Investigation) check. Releasing the catch unlocks a hatch at one end of the barrel, allowing two Medium or smaller creatures to crawl inside. Ten levers are set in a row at the far end, each in a neutral position, able to move either up or down. When certain levers are used, the apparatus transforms to resemble a giant lobster. The apparatus of the Crab is a Large object with the following statistics:',
            "<strong>Armor Class:</strong> 20<br/><strong>Hit Points:</strong> 200<br/><strong>Speed:</strong> 30 ft., swim 30 ft. (or 0 ft. for both if the legs and tail aren't extended)<br/><strong>Damage Immunities:</strong> Poison, Psychic",
            "To be used as a vehicle, the apparatus requires one pilot. While the apparatus's hatch is closed, the compartment is airtight and watertight. The compartment holds enough air for 10 hours of breathing, divided by the number of breathing creatures inside.",
            'The apparatus floats on water. It can also go underwater to a depth of 900 feet. Below that, the vehicle takes 2d6 bludgeoning damage per minute from pressure.',
            "A creature in the compartment can use an action to move as many as two of the apparatus's levers up or down. After each use, a lever goes back to its neutral position. Each lever, from left to right, functions as shown in the Apparatus of Kwalish Levers table.",
          ],
        },
        {
          title: 'Apparatus of the Crab Levers',
          content: [
            createDescriptionTable(
              ['Lever', 'Up', 'Down'],
              [
                [
                  1,
                  'Legs and tail extend, allowing the apparatus to walk and swim.',
                  "Legs and tail retract, reducing the apparatus's speed to 0 and making it unable to benefit from bonuses to speed.",
                ],
                [
                  2,
                  'Forward window shutter opens.',
                  'Forward window shutter closes.',
                ],
                [
                  3,
                  'Side window shutters open (two per side).',
                  'Side window shutters close (two per side).',
                ],
                [
                  4,
                  'Two claws extend from the front sides of the apparatus.',
                  'The claws retract.',
                ],
                [
                  5,
                  'Each extended claw makes the following melee weapon attack: +8 to hit, reach 5 ft., one target. Hit: 7 (2d6) bludgeoning damage.',
                  'Each extended claw makes the following melee weapon attack: +8 to hit, reach 5 ft., one target. Hit: The target is grappled (escape DC 15).',
                ],
                [
                  6,
                  'The apparatus walks or swims forward.',
                  'The apparatus walks or swims backward.',
                ],
                [
                  7,
                  'The apparatus turns 90 degrees left.',
                  'The apparatus turns 90 degrees right.',
                ],
                [
                  8,
                  'Eyelike fixtures emit bright light in a 30-foot radius and dim light for an additional 30 feet.',
                  'The light turns off.',
                ],
                [
                  9,
                  'The apparatus sinks as much as 20 feet in liquid.',
                  'The apparatus rises up to 20 feet in liquid.',
                ],
                [
                  10,
                  'The rear hatch unseals and opens.',
                  'The rear hatch closes and seals.',
                ],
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
            "A première vue, cet objet ressemble à un baril scellé en fer deGrande taille d’un poids de 250 kilos. Un loquet est caché sur le baril et se détecte avec un test d’intelligence (Investigation) DC 20. Une fois actionné, le loquet déverrouille une écoutille sur l’une des extrémités du baril qui ouvre sur un espace suffisant pour contenir deux créatures de taille Moyenne ou plus petite. Dix leviers sont disposés en ligne au fond du baril. Chaque levier est en position neutre et peut être levé ou baissé. Quand certains leviers sont utilisés, le submersible se transforme pour prendre la forme d'un homard géant. Le submersible de Kwalish est un objet de Grande taille doté du profil suivant :",
            "<strong>Classe d'armure:</strong> 20<br/><strong>Points de vie:</strong> 200<br/><strong>Vitesse:</strong> 30 pieds, nage 30 pieds. (ou 0 pieds pour les deux si les pattes et la queue ne sont pas déployées)<br/><strong>Immunités contre les dégats:</strong> Poison, Psychiques",
            "Pour être utilisé comme véhicule, l'appareil nécessite un pilote. Lorsque l'écoutille de l'appareil est fermée, le compartiment est étanche à l'air et à l'eau. Le compartiment contient suffisamment d'air pour 10 heures de respiration, divisé par le nombre d'êtres vivants à l'intérieur.",
            "Le submersible flotte sur l'eau. Il peut également aller sous l'eau jusqu'à une profondeur de 900 pieds. En dessous de cette profondeur, le véhicule subit 2d6 dégâts contondants par minute dus à la pression.",
            'Une créature dans le compartiment peut utiliser une action pour lever ou baisser autant de leviers que voulu. Un levier reprend sa position neutre après chaque utilisation. Chaque levier, de la gauche à la droite, fonctionne comme indiqué dans la table Leviers du submersible de Kwalish.',
          ],
        },
        {
          title: 'Apparatus of Kwalish Levers',
          content: [
            createDescriptionTable(
              ['Levier', 'Levé', 'Baisssé'],
              [
                [
                  1,
                  'Pattes et queue déployées, ce qui permet au submersible de marcher et nager.',
                  'Pattes et queue rétractées, ce qui réduit la vitesse du submersible à 0 et ne lui permet plus de bénéficier de bonus augmentant la vitesse.',
                ],
                [
                  2,
                  "Le volet de la vitre de devant s'ouvre.",
                  'Le volet de la vitre de devant se ferme',
                ],
                [
                  3,
                  'Ouverture des volets latéraux (deux de chaque côté).',
                  'Fermeture des volets latéraux (deux de chaque côté).',
                ],
                [
                  4,
                  'Deux pinces se déploient depuis les côtés avant du submersible.',
                  'Les deux pinces se rétractet',
                ],
                [
                  5,
                  "Chaque pince déployée effectue l’attaque d'arme de corps à corps suivante : +8 à l’attaque, allonge 5 pieds, une cible. Touché: 7 (2d6) dégâts contondants.",
                  "Chaque pince déployée effectue l’attaque d'arme de corps à corps suivante : +8 à l’attaque, allonge 5 pieds, une cible. Touché: la cible est empoignée (évasion DC 15).",
                ],
                [
                  6,
                  "Le submersible marche ou nage vers l'avant.",
                  "Le submersible marche ou nage vers l'arrière.",
                ],
                [
                  7,
                  'Le submersible tourne de 90 degrés vers la gauche.',
                  'Le submersible tourne de 90 degrés vers la droite.',
                ],
                [
                  8,
                  "Des appareils en forme d'yeux diffusent de la lumière vive sur un rayon de 30 pieds et faible sur un rayon de 9 mètres au-delà.",
                  'La lumière s’éteint.',
                ],
                [
                  9,
                  'Le submersible plonge sur 20 pieds dans un liquide.',
                  'Le submersible remonte sur 20 pieds dans un liquide.',
                ],
                [
                  10,
                  "L'écoutille arrière se déverrouille et s'ouvre.",
                  "L'écoutille arrière se serve et se vérouille.",
                ],
              ],
            ),
          ],
        },
      ],
    },
  },
  {
    ...base(
      [
        'While wearing this cloak, you can pull its hood over your head to cause yourself to become invisible. While you are invisible, anything you are carrying or wearing is invisible with you. You become visible when you cease wearing the hood. Pulling the hood up or down requires an action.',
        "Deduct the time you are invisible, in increments of 1 minute, from the cloak's maximum duration of 2 hours. After 2 hours of use, the cloak ceases to function. For every uninterrupted period of 12 hours the cloak goes unused, it regains 1 hour of duration. ",
      ],
      [
        'Lorsque vous portez cette cape, vous pouvez rabattre sa capuche sur votre tête pour devenir invisible. Pendant votre invisibilité, tout ce que vous portez ou transportez est également invisible. Vous redevenez visible lorsque vous retirez la capuche. Relever ou abaisser la capuche nécessite une action.',
        "Déduisez la durée de votre invisibilité, par tranches d'une minute, de la durée maximale de 2 heures de la cape. Après 2 heures d'utilisation, la cape cesse de fonctionner. Pour chaque période de 12 heures sans utilisation, sa durée se régénère d'une heure.",
      ],
      true,
    ),
    name: EquipmentName.CLOAK_OF_INVISIBILITY,
  },
  {
    ...base(
      [
        'While touching this crystal orb, you can cast Scrying (save DC 17) with it. In addition, you can cast Detect Thoughts (save DC 17) targeting creatures you can see within 30 feet of the spell’s sensor. You don’t need to concentrate on this Detect Thoughts spell to maintain it during its duration, but it ends if the Scrying spell ends.',
      ],
      [
        "En touchant cet orbe de cristal, vous pouvez lancer le sort Scrutation (jet de sauvegarde DC 17). De plus, vous pouvez lancer le sort Détection de la pensée (jet de sauvegarde DC 17) en ciblant les créatures visibles à moins de 30 pieds du capteur du sort. Vous n'avez pas besoin de vous concentrer sur ce sort Détection de la pensée pour le maintenir actif, mais il prend fin si le sort Scrutation prend fin.",
      ],
    ),
    name: EquipmentName.CRYSTAL_BALL_OF_MIND_READING,
    spells: [
      { name: SpellName.SCRYING, cost: 0 },
      { name: SpellName.DETECT_THOUGHTS, cost: 0 },
    ],
  },
  {
    ...base(
      [
        'While touching this crystal orb, you can cast Scrying (save DC 17) with it. In addition, you can communicate telepathically with creatures you can see within 30 feet of the spell’s sensor. You can also cast Suggestion (save DC 17) through the sensor on one of those creatures. You don’t need to concentrate on this Suggestion to maintain it during its duration, but it ends if Scrying ends. You can’t cast Suggestion in this way again until the next dawn.',
      ],
      [
        "En touchant cet orbe de cristal, vous pouvez lancer le sort Scrutation (jet de sauvegarde DC 17). De plus, vous pouvez communiquer télépathiquement avec les créatures visibles à moins de 30 pieds du capteur du sort. Vous pouvez également lancer le sort Suggestion (jet de sauvegarde DC 17) à travers ce capteur sur l'une de ces créatures. Vous n'avez pas besoin de vous concentrer sur Suggestion pour la maintenir, mais elle prend fin si Scrutation se termine. Vous ne pouvez pas relancer Suggestion de cette manière avant l'aube suivante.",
      ],
    ),
    name: EquipmentName.CRYSTAL_BALL_OF_TELEPATHY,
    uses: { amount: 1, recharge: SlotRecharge.DAY, rechargeAmount: 'all' },
    spells: [
      { name: SpellName.SCRYING, cost: 0 },
      { name: SpellName.SUGGESTION, cost: 1 },
    ],
  },
  {
    ...base(
      [
        'While touching this crystal orb, you can cast Scrying (save DC 17) with it. In addition, you have Truesight with a range of 120 feet centered on the spell’s sensor.',
      ],
      [
        'En touchant cet orbe de cristal, vous pouvez lancer le sort Divination (jet de sauvegarde DC 17). De plus, vous disposez de Truesight avec une portée de 120 pieds centrée sur le capteur du sort.',
      ],
    ),
    name: EquipmentName.CRYSTAL_BALL_OF_TRUE_SEEING,
    spells: [{ name: SpellName.SCRYING, cost: 0 }],
  },
  {
    ...base(
      [
        'This cube is 3 inches across and radiates palpable magical energy. The six sides of the cube are each keyed to a different plane of existence, one of which is the Material Plane. The other sides are linked to planes determined by the GM.',
        'You can use an action to press one side of the cube to cast the gate spell with it, opening a portal to the plane keyed to that side. Alternatively, if you use an action to press one side twice, you can cast the plane shift spell (save DC 17) with the cube and transport the targets to the plane keyed to that side.',
        'The cube has 3 charges. Each use of the cube expends 1 charge. The cube regains 1d3 expended charges daily at dawn.',
      ],
      [
        "Ce cube mesure 3 pouces de diamètre et dégage une énergie magique palpable. Chacune de ses six faces est liée à un plan d'existence différent, dont le Plan Matériel. Les autres faces sont associées à des plans déterminés par le Maître du Jeu.",
        'Vous pouvez utiliser une action pour appuyer sur une face du cube afin de lancer le sort de portail, ouvrant ainsi un passage vers le plan associé à cette face. Alternativement, si vous utilisez une action pour appuyer deux fois sur une même face, vous pouvez lancer le sort de déplacement planaire (jet de sauvegarde DC 17) avec le cube et transporter les cibles vers le plan associé à cette face.',
        "Le cube possède 3 charges. Chaque utilisation du cube consomme 1 charge. Le cube récupère 1d3 charges dépensées chaque jour à l'aube.",
      ],
    ),
    name: EquipmentName.CUBIC_GATE,
    spells: [
      { name: SpellName.GATE, cost: 1 },
      { name: SpellName.PLANE_SHIFT, cost: 1 },
    ],
    uses: {
      amount: 3,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(3),
    },
  },
  {
    ...base(
      [
        'This box contains a set of parchment cards. A full deck has 34 cards. A deck found as treasure is usually missing 1d20 - 1 cards.',
        'The magic of the deck functions only if cards are drawn at random (you can use an altered deck of playing cards to simulate the deck). You can use an action to draw a card at random from the deck and throw it to the ground at a point within 30 feet of you.',
        'An illusion of one or more creatures forms over the thrown card and remains until dispelled. An illusory creature appears real, of the appropriate size, and behaves as if it were a real creature except that it can do no harm. While you are within 120 feet of the illusory creature and can see it, you can use an action to move it magically anywhere within 30 feet of its card. Any physical interaction with the illusory creature reveals it to be an illusion, because objects pass through it. Someone who uses an action to visually inspect the creature identifies it as illusory with a successful DC 15 Intelligence (Investigation) check. The creature then appears translucent.',
        "The illusion lasts until its card is moved or the illusion is dispelled. When the illusion ends, the image on its card disappears, and that card can't be used again.",
        createDescriptionTable(
          ['Playing Card', 'Illusion'],
          [
            ['Ace of diamonds', 'Vizier*'],
            ['King of diamonds', 'Sun'],
            ['Queen of diamonds', 'Moon'],
            ['Jack of diamonds', 'Star'],
            ['Two of diamonds', 'Comet*'],
            ['Ace of hearts', 'The fates*'],
            ['King of hearts', 'Throne'],
            ['Queen of hearts', 'Key'],
            ['Jack of hearts', 'Knight'],
            ['Two of hearts', 'Gem*'],
            ['Ace of clubs', 'Talons*'],
            ['King of clubs', 'The Void'],
            ['Queen of clubs', 'Flame'],
            ['Jack of clubs', 'Skull'],
            ['Two of clubs', 'Idiot*'],
            ['Ace of spades', 'Donjon*'],
            ['King of spades', 'Ruin'],
            ['Queen of spades', 'Euryale'],
            ['Jack of spades', 'Rogue'],
            ['Two of spades', 'Balance*'],
            ['Jokers (with TM)', 'Fool*'],
            ['Jokers (without TM)', 'Jester'],
          ],
        ),
        '* Found only in a deck with twenty-two cards',
        'Balance. Your mind suffers a wrenching alteration, causing your alignment to change. Lawful becomes chaotic, good becomes evil, and vice versa. If you are true neutral or unaligned, this card has no effect on you.',
        'Comet. If you single-handedly defeat the next hostile monster or group of monsters you encounter, you gain experience points enough to gain one level. Otherwise, this card has no effect.',
        "Donjon. You disappear and become entombed in a state of suspended animation in an extradimensional sphere. Everything you were wearing and carrying stays behind in the space you occupied when you disappeared. You remain imprisoned until you are found and removed from the sphere. You can't be located by any divination magic, but a wish spell can reveal the location of your prison. You draw no more cards.",
        "Euryale. The card's medusa-like visage curses you. You take a −2 penalty on saving throws while cursed in this way. Only a god or the magic of The Fates card can end this curse.",
        "The Fates. Reality's fabric unravels and spins anew, allowing you to avoid or erase one event as if it never happened. You can use the card's magic as soon as you draw the card or at any other time before you die.",
        'Flames. A powerful devil becomes your enemy. The devil seeks your ruin and plagues your life, savoring your suffering before attempting to slay you. This enmity lasts until either you or the devil dies.',
        'Gem. Twenty-five pieces of jewelry worth 2,000 gp each or fifty gems worth 1,000 gp each appear at your feet.',
        'Idiot. Permanently reduce your Intelligence by 1d4 + 1 (to a minimum score of 1). You can draw one additional card beyond your declared draws.',
        'Jester. You gain 10,000 XP, or you can draw two additional cards beyond your declared draws.',
        'Key. A rare or rarer magic weapon with which you are proficient appears in your hands. The DM chooses the weapon.',
        'Knight. You gain the service of a 4th-level fighter who appears in a space you choose within 30 feet of you. The fighter is of the same race as you and serves you loyally until death, believing the fates have drawn him or her to you. You control this character.',
        'Moon. You are granted the ability to cast the wish spell 1d3 times.',
        "Rogue. A nonplayer character of the GM's choice becomes hostile toward you. The identity of your new enemy isn't known until the NPC or someone else reveals it. Nothing less than a wish spell or divine intervention can end the NPC's hostility toward you.",
        'Ruin. All forms of wealth that you carry or own, other than magic items, are lost to you. Portable property vanishes. Businesses, buildings, and land you own are lost in a way that alters reality the least. Any documentation that proves you should own something lost to this card also disappears.',
        "Skull. You summon an avatar of death--a ghostly humanoid skeleton clad in a tattered black robe and carrying a spectral scythe. It appears in a space of the DM's choice within 10 feet of you and attacks you, warning all others that you must win the battle alone. The avatar fights until you die or it drops to 0 hit points, whereupon it disappears. If anyone tries to help you, the helper summons its own avatar of death. A creature slain by an avatar of death can't be restored to life.",
        "Star. Increase one of your ability scores by 2. The score can exceed 20 but can't exceed 24.",
        'Sun. You gain 50,000 XP, and a wondrous item (which the DM determines randomly) appears in your hands.',
        "Talons. Every magic item you wear or carry disintegrates. Artifacts in your possession aren't destroyed but do vanish.",
        'Throne. You gain proficiency in the Persuasion skill, and you double your proficiency bonus on checks made with that skill. In addition, you gain rightful ownership of a small keep somewhere in the world. However, the keep is currently in the hands of monsters, which you must clear out before you can claim the keep as yours.',
        'Vizier. At any time you choose within one year of drawing this card, you can ask a question in meditation and mentally receive a truthful answer to that question. Besides information, the answer helps you solve a puzzling problem or other dilemma. In other words, the knowledge comes with wisdom on how to apply it.',
        "The Void. This black card spells disaster. Your soul is drawn from your body and contained in an object in a place of the GM's choice. One or more powerful beings guard the place. While your soul is trapped in this way, your body is incapacitated. A wish spell can't restore your soul, but the spell reveals the location of the object that holds it. You draw no more cards.",
      ],
      [
        'Cette boîte contient un jeu de cartes en parchemin. Un jeu complet compte 34 cartes. Un jeu trouvé en guise de trésor est généralement incomplet (il manque généralement 1d20 - 1 cartes).',
        "La magie du jeu n'opère que si les cartes sont tirées au hasard (vous pouvez utiliser un jeu de cartes modifié pour simuler le tirage). Vous pouvez utiliser une action pour tirer une carte au hasard et la jeter au sol à un point situé à moins de 30 pieds de vous.",
        "Une illusion d'une ou plusieurs créatures se forme au-dessus de la carte lancée et persiste jusqu'à sa dissipation. La créature illusoire paraît réelle, de la taille appropriée, et se comporte comme telle, à l'exception de son incapacité à nuire. Tant que vous vous trouvez à moins de 120 pieds de la créature illusoire et que vous pouvez la voir, vous pouvez utiliser une action pour la déplacer magiquement n'importe où à moins de 30 pieds de sa carte. Toute interaction physique avec la créature illusoire révèle qu'il s'agit d'une illusion, car les objets la traversent. Une personne qui utilise une action pour examiner visuellement la créature l'identifie comme illusoire en réussissant un jet d'Intelligence (Investigation) DC 15. La créature apparaît alors translucide.",
        "L'illusion persiste jusqu'à ce que la carte soit déplacée ou qu'elle soit dissipée. Une fois l'illusion terminée, l'image sur la carte disparaît et cette dernière ne peut plus être utilisée.",
        createDescriptionTable(
          ['Carte `jouer', 'Illusion'],
          [
            ['As de carreau', 'Le Vizir*'],
            ['Roi de carreau', 'Le Soleil'],
            ['Dame de carreau', 'La Lune'],
            ['Valet de carreau', 'L’Étoile'],
            ['Deux de carreau', 'La Comète*'],
            ['As de coeur', 'Les Parques*'],
            ['Roi de coeur', 'Le Trône'],
            ['Dame de coeur', 'La Clé'],
            ['Valet de coeur', 'Le Chevalier'],
            ['Deux de trèfle', 'La Gemme*'],
            ['As de trèfle', 'Les Serres*'],
            ['Roi de trèfle', 'Le Vide'],
            ['Dame de trèfle', 'Les Flammes'],
            ['Valet de trèfle', 'Le Crâne'],
            ['Deux de trèfle', 'L’Idiot*'],
            ['As de pique', 'Le Donjon*'],
            ['Roi de pique', 'La Ruine'],
            ['Dame de pique', 'Euryale'],
            ['Valet de pique', 'Le Bandit'],
            ['Deux de pique', 'La Balance*'],
            ['Jokers noir', 'Le Fou*'],
            ['Jokers rouge', 'Le Boufon'],
          ],
        ),
        '* Trouvé uniquement dans un jeu de vingt-deux cartes',
        "La Balance. Votre esprit subit une transformation radicale, modifiant votre alignement. Loyal devient chaotique, le bien devient mal, et inversement. Si vous êtes neutre ou sans alignement, cette carte n'a aucun effet sur vous.",
        "La Comète. Si vous parvenez à vaincre seul le prochain monstre ou groupe de monstres hostiles que vous rencontrez, vous gagnez suffisamment de points d'expérience pour passer au niveau supérieur. Sinon, cette carte est sans effet.",
        "Le Donjon. Vous disparaissez et vous retrouvez prisonnier d'un état d'animation suspendue dans une sphère extradimensionnelle. Tout ce que vous portiez et transportiez reste sur place, à l'endroit même où vous vous trouviez au moment de votre disparition. Vous demeurez emprisonné jusqu'à ce que l'on vous retrouve et que l'on vous libère de la sphère. Aucune magie divinatoire ne peut vous localiser, mais un sort de souhait peut révéler l'emplacement de votre prison. Vous ne tirez plus de cartes.",
        "Euryale. Le visage de Méduse qui orne cette carte vous maudit. Vous subissez un malus de -2 aux jets de sauvegarde tant que vous êtes sous l'effet de cette malédiction. Seul un dieu ou la magie de la carte Les Moires peut lever ce sort.",
        "Les Parques. La trame de la réalité se défait et se renouvelle, vous permettant d'éviter ou d'effacer un événement comme s'il n'avait jamais eu lieu. Vous pouvez utiliser la magie de cette carte dès que vous la piochez ou à tout autre moment avant votre mort.",
        "Les Flammes. Un puissant démon devient votre ennemi. Il cherche à vous ruiner et à tourmenter votre vie, savourant votre souffrance avant de tenter de vous anéantir. Cette inimitié perdure jusqu'à la mort de l'un ou de l'autre.",
        "La Gemme. Vingt-cinq bijoux d'une valeur de 2000 PO chacun ou cinquante gemmes d'une valeur de 1000PO chacune apparaissent à vos pieds.",
        "L'Idiot. Réduisez définitivement votre Intelligence de 1d4 + 1 (jusqu'à un score minimum de 1). Vous pouvez piocher une carte supplémentaire en plus de celles que vous avez déclarées.",
        'La Bouffon. Vous gagnez 10000 XP, ou vous pouvez piocher deux cartes supplémentaires en plus de celles que vous avez déclarées.',
        "La Clé. Une arme magique rare ou très rare que vous maîtrisez apparaît entre vos mains. Le maître du jeu choisit l'arme.",
        "Le Chevalier. Vous obtenez les services d'un guerrier de niveau 4 qui apparaît dans un espace de votre choix, à moins de 30 pieds de vous. Ce guerrier est de la même race que vous et vous sert fidèlement jusqu'à sa mort, convaincu que le destin l'a conduit vers vous. Vous contrôlez ce personnage.",
        'La Lune. Vous obtenez la capacité de lancer le sort de souhait 1d3 fois.',
        "Le Bandit. Un personnage non-joueur choisi par le MJ devient hostile envers vous. L'identité de votre nouvel ennemi reste un mystère jusqu'à ce que le PNJ ou un autre personnage la révèle. Seul un sort de souhait ou une intervention divine peut mettre fin à son hostilité.",
        "La Ruine. Tous les biens que vous possédez ou transportez, à l'exception des objets magiques, vous sont perdus. Vos biens mobiliers disparaissent. Vos entreprises, bâtiments et terrains sont perdus de la manière la moins altérante possible la réalité. Tout document attestant de votre propriété sur un bien perdu à cause de cette carte disparaît également.",
        "Le Crâne. Vous invoquez un avatar de la mort: un squelette humanoïde fantomatique vêtu d'une robe noire en lambeaux et brandissant une faux spectrale. Il apparaît dans un espace choisi par le MJ, à moins de 10 pieds de vous, et vous attaque, avertissant les autres que vous devez remporter le combat seul. L'avatar combat jusqu'à votre mort ou jusqu'à ce que ses points de vie tombent à 0, après quoi il disparaît. Si quelqu'un tente de vous aider, ce dernier invoque son propre avatar de la mort. Une créature tuée par un avatar de la mort ne peut être ramenée à la vie.",
        "L'Étoile. Augmentez l'une de vos caractéristiques de 2. La valeur peut dépasser 20 mais ne peut pas dépasser 24.",
        'Le Soleil. Vous gagnez 50000 XP et un objet merveilleux (déterminé aléatoirement par le MJ) apparaît entre vos mains.',
        'Les Serres. Tout objet magique que vous portez ou transportez se désintègre. Les artefacts en votre possession ne sont pas détruits, mais disparaissent.',
        "Le Trône. Vous gagnez la maîtrise de la compétence Persuasion et doublez votre bonus de maîtrise aux tests effectués avec cette compétence. De plus, vous obtenez la propriété légitime d'un petit donjon quelque part dans le monde. Cependant, le donjon est actuellement aux mains de monstres que vous devez éliminer avant de pouvoir en prendre possession.",
        "Le Vizir. Dans l'année qui suit le tirage de cette carte, vous pouvez, à tout moment de votre choix, poser une question en méditation et recevoir mentalement une réponse sincère. Outre l'information, cette réponse vous aide à résoudre un problème complexe ou un dilemme. Autrement dit, le savoir s'accompagne de la sagesse nécessaire pour l'appliquer.",
        "Le Vide. Cette carte noire annonce un désastre. Votre âme est extraite de votre corps et emprisonnée dans un objet, à un endroit choisi par le MJ. Un ou plusieurs êtres puissants gardent ce lieu. Tant que votre âme est ainsi captive, votre corps est hors d'état de nuire. Un sort de souhait ne peut pas la ramener à la vie, mais il révèle l'emplacement de l'objet qui la contient. Vous ne piochez plus de cartes.",
      ],
    ),
    name: EquipmentName.DECK_OF_MANY_THINGS,
  },
];
