import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";

type SpellText = {
  [key in SpellName]: string;
};

export default SpellText;
