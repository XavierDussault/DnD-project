import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";

export interface SpellRequest {
  name: SpellName;
  edition?: number;
  spellbook: boolean;
}
