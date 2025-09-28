import { ToolCategory } from "~dtos/enums/equipment/tools/tool-category";
import { ToolName } from "~dtos/enums/equipment/tools/tool-name";

type ToolsText = {
  [key in ToolCategory | ToolName]: string;
};

export default ToolsText;
