import { InputField } from "@/components/Base/Form/InputField";
import Lucide from "@/components/Base/Lucide";
import SpellManagementText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellManagementText";
import { filterWithLanguageQueryText } from "@/pages/dashboard/CharacterBuilder/builder.utils";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";
import { useEffect, useState } from "react";
import { SpellCastingMethod } from "~dtos/types/character-class.type";
import Spell from "~dtos/types/spell.type";
import { filterPreciseLevelsSpells } from "~dtos/utils/spellsUtils";
import FilterButtonLine from "./FilterButtonLine";

interface Props {
  readonly spells: Spell[];
  readonly characterSpells: Spell[];
  readonly setFilteredSpells: (spells: Spell[]) => void;
  readonly text: SpellManagementText["filters"];
  readonly maxCantrips: number;
  readonly maxSpells: number;
  readonly maxSpellLevel: number;
  readonly spellcastingMethod: SpellCastingMethod;
  readonly mode?: DisplayMode;
}

export default function SpellFilters({
  spells,
  characterSpells,
  setFilteredSpells,
  text,
  maxCantrips,
  maxSpells,
  maxSpellLevel,
  spellcastingMethod,
  mode = DisplayMode.REGULAR,
}: Props) {
  const [selectedLevels, setSelectedLevels] = useState<number[]>([]);
  const [queryFilter, setQueryFilter] = useState<string>("");

  useEffect(() => {
    let filteredSpells = spells;
    if (selectedLevels.length > 0) {
      filteredSpells = filteredSpells.filter((spell) =>
        filterPreciseLevelsSpells(spell, selectedLevels),
      );
    }
    filteredSpells = filteredSpells.filter((spell) =>
      filterWithLanguageQueryText(text.spellNames[spell.name], queryFilter),
    );
    setFilteredSpells(filteredSpells);
  }, [selectedLevels, queryFilter]);

  const toggleLevelFilter = (level: number) => {
    setSelectedLevels((prev) =>
      (prev.includes(level)
        ? prev.filter((l) => l !== level)
        : [...prev, level]
      ).sort((a, b) => a - b),
    );
  };

  const knownCantrips = characterSpells.filter((knownSpell) =>
    filterPreciseLevelsSpells(knownSpell, [0]),
  ).length;
  const knownSpells = characterSpells.filter((knownSpell) =>
    filterPreciseLevelsSpells(
      knownSpell,
      Array.from({ length: maxSpellLevel }, (_, i) => i + 1),
    ),
  ).length;
  const spellLevels = Array.from(
    { length: maxSpellLevel + 1 },
    (_, i) => i,
  ).map((level) => `- ${level} -`);

  return (
    <div>
      <div className="mx-0 my-2.5 text-sm">
        {maxCantrips > 0 && (
          <div>{`${text.cantripsKnown}: ${knownCantrips}/${maxCantrips}`}</div>
        )}
        {maxSpells > 0 && (
          <div>
            {`${
              spellcastingMethod === "learned"
                ? text.knownSpells
                : text.preparedSpells
            }: ${knownSpells}/${maxSpells}`}
          </div>
        )}
      </div>
      <div className="mx-0 my-2.5">
        <InputField
          name="spellFilter"
          label={text.searchLabel}
          startContent={<Lucide icon="Search" />}
          placeholder={text.searchPlaceholder}
          onChange={(e) => setQueryFilter(e.target.value.trim())}
          className={mode === DisplayMode.COMPACT ? "p-1.5" : undefined}
        />
      </div>
      <FilterButtonLine
        labelText={text.buttonsLabel}
        buttonTexts={spellLevels}
        onClick={(buttonText) =>
          toggleLevelFilter(Number(buttonText.replace(/\D/g, "")))
        }
        mode={mode}
      />
    </div>
  );
}
