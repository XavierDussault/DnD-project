import EmptyDataComponent from "@/components/EmptyDataComponent";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { filterWithLanguageQueryText } from "@/pages/dashboard/CharacterBuilder/builder.utils";
import { sortSpellSourcesByName } from "@/pages/dashboard/CharacterBuilder/components/ClassName/utils/spellUtils";
import { useCallback, useMemo, useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import useCharacterSpells from "../../hooks/useCharacterSpells";
import {
  getConfiguredSpellLevels,
  isSpellVisibleAtLevel,
} from "../../utils/spellsUtils";
import { SpellAttackSource } from "../actions/attackTable/SpellAttack";
import SummarySection from "../summary/SummarySection";
import SummarySubSectionContainer from "../summary/SummarySubSectionContainer";
import CharacterSpellsFilters from "./CharacterSpellsFilters";
import CharacterSpellsTabs from "./CharacterSpellsTabs";
import SpellCastingHeader from "./SpellCastingHeader";
import SpellCastingSection from "./SpellCastingSection";
import useSpellcastingSlots from "./hooks/useSpellcastingSlots";

interface Props {
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText["spells"];
  readonly lang: string;
}

const extraPredicates: Record<
  "all" | "concentration" | "ritual",
  (source: SpellAttackSource) => boolean
> = {
  all: () => true,
  concentration: (source) => source.spell.concentration,
  ritual: (source) => source.spell.ritual,
};

export default function CharacterSpells({
  character,
  equippedItems,
  text,
  lang,
}: Props) {
  const [selectedTab, setSelectedTab] = useState<string>("all");
  const [queryFilter, setQueryFilter] = useState<string>("");

  const { pactSlots, maxSpellLevel } = useSpellcastingSlots(character);

  const { allSpellSources, featureSpellSources, learnedSpells } =
    useCharacterSpells(character);

  const spellNames = text.spellCard.header.names;

  const slotLevels = useMemo(() => {
    const levels = new Set<number>();
    for (let level = 1; level <= maxSpellLevel; level++) {
      levels.add(level);
    }
    if (pactSlots) {
      levels.add(pactSlots.slotLevel);
    }
    return levels;
  }, [maxSpellLevel, pactSlots]);

  const filteredSpells = useMemo(
    () =>
      allSpellSources.filter(({ spell }) =>
        filterWithLanguageQueryText(spellNames[spell.name], queryFilter),
      ),
    [allSpellSources, queryFilter, spellNames],
  );

  const visibleSpellLevels = useMemo(() => {
    const levels = new Set([
      0,
      ...slotLevels,
      ...allSpellSources.flatMap(getConfiguredSpellLevels),
      ...learnedSpells.map(({ spell }) => spell.level),
    ]);

    return Array.from(levels).sort((a, b) => a - b);
  }, [allSpellSources, learnedSpells, slotLevels]);

  const buildSections = useCallback(
    (
      levels: number[],
      extraPredicate: (source: SpellAttackSource) => boolean,
    ) =>
      levels.map((spellLevel) => ({
        data: sortSpellSourcesByName(
          filteredSpells.filter(
            (source) =>
              isSpellVisibleAtLevel(source, spellLevel, slotLevels) &&
              extraPredicate(source),
          ),
          spellNames,
        ),
        spellLevel,
      })),
    [filteredSpells, slotLevels, spellNames],
  );

  const sections: {
    data: SpellAttackSource[];
    spellLevel: number;
  }[] = useMemo(() => {
    if (selectedTab.startsWith("level-")) {
      const selectedSpellLevel = Number(selectedTab.replace("level-", ""));
      return buildSections([selectedSpellLevel], extraPredicates.all);
    }

    const extraPredicate =
      extraPredicates[selectedTab as keyof typeof extraPredicates] ??
      extraPredicates.all;

    return buildSections(visibleSpellLevels, extraPredicate);
  }, [selectedTab, buildSections, visibleSpellLevels]);

  const canCastSpells =
    slotLevels.size > 0 ||
    learnedSpells.length > 0 ||
    featureSpellSources.length > 0;

  return (
    <SummarySection title={text.spells}>
      {canCastSpells ? (
        <>
          <SpellCastingHeader
            character={character}
            equippedItems={equippedItems}
            text={text}
          />
          <CharacterSpellsFilters
            character={character}
            text={text}
            onQueryChange={setQueryFilter}
          />
          <div>
            <div className="flex min-h-0 flex-col p-0">
              <CharacterSpellsTabs
                spellLevels={visibleSpellLevels}
                hasConcentrationSpells={allSpellSources.some(
                  (source) => source.spell.concentration,
                )}
                hasRitualSpells={allSpellSources.some(
                  (source) => source.spell.ritual,
                )}
                allSpellsButtonText={text.all}
                selectedTab={selectedTab}
                setSelectedTab={setSelectedTab}
              />
              <SummarySubSectionContainer>
                {sections.map(({ data, spellLevel }) => {
                  const title = text.spellCard.header.level(spellLevel);
                  return (
                    <SpellCastingSection
                      key={title}
                      character={character}
                      equippedItems={equippedItems}
                      sectionTitle={title}
                      spells={data}
                      spellLevel={spellLevel}
                      text={text}
                      lang={lang}
                    />
                  );
                })}
              </SummarySubSectionContainer>
            </div>
          </div>
        </>
      ) : (
        <EmptyDataComponent
          title={text.emptyData.title}
          description={text.emptyData.description}
          iconName="Sparkles"
        />
      )}
    </SummarySection>
  );
}
