import { Vehicle } from "~dtos/constants/equipment/equipment";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { MoneyType } from "~dtos/enums/money-type";
import { Source } from "~dtos/enums/source";

const base = (
  equipmentType: EquipmentType,
  value: number,
  weight?: number,
  speed?: number,
) => ({
  equipmentType,
  speed,
  image:
    "https://www.dndbeyond.com/content/1-1-108-0/skins/waterdeep/images/icons/equipment/vehicle.jpg",
  canStack: false,
  weight: weight ?? 0,
  cost: { value, currency: MoneyType.GOLD },
  rarity: Rarity.COMMON,
  isContainer: true,
  isMagical: false,
  requireAttunement: { needsAttunement: false },
  source: Source.PLAYER_HANDBOOK,
  edition: 2014 as const,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "If you have proficiency with a certain kind of vehicle (land, water or air), you can add your proficiency bonus to any check you make to control that kind of vehicle in difficult circumstances.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Si vous maîtrisez un certain type de véhicule (terrestre, aquatique ou aérien), vous pouvez ajouter votre bonus de maîtrise à tout test que vous effectuez pour contrôler ce type de véhicule dans des circonstances difficiles.",
        ],
      },
    ],
  },
});

export const VEHICLES_2014: Vehicle[] = [
  {
    name: EquipmentName.CARRIAGE,
    ...base(EquipmentType.VEHICLE_LAND, 100, 600),
  },
  {
    name: EquipmentName.CART,
    ...base(EquipmentType.VEHICLE_LAND, 15, 200),
  },
  {
    name: EquipmentName.CHARIOT,
    ...base(EquipmentType.VEHICLE_LAND, 250, 100),
  },
  {
    name: EquipmentName.SLED,
    ...base(EquipmentType.VEHICLE_LAND, 20, 300),
  },
  {
    name: EquipmentName.WAGON,
    ...base(EquipmentType.VEHICLE_LAND, 35, 400),
  },
  {
    name: EquipmentName.GALLEY,
    ...base(EquipmentType.VEHICLE_WATER, 30000, 0, 4),
  },
  {
    name: EquipmentName.KEELBOAT,
    ...base(EquipmentType.VEHICLE_WATER, 3000, 0, 1),
  },
  {
    name: EquipmentName.LONGSHIP,
    ...base(EquipmentType.VEHICLE_WATER, 10000, 0, 3),
  },
  {
    name: EquipmentName.ROWBOAT,
    ...base(EquipmentType.VEHICLE_WATER, 50, 100, 1.5),
  },
  {
    name: EquipmentName.SAILING_SHIP,
    ...base(EquipmentType.VEHICLE_WATER, 10000, 0, 2),
  },
  {
    name: EquipmentName.WARSHIP,
    ...base(EquipmentType.VEHICLE_WATER, 25000, 0, 2.5),
  },
  {
    name: EquipmentName.AIRSHIP,
    ...base(EquipmentType.VEHICLE_AIR, 20000, 0, 8),
    source: Source.DUNGEON_MASTER_GUIDE,
  },
];
