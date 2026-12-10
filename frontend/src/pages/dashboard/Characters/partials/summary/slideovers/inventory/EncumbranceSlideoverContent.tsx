import CharacterInventoryText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterInventoryText";
import Paragraph from "@/pages/dashboard/CharacterBuilder/components/Paragraph";
import useCharacterEncumbrance from "@/pages/dashboard/Characters/hooks/useCharacterEncumbrance";
import { Character } from "~dtos/dto/character-dto";
import { EncumbraceType } from "~dtos/enums/encumbrance-type";

interface Props {
  readonly character: Character;
  readonly text: CharacterInventoryText["encumbrance"];
}

function WeightLine({
  label,
  weight,
}: Readonly<{ label: string; weight: number }>) {
  return (
    <div className="mb-1.25">
      <span className="mr-1.25">{label}:</span>
      <span>
        <span className="text-[#12181c]">
          <span>{weight}</span>
          <span className="ml-0.75 text-[10px] text-[color-mix(in_srgb,#12181c,transparent_60%)]">
            lbs.
          </span>
        </span>
      </span>
    </div>
  );
}

export default function EncumbranceSlideoverContent({
  character,
  text,
}: Props) {
  const {
    carriedWeight,
    coinWeight,
    encumberedThreshold,
    encumbranceType,
    heavilyEncThreshold,
    immobileThreshold,
  } = useCharacterEncumbrance(character);

  return (
    <div>
      <div>
        <WeightLine label={text.carryingCapacity} weight={immobileThreshold} />
        <WeightLine label={text.pushDragLift} weight={immobileThreshold * 2} />
        {encumbranceType === EncumbraceType.VARIANT && (
          <>
            <WeightLine
              label={text.encumberedWeight}
              weight={encumberedThreshold}
            />
            <WeightLine
              label={text.heavilyEncumberedWeight}
              weight={heavilyEncThreshold}
            />
          </>
        )}
      </div>
      <h2 className="ct-sidebar__subheading">
        {text.currentWeightDistribution}
      </h2>
      <div>
        <WeightLine label={text.items} weight={carriedWeight} />
        {!character.preferences.coinWeight && (
          <WeightLine label={text.coins} weight={coinWeight} />
        )}
      </div>
      <h2 className="ct-sidebar__subheading">{text[encumbranceType].title}</h2>
      <Paragraph
        key={encumbranceType}
        paragraph={{ content: text[encumbranceType].description }}
      />
    </div>
  );
}
