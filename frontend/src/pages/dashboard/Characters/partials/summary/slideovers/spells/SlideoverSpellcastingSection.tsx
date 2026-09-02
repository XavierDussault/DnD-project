import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import { getAvailableSpellLevelRange } from "@/pages/dashboard/Characters/utils/spellsUtils";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { SpellAttackSource } from "../../../actions/attackTable/SpellAttack";
import { useCastFromItem } from "../../../spells/hooks/useCastFromItem";
import { useCastFromPool } from "../../../spells/hooks/useCastFromPool";
import {
  useSpellEquipmentAvailability,
  useSpellSlotAvailability,
} from "../../../spells/hooks/useSpellAvailability";
import useSpellcastingSlots from "../../../spells/hooks/useSpellcastingSlots";
import { useSpellScaling } from "../../../spells/hooks/useSpellScaling";
import SpellCastButtons from "./SpellCastButtons";
import SpellLevelStepper from "./SpellLevelStepper";
import SpellScalingSummary from "./SpellScalingSummary";

interface Props {
  readonly spellSource: SpellAttackSource;
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly baseSpellLevel: number;
  readonly text: SpellCardText["description"]["spellCasting"];
}

export default function SlideoverSpellcastingSection({
  spellSource,
  character,
  equippedItems,
  baseSpellLevel,
  text,
}: Props) {
  const [spellLevel, setSpellLevel] = useState<number>(baseSpellLevel);
  const { spell, equipmentSpellConfig, sourceEquipment } = spellSource;

  const { spellcasting, pactMagic } = useSpellSlotAvailability(
    character,
    spellLevel,
  );
  const { maxSpellLevel } = useSpellcastingSlots(character);
  const equipmentAvailability = useSpellEquipmentAvailability(
    spellSource,
    character,
    equippedItems,
  );
  const { damage, extraDamage, damageBonus, rays, targets, area, duration } =
    useSpellScaling(spell, character.maxLevel, spellLevel);

  const castFromPool = useCastFromPool(character, spellLevel);
  const castFromItem = useCastFromItem(
    character,
    equipmentSpellConfig,
    equipmentAvailability,
  );

  const levelRange = getAvailableSpellLevelRange(spellSource, maxSpellLevel);
  const canChangeLevel = levelRange.max > levelRange.min;

  return (
    <div className="mt-2.5 flex flex-col gap-2.5 border-t border-t-[#eaeaea] pt-2.5 text-sm leading-none">
      <div className="flex items-center">
        {spellcasting.applicable ||
          pactMagic.applicable ||
          (equipmentAvailability.applicable && (
            <div className="mr-1.25 font-roboto-condensed font-bold uppercase">
              {text.cast}
            </div>
          ))}

        <div className="gap-1.25 flex flex-1 items-center">
          <SpellCastButtons
            spellSource={spellSource}
            spellcasting={spellcasting}
            pactMagic={pactMagic}
            equipmentAvailability={equipmentAvailability}
            onCastFromPool={castFromPool}
            onCastFromItem={castFromItem}
            text={text}
          />
        </div>
        {spell.level !== 0 && (
          <SpellLevelStepper
            spellLevel={spellLevel}
            minLevel={levelRange.min}
            maxLevel={levelRange.max}
            canChangeLevel={canChangeLevel}
            onLevelChange={setSpellLevel}
            text={text}
          />
        )}
      </div>
      {sourceEquipment?.uses?.recharge && (
        <div className="text-sm leading-none">
          {`${equipmentAvailability.maxCharges} ${
            equipmentAvailability.maxCharges === 1 ? text.charge : text.charges
          }, ${text.recharge}: ${
            text.slotRecharge[sourceEquipment.uses.recharge]
          }`}
        </div>
      )}
      <SpellScalingSummary
        spell={spell}
        damage={damage}
        extraDamage={extraDamage}
        damageBonus={damageBonus}
        rays={rays}
        targets={targets}
        area={area}
        duration={duration}
        text={text}
      />
    </div>
  );
}
