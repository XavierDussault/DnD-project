import { Scroll } from "~dtos/constants/equipment/equipment";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";

const spellScrollDescriptionEn = (spellScroll: SpellScrollInfos) => [
  "A spell scroll bears the words of a single spell, written in a mystical cipher. If the spell is on your class’s spell list, you can read the scroll and cast its spell without providing any material components. Otherwise, the scroll is unintelligible. Casting the spell by reading the scroll requires the spell’s normal casting time. Once the spell is cast, the words on the scroll fade, and it crumbles to dust. If the casting is interrupted, the scroll is not lost.",
  "If the spell is on your class’s spell list but of a higher level than you can normally cast, you must make an ability check using your spellcasting ability to determine whether you cast it successfully. The DC equals 11. On a failed check, the spell disappears from the scroll with no other effect.",
  `This scroll contains a 1st level spell. The spell's saving throw DC is ${spellScroll.saveDc} and attack bonus is +${spellScroll.attackBonus}.`,
  "A wizard spell on a spell scroll can be copied just as spells in spellbooks can be copied. When a spell is copied from a spell scroll, the copier must succeed on an Intelligence (Arcana) check with a DC equal to 11. If the check succeeds, the spell is successfully copied. Whether the check succeeds or fails, the spell scroll is destroyed.",
];

const spellScrollDescriptionFr = (spellScroll: SpellScrollInfos) => [
  "Un parchemin de sort contient les mots d'un sort unique, écrits en un code mystique. Si le sort figure sur la liste de sorts de votre classe, vous pouvez le lire et le lancer sans fournir de composants matériels. Sinon, le parchemin est inintelligible. Lancer le sort en le lisant nécessite son temps d'incantation normal. Une fois le sort lancé, les mots du parchemin s'effacent et il tombe en poussière. Si l'incantation est interrompue, le parchemin n'est pas perdu.",
  "Si le sort figure dans la liste de sorts de votre classe, mais qu'il est d'un niveau supérieur à celui que vous pouvez lancer normalement, vous devez effectuer un test de caractéristique avec votre capacité d'incantation pour déterminer si vous l'avez lancé avec succès. Le DC est de 11. En cas d'échec, le sort disparaît du parchemin sans aucun autre effet.",
  `Ce parchemin contient un sort de niveau 1. Son DC de sauvegarde est de ${spellScroll.saveDc} et son bonus d'attaque est de +${spellScroll.attackBonus}.`,
  "Un sort de magicien sur un parchemin peut être copié de la même manière que les sorts des grimoires. Lorsqu'un sort est copié depuis un parchemin, le copieur doit réussir un test d'Intelligence (Arcanes) avec un DC égal à 11. En cas de réussite, le sort est copié. Que le test soit réussi ou non, le parchemin est détruit.",
];

type SpellScrollInfos = {
  name: EquipmentName
  level: number;
  rarity: Rarity;
  saveDc: number;
  attackBonus: number;
};

const spellScrolls: SpellScrollInfos[] = [
  {name:EquipmentName.SPELL_SCROLL_CANTRIP, level: 0, rarity: Rarity.COMMON, saveDc: 13, attackBonus: 5 },
  {name:EquipmentName.SPELL_SCROLL_1, level: 1, rarity: Rarity.COMMON, saveDc: 13, attackBonus: 5 },
  {name:EquipmentName.SPELL_SCROLL_2, level: 2, rarity: Rarity.UNCOMMON, saveDc: 13, attackBonus: 5 },
  {name:EquipmentName.SPELL_SCROLL_3, level: 3, rarity: Rarity.UNCOMMON, saveDc: 15, attackBonus: 7 },
  {name:EquipmentName.SPELL_SCROLL_4, level: 4, rarity: Rarity.RARE, saveDc: 15, attackBonus: 7 },
  {name:EquipmentName.SPELL_SCROLL_5, level: 5, rarity: Rarity.RARE, saveDc: 17, attackBonus: 9 },
  {name:EquipmentName.SPELL_SCROLL_6, level: 6, rarity: Rarity.VERY_RARE, saveDc: 17, attackBonus: 9 },
  {name:EquipmentName.SPELL_SCROLL_7, level: 7, rarity: Rarity.VERY_RARE, saveDc: 18, attackBonus: 10 },
  {name:EquipmentName.SPELL_SCROLL_8, level: 8, rarity: Rarity.VERY_RARE, saveDc: 18, attackBonus: 10 },
  {name:EquipmentName.SPELL_SCROLL_9, level: 9, rarity: Rarity.VERY_RARE, saveDc: 19, attackBonus: 11 },
];

