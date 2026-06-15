import { CharacterSheet } from "./characterSheet";

export const CharacterSheetRepository = Symbol('CharacterSheetRepository');

export interface CharacterSheetRepository {
  save(characterSheet: CharacterSheet): Promise<CharacterSheet>;
  findById(characterSheetId: string): Promise<CharacterSheet>;
}
