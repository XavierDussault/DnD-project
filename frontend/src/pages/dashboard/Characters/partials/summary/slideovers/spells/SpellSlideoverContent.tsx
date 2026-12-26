import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import SpellDescription from "@/pages/dashboard/CharacterBuilder/components/ClassName/partials/SpellsManagement/SpellCard/SpellDescription";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { SpellAttackSource } from "../../../actions/attackTable/SpellAttack";
import SlideoverSpellcastingSection from "./SlideoverSpellcastingSection";

interface Props {
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly spell: SpellAttackSource;
  readonly lang: string;
  readonly text: SpellCardText["description"];
  readonly extraInfo?: { dc?: number };
  readonly spellLevel?: number;
}

export default function SpellSlideoverContent({
  character,
  equippedItems,
  spell,
  lang,
  text,
  extraInfo,
  spellLevel,
}: Props) {
  const levelConfig = spell.equipmentSpellConfig ?? spell.featureSpellConfig;

  return (
    <div className="mt-2">
      <SpellDescription
        spell={spell.spell}
        lang={lang}
        text={text}
        extraInfo={extraInfo}
        castingSection={
          <SlideoverSpellcastingSection
            spellSource={spell}
            character={character}
            equippedItems={equippedItems}
            baseSpellLevel={
              spellLevel ?? levelConfig?.targetLevel ?? spell.spell.level
            }
            text={text.spellCasting}
          />
        }
      />
    </div>
  );
}