function base(
  rarity: Rarity,
  spellScroll: SpellScrollInfos | null | undefined,
  descriptionEn?: string[],
  descriptionFr?: string[],
) {
  const enContent = spellScroll ? spellScrollDescriptionEn(spellScroll) : (descriptionEn ?? []);
  const frContent = spellScroll ? spellScrollDescriptionFr(spellScroll) : (descriptionFr ?? []);

  return {
    level: spellScroll?.level,
    image:"https://www.dndbeyond.com/attachments/2/661/scroll.jpg",
    canStack: true,
    requireAttunement: { needsAttunement: false },
    equipmentType: EquipmentType.SCROLL,
    isContainer: false,
    isMagical: true,
    weight: 0,
    rarity: spellScroll ? spellScroll.rarity : rarity,
    uses: { amount: 1, recharge: SlotRecharge.NONE, rechargeAmount: 0 },
    source: Source.DUNGEON_MASTER_GUIDE,
    edition: 2014 as const,
    descriptionEn: {
      paragraphs: [
        {
          content: enContent,
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: frContent,
        },
      ],
    },
  };
}

export const SCROLLS_2014: Scroll[] = [
  ...spellScrolls.map((spellScroll) => ({
    ...base(spellScroll.rarity, spellScroll),
    name: spellScroll.name,
  })),
  {
    ...base(
      Rarity.RARE,
      null,
      [
        "Each scroll of protection works against a specific type of creature chosen by the DM or determined randomly by rolling on the following table",
        createDescriptionTable(
          ["d100", "Creature Type", "d100", "Creature Type"],
          [
            ["01-10", "Aberrations", "41-50", "Fey"],
            ["11-20", "Beats", "51-75", "Fiends"],
            ["21-30", "Celestials", "76-80", "Plants"],
            ["31-40", "Elementals", "81-00", "Undead"],
          ],
        ),
        "Using an action to read the scroll encloses you in a invisible barrier that extends from you to form a 5-foot radius, 10-foot-high cylinder. For 5 minutes, this barrier prevents creatures of the specified type from entering or affecting anything within the cylinder. ",
        "The cylinder moves with you and remains centered on you. However, if you move in such a way that a creature of the specified type would be inside the cylinder, the effect ends.",
        "A creature can attempt to overcome the barrier by using an action to make a DC 15 Charisma check. On a success, the creature ceases to be affected by the barrier.",
      ],
      [
        "Chaque parchemin de protection fonctionne contre un type spécifique de créature choisi par le DM ou déterminé aléatoirement en lançant sur le tableau suivant",
        createDescriptionTable(
          ["d100", "Type de créature", "d100", "Type de créature"],
          [
            ["01-10", "Aberrations", "41-50", "Fées"],
            ["11-20", "Bêtes", "51-75", "Démons"],
            ["21-30", "Célestes", "76-80", "Plantes"],
            ["31-40", "Élémentaires", "81-00", "Morts-vivants"],
          ],
        ),
        "Utiliser une action pour lire le parchemin vous enferme dans une barrière invisible qui s'étend autour de vous pour former un cylindre de 5 pieds de rayon et 10 pieds de haut. Pendant 5 minutes, cette barrière empêche les créatures du type spécifié d'entrer dans le cylindre ou d'en affecter quoi que ce soit.",
        "Le cylindre se déplace avec vous et reste centré sur vous. Cependant, si vous vous déplacez de telle sorte qu'une créature du type spécifié se trouve à l'intérieur du cylindre, l'effet prend fin.",
        "Une créature peut tenter de franchir la barrière en effectuant un jet de Charisme DC 15. En cas de réussite, la créature cesse d'être affectée par la barrière.",
      ],
    ),
    name: EquipmentName.SCROLL_OF_PROTECTION,
  },
];
