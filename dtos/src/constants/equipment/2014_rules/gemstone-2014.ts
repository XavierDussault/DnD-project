import Equipment from '~dtos/constants/equipment/equipment';
import { EquipmentName } from '~dtos/enums/equipment/equipment-name';
import { EquipmentType } from '~dtos/enums/equipment/equipment-type';
import { Rarity } from '~dtos/enums/equipment/rarity';
import { MoneyType } from '~dtos/enums/money-type';
import { Source } from '~dtos/enums/source';

const descriptionEn = (
  gemColor: string,
  value: number,
  adjective?: string,
) => ({
  paragraphs: [
    {
      content: [
        `A ${gemColor} gemstone ${
          adjective ? `with ${adjective}` : ''
        } worth ${value} gold pieces.`,
      ],
    },
  ],
});
const descriptionFr = (
  gemColor: string,
  value: number,
  adjective?: string,
) => ({
  paragraphs: [
    {
      content: [
        `Une pierre précieuse ${gemColor}${
          adjective ? `avec ${adjective}` : ''
        } d'une valeur de ${value} pièces d'or.`,
      ],
    },
  ],
});

const base = (
  en: { gemColor: string; adjective?: string },
  fr: { gemColor: string; adjective?: string },
  value: number,
) => ({
  equipmentType: EquipmentType.GEMSTONE,
  image:"https://www.dndbeyond.com/content/1-1-108-0/skins/waterdeep/images/icons/equipment/gemstone.jpg",
  canStack: true,
  weight: 0,
  cost: { value, currency: MoneyType.GOLD },
  rarity: Rarity.COMMON,
  isContainer: false,
  isMagical: false,
  requireAttunement: { needsAttunement: false },
  source: Source.PLAYER_HANDBOOK,
  edition: 2014 as const,
  descriptionEn: descriptionEn(en.gemColor, value, en.adjective),
  descriptionFr: descriptionFr(fr.gemColor, value, fr.adjective),
});

