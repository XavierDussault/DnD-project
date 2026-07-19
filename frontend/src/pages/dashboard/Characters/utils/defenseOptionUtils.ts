import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { CharacterDefenseEntry } from "~dtos/dto/character-sheet";
import { Condition } from "~dtos/enums/conditions";
import { DamageQualifier } from "~dtos/enums/damage-qualifier";
import { DamageType } from "~dtos/enums/damage-type";
import { DefenseCategory } from "~dtos/enums/defense-category";
import { DefenseType } from "~dtos/enums/defense-type";
import { SpecialDefenseKey } from "~dtos/enums/special-defense-key";
import { Option } from "~dtos/types/options.type";

export interface DefenseOptionDefinition {
  id: string;
  category: DefenseCategory;
  entries: {
    key: DamageType | Condition | SpecialDefenseKey;
    qualifier?: DamageQualifier;
  }[];
}

type DefenseText = CharacterSheetText["defenses"];

const buildDamageTypeOptions = (): DefenseOptionDefinition[] =>
  Object.values(DamageType)
    .filter((value) => value !== DamageType.NONE)
    .map((type) => ({
      id: `damage:${type}`,
      category: DefenseCategory.DAMAGE,
      entries: [{ key: type }],
    }));

const buildConditionOptions = (): DefenseOptionDefinition[] =>
  Object.values(Condition).map((condition) => ({
    id: `condition:${condition}`,
    category: DefenseCategory.CONDITION,
    entries: [{ key: condition }],
  }));

const NONMAGICAL_PHYSICAL_OPTIONS: DefenseOptionDefinition[] = [
  {
    id: "damage:nonmagical-bludgeoning",
    category: DefenseCategory.DAMAGE,
    entries: [
      { key: DamageType.BLUDGEONING, qualifier: DamageQualifier.NONMAGICAL },
    ],
  },
  {
    id: "damage:nonmagical-piercing",
    category: DefenseCategory.DAMAGE,
    entries: [
      { key: DamageType.PIERCING, qualifier: DamageQualifier.NONMAGICAL },
    ],
  },
  {
    id: "damage:nonmagical-slashing",
    category: DefenseCategory.DAMAGE,
    entries: [
      { key: DamageType.SLASHING, qualifier: DamageQualifier.NONMAGICAL },
    ],
  },
];

const FALL_BLUDGEONING_OPTION: DefenseOptionDefinition = {
  id: "damage:fall-bludgeoning",
  category: DefenseCategory.DAMAGE,
  entries: [{ key: DamageType.BLUDGEONING, qualifier: DamageQualifier.FALL }],
};

const MAGICAL_SLEEP_OPTION: DefenseOptionDefinition = {
  id: "special:magicalSleep",
  category: DefenseCategory.SPECIAL,
  entries: [{ key: SpecialDefenseKey.MAGICAL_SLEEP }],
};

const DISEASE_OPTION: DefenseOptionDefinition = {
  id: "special:disease",
  category: DefenseCategory.SPECIAL,
  entries: [{ key: SpecialDefenseKey.DISEASE }],
};

export const DEFENSE_OPTIONS: Record<DefenseType, DefenseOptionDefinition[]> = {
  [DefenseType.RESISTANCE]: [
    ...buildDamageTypeOptions(),
    ...NONMAGICAL_PHYSICAL_OPTIONS,
  ],
  [DefenseType.IMMUNITY]: [
    ...buildDamageTypeOptions(),
    ...NONMAGICAL_PHYSICAL_OPTIONS,
    FALL_BLUDGEONING_OPTION,
    ...buildConditionOptions(),
    MAGICAL_SLEEP_OPTION,
    DISEASE_OPTION,
  ],
  [DefenseType.VULNERABILITY]: [...buildDamageTypeOptions()],
};

export function getDefenseEntryLabel(
  entry: Pick<CharacterDefenseEntry, "category" | "key" | "qualifier">,
  text: DefenseText,
): string {
  if (entry.category === DefenseCategory.SPECIAL) {
    return entry.key === SpecialDefenseKey.MAGICAL_SLEEP
      ? text.magicalSleepImmunity
      : text.diseaseImmunity;
  }

  if (entry.category === DefenseCategory.CONDITION) {
    return text.conditionNames[entry.key as Condition] ?? entry.key;
  }

  const damageLabel =
    text.damageTypeNames[entry.key as DamageType] ?? entry.key;

  if (entry.qualifier === DamageQualifier.NONMAGICAL) {
    return text.nonmagicalPhysical(damageLabel);
  }

  if (entry.qualifier === DamageQualifier.FALL) {
    return text.fallBludgeoning;
  }

  return damageLabel;
}

function getDefenseOptionLabel(
  option: DefenseOptionDefinition,
  text: DefenseText,
): string {
  const entry = option.entries[0];
  if (!entry) {
    return "";
  }

  return getDefenseEntryLabel(
    { category: option.category, key: entry.key, qualifier: entry.qualifier },
    text,
  );
}

export function getDefenseOptionsForType(
  defenseType: DefenseType,
  text: DefenseText,
  alreadyAdded: CharacterDefenseEntry[],
): Option[] {
  return DEFENSE_OPTIONS[defenseType]
    .filter(
      (option) =>
        !option.entries.every((entry) =>
          alreadyAdded.some(
            (d) =>
              d.category === option.category &&
              d.key === entry.key &&
              d.qualifier === entry.qualifier,
          ),
        ),
    )
    .map((option) => ({
      value: option.id,
      text: getDefenseOptionLabel(option, text),
    }));
}
