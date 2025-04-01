import { Character } from './character';

export const CharacterRepository = Symbol('CharacterRepository');

export interface CharacterRepository {
  save(character: Character): Promise<Character>;
  findByAccountId(id: string): Promise<Character[]>;
  findById(characterId: string): Promise<Character>;
  deleteById(characterId: string): Promise<void>;
}
