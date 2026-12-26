import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { ToolName } from "~dtos/enums/equipment/tools/tool-name";
import { MoneyType } from "~dtos/enums/money-type";
import { Source } from "~dtos/enums/source";
import { Vehicle } from "~dtos/types/tool.type";
import { VEHICLES_AIR, VEHICLES_LAND, VEHICLES_WATER } from "../tool";

const base = (
  equipmentType: EquipmentType,
  value: number,
  toolName:
    | ToolName.VEHICLES_LAND
    | ToolName.VEHICLES_WATER
    | ToolName.VEHICLES_AIR,
  weight?: number,
  speed?: number,
) => ({
  ...([VEHICLES_LAND, VEHICLES_WATER, VEHICLES_AIR].find(
    (vehicle) => vehicle.name === toolName,
  ) as Vehicle),
  equipmentType,
  speed,
  toolName,
  image:
    "https://www.dndbeyond.com/content/1-1-108-0/skins/waterdeep/images/icons/equipment/vehicle.jpg",
  canStack: false,
  weight: weight ?? 0,
  cost: { value, currency: MoneyType.GOLD },
  rarity: Rarity.COMMON,
  isContainer: true,
  capacity: 0,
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
    ...base(EquipmentType.VEHICLE_LAND, 100, ToolName.VEHICLES_LAND, 600),
    name: EquipmentName.CARRIAGE,
  },
  {
    ...base(EquipmentType.VEHICLE_LAND, 15, ToolName.VEHICLES_LAND, 200),
    name: EquipmentName.CART,
  },
  {
    ...base(EquipmentType.VEHICLE_LAND, 250, ToolName.VEHICLES_LAND, 100),
    name: EquipmentName.CHARIOT,
  },
  {
    ...base(EquipmentType.VEHICLE_LAND, 20, ToolName.VEHICLES_LAND, 300),
    name: EquipmentName.SLED,
  },
  {
    ...base(EquipmentType.VEHICLE_LAND, 35, ToolName.VEHICLES_LAND, 400),
    name: EquipmentName.WAGON,
  },
  {
    ...base(EquipmentType.VEHICLE_WATER, 30000, ToolName.VEHICLES_WATER, 4),
    name: EquipmentName.GALLEY,
  },
  {
    ...base(EquipmentType.VEHICLE_WATER, 3000, ToolName.VEHICLES_WATER, 1),
    name: EquipmentName.KEELBOAT,
  },
  {
    ...base(EquipmentType.VEHICLE_WATER, 10000, ToolName.VEHICLES_WATER, 3),
    name: EquipmentName.LONGSHIP,
  },
  {
    ...base(EquipmentType.VEHICLE_WATER, 50, ToolName.VEHICLES_WATER, 1.5),
    name: EquipmentName.ROWBOAT,
  },
  {
    ...base(EquipmentType.VEHICLE_WATER, 10000, ToolName.VEHICLES_WATER, 2),
    name: EquipmentName.SAILING_SHIP,
  },
  {
    ...base(EquipmentType.VEHICLE_WATER, 25000, ToolName.VEHICLES_WATER, 2.5),
    name: EquipmentName.WARSHIP,
  },
  {
    ...base(EquipmentType.VEHICLE_AIR, 20000, ToolName.VEHICLES_AIR, 8),
    name: EquipmentName.AIRSHIP,

    source: Source.DUNGEON_MASTER_GUIDE,
  },
];
