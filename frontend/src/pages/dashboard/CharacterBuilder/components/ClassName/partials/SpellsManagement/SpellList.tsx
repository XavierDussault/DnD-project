import EmptyDataComponent from "@/components/EmptyDataComponent";
import Spell from "~dtos/constants/spells/spell";
import SpellCard from "./SpellCard/SpellCard";
import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import { Character } from "~dtos/dto/character-dto";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import { filterPreciseLevelsSpells } from "~dtos/utils/spellsUtils";

interface Props {
  readonly spells: Spell[];
  readonly emptyDataText: { title: string; description: string };
  readonly cardText: SpellCardText;
  readonly lang: string;
  readonly character: Character;
  readonly maxCantrips: number;
  readonly maxSpells: number;
  readonly maxSpellLevel: number;
}

export default function SpellList({
  spells,
  emptyDataText,
  cardText,
  lang,
  character,
  maxCantrips,
  maxSpells,
  maxSpellLevel,
}: Props) {
  const { learnSpell, removeSpell } = useCharacter(character.id);
  const addSpell = (spell: Spell) => {
    learnSpell({ name: spell.name, edition: spell.edition });
  };
  const deleteSpell = (spell: Spell) => {
    removeSpell({ name: spell.name, edition: spell.edition });
  };

  return spells.length ? (
    spells.map((spell) => {
      const maxPossible = spell.level === 0 ? maxCantrips : maxSpells;
      const numberUnderThisLevel = character.spells.filter((knownSpell) =>
        filterPreciseLevelsSpells(
          knownSpell,
          spell.level === 0
            ? [0]
            : Array.from({ length: maxSpellLevel }, (_, i) => i + 1),
        ),
      ).length;

      return (
        <SpellCard
          key={`${spell.name}.${spell.edition}`}
          spell={spell}
          text={cardText}
          lang={lang}
          onLearnClicked={addSpell}
          onDeleteClicked={deleteSpell}
          isAdded={character.spells.some(
            (characterSpell) => characterSpell.name === spell.name,
          )}
          canLearn={numberUnderThisLevel < maxPossible}
        />
      );
    })
  ) : (
    <EmptyDataComponent
      title={emptyDataText.title}
      description={emptyDataText.description}
      iconName="Sparkles"
    />
  );
}
