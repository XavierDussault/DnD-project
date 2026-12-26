import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import Equipment from "~dtos/constants/equipment/equipment";
import { Ability } from "~dtos/enums/ability";
import { Condition } from "~dtos/enums/conditions";
import AbilityAdvantage from "~dtos/types/ability-advantage.type";
import { Feature } from "~dtos/types/character-class.type";
import { Feat } from "~dtos/types/feats.type";
import SkillAdvantage from "~dtos/types/skill-advantage.type";
import { SpeciesFeature } from "~dtos/types/species.type";
import { getEquipmentName } from "../../CharacterBuilder/components/Equipment/utils/equipmentUtils";
import { getRarityClassName } from "../../Equipment/utils/equipment-utils";

export type ModifierEffect = "advantage" | "disadvantage" | "bonus";

export interface ModifierEntry {
  effect: ModifierEffect;
  label: string;
  sources: ModifierSource[];
  bonus?: number;
}

export interface ModifierSource {
  name: string;
  className?: string;
  requiresAttunement: boolean;
}

export const getSkillModifierText = (
  lang: string,
  skillModifier?: SkillAdvantage,
) => {
  if (!skillModifier) {
    return null;
  } else if (lang === "en") {
    return skillModifier.en;
  } else {
    return skillModifier.fr;
  }
};

export const getAbilityModifierText = (
  lang: string,
  abilityModifier?: AbilityAdvantage,
) => {
  if (!abilityModifier) {
    return null;
  } else if (lang === "en") {
    return abilityModifier.en;
  } else {
    return abilityModifier.fr;
  }
};

export function selectModifierEntries(
  entries: ModifierEntry[],
  maxCount = 3,
): ModifierEntry[] {
  if (entries.length <= maxCount) {
    return entries;
  }

  return entries.slice(0, maxCount);
}

export function groupSavingThrowModifiers(
  advantageItems: Equipment[],
  disadvantageItems: Equipment[],
  bonusItems: Equipment[],
  advantageClassFeatures: Feature[],
  advantageSpeciesFeatures: SpeciesFeature[],
  advantageFeats: Feat[],
  isRestrained: boolean,
  hasExhaustionDisadvantage: boolean,
  exhaustionLevel: number,
  text: CharacterSheetText["savingThrows"],
  lang: string,
): ModifierEntry[] {
  const entries = new Map<string, ModifierEntry>();

  const upsert = (
    label: string,
    effect: ModifierEffect,
    source: ModifierSource,
    bonus?: number,
  ) => {
    const key = `${effect}::${label}`;
    if (entries.has(key)) {
      entries.get(key)?.sources.push(source);
    } else {
      entries.set(key, { effect, label, bonus, sources: [source] });
    }
  };

  // Class features
  for (const feature of advantageClassFeatures) {
    const advantages = [
      ...(feature.savingThrowAdvantage ?? []),
      ...(feature.conditionAdvantage ?? []),
    ];
    for (const advantage of advantages) {
      const label = lang === "en" ? advantage.en : advantage.fr;
      if (label) {
        upsert(label, "advantage", {
          name: text.classFeaturesNames[feature.name] ?? feature.name,
          requiresAttunement: false,
        });
      }
    }
  }

  // Feats
  for (const feat of advantageFeats) {
    for (const abilityAdvantage of feat.savingThrowAdvantage ?? []) {
      const label = lang === "en" ? abilityAdvantage?.en : abilityAdvantage?.fr;
      if (label) {
        upsert(label, "advantage", {
          name: text.featNames[feat.name] ?? feat.name,
          requiresAttunement: false,
        });
      }
    }
  }

  // Équipements — avantage
  for (const item of advantageItems) {
    const source: ModifierSource = {
      name: getEquipmentName(item, lang, text.equipmentNames) ?? item.name,
      className: getRarityClassName(item.rarity),
      requiresAttunement: item.requireAttunement.needsAttunement || false,
    };
    if (item.spellSavingThrowAdvantage) {
      upsert(text.spellSavingThrowAdvantage, "advantage", source);
    }
    if (item.spellAndMagicAdvantage) {
      upsert(text.spellAndMagicAdvantage, "advantage", source);
    }
    for (const condition of item.conditionAdvantage ?? []) {
      const label = lang === "en" ? condition.en : condition.fr;
      if (label) {
        upsert(label, "advantage", source);
      }
    }
  }

  // Species features — conditionAdvantage/savingThrowAdvantage
  for (const feature of advantageSpeciesFeatures) {
    if (feature.conditionAdvantage) {
      for (const condition of feature.conditionAdvantage ?? []) {
        const label = lang === "en" ? condition.en : condition.fr;
        if (label) {
          upsert(label, "advantage", {
            name: text.speciesFeaturesNames?.[feature.name] ?? feature.name,
            requiresAttunement: false,
          });
        }
      }
    } else {
      for (const savingThrow of feature.savingThrowAdvantage ?? []) {
        const label = lang === "en" ? savingThrow.en : savingThrow.fr;
        if (label) {
          upsert(label, "advantage", {
            name: text.speciesFeaturesNames?.[feature.name] ?? feature.name,
            requiresAttunement: false,
          });
        }
      }
    }
  }

  // Équipements — désavantage
  for (const item of disadvantageItems) {
    const source: ModifierSource = {
      name: getEquipmentName(item, lang, text.equipmentNames) ?? item.name,
      className: getRarityClassName(item.rarity),
      requiresAttunement: item.requireAttunement.needsAttunement || false,
    };
    upsert(
      text.equipmentDisadvantage({
        name: Ability.STRENGTH,
      }),
      "disadvantage",
      source,
    );
    upsert(
      text.equipmentDisadvantage({
        name: Ability.DEXTERITY,
      }),
      "disadvantage",
      source,
    );
  }

  // Condition "Restrained" → désavantage sur DEX uniquement
  if (isRestrained) {
    upsert(
      text.conditionDisadvantage({ name: Ability.DEXTERITY }),
      "disadvantage",
      {
        name: text.conditionNames[Condition.RESTRAINED] ?? Condition.RESTRAINED,
        requiresAttunement: false,
      },
    );
  }

  // Épuisement niveau 3+ → désavantage sur tous les saving throws
  if (hasExhaustionDisadvantage) {
    upsert(text.exhaustionDisadvantage, "disadvantage", {
      name: text.exhaustionLevelSource(exhaustionLevel),
      requiresAttunement: false,
    });
  }

  // Équipements — bonus
  for (const item of bonusItems) {
    const source: ModifierSource = {
      name: getEquipmentName(item, lang, text.equipmentNames) ?? item.name,
      className: getRarityClassName(item.rarity),
      requiresAttunement: item.requireAttunement.needsAttunement || false,
    };
    upsert(
      text.savingThrowBonus(item.savingThrowBonus ?? 0),
      "bonus",
      source,
      item.savingThrowBonus,
    );
  }

  return Array.from(entries.values());
}
