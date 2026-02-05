import { useTranslation } from "react-i18next";
import SpellManagementText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellManagementText";
import SpellSection from "./SpellSection";
import { useState } from "react";
import { useCharacterSpellContext } from "../hooks/useCharacterSpellContext";
import { useSubClassSpells } from "../hooks/useSubClassSpells";

export enum SpellSectionIds {
  KNOWN_SPELLS = "knownSpells",
  SPELLBOOK = "spellbook",
  ADD_SPELL = "addSpell",
}

export default function SpellManagementTabBody() {
  const { t } = useTranslation("characterBuilder", {
    keyPrefix: "className",
  });

  const TEXT = t("spellManagement", {
    returnObjects: true,
  }) as SpellManagementText;

  const { character, classLevel, subClass, isPreparedCaster, isSpellbookUser } =
    useCharacterSpellContext();
  const { learnedSpells, additionalCantrips, additionalSpells } =
    useSubClassSpells(classLevel, subClass, character);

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
    character && (
      <div>
        <SpellSection
          sectionId={SpellSectionIds.KNOWN_SPELLS}
          headerText={
            isPreparedCaster || isSpellbookUser
              ? TEXT.sections.preparedSpells
              : TEXT.sections.knownSpells
          }
          headerExtra={`(${
            character.spells.length +
            learnedSpells.length +
            additionalSpells.length
          })`}
          handleEvent={handleEvent}
          isOpen={isOpenedSection(SpellSectionIds.KNOWN_SPELLS)}
          hasFilters={false}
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
          />
        )}

        <SpellSection
          sectionId={SpellSectionIds.ADD_SPELL}
          headerText={
            isPreparedCaster
              ? TEXT.sections.knownSpells
              : TEXT.sections.addSpells
          }
          handleEvent={handleEvent}
          isOpen={isOpenedSection(SpellSectionIds.ADD_SPELL)}
        />
      </div>
    )
  );
}
