import EmptyDataComponent from "@/components/EmptyDataComponent";
import Spell from "~dtos/constants/spells/spell";
import SpellCard from "./SpellCard/SpellCard";
import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import { Character } from "~dtos/dto/character-dto";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";

interface Props {
  spells: Spell[];
  emptyDataText: { title: string; description: string };
  cardText: SpellCardText;
  lang: string;
  character: Character;
}

export default function SpellList({
  spells,
  emptyDataText,
  cardText,
  lang,
  character,
}: Props) {
  const { learnSpell, removeSpell } = useCharacter(character.id);
  const addSpell = (spell: Spell) => {
    learnSpell({ name: spell.name, edition: spell.edition });
  };
  const deleteSpell = (spell: Spell) => {
    removeSpell({ name: spell.name, edition: spell.edition });
  };

  return spells.length ? (
    spells.map((spell) => (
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
      />
    ))
  ) : (
    <EmptyDataComponent
      title={emptyDataText.title}
      description={emptyDataText.description}
      iconName="Sparkles"
    />
  );
}
