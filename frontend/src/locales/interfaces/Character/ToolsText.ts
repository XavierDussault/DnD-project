import { ToolCategory } from "~dtos/enums/tools/tool-category";
import { ToolName } from "~dtos/enums/tools/tool-name";

type ToolsText = {
  [key in ToolCategory | ToolName]: string;
};

export default ToolsText;
