import { TextArea } from "@/components/Base/Form/TextArea";
import { useFormContext } from "@/hooks/useFormContext";
import CharacterBackgroundText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterBackgroundText";
import CharacteristicTable from "@/pages/dashboard/CharacterBuilder/components/Background/partials/CharacteristicTable";
import CharacterFormProvider from "@/pages/dashboard/FormProviders/CharacterFormProvider";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { toastSuccess } from "@/utils/notification";
import { Character, CharacterUpdatable } from "~dtos/dto/character-dto";
import { findReferenceBackground } from "~dtos/utils/backgroundUtils";
import useCharacterBackground from "../../hooks/useCharacterBackground";
import { CharacterTraitType } from "../../utils/enum/character-trait-type";
import { DisplayMode } from "../../utils/enum/displayMode";
import { useSlideoverManager } from "../slideover/useSlideoverManager";

interface Props {
  readonly character: Character;
  readonly trait: CharacterTraitType;
  readonly placeholder: string;
  readonly text: CharacterBackgroundText["characteristicsSection"];
  readonly lang: string;
}

export default function CharacterTrait({
  character,
  trait,
  placeholder,
  text,
  lang,
}: Props) {
  const characteristicsReferenceBackground = findReferenceBackground(
    character.background.characteristics,
  );
  const label = text[trait];
  const value = character.characteristics[trait];
  const { updateCharacteristics } = useCharacterBackground(character.id);
  const { getValues } = useFormContext<CharacterUpdatable>();

  const handleUpdateTraits = () => {
    updateCharacteristics(
      {
        [trait]: getValues().characteristics?.[trait]?.trim(),
      },
      { onSuccess: () => toastSuccess(text.characteristicsUpdated) },
    );
  };

  const openTraitSlideover = useSlideoverManager(
    {
      title: label,
      content: (
        <CharacterFormProvider character={character}>
          <div className="mt-2.5">
            <TextArea
              rows={1}
              placeholder={text.textAreaPlaceHolder(label)}
              name={`characteristics.${trait}`}
              onBlur={handleUpdateTraits}
            />
            <div className="box-border">
              <div className="text-sm leading-4">
                <div className="mt-5">
                  <h2>{text.suggestions}</h2>
                  <p>{text.characteristicDescriptions[trait]}</p>
                  {characteristicsReferenceBackground ? (
                    <CharacteristicTable
                      title={label}
                      character={character}
                      characteristics={
                        characteristicsReferenceBackground?.characteristics[
                          trait
                        ]
                      }
                      sectionKey={trait}
                      addText={text.addAction}
                      randomText={text.random}
                      lang={lang}
                      toastText={text.characteristicsUpdated}
                      mode={DisplayMode.COMPACT}
                    />
                  ) : (
                    <p>{text.chooseBackground}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </CharacterFormProvider>
      ),
      deps: [text],
    },
    trait,
  );

  return (
    <div
      className="mb-3 cursor-pointer"
      onClick={openTraitSlideover}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => handleKeyboardEvent(e, openTraitSlideover)}
    >
      <div className="font-roboto-condensed font-bold leading-[1.2]">
        {label}
      </div>
      <div
        className={`whitespace-pre-wrap text-xs ${
          value ? "" : "text-[#75838b]"
        }`}
      >
        {value ?? placeholder}
      </div>
    </div>
  );
}
