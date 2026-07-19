import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import Equipment from "~dtos/constants/equipment/equipment";
import {
  CharacterDefenseEntry,
  CharacterDefenses,
} from "~dtos/dto/character-sheet";
import { Condition } from "~dtos/enums/conditions";
import { DefenseCategory } from "~dtos/enums/defense-category";
import { DefenseType } from "~dtos/enums/defense-type";
import {
  CharacterClass,
  Feature,
  SubClass,
} from "~dtos/types/character-class.type";
import DamageTypeDefense from "~dtos/types/damage-type-defense.type";
import { SpeciesFeature } from "~dtos/types/species.type";
import { getEquipmentName } from "../../CharacterBuilder/components/Equipment/utils/equipmentUtils";
import { getRarityClassName } from "../../Equipment/utils/equipment-utils";
import { getDefenseEntryLabel } from "./defenseOptionUtils";
import { ModifierSource } from "./skillsUtils";

export interface DefenseEntry {
  category: DefenseCategory;
  type: DefenseType;
  key: string;
  label: string;
  sources: ModifierSource[];
}

export interface ClassLevelEntry {
  characterClass?: CharacterClass;
  subClass?: SubClass;
  unlockedFeatures: Feature[];
  level: number;
}

interface LeveledDamageEntry {
  level: number;
  types: DamageTypeDefense[];
}

interface LeveledConditionEntry {
  level: number;
  types: Condition[];
}

export type GroupedDefenses = Record<DefenseType, DefenseEntry[]>;

type DefenseText = CharacterSheetText["defenses"];
type UpsertFn = (
  category: DefenseCategory,
  type: DefenseType,
  key: string,
  label: string,
  source: ModifierSource,
  dedupKey?: string,
) => void;

const getDamageTypeLabel = (
  lang: string,
  defense: DamageTypeDefense,
  text: DefenseText,
): string => {
  if (lang === "en" && defense.en) {
    return `${text.damageTypeNames[defense.type]} ${defense.en}`;
  }
  if (lang === "fr" && defense.fr) {
    return `${text.damageTypeNames[defense.type]} ${defense.fr}`;
  }
  return `${text.damageTypeNames[defense.type]}`;
};

function createUpsert(entries: Map<string, DefenseEntry>): UpsertFn {
  return (category, type, key, label, source, dedupKey) => {
    const mapKey = `${category}::${type}::${dedupKey ?? key}`;
    const existing = entries.get(mapKey);

    if (!existing) {
      entries.set(mapKey, { category, type, key, label, sources: [source] });
      return;
    }

    const alreadyThere = existing.sources.some(
      (s) => s.name === source.name && s.className === source.className,
    );
    if (!alreadyThere) {
      existing.sources.push(source);
    }
  };
}

function getEquipmentSource(
  item: Equipment,
  lang: string,
  text: DefenseText,
): ModifierSource {
  return {
    name: getEquipmentName(item, lang, text.equipmentNames) ?? item.name,
    className: getRarityClassName(item.rarity),
    requiresAttunement: item.requireAttunement.needsAttunement || false,
  };
}

function getSpeciesSource(
  feature: SpeciesFeature,
  text: DefenseText,
): ModifierSource {
  return {
    name: text.speciesFeaturesNames?.[feature.name] ?? feature.name,
    requiresAttunement: false,
  };
}

function getClassSource(
  characterClass: CharacterClass | undefined,
  subclass: SubClass | undefined,
  classNames: Record<string, string> | undefined,
): ModifierSource {
  const classLabel = characterClass?.type
    ? classNames?.[characterClass.type] ?? characterClass.type
    : undefined;
  const subclassLabel = subclass?.name
    ? classNames?.[subclass.name] ?? subclass.name
    : undefined;

  return {
    name: subclassLabel ?? classLabel ?? "",
    requiresAttunement: false,
  };
}

function getFeatureSource(feature: Feature, text: DefenseText): ModifierSource {
  return {
    name: text.classFeaturesNames?.[feature.name] ?? feature.name,
    requiresAttunement: false,
  };
}

function getEquipmentDamageDefenses(
  item: Equipment,
  type: DefenseType,
): DamageTypeDefense[] | undefined {
  if (type === DefenseType.RESISTANCE) {
    return item.damageResistance;
  }
  if (type === DefenseType.IMMUNITY) {
    return item.damageImmunity;
  }
  return item.damageVulnerability;
}

