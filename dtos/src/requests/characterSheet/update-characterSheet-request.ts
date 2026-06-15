import { CharacterSheet } from "~dtos/dto/character-sheet";
import { DeepPartial } from "~dtos/types/deep-partial";

export type UpdateCharacterSheetRequest = DeepPartial<CharacterSheet>;
