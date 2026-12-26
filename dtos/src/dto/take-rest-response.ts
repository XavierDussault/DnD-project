import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";

export interface TakeRestResponse {
  character: Character;
  characterSheet: CharacterSheet;
}