function applyEquipmentDamageDefenses(
  items: Equipment[],
  type: DefenseType,
  lang: string,
  text: DefenseText,
  upsert: UpsertFn,
) {
  items.forEach((item) => {
    const source = getEquipmentSource(item, lang, text);
    const defenses = getEquipmentDamageDefenses(item, type) ?? [];

    defenses.forEach((defense) => {
      const label = getDamageTypeLabel(lang, defense, text);
      upsert(DefenseCategory.DAMAGE, type, defense.type, label, source);
    });
  });
}

function applyEquipmentConditionImmunity(
  items: Equipment[],
  lang: string,
  text: DefenseText,
  upsert: UpsertFn,
) {
  items.forEach((item) => {
    const source = getEquipmentSource(item, lang, text);
    (item.conditionImmunity ?? []).forEach((condition: Condition) => {
      upsert(
        DefenseCategory.CONDITION,
        DefenseType.IMMUNITY,
        condition,
        text.conditionNames[condition],
        source,
      );
    });
  });
}

function applyEquipmentDiseaseImmunity(
  items: Equipment[],
  lang: string,
  text: DefenseText,
  upsert: UpsertFn,
) {
  items.forEach((item) => {
    const source = getEquipmentSource(item, lang, text);
    upsert(
      DefenseCategory.SPECIAL,
      DefenseType.IMMUNITY,
      "disease",
      text.diseaseImmunity,
      source,
    );
  });
}

function applyLeveledDamageDefenses(
  leveledEntries: LeveledDamageEntry[] | undefined,
  characterLevel: number,
  type: DefenseType,
  source: ModifierSource,
  lang: string,
  text: DefenseText,
  upsert: UpsertFn,
) {
  (leveledEntries ?? [])
    .filter((entry) => entry.level <= characterLevel)
    .forEach((entry) => {
      entry.types.forEach((defense) => {
        const label = getDamageTypeLabel(lang, defense, text);
        upsert(DefenseCategory.DAMAGE, type, defense.type, label, source);
      });
    });
}

function applyLeveledConditionImmunity(
  leveledEntries: LeveledConditionEntry[] | undefined,
  characterLevel: number,
  source: ModifierSource,
  text: DefenseText,
  upsert: UpsertFn,
) {
  (leveledEntries ?? [])
    .filter((entry) => entry.level <= characterLevel)
    .forEach((entry) => {
      entry.types.forEach((condition) => {
        upsert(
          DefenseCategory.CONDITION,
          DefenseType.IMMUNITY,
          condition,
          text.conditionNames[condition],
          source,
        );
      });
    });
}

function applyClassFeatureDiseaseImmunity(
  unlockedFeatures: Feature[],
  text: DefenseText,
  upsert: UpsertFn,
) {
  unlockedFeatures
    .filter((feature) => feature.diseaseImmunity)
    .forEach((feature) => {
      const source = getFeatureSource(feature, text);
      upsert(
        DefenseCategory.SPECIAL,
        DefenseType.IMMUNITY,
        "disease",
        text.diseaseImmunity,
        source,
      );
    });
}

function applyClassLevelDefenses(
  classLevel: ClassLevelEntry,
  lang: string,
  text: DefenseText,
  upsert: UpsertFn,
) {
  const { characterClass, subClass, unlockedFeatures, level } = classLevel;
  const source = getClassSource(characterClass, subClass, text.classNames);

  applyLeveledDamageDefenses(
    characterClass?.damageResistance,
    level,
    DefenseType.RESISTANCE,
    source,
    lang,
    text,
    upsert,
  );
  applyLeveledDamageDefenses(
    characterClass?.damageImmunity,
    level,
    DefenseType.IMMUNITY,
    source,
    lang,
    text,
    upsert,
  );
  applyLeveledConditionImmunity(
    characterClass?.conditionImmunity,
    level,
    source,
    text,
    upsert,
  );

  applyLeveledDamageDefenses(
    subClass?.damageResistance,
    level,
    DefenseType.RESISTANCE,
    source,
    lang,
    text,
    upsert,
  );
  applyLeveledDamageDefenses(
    subClass?.damageImmunity,
    level,
    DefenseType.IMMUNITY,
    source,
    lang,
    text,
    upsert,
  );
  applyLeveledConditionImmunity(
    subClass?.conditionImmunity,
    level,
    source,
    text,
    upsert,
  );

  applyClassFeatureDiseaseImmunity(unlockedFeatures, text, upsert);
}

