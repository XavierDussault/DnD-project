import SpellManagementText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellManagementText";
import useCharacterEquippedItems from "@/pages/dashboard/Characters/hooks/useCharacterEquippedItems";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { getFilteredSpells } from "~dtos/constants/spells/spell.options";
import {
  equalsSpell,
  findMaxSpellLevel,
  sortSpells,
} from "~dtos/utils/spellsUtils";
import { SpellSectionIds } from "../../utils/spell-section-ids";
import {
  computeSubClassSpells,
  getMaxSpellsToLearn,
} from "../../utils/spellUtils";
import { useCharacterSpellContext } from "../hooks/useCharacterSpellContext";
import SpellFilters from "./SpellFilters/SpellFilters";
import SpellList from "./SpellList";

interface Props {
  readonly hasFilters: boolean;
  readonly sectionId: SpellSectionIds;
  readonly mode?: DisplayMode;
}

export default function SpellSectionBody({
  hasFilters,
  sectionId,
  mode = DisplayMode.REGULAR,
}: Props) {
  const {
    character,
    classLevel,
    subClass,
    referenceClass,
    spellCastingMethod,
    isPreparedCaster,
    isSpellbookUser,
  } = useCharacterSpellContext();

  const { equippedItems } = useCharacterEquippedItems(character);

  const { t, i18n } = useTranslation("characterBuilder", {
    keyPrefix: "className",
  });

  const TEXT = t("spellManagement", {
    returnObjects: true,
  }) as SpellManagementText;
  const {
    learnedSpells,
    expendableSpells,
    additionalCantrips,
    additionalSpells,
    subClassSpells,
  } = computeSubClassSpells(classLevel, subClass, character);

  const lang = i18n.language;
  const maxSpellLevel = Math.max(
    referenceClass ? findMaxSpellLevel(referenceClass, classLevel.level) : -1,
    subClass
      ? findMaxSpellLevel(
          subClass,
          classLevel.level,
          subClass?.table !== undefined,
        )
      : -1,
  );

  const learnableSpells = sortSpells(
    getFilteredSpells({ className: classLevel.name, maxLevel: maxSpellLevel }),
    TEXT.card.header.names,
    character?.spells.map(({ spell }) => spell) ?? [],
  );

  function getSpellList() {
    switch (sectionId) {
      case SpellSectionIds.ADD_SPELL:
        return [
          learnableSpells,
          expendableSpells,
          additionalCantrips,
          subClassSpells,
        ]
          .flat()
          .filter(
            (spell) =>
              !learnedSpells
                .concat(additionalCantrips)
                .some((leanedSpell) => equalsSpell(spell, leanedSpell)),
          );
      case SpellSectionIds.SPELLBOOK:
        return character?.spellbook.map(({ spell }) => spell) ?? [];
      default:
        return [
          character?.spells
            .filter((s) => s.className === classLevel.name)
            .map(({ spell }) => spell) ?? [],
          learnedSpells,
          additionalSpells,
        ].flat();
    }
  }

  const spellList = getSpellList();

  useEffect(() => {
    if (!hasFilters) {
      setFilteredSpells(getSpellList());
    }
  }, [character]);

  const [filteredSpells, setFilteredSpells] = useState(spellList);

  const { maxCantrips, maxSpells } = character?.abilityScores
    ? getMaxSpellsToLearn(
        classLevel,
        character.abilityScores,
        equippedItems,
        subClass,
      )
    : { maxCantrips: 0, maxSpells: 0 };
  function getEmptyDataText() {
    if (sectionId === SpellSectionIds.SPELLBOOK) {
      return TEXT.emptyList.spellbook;
    }
    if (sectionId === SpellSectionIds.KNOWN_SPELLS) {
      return isPreparedCaster || isSpellbookUser
        ? TEXT.emptyList.preparedSpells
        : TEXT.emptyList.knownSpells;
    }
    return isPreparedCaster
      ? TEXT.emptyList.knownSpells
      : TEXT.emptyList.addSpells;
  }

  const sortingReference =
    spellCastingMethod === "spellbook" &&
    sectionId === SpellSectionIds.ADD_SPELL
      ? [
          character?.spellbook.map(({ spell }) => spell) ?? [],
          additionalCantrips,
          additionalSpells,
        ].flat()
      : character?.spells.map(({ spell }) => spell) ?? [];

  return (
    <div>
      {hasFilters && (
        <SpellFilters
          spells={spellList ?? []}
          characterSpells={character?.spells.map(({ spell }) => spell) ?? []}
          setFilteredSpells={setFilteredSpells}
          text={TEXT.filters}
          maxCantrips={maxCantrips}
          maxSpells={maxSpells}
          maxSpellLevel={maxSpellLevel}
          spellcastingMethod={spellCastingMethod}
          mode={mode}
        />
      )}

      <SpellList
        sectionId={sectionId}
        spells={sortSpells(
          filteredSpells ?? [],
          TEXT.card.header.names,
          sortingReference,
        )}
        emptyDataText={getEmptyDataText()}
        cardText={TEXT.card}
        lang={lang}
        character={character}
        maxCantrips={maxCantrips}
        maxSpells={
          sectionId === SpellSectionIds.ADD_SPELL && isSpellbookUser
            ? 1000
            : maxSpells
        }
        maxSpellLevel={maxSpellLevel}
        spellcastingMethod={spellCastingMethod}
        mode={mode}
      />
    </div>
  );
}
