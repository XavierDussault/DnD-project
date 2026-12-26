import { Character } from "~dtos/dto/character-dto";
import { FeatName } from "~dtos/enums/feat-name";
import { SkillName } from "~dtos/enums/skill-name";
import { Feat } from "~dtos/types/feats.type";
import { getReferenceFeat } from "./speciesUtils";

type FeatOwner = Pick<Character, "choices" | "additionalFeats">;

export function getCharacterFeats({
  choices,
  additionalFeats,
}: FeatOwner): Feat[] {
  const names = new Set<string>([
    ...additionalFeats,
    ...choices.classSelection.map(({ value }) => value),
    ...choices.species.map(({ value }) => value),
  ]);

  return [...names]
    .map((name) => getReferenceFeat(name))
    .filter((feat): feat is Feat => feat !== undefined);
}

export function characterHasFeat(
  character: FeatOwner,
  featName: FeatName,
): boolean {
  return getCharacterFeats(character).some(({ name }) => name === featName);
}

export function getFeatInitiativeBonus(character: FeatOwner): number {
  return getCharacterFeats(character).reduce(
    (total, { initiativeBonus = 0 }) => total + initiativeBonus,
    0,
  );
}

export function getFeatPassiveSkillBonus(
  character: FeatOwner,
  skillName: SkillName,
): number {
  return getCharacterFeats(character).reduce(
    (total, { passiveSkillBonus }) =>
      passiveSkillBonus?.skills.includes(skillName)
        ? total + passiveSkillBonus.bonus
        : total,
    0,
  );
}