function applySpeciesDamageResistances(
  features: SpeciesFeature[],
  lang: string,
  text: DefenseText,
  upsert: UpsertFn,
) {
  features.forEach((feature) => {
    const source = getSpeciesSource(feature, text);
    (feature.damageResistance ?? []).forEach((defense) => {
      const label = getDamageTypeLabel(lang, defense, text);
      upsert(
        DefenseCategory.DAMAGE,
        DefenseType.RESISTANCE,
        defense.type,
        label,
        source,
      );
    });
  });
}

function applySpeciesBooleanImmunity(
  feature: SpeciesFeature | undefined,
  key: string,
  label: string,
  text: DefenseText,
  upsert: UpsertFn,
) {
  if (!feature) {
    return;
  }
  const source = getSpeciesSource(feature, text);
  upsert(DefenseCategory.SPECIAL, DefenseType.IMMUNITY, key, label, source);
}

function groupEntriesByType(entries: DefenseEntry[]): GroupedDefenses {
  const grouped: GroupedDefenses = {
    [DefenseType.RESISTANCE]: [],
    [DefenseType.IMMUNITY]: [],
    [DefenseType.VULNERABILITY]: [],
  };

  entries.forEach((entry) => {
    grouped[entry.type].push(entry);
  });

  return grouped;
}

function getCustomDefenseSource(
  defense: CharacterDefenseEntry,
  text: DefenseText,
): ModifierSource {
  return {
    name: defense.notes?.trim() ? defense.notes : text.custom,
    requiresAttunement: false,
  };
}

function applyCustomDefenses(
  defenses: CharacterDefenses,
  text: DefenseText,
  upsert: UpsertFn,
) {
  (
    Object.entries(defenses) as [DefenseType, CharacterDefenseEntry[]][]
  ).forEach(([type, entries]) => {
    entries.forEach((defense, index) => {
      const source = getCustomDefenseSource(defense, text);
      const label = getDefenseEntryLabel(defense, text);
      const dedupKey = `custom:${index}:${defense.key}:${
        defense.qualifier ?? ""
      }`;

      upsert(defense.category, type, defense.key, label, source, dedupKey);
    });
  });
}

export function groupCharacterDefenses(params: {
  customDefenses: CharacterDefenses;
  damageResistanceEquipment: Equipment[];
  damageImmunityEquipment: Equipment[];
  damageVulnerabilityEquipment: Equipment[];
  conditionImmunityEquipment: Equipment[];
  diseaseImmunityEquipment: Equipment[];
  classLevels: ClassLevelEntry[];
  speciesFeatures: SpeciesFeature[];
  magicalSleepImmunityFeature?: SpeciesFeature;
  diseaseImmunityFeature?: SpeciesFeature;
  text: DefenseText;
  lang: string;
}): GroupedDefenses {
  const {
    customDefenses,
    damageResistanceEquipment,
    damageImmunityEquipment,
    damageVulnerabilityEquipment,
    conditionImmunityEquipment,
    diseaseImmunityEquipment,
    classLevels,
    speciesFeatures,
    magicalSleepImmunityFeature,
    diseaseImmunityFeature,
    text,
    lang,
  } = params;

  const entries = new Map<string, DefenseEntry>();
  const upsert = createUpsert(entries);

  applyCustomDefenses(customDefenses, text, upsert);

  const damageEquipmentSets: [Equipment[], DefenseType][] = [
    [damageResistanceEquipment, DefenseType.RESISTANCE],
    [damageImmunityEquipment, DefenseType.IMMUNITY],
    [damageVulnerabilityEquipment, DefenseType.VULNERABILITY],
  ];

  damageEquipmentSets.forEach(([items, type]) => {
    applyEquipmentDamageDefenses(items, type, lang, text, upsert);
  });

  applyEquipmentConditionImmunity(
    conditionImmunityEquipment,
    lang,
    text,
    upsert,
  );

  applyEquipmentDiseaseImmunity(diseaseImmunityEquipment, lang, text, upsert);

  classLevels.forEach((classLevel) => {
    applyClassLevelDefenses(classLevel, lang, text, upsert);
  });

  applySpeciesDamageResistances(speciesFeatures, lang, text, upsert);
  applySpeciesBooleanImmunity(
    magicalSleepImmunityFeature,
    "magicalSleep",
    text.magicalSleepImmunity,
    text,
    upsert,
  );
  applySpeciesBooleanImmunity(
    diseaseImmunityFeature,
    "disease",
    text.diseaseImmunity,
    text,
    upsert,
  );

  return groupEntriesByType(Array.from(entries.values()));
}
