import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import {
  formatArmor,
  formatManualProficiencyEntries,
  formatOrNone,
  formatTools,
  formatWeapons,
  mergeAndSortProficiencies,
} from "@/pages/dashboard/CharacterBuilder/components/ClassName/utils/classUtils";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import { ArmorCategoryName } from "~dtos/enums/equipment/armor-category-name";
import { ToolName } from "~dtos/enums/equipment/tools/tool-name";
import { WeaponGroupName } from "~dtos/enums/equipment/weapon-classification";
import { LanguageName } from "~dtos/enums/languages/language-name";
import {
  getActiveEquipment,
  getEquipmentWeaponProficiencies,
} from "~dtos/utils/equipmentUtils";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly equippedItems: Inventory["items"];
  readonly lang: string;
  readonly text: CharacterSheetText["proficiencies"];
  readonly className?: string;
}

export default function ProficiencyGroups({
  character,
  characterSheet,
  equippedItems,
  lang,
  text,
  className,
}: Props) {
  const equipmentLanguages = equippedItems.flatMap((item) => {
    const equipment = getActiveEquipment(item);
    return equipment?.languages || [];
  });

  const armorAuto = formatArmor(
    text.armorTypes,
    lang,
    character.proficiencies.armor,
  );
  const armorManual = formatManualProficiencyEntries(
    characterSheet.proficiencies.armor,
    text.armorCategories,
    Object.values(ArmorCategoryName),
  );
  const armorDisplay = mergeAndSortProficiencies(
    [armorAuto ? armorAuto.split(", ") : [], armorManual],
    lang,
  );

  const weaponsAuto = formatWeapons(text.weaponNames, lang, [
    ...character.proficiencies.weapons,
    ...getEquipmentWeaponProficiencies(equippedItems),
  ]);
  const weaponsManual = formatManualProficiencyEntries(
    characterSheet.proficiencies.weapons,
    text.weaponNames,
    Object.values(WeaponGroupName),
  );
  const weaponsDisplay = mergeAndSortProficiencies(
    [weaponsAuto ? weaponsAuto.split(", ") : [], weaponsManual],
    lang,
  );

  const toolsAuto = formatTools(
    text.toolNames,
    lang,
    character.proficiencies.tools,
  );
  const toolsManual = formatManualProficiencyEntries(
    characterSheet.proficiencies.tools,
    text.toolNames,
    Object.values(ToolName),
  );
  const toolsDisplay = mergeAndSortProficiencies(
    [toolsAuto ? toolsAuto.split(", ") : [], toolsManual],
    lang,
  );

  const languagesAuto = [
    ...character.proficiencies.languages,
    ...equipmentLanguages,
  ].map((l) => text.languageNames[l.name] || l.name);
  const languagesManual = formatManualProficiencyEntries(
    characterSheet.proficiencies.languages,
    text.languageNames,
    Object.values(LanguageName),
  );
  const languagesDisplay = mergeAndSortProficiencies(
    [languagesAuto, languagesManual],
    lang,
  );

  const proficienciesSections = [
    { title: text.armor, display: armorDisplay },
    { title: text.weapons, display: weaponsDisplay },
    { title: text.tools, display: toolsDisplay },
    { title: text.languages, display: languagesDisplay },
  ];

  return (
    <div className={className}>
      {proficienciesSections.map((section) => (
        <div
          className="not-first:mt-2.5 not-first:border-t not-first:pt-2.5 border-[#d8d8d8] font-roboto-condensed"
          key={section.title}
        >
          <div className="text-sm font-bold uppercase text-[#75838b]">
            {section.title}
          </div>
          <div>{formatOrNone(section.display, text.none)}</div>
        </div>
      ))}
    </div>
  );
}
