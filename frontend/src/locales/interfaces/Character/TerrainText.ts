import { Terrain } from "~dtos/enums/terrains";

export default interface TerrainText {
  [Terrain.ARTIC]: string;
  [Terrain.COAST]: string;
  [Terrain.DESERT]: string;
  [Terrain.FOREST]: string;
  [Terrain.GRASSLAND]: string;
  [Terrain.MOUNTAIN]: string;
  [Terrain.SWAMP]: string;
  [Terrain.UNDERDARK]: string;
}
