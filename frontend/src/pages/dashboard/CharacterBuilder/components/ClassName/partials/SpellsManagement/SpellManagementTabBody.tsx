import { useTranslation } from "react-i18next";
import SpellManagementText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellManagementText";
import SpellSection from "./SpellSection";
import { Character, ClassLevel } from "~dtos/dto/character-dto";
import SpellList from "./SpellList";
import {
  filterHigherLevels,
  filterSpellClass,
  findMaxSpellLevel,
  getMaxSpellsToLearn,
  sortSpells,
} from "~dtos/utils/spellsUtils";
import { findReferenceClass } from "~dtos/constants/classes/utils/utils";
import { ALL_SPELLS } from "~dtos/constants/spells/spell";
import { useState } from "react";
import SpellFilters from "./SpellFilters/SpellFilters";

enum SectionIds {
  KNOWN_SPELLS = "knownSpells",
  ADD_SPELL = "addSpell",
}

interface Props {
  readonly character?: Character;
  readonly classLevel: ClassLevel;
}

export default function SpellManagementTabBody({
  character = undefined,
  classLevel,
}: Props) {
  const { t, i18n } = useTranslation("characterBuilder", {
    keyPrefix: "className",
  });

  const TEXT: SpellManagementText = t("spellManagement", {
    returnObjects: true,
  });
  const referenceClass = findReferenceClass(
    classLevel.name,
    classLevel.edition,
  );

  const maxSpellLevel = referenceClass
    ? findMaxSpellLevel(referenceClass, classLevel.level)
    : -1;

  const learnableSpells = sortSpells(
    ALL_SPELLS.filter(
      (spell) =>
        filterHigherLevels(spell, maxSpellLevel) &&
        filterSpellClass(spell, classLevel.name),
    ),
    TEXT.card.header.names,
    character?.spells ?? [],
  );
  const [openedSection, setOpenedSection] = useState<string>();
  const [filteredSpells, setFilteredSpells] = useState(learnableSpells);

  const lang = i18n.language;

  const isOpenedSection = (id: string) => id === openedSection;

  const handleEvent = (id: string) => {
    if (isOpenedSection(id)) {
      setOpenedSection(undefined);
    } else {
      setOpenedSection(id);
    }
  };

  const { maxCantrips, maxSpells } = character?.abilityScores
    ? getMaxSpellsToLearn(classLevel, character.abilityScores)
    : { maxCantrips: 0, maxSpells: 0 };

  return (
    character && (
      <div className="mt-5">
        <SpellSection
          sectionId={SectionIds.KNOWN_SPELLS}
          headerText={TEXT.sections.knownSpells}
          headerExtra={`(${character?.spells.length})`}
          handleEvent={handleEvent}
          isOpen={isOpenedSection(SectionIds.KNOWN_SPELLS)}
        >
          <SpellList
            spells={
              sortSpells(
                character.spells,
                TEXT.card.header.names,
                character.spells,
              ) ?? []
            }
            emptyDataText={TEXT.emptyList.knownSpells}
            cardText={TEXT.card}
            lang={lang}
            character={character}
            maxCantrips={maxCantrips}
            maxSpells={maxSpells}
            maxSpellLevel={maxSpellLevel}
          />
        </SpellSection>

        <SpellSection
          sectionId={SectionIds.ADD_SPELL}
          headerText={TEXT.sections.addSpells}
          handleEvent={handleEvent}
          isOpen={isOpenedSection(SectionIds.ADD_SPELL)}
        >
          <div>
            <SpellFilters
              spells={learnableSpells}
              characterSpells={character.spells}
              setFilteredSpells={setFilteredSpells}
              text={TEXT.filters}
              maxCantrips={maxCantrips}
              maxSpells={maxSpells}
              maxSpellLevel={maxSpellLevel}
            />
            <SpellList
              spells={sortSpells(
                filteredSpells,
                TEXT.card.header.names,
                character?.spells ?? [],
              )}
              emptyDataText={TEXT.emptyList.addSpells}
              cardText={TEXT.card}
              lang={lang}
              character={character}
              maxCantrips={maxCantrips}
              maxSpells={maxSpells}
              maxSpellLevel={maxSpellLevel}
            />
          </div>
        </SpellSection>
      </div>
    )
  );
}
