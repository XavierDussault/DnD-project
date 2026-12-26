import useScreenSize from "@/hooks/useScreenSize";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { SpellSlotPoolType } from "~dtos/enums/spell-slot-pool-type";
import { getSpellSourceKey, SpellAvailability } from "../../utils/spellsUtils";
import { SpellAttackSource } from "../actions/attackTable/SpellAttack";
import CastableSpell from "./CastableSpell";

interface Props {
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly spells: SpellAttackSource[];
  readonly spellLevel: number;
  readonly spellcasting: SpellAvailability;
  readonly pactMagic: SpellAvailability;
  readonly onCastFromPool: (
    poolType: SpellSlotPoolType,
    usedSlots: number,
  ) => void;
  readonly onCastFeatureSpell: (
    spellSource: SpellAttackSource,
    availability: SpellAvailability,
  ) => void;
  readonly text: CharacterSheetText["spells"];
  readonly lang: string;
}

export default function SpellTable({
  character,
  equippedItems,
  spells,
  spellLevel,
  spellcasting,
  pactMagic,
  onCastFromPool,
  onCastFeatureSpell,
  text,
  lang,
}: Props) {
  const { isSmallSize } = useScreenSize();

  return (
    <div>
      <div className="text-center">
        <div className="flex">
          <div className="py-1.25 w-8.75 font-roboto-condensed text-[11px] font-bold uppercase"></div>
          <div className="py-1.25 w-30.75 flex-1 font-roboto-condensed text-[11px] font-bold uppercase md:flex-none">
            {text.table.name}
          </div>
          <div className="py-1.25 w-8.75 font-roboto-condensed text-[11px] font-bold uppercase">
            {text.table.time}
          </div>
          <div className="py-1.25 w-13.75 font-roboto-condensed text-[11px] font-bold uppercase">
            {text.table.range}
          </div>
          <div className="py-1.25 w-11.25 font-roboto-condensed text-[11px] font-bold uppercase">
            {text.table.hitAndDc}
          </div>
          <div className="py-1.25 w-21.25 font-roboto-condensed text-[11px] font-bold uppercase">
            {text.table.effect}
          </div>
          {!isSmallSize && (
            <div className="py-1.25 flex-1 font-roboto-condensed text-[11px] font-bold uppercase">
              {text.table.notes}
            </div>
          )}
        </div>
        <div className="pb-1.25 pt-2">
          {spells.length > 0 ? (
            spells.map((spell) => (
              <CastableSpell
                key={`${spellLevel}-${getSpellSourceKey(spell)}`}
                character={character}
                equippedItems={equippedItems}
                spellSource={spell}
                spellLevel={spellLevel}
                characterLevel={character.maxLevel}
                spellcasting={spellcasting}
                pactMagic={pactMagic}
                onCastFromPool={onCastFromPool}
                onCastFeatureSpell={onCastFeatureSpell}
                text={text}
                lang={lang}
              />
            ))
          ) : (
            <div className="flex size-full items-center justify-center text-[#75838b]">
              {text.table.noSpellsForLevel}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
