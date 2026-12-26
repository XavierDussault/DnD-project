import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import RestText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/RestText";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import { RestType } from "~dtos/enums/rest-type";
import RestRecoverySection from "./RestRecoverySection";
import { getRestRecoverySources } from "./restUtils";
import ShortRestHitDiceForm from "./ShortRestHitDiceForm";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly equippedItems: Inventory["items"];
  readonly maxHitPoints: number;
  readonly text: RestText;
  readonly actionText: CharacterSheetText["actions"];
}

export default function ShortRestSlideoverContent({
  character,
  characterSheet,
  equippedItems,
  maxHitPoints,
  text,
  actionText,
}: Props) {
  const recoverySources = getRestRecoverySources(
    character,
    RestType.SHORT,
    text,
    actionText,
  );

  return (
    <div className="mt-2.5">
      <div className="text-[#75838b]">{text.short.description}</div>

      <RestRecoverySection
        recoverySources={recoverySources}
        title={text.recover}
      />

      <ShortRestHitDiceForm
        character={character}
        characterSheet={characterSheet}
        equippedItems={equippedItems}
        maxHitPoints={maxHitPoints}
        actionText={actionText}
        text={text}
      />
    </div>
  );
}
