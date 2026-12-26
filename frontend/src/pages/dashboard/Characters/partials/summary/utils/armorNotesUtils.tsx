import { Armor } from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { EquipmentItem } from "~dtos/dto/inventory";
import { ArmorType } from "~dtos/enums/armor-type";
import { SkillName } from "~dtos/enums/skill-name";
import Disadvantage from "../../skillStatus/Disadvantage";
import { resolveCharges } from "./actionUtils";
import { buildChargesNote, NotePart } from "./notesUtils";

export function buildArmorClassNote(armor: Armor): NotePart | null {
  const isShield = armor.armorCategory.armorType === ArmorType.SHIELDS;
  const magicBonus = armor.armorClassBonus ?? 0;

  if (isShield) {
    const bonus = armor.armorCategory.armorClass + magicBonus;
    return {
      key: "armorClass",
      node: <span>{`+${bonus} AC`}</span>,
    };
  }

  const totalAC = armor.armorCategory.armorClass + magicBonus;

  return {
    key: "armorClass",
    node: <span>{`AC ${totalAC}`}</span>,
  };
}

export function buildStrengthRequirementNote(
  armor: Armor,
  lang: string,
): NotePart | null {
  const requirement = armor.armorCategory.strengthRequirement;
  if (!requirement) {
    return null;
  }

  return {
    key: "strengthRequirement",
    node: <span>{`${lang === "en" ? "Str" : "For"} ${requirement}`}</span>,
  };
}

export function buildStealthDisadvantageNote(
  armor: Armor,
  lang: string,
): NotePart | null {
  const hasStealthDisadvantage = armor.skillDisadvantage?.some(
    (s) => s.name === SkillName.STEALTH,
  );

  if (!hasStealthDisadvantage) {
    return null;
  }

  return {
    key: "stealthDisadvantage",
    node: (
      <span className="gap-0.75 inline-flex items-center">
        <span>{lang === "en" ? "Stealth" : "Discrétion"}</span>
        <Disadvantage lang={lang} className="size-3.5! -mt-0.5 align-top" />
      </span>
    ),
  };
}

export function getArmorNotes(
  armor: Armor,
  equippedItem: EquipmentItem | undefined,
  character: Character,
  equippedItems: EquipmentItem[],
  chargesText: string,
  lang: string,
): NotePart[] {
  const isShield = armor.armorCategory.armorType === ArmorType.SHIELDS;

  if (isShield) {
    return [buildArmorClassNote(armor)].filter(
      (part): part is NotePart => part !== null,
    );
  }

  const charges = resolveCharges(
    armor.uses,
    equippedItem?.chargeUsed ?? 0,
    character,
    equippedItems,
  );

  return [
    buildChargesNote(chargesText, charges?.remaining, charges?.total),
    buildArmorClassNote(armor),
    buildStrengthRequirementNote(armor, lang),
    buildStealthDisadvantageNote(armor, lang),
  ].filter((part): part is NotePart => part !== null);
}
