import SpellManagementText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellManagementText";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { SpellSectionIds } from "../../utils/spell-section-ids";
import { computeSubClassSpells } from "../../utils/spellUtils";
import { useCharacterSpellContext } from "../hooks/useCharacterSpellContext";
import SpellSection from "./SpellSection";

export default function SpellManagementTabBody({
  mode = DisplayMode.REGULAR,
}: Readonly<{
  mode?: DisplayMode;
}>) {
  const { t } = useTranslation("characterBuilder", {
    keyPrefix: "className",
  });

  const TEXT = t("spellManagement", {
    returnObjects: true,
  }) as SpellManagementText;

  const { character, classLevel, subClass, isPreparedCaster, isSpellbookUser } =
    useCharacterSpellContext();
  const { learnedSpells, additionalCantrips, additionalSpells } =
    computeSubClassSpells(classLevel, subClass, character);

  const [openedSection, setOpenedSection] = useState<string>();

  const isOpenedSection = (id: string) => id === openedSection;

  const handleEvent = (id: string) => {
    if (isOpenedSection(id)) {
      setOpenedSection(undefined);
    } else {
      setOpenedSection(id);
    }
  };

  return (
    <div>
      <SpellSection
        sectionId={SpellSectionIds.KNOWN_SPELLS}
        headerText={
          isPreparedCaster || isSpellbookUser
            ? TEXT.sections.preparedSpells
            : TEXT.sections.knownSpells
        }
        headerExtra={`(${
          character.spells.filter((s) => s.className === classLevel.name)
            .length +
          learnedSpells.length +
          additionalSpells.length
        })`}
        handleEvent={handleEvent}
        isOpen={isOpenedSection(SpellSectionIds.KNOWN_SPELLS)}
        hasFilters={false}
        mode={mode}
      />

      {isSpellbookUser && (
        <SpellSection
          sectionId={SpellSectionIds.SPELLBOOK}
          headerText={TEXT.sections.spellbook}
          headerExtra={`(${
            character.spellbook.length +
            learnedSpells.length +
            additionalCantrips.length
          })`}
          handleEvent={handleEvent}
          isOpen={isOpenedSection(SpellSectionIds.SPELLBOOK)}
          mode={mode}
        />
      )}

      <SpellSection
        sectionId={SpellSectionIds.ADD_SPELL}
        headerText={
          isPreparedCaster ? TEXT.sections.knownSpells : TEXT.sections.addSpells
        }
        handleEvent={handleEvent}
        isOpen={isOpenedSection(SpellSectionIds.ADD_SPELL)}
        mode={mode}
      />
    </div>
  );
}