export const GEMSTONES_2014: Equipment[] = [
  {
    name: EquipmentName.ALEXANDRITE,
    ...base(
      { gemColor: 'transparent dark green' },
      { gemColor: 'verte foncée transparente' },
      500,
    ),
  },
  {
    name: EquipmentName.AMBER,
    ...base(
      { gemColor: 'transparent watery gold to rich gold' },
      { gemColor: 'transparente et aqueuse, de couleur or riche' },
      100,
    ),
  },
  {
    name: EquipmentName.AMETHYST,
    ...base(
      { gemColor: 'transparent deep purple' },
      { gemColor: 'violette foncée transparente' },
      100,
    ),
  },
  {
    name: EquipmentName.AQUAMARINE,
    ...base(
      { gemColor: 'transparent pale blue-green' },
      { gemColor: 'bleu-vert pâle transparente' },
      500,
    ),
  },
  {
    name: EquipmentName.AZURITE,
    ...base(
      { gemColor: 'opaque mottled deep blue' },
      { gemColor: 'bleu foncé tachetée opaque' },
      10,
    ),
  },
  {
    name: EquipmentName.BANDED_AGATE,
    ...base(
      { gemColor: 'translucent striped brown, blue, white, or red' },
      {
        gemColor:
          'translucide rayée de couleur marron, bleue, blanche ou rouge',
      },
      10,
    ),
  },
  {
    name: EquipmentName.BLACK_OPAL,
    ...base(
      {
        gemColor:
          'translucent dark green with black mottling and golden flecks',
      },
      {
        gemColor:
          'translucide vert foncé avec des marbrures noires et des taches dorées',
      },
      1000,
    ),
  },
  {
    name: EquipmentName.BLACK_PEARL,
    ...base(
      { gemColor: 'opaque pure black' },
      { gemColor: 'noire pure et opaque' },
      500,
    ),
  },
  {
    name: EquipmentName.BLACK_SAPPHIRE,
    ...base(
      {
        gemColor: 'translucent lustrous black',
        adjective: 'glowing highlights',
      },
      {
        gemColor: 'noire translucide et brillante',
        adjective: 'des reflets lumineux',
      },
      5000,
    ),
  },
  {
    name: EquipmentName.BLOODSTONE,
    ...base(
      { gemColor: 'opaque dark gray', adjective: 'red flecks' },
      { gemColor: 'gris foncé opaque', adjective: 'des taches rouges' },
      50,
    ),
  },
  {
    name: EquipmentName.BLUE_QUARTZ,
    ...base(
      { gemColor: 'transparent pale blue' },
      { gemColor: 'bleue pâle transparente' },
      10,
    ),
  },
  {
    name: EquipmentName.BLUE_SAPPHIRE,
    ...base(
      { gemColor: 'transparent blue-white to medium blue' },
      { gemColor: 'transparente de couleur bleu-blanc à bleu moyen' },
      1000,
    ),
  },
  {
    name: EquipmentName.BLUE_SPINEL,
    ...base(
      { gemColor: 'transparent deep blue' },
      { gemColor: "transparente d'un bleu profond" },
      500,
    ),
  },
  {
    name: EquipmentName.CARNELIAN,
    ...base(
      { gemColor: 'opaque orange to red-brown' },
      { gemColor: 'orange à rouge-brun opaque' },
      50,
    ),
  },
  {
    name: EquipmentName.CHALCEDONY,
    ...base({ gemColor: 'opaque white' }, { gemColor: 'blanche opaque' }, 50),
  },
  {
    name: EquipmentName.CHRYSOBERYL,
    ...base(
      { gemColor: 'ransparent yellow-green to pale green' },
      { gemColor: 'transparente jaune-vert à vert pâle' },
      100,
    ),
  },
  {
    name: EquipmentName.CHRYSOPRASE,
    ...base(
      { gemColor: 'translucent green' },
      { gemColor: 'verte transparente' },
      50,
    ),
  },
  {
    name: EquipmentName.CITRINE,
    ...base(
      { gemColor: 'transparent pale yellow-brown' },
      { gemColor: 'jaune-brun pâle transparente' },
      50,
    ),
  },
  {
    name: EquipmentName.CORAL,
    ...base(
      { gemColor: 'opaque crimson' },
      { gemColor: 'écarlate opaque' },
      100,
    ),
  },
  {
    name: EquipmentName.DIAMOND,
    ...base(
      { gemColor: 'transparent blue-white, canary, pink, brown, or blue' },
      { gemColor: 'transparente bleu-blanc, canari, rose, marron ou bleue' },
      5000,
    ),
  },
  {
    name: EquipmentName.EMERALD,
    ...base(
      { gemColor: 'transparent deep bright green' },
      { gemColor: "transparente d'un vert profond et brillant" },
      1000,
    ),
  },
  {
    name: EquipmentName.EYE_AGATE,
    ...base(
      {
        gemColor: 'translucent',
        adjective: 'circles of gray, white, brown, blue, or green',
      },
      {
        gemColor: 'translucide',
        adjective: 'des cercles gris, blancs, bruns, bleus ou verts',
      },
      10,
    ),
  },
  {
    name: EquipmentName.FIRE_OPAL,
    ...base(
      { gemColor: 'translucent fiery red' },
      { gemColor: 'rouge flamboyant translucide' },
      1000,
    ),
  },
  {
    name: EquipmentName.GARNET,
    ...base(
      { gemColor: 'transparent red, brown-green, or violet' },
      { gemColor: 'transparente rouge, brun-vert ou violette' },
      100,
    ),
  },
  {
    name: EquipmentName.HEMATITE,
    ...base(
      { gemColor: 'opaque gray-black' },
      { gemColor: 'gris-noir opaque' },
      10,
    ),
  },
  {
    name: EquipmentName.JACINTH,
    ...base(
      { gemColor: 'transparent fiery orange' },
      { gemColor: 'orange transparent et flamboyant' },
      5000,
    ),
  },
  {
    name: EquipmentName.JADE,
    ...base(
      { gemColor: 'translucent light green, deep green, or white' },
      { gemColor: 'vert clair translucide, vert foncé ou blanc' },
      100,
    ),
  },
  {
    name: EquipmentName.JASPER,
    ...base(
      { gemColor: 'opaque blue, black, or brown' },
      { gemColor: 'bleue, noir ou brun opaque' },
      50,
    ),
  },
  {
    name: EquipmentName.JET,
    ...base(
      { gemColor: 'opaque deep black' },
      { gemColor: 'noir profond opaque' },
      100,
    ),
  },
  {
    name: EquipmentName.LAPIS_LAZULI,
    ...base(
      { gemColor: 'opaque light and dark blue', adjective: 'yellow flecks' },
      {
        gemColor: 'bleu clair et bleu foncé opaque',
        adjective: 'des taches jaunes',
      },
      10,
    ),
  },
  {
    name: EquipmentName.MALACHITE,
    ...base(
      { gemColor: 'opaque striated light and dark green' },
      { gemColor: 'à reflets verts clairs et foncés opaque' },
      10,
    ),
  },
  {
    name: EquipmentName.MOONSTONE,
    ...base(
      { gemColor: 'translucent white', adjective: 'a pale blue glow' },
      { gemColor: 'blanche translucide', adjective: 'une lueur bleu pâle' },
      50,
    ),
  },
  {
    name: EquipmentName.MOSS_AGATE,
    ...base(
      {
        gemColor: 'translucent',
        adjective: 'pink or yellow-white with mossy gray or green markings',
      },
      {
        gemColor: 'rose ou jaune-blanc translucide',
        adjective: 'des marques grises ou vertes moussues',
      },
      10,
    ),
  },
  {
    name: EquipmentName.OBSIDIAN,
    ...base({ gemColor: 'opaque black' }, { gemColor: 'noire opaque' }, 10),
  },
  {
    name: EquipmentName.ONYX,
    ...base(
      {
        gemColor: 'opaque',
        adjective: 'bands of black and white, or pure black or white',
      },
      {
        gemColor: 'opaque',
        adjective: 'des bandes noires et blanches, ou noires ou blanches pures',
      },
      50,
    ),
  },
  {
    name: EquipmentName.OPAL,
    ...base(
      { gemColor: 'translucent pale blue with green and golden mottling' },
      { gemColor: 'translucide bleu pâle avec des taches vertes et dorées' },
      1000,
    ),
  },
  {
    name: EquipmentName.PEARL,
    ...base(
      { gemColor: 'opaque lustrous white, yellow, or pink' },
      { gemColor: 'blanche, jaune ou rose opaque et brillante' },
      100,
    ),
  },
  {
    name: EquipmentName.PERIDOT,
    ...base(
      { gemColor: 'transparent rich olive green' },
      { gemColor: "transparente d'un vert olive riche" },
      500,
    ),
  },
  {
    name: EquipmentName.QUARTZ,
    ...base(
      { gemColor: 'transparent white, smoky gray, or yellow' },
      { gemColor: 'blanche transparente, gris fumé ou jaune' },
      50,
    ),
  },
  {
    name: EquipmentName.RHODOCHROSITE,
    ...base(
      { gemColor: 'opaque light pink' },
      { gemColor: 'rose claire opaque' },
      10,
    ),
  },
  {
    name: EquipmentName.RUBY,
    ...base(
      { gemColor: 'transparent clear red to deep crimson' },
      { gemColor: "d'un rouge clair à un rouge cramoisi foncé transparente" },
      5000,
    ),
  },
  {
    name: EquipmentName.SARDONYX,
    ...base(
      { gemColor: 'opaque', adjective: 'bands of red and white' },
      { gemColor: 'opaque', adjective: 'des bandes rouges et blanches' },
      50,
    ),
  },
  {
    name: EquipmentName.SPINEL,
    ...base(
      { gemColor: 'transparent gemstone of red, red-brown, or deep green' },
      { gemColor: 'rouge, rouge-brun ou verte foncée transparente' },
      100,
    ),
  },
  {
    name: EquipmentName.STAR_ROSE_QUARTZ,
    ...base(
      { gemColor: 'translucent rosy', adjective: 'a white star-shaped center' },
      {
        gemColor: 'rose translucide',
        adjective: "un centre blanc en forme d'étoile",
      },
      50,
    ),
  },
  {
    name: EquipmentName.STAR_RUBY,
    ...base(
      { gemColor: 'translucent ruby', adjective: 'a white star-shaped center' },
      {
        gemColor: 'de rubis translucide',
        adjective: "un centre blanc en forme d'étoile",
      },
      1000,
    ),
  },
  {
    name: EquipmentName.STAR_SAPPHIRE,
    ...base(
      {
        gemColor: 'translucent blue sapphire',
        adjective: 'a white star-shaped center',
      },
      {
        gemColor: 'de saphir bleu translucide',
        adjective: "un centre blanc en forme d'étoile",
      },
      1000,
    ),
  },
  {
    name: EquipmentName.TIGER_EYE,
    ...base(
      { gemColor: 'translucent brown', adjective: 'a golden center' },
      { gemColor: 'brune translucide', adjective: 'un centre doré' },
      10,
    ),
  },
  {
    name: EquipmentName.TOPAZ,
    ...base(
      { gemColor: 'transparent golden yellow' },
      { gemColor: 'jaune dorée transparente' },
      500,
    ),
  },
  {
    name: EquipmentName.TOURMALINE,
    ...base(
      { gemColor: 'transparent pale green, blue, brown, or red' },
      { gemColor: 'vert pâle, bleue, brune ou rouge transparente' },
      100,
    ),
  },
  {
    name: EquipmentName.TURQUOISE,
    ...base(
      { gemColor: 'opaque light blue-green' },
      { gemColor: 'bleu-vert clair opaque' },
      10,
    ),
  },
  {
    name: EquipmentName.YELLOW_SAPPHIRE,
    ...base(
      { gemColor: 'transparent fiery yellow or yellow-green' },
      { gemColor: 'jaune vive ou vert-jaune transparente' },
      1000,
    ),
  },
  {
    name: EquipmentName.ZIRCON,
    ...base(
      { gemColor: 'transparent pale blue-green' },
      { gemColor: 'bleu-vert pâle transparente' },
      50,
    ),
  },
];
