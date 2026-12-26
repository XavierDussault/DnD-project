import { FormProvider } from "@/components/Base/Form";
import { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Ability } from "~dtos/enums/ability";
import { ProficiencyLevel } from "~dtos/enums/Proficiency-level";
import { SpeedType } from "~dtos/enums/speed-type";

interface Props {
  readonly characterSheet?: CharacterSheet;
  readonly children: ReactNode;
}

export default function CharacterSheetFormProvider({
  characterSheet,
  children,
}: Props) {
  const formProps = useForm<CharacterSheet>({
    values: characterSheet
      ? {
          ...characterSheet,
        }
      : ({
          id: "",
          characterId: "",
          armorClass: {
            additionalBonus: { score: 0, notes: "" },
            baseAC: { score: 0, notes: "" },
            currentAC: { score: 0, notes: "" },
            magicBonuses: { score: 0, notes: "" },
          },
          defenses: {
            Immunity: [],
            Resistance: [],
            Vulnerability: [],
          },
          conditions: {
            Blinded: false,
            Charmed: false,
            Deafened: false,
            Frightened: false,
            Grappled: false,
            Incapacitated: false,
            Invisible: false,
            Paralyzed: false,
            Petrified: false,
            Poisoned: false,
            Prone: false,
            Restrained: false,
            Stunned: false,
            Unconscious: false,
            exhaustionLevel: 0,
          },
          proficiencies: { armor: [], weapons: [], tools: [], languages: [] },
          heroicInspiration: false,
          initiative: {
            abilityModifier: Ability.DEXTERITY,
            modifier: 0,
            notes: "",
          },
          hitPoints: {
            currentHP: 0,
            temporaryHP: 0,
            maxHpModifier: 0,
            deathSaves: { success: 0, failure: 0 },
          },
          savingThrows: {
            Charisma: {
              additionalBonus: { score: 0, notes: "" },
              magicBonus: { score: 0, notes: "" },
              overrideScore: { score: 0, notes: "" },
              proficiencyLevel: {
                level: ProficiencyLevel.NOT_PROFICIENT,
                notes: "",
              },
            },
            Constitution: {
              additionalBonus: { score: 0, notes: "" },
              magicBonus: { score: 0, notes: "" },
              overrideScore: { score: 0, notes: "" },
              proficiencyLevel: {
                level: ProficiencyLevel.NOT_PROFICIENT,
                notes: "",
              },
            },
            Wisdom: {
              additionalBonus: { score: 0, notes: "" },
              magicBonus: { score: 0, notes: "" },
              overrideScore: { score: 0, notes: "" },
              proficiencyLevel: {
                level: ProficiencyLevel.NOT_PROFICIENT,
                notes: "",
              },
            },
            Dexterity: {
              additionalBonus: { score: 0, notes: "" },
              magicBonus: { score: 0, notes: "" },
              overrideScore: { score: 0, notes: "" },
              proficiencyLevel: {
                level: ProficiencyLevel.NOT_PROFICIENT,
                notes: "",
              },
            },
            Strength: {
              additionalBonus: { score: 0, notes: "" },
              magicBonus: { score: 0, notes: "" },
              overrideScore: { score: 0, notes: "" },
              proficiencyLevel: {
                level: ProficiencyLevel.NOT_PROFICIENT,
                notes: "",
              },
            },
            Intelligence: {
              additionalBonus: { score: 0, notes: "" },
              magicBonus: { score: 0, notes: "" },
              overrideScore: { score: 0, notes: "" },
              proficiencyLevel: {
                level: ProficiencyLevel.NOT_PROFICIENT,
                notes: "",
              },
            },
          },
          senses: {
            Blindsight: { range: 0, notes: "" },
            Darkvision: { range: 0, notes: "" },
            Tremorsense: { range: 0, notes: "" },
            Truesight: { range: 0, notes: "" },
            passiveInsight: { score: 0, notes: "" },
            passivePerception: { score: 0, notes: "" },
            passiveInvestigation: { score: 0, notes: "" },
          },
          skills: {
            "Animal Handling": {
              additionalBonus: { score: 0, notes: "" },
              magicBonus: { score: 0, notes: "" },
              overrideScore: { score: 0, notes: "" },
              proficiencyLevel: {
                level: ProficiencyLevel.NOT_PROFICIENT,
                notes: "",
              },
              statOverride: { ability: Ability.WISDOM, notes: "" },
            },
            Acrobatics: {
              additionalBonus: { score: 0, notes: "" },
              magicBonus: { score: 0, notes: "" },
              overrideScore: { score: 0, notes: "" },
              proficiencyLevel: {
                level: ProficiencyLevel.NOT_PROFICIENT,
                notes: "",
              },
              statOverride: { ability: Ability.DEXTERITY, notes: "" },
            },
            Arcana: {
              additionalBonus: { score: 0, notes: "" },
              magicBonus: { score: 0, notes: "" },
              overrideScore: { score: 0, notes: "" },
              proficiencyLevel: {
                level: ProficiencyLevel.NOT_PROFICIENT,
                notes: "",
              },
              statOverride: { ability: Ability.INTELLIGENCE, notes: "" },
            },
            Athletics: {
              additionalBonus: { score: 0, notes: "" },
              magicBonus: { score: 0, notes: "" },
              overrideScore: { score: 0, notes: "" },
              proficiencyLevel: {
                level: ProficiencyLevel.NOT_PROFICIENT,
                notes: "",
              },
              statOverride: { ability: Ability.STRENGTH, notes: "" },
            },
            Deception: {
              additionalBonus: { score: 0, notes: "" },
              magicBonus: { score: 0, notes: "" },
              overrideScore: { score: 0, notes: "" },
              proficiencyLevel: {
                level: ProficiencyLevel.NOT_PROFICIENT,
                notes: "",
              },
              statOverride: { ability: Ability.CHARISMA, notes: "" },
            },
            History: {
              additionalBonus: { score: 0, notes: "" },
              magicBonus: { score: 0, notes: "" },
              overrideScore: { score: 0, notes: "" },
              proficiencyLevel: {
                level: ProficiencyLevel.NOT_PROFICIENT,
                notes: "",
              },
              statOverride: { ability: Ability.INTELLIGENCE, notes: "" },
            },
            Insight: {
              additionalBonus: { score: 0, notes: "" },
              magicBonus: { score: 0, notes: "" },
              overrideScore: { score: 0, notes: "" },
              proficiencyLevel: {
                level: ProficiencyLevel.NOT_PROFICIENT,
                notes: "",
              },
              statOverride: { ability: Ability.WISDOM, notes: "" },
            },
            Intimidation: {
              additionalBonus: { score: 0, notes: "" },
              magicBonus: { score: 0, notes: "" },
              overrideScore: { score: 0, notes: "" },
              proficiencyLevel: {
                level: ProficiencyLevel.NOT_PROFICIENT,
                notes: "",
              },
              statOverride: { ability: Ability.CHARISMA, notes: "" },
            },
            Investigation: {
              additionalBonus: { score: 0, notes: "" },
              magicBonus: { score: 0, notes: "" },
              overrideScore: { score: 0, notes: "" },
              proficiencyLevel: {
                level: ProficiencyLevel.NOT_PROFICIENT,
                notes: "",
              },
              statOverride: { ability: Ability.INTELLIGENCE, notes: "" },
            },
            Medicine: {
              additionalBonus: { score: 0, notes: "" },
              magicBonus: { score: 0, notes: "" },
              overrideScore: { score: 0, notes: "" },
              proficiencyLevel: {
                level: ProficiencyLevel.NOT_PROFICIENT,
                notes: "",
              },
              statOverride: { ability: Ability.WISDOM, notes: "" },
            },
            Nature: {
              additionalBonus: { score: 0, notes: "" },
              magicBonus: { score: 0, notes: "" },
              overrideScore: { score: 0, notes: "" },
              proficiencyLevel: {
                level: ProficiencyLevel.NOT_PROFICIENT,
                notes: "",
              },
              statOverride: { ability: Ability.INTELLIGENCE, notes: "" },
            },
            Perception: {
              additionalBonus: { score: 0, notes: "" },
              magicBonus: { score: 0, notes: "" },
              overrideScore: { score: 0, notes: "" },
              proficiencyLevel: {
                level: ProficiencyLevel.NOT_PROFICIENT,
                notes: "",
              },
              statOverride: { ability: Ability.WISDOM, notes: "" },
            },
            Performance: {
              additionalBonus: { score: 0, notes: "" },
              magicBonus: { score: 0, notes: "" },
              overrideScore: { score: 0, notes: "" },
              proficiencyLevel: {
                level: ProficiencyLevel.NOT_PROFICIENT,
                notes: "",
              },
              statOverride: { ability: Ability.CHARISMA, notes: "" },
            },
            Persuasion: {
              additionalBonus: { score: 0, notes: "" },
              magicBonus: { score: 0, notes: "" },
              overrideScore: { score: 0, notes: "" },
              proficiencyLevel: {
                level: ProficiencyLevel.NOT_PROFICIENT,
                notes: "",
              },
              statOverride: { ability: Ability.CHARISMA, notes: "" },
            },
            Religion: {
              additionalBonus: { score: 0, notes: "" },
              magicBonus: { score: 0, notes: "" },
              overrideScore: { score: 0, notes: "" },
              proficiencyLevel: {
                level: ProficiencyLevel.NOT_PROFICIENT,
                notes: "",
              },
              statOverride: { ability: Ability.INTELLIGENCE, notes: "" },
            },
            "Sleight of Hand": {
              additionalBonus: { score: 0, notes: "" },
              magicBonus: { score: 0, notes: "" },
              overrideScore: { score: 0, notes: "" },
              proficiencyLevel: {
                level: ProficiencyLevel.NOT_PROFICIENT,
                notes: "",
              },
              statOverride: { ability: Ability.DEXTERITY, notes: "" },
            },
            Stealth: {
              additionalBonus: { score: 0, notes: "" },
              magicBonus: { score: 0, notes: "" },
              overrideScore: { score: 0, notes: "" },
              proficiencyLevel: {
                level: ProficiencyLevel.NOT_PROFICIENT,
                notes: "",
              },
              statOverride: { ability: Ability.DEXTERITY, notes: "" },
            },
            Survival: {
              additionalBonus: { score: 0, notes: "" },
              magicBonus: { score: 0, notes: "" },
              overrideScore: { score: 0, notes: "" },
              proficiencyLevel: {
                level: ProficiencyLevel.NOT_PROFICIENT,
                notes: "",
              },
              statOverride: { ability: Ability.WISDOM, notes: "" },
            },
          },
          speeds: {
            Burrowing: { speed: 0, notes: "" },
            Climbing: { speed: 0, notes: "" },
            Flying: { speed: 0, notes: "" },
            Swimming: { speed: 0, notes: "" },
            Walking: { speed: 0, notes: "" },
            display: SpeedType.WALKING,
          },
        } satisfies CharacterSheet),
  });

  return <FormProvider props={formProps}>{children}</FormProvider>;
}
