import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import ChargesCheckboxCounter from "@/pages/dashboard/CharacterBuilder/components/ChargesCheckboxCounter";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { SpellSlotPoolType } from "~dtos/enums/spell-slot-pool-type";
import { SpellAttackSource } from "../actions/attackTable/SpellAttack";
import SummarySubSection from "../summary/SummarySubSection";
import SpellTable from "./SpellTable";
import { useCastFeatureSpell } from "./hooks/useCastFeatureSpell";
import { useCastFromPool } from "./hooks/useCastFromPool";
import { useSpellSlotAvailability } from "./hooks/useSpellAvailability";
import useSpellcastingSlots from "./hooks/useSpellcastingSlots";

interface Props {
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly spells: SpellAttackSource[];
  readonly spellLevel: number;
  readonly sectionTitle: string;
  readonly text: CharacterSheetText["spells"];
  readonly lang: string;
}

export default function SpellCastingSection({
  character,
  equippedItems,
  spells,
  spellLevel,
  sectionTitle,
  text,
  lang,
}: Props) {
  const { spellSlots, pactSlots } = useSpellcastingSlots(character);
  const { spellcasting, pactMagic } = useSpellSlotAvailability(
    character,
    spellLevel,
  );
  const castFromPool = useCastFromPool(character, spellLevel);
  const castFeatureSpell = useCastFeatureSpell(
    character,
    spellLevel,
    pactMagic,
  );

  const spellSlotsAtLevel = spellSlots?.[spellLevel] ?? 0;
  const slotsUsed =
    (spellcasting.maxCharges ?? 0) - (spellcasting.remainingCharges ?? 0);
  const pactUsed =
    (pactMagic.maxCharges ?? 0) - (pactMagic.remainingCharges ?? 0);

  return (
    <SummarySubSection
      sectionTitle={sectionTitle}
      titleChildren={
        <div className="flex">
          {pactSlots?.slotLevel === spellLevel && pactSlots.slotCount > 0 && (
            <div className="flex items-center">
              <ChargesCheckboxCounter
                chargesAmount={pactSlots.slotCount}
                chargeUsed={pactUsed}
                onChargeUpdated={(newUsed) =>
                  castFromPool(SpellSlotPoolType.PACT_MAGIC, newUsed)
                }
                checkboxKeyPrefix={`spell-slots-level-${pactSlots.slotLevel}`}
              />
              <div className="ml-1.25 font-roboto-condensed font-bold uppercase">
                {text.pact}
              </div>
            </div>
          )}
          {spellSlotsAtLevel > 0 && (
            <div className="not-first:ml-2.5 flex items-center">
              <ChargesCheckboxCounter
                chargesAmount={spellSlotsAtLevel}
                chargeUsed={slotsUsed}
                onChargeUpdated={(newUsed) =>
                  castFromPool(SpellSlotPoolType.SPELLCASTING, newUsed)
                }
                checkboxKeyPrefix={`spell-slots-level-${spellLevel}`}
              />
              <div className="ml-1.25 font-roboto-condensed font-bold uppercase">
                {text.slots}
              </div>
            </div>
          )}
        </div>
      }
    >
      <SpellTable
        character={character}
        equippedItems={equippedItems}
        spells={spells}
        spellLevel={spellLevel}
        spellcasting={spellcasting}
        pactMagic={pactMagic}
        onCastFromPool={castFromPool}
        onCastFeatureSpell={castFeatureSpell}
        text={text}
        lang={lang}
      />
    </SummarySubSection>
  );
}
