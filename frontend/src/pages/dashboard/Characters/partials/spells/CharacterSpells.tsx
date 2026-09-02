import BigFrame from "@/assets/frame/BigFrame.svg?react";
import EmptyDataComponent from "@/components/EmptyDataComponent";
import useScreenSize from "@/hooks/useScreenSize";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { sortSpellSourcesByName } from "@/pages/dashboard/CharacterBuilder/components/ClassName/utils/spellUtils";
import { useCallback, useMemo, useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import useCharacterClasses from "../../hooks/useCharacterClasses";
import useCharacterSpells from "../../hooks/useCharacterSpells";
import { useSubClassSpells } from "../../hooks/useSubClassSpells";
import { SpellAttackSource } from "../actions/attackTable/SpellAttack";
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

function isSpellVisibleAtLevel(
  source: SpellAttackSource,
  sectionLevel: number,
): boolean {
  const { spell, equipmentSpellConfig } = source;

  if (equipmentSpellConfig?.targetLevel !== undefined) {
    return sectionLevel === equipmentSpellConfig.targetLevel;
  }

  if (
    equipmentSpellConfig?.maxLevel !== undefined &&
    sectionLevel > equipmentSpellConfig.maxLevel
  ) {
    return false;
  }

  return spell.level === 0 ? sectionLevel === 0 : spell.level <= sectionLevel;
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
  const [filteredSpells, setFilteredSpells] = useState<SpellAttackSource[]>([]);

  const { spellSlots, pactSlots, maxSpellLevel } =
    useSpellcastingSlots(character);

  const { allSpellSources, equipmentSpellSources } =
    useCharacterSpells(character);

  const classesInfos = useCharacterClasses(character);
  const { learnedSpells } = useSubClassSpells(
    classesInfos.map(({ classLevel, subClass }) => ({ classLevel, subClass })),
    character,
  );

  const { isMediumSize } = useScreenSize();

  const spellNames = text.spellCard.header.names;

  const hasRegularSlots = Object.keys(spellSlots).length > 0;

  const equipmentSpellLevels = useMemo(() => {
    const levels = new Set<number>();

    equipmentSpellSources.forEach(({ spell, equipmentSpellConfig }) => {
      if (equipmentSpellConfig?.targetLevel !== undefined) {
        levels.add(equipmentSpellConfig.targetLevel);
      } else if (equipmentSpellConfig?.maxLevel !== undefined) {
        for (
          let lvl = spell.level;
          lvl <= equipmentSpellConfig.maxLevel;
          lvl++
        ) {
          levels.add(lvl);
        }
      } else {
        levels.add(spell.level);
      }
    });

    return levels;
  }, [equipmentSpellSources]);

  const visibleSpellLevels = useMemo(() => {
    const levels = new Set<number>(equipmentSpellLevels);
    levels.add(0);

    if (hasRegularSlots) {
      for (let lvl = 0; lvl <= maxSpellLevel; lvl++) {
        levels.add(lvl);
      }
    }

    if (pactSlots) {
      levels.add(pactSlots.slotLevel);
    }

    if (learnedSpells) {
      for (const spell of learnedSpells) {
        levels.add(spell.spell.level);
      }
    }

    return Array.from(levels).sort((a, b) => a - b);
  }, [
    equipmentSpellLevels,
    hasRegularSlots,
    learnedSpells,
    maxSpellLevel,
    pactSlots,
  ]);

  const buildSections = useCallback(
    (
      levels: number[],
      extraPredicate: (source: SpellAttackSource) => boolean,
    ) =>
      levels.map((spellLevel) => ({
        data: sortSpellSourcesByName(
          filteredSpells.filter(
            (source) =>
              isSpellVisibleAtLevel(source, spellLevel) &&
              extraPredicate(source),
          ),
          spellNames,
        ),
        spellLevel,
      })),
    [filteredSpells, spellNames],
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
    (hasRegularSlots && visibleSpellLevels.length) || learnedSpells.length > 0;

  return (
    <div className="flex min-h-0 flex-col bg-transparent p-3 md:p-5 lg:p-0">
      {isMediumSize && (
        <div className="absolute inset-0 overflow-hidden">
          <BigFrame className="size-full" />
        </div>
      )}
      <div className="relative">
        {isMediumSize && (
          <div className="py-2.5 text-center font-roboto-condensed text-sm font-bold uppercase">
            <span className="relative">{text.spells}</span>
          </div>
        )}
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
              allSpellSources={allSpellSources}
              setFilteredSpells={setFilteredSpells}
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
                <div className="gap-7.5 flex flex-col">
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
                </div>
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
      </div>
    </div>
  );
}
