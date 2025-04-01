import FilterButtonLine from "./FilterButtonLine";
import { ClassLevel } from "~dtos/dto/character-dto";
import {
  filterPreciseLevelsSpells,
  filterWithLanguageQueryText,
  findMaxSpellLevel,
} from "~dtos/utils/spellsUtils";
import { findReferenceClass } from "~dtos/constants/classes/utils/utils";
import Spell from "~dtos/constants/spells/spell";
import { useState, useEffect } from "react";
import { InputField } from "@/components/Base/Form/InputField";
import Lucide from "@/components/Base/Lucide";
import SpellManagementText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellManagementText";

interface Props {
  readonly classLevel: ClassLevel;
  readonly spells: Spell[];
  readonly setFilteredSpells: (spells: Spell[]) => void;
  readonly text: SpellManagementText["filters"];
}

export default function SpellFilters({
  classLevel,
  spells,
  setFilteredSpells,
  text,
}: Props) {
  const referenceClass = findReferenceClass(
    classLevel.name,
    classLevel.edition,
  );

  const maxSpellLevel = referenceClass
    ? findMaxSpellLevel(referenceClass, classLevel.level)
    : 0;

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
      prev.includes(level) ? prev.filter((l) => l !== level) : [...prev, level],
    );
  };

  return (
    <div>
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
        buttonTexts={Array.from(
          { length: maxSpellLevel + 1 },
          (_, i) => `- ${i} -`,
        )}
        onClick={(buttonText) =>
          toggleLevelFilter(Number(buttonText.replace(/\D/g, "")))
        }
      />
    </div>
  );
}
