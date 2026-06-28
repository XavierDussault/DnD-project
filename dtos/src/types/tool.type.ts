import Equipment from "~dtos/constants/equipment/equipment";
import Money from "~dtos/dto/money";
import { ToolCategory } from "~dtos/enums/equipment/tools/tool-category";
import { ToolName } from "~dtos/enums/equipment/tools/tool-name";

export interface Tool extends Equipment {
  category: ToolCategory;
  cost: Money;
  weight: number;
}

export interface Vehicle extends Tool {
  toolName: ToolName.VEHICLES_LAND | ToolName.VEHICLES_WATER | ToolName.VEHICLES_AIR;
  cost: Money;
  speed?: number;
}

export interface WaterVehicle extends Vehicle {
  speed: number;
}

export interface AirVehicle extends Vehicle {
  speed: number;
}
