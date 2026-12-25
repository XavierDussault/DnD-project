import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import RestText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/RestText";
import DelayedActionButton from "@/pages/dashboard/CharacterBuilder/components/DelayedActionButton";
import Paragraph from "@/pages/dashboard/CharacterBuilder/components/Paragraph";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { RestType } from "~dtos/enums/rest-type";
import useCharacterRest from "../../hooks/useCharacterRest";
import { useCharacterSheetSlideover } from "../slideover/useCharacterSheetSlideover";
import RestRecoverySection from "./RestRecoverySection";
import { getRestRecoverySources } from "./restUtils";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly maxHitPoints: number;
  readonly text: RestText;
  readonly actionText: CharacterSheetText["actions"];
}

export default function LongRestSlideoverContent({
  character,
  characterSheet,
  maxHitPoints,
  text,
  actionText,
}: Props) {
  const { takeRest, isPending } = useCharacterRest(
    character.id,
    characterSheet.id,
  );
  const { closeSlider } = useCharacterSheetSlideover();
  const canStart = characterSheet.hitPoints.currentHP >= 1;
  const recoverySources = getRestRecoverySources(
    character,
    RestType.LONG,
    text,
    actionText,
  );

  const submitRest = () => {
    if (isPending) {
      return;
    }
    takeRest(
      {
        restType: RestType.LONG,
        hitDiceUsed: [],
        hitPointsRecovered: 0,
        maxHitPoints,
      },
      { onSuccess: closeSlider },
    );
  };

  return (
    <div className="mt-2.5">
      {text.long.description.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}

      <RestRecoverySection
        recoverySources={recoverySources}
        title={text.recover}
      />

      <div className="mt-6.25 flex justify-center gap-2.5">
        {canStart ? (
          <DelayedActionButton
            text={{
              baseText: text.short.takeRest,
              confirm: text.confirm,
            }}
            onConfirm={submitRest}
            className="gap-1.25 py-2.25 duration-50 px-3.75 inline-flex items-center rounded-sm border border-theme-1 bg-theme-1 text-[10px] uppercase leading-none tracking-normal text-white transition-all hover:bg-[color-mix(in_srgb,#C53131,#232b2f_20%)] hover:text-white"
            disabled={!canStart}
          />
        ) : (
          <p role="alert" className="text-red-700">
            {text.long.cannotStart}
          </p>
        )}
      </div>

      <div className="mt-4 border-t border-[color-mix(in_srgb,#C53131,transparent_60%)] pt-4">
        {text.long.benefitsDescription.paragraphs.map((paragraph, index) => (
          <Paragraph key={paragraph.content[index]} paragraph={paragraph} />
        ))}
        {text.long.interruptionsDescription.paragraphs.map(
          (paragraph, index) => (
            <Paragraph key={paragraph.content[index]} paragraph={paragraph} />
          ),
        )}
      </div>
    </div>
  );
}
