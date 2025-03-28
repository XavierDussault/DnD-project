import { Terrain } from "~dtos/enums/terrains";

type TerrainText = {
  [key in Terrain]: string;
};

export default TerrainText;
