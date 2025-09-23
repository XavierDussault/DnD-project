import FilterButtonLine from "./FilterButtonLine";
import {
  filterPreciseLevelsSpells,
  filterWithLanguageQueryText,
} from "~dtos/utils/spellsUtils";
import Spell from "~dtos/constants/spells/spell";
import { useState, useEffect } from "react";
import { InputField } from "@/components/Base/Form/InputField";
import Lucide from "@/components/Base/Lucide";
import SpellManagementText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellManagementText";
import { SpellCastingMethod } from "~dtos/constants/classes/character-class";

interface Props {
  readonly spells: Spell[];
  readonly characterSpells: Spell[];
  readonly setFilteredSpells: (spells: Spell[]) => void;
  readonly text: SpellManagementText["filters"];
  readonly maxCantrips: number;
  readonly maxSpells: number;
  readonly maxSpellLevel: number;
  readonly spellcastingMethod: SpellCastingMethod;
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
      filterWithLanguageQueryText(spell, text.spellNames, queryFilter),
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
    new Set(
      spells
        .filter((spell) =>
          filterPreciseLevelsSpells(
            spell,
            Array.from({ length: maxSpellLevel + 1 }, (_, i) => i),
          ),
        )
        .map((spell) => spell.level),
    ),
  ).map((level) => `- ${level} -`);

  return (
    <div>
      <div className="text-sm my-2.5 mx-0">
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
      <div className="my-2.5 mx-0">
        <InputField
          name="spellFilter"
          label="Filter By Name"
          startContent={<Lucide icon="Search" />}
          placeholder="Enter Spell Name"
          onChange={(e) => setQueryFilter(e.target.value.trim())}
        />
      </div>
      <FilterButtonLine
        labelText="Filter By Spell Level"
        buttonTexts={spellLevels}
        onClick={(buttonText) =>
          toggleLevelFilter(Number(buttonText.replace(/\D/g, "")))
        }
      />
    </div>
  );
}
