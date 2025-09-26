import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
import ToggableHeader from "../../ToggableHeader";
import { useState } from "react";
import { InputField } from "@/components/Base/Form/InputField";
import { Alignment } from "~dtos/enums/alignment";
import { translateOptionText } from "@/pages/dashboard/CharacterBuilder/builder.utils";
import { LIFESTYLES } from "~dtos/constants/lifestyle";
import { Money } from "~dtos/dto/money";
import OptionSelect from "../../OptionSelect";
import { Character } from "~dtos/dto/character-dto";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import ToggableBody from "../../ToggableBody";

interface Props {
  readonly character: Character;
  readonly text: BuilderBackgroundText;
  readonly lang: string;
  readonly onHandleChange: () => void;
  readonly onSelectionChange: (value: UpdateChoiceRequest) => void;
}

function CharacterDetails({
  character,
  text,
  lang,
  onHandleChange,
  onSelectionChange,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const formatCurrency = (cost: Money) => {
    if (cost.value === 0) {
      return "";
    }

    const moreValue = cost.value >= 10 ? "minimum" : "";
    return `(${cost.value} ${cost.currency} ${moreValue})`;
  };

  return (
    <div>
      <ToggableHeader
        title={text.details}
        subtitles={[
          text.characteristics.alignment,
          text.characteristics.faith,
          text.characteristics.lifestyle,
        ]}
        isOpen={isOpen}
        onOpen={(value) => setIsOpen(value)}
      />
      <ToggableBody isOpen={isOpen}>
        <>
          <OptionSelect
            id={"characteristics.alignment"}
            character={character}
            onSelectionChange={onSelectionChange}
            lang={lang}
            label={text.characteristics.alignment}
            text={text.select}
            optionGroup={{
              section: "background",
              type: "alignment",
              isInfinite: false,
              options: Object.values(Alignment).map((alignment) => ({
                text: translateOptionText("alignment", alignment, "background"),
                value: alignment,
              })),
              upgrades: { times: 1 },
            }}
          />

          <InputField
            label={text.characteristics.faith}
            name="characteristics.faith"
            onBlur={onHandleChange}
          />

          <OptionSelect
            id={"characteristics.lifestyle"}
            character={character}
            lang={lang}
            label={text.characteristics.lifestyle}
            onSelectionChange={onSelectionChange}
            text={text.select}
            optionGroup={{
              section: "background",
              type: "lifestyle",
              isInfinite: false,
              options: Object.values(LIFESTYLES).map((lifestyle) => ({
                text: `${translateOptionText(
                  "lifestyle",
                  lifestyle.name,
                  "background",
                )} ${formatCurrency(lifestyle.cost)}`,
                value: lifestyle.name,
              })),
              upgrades: { times: 1 },
            }}
          />
        </>
      </ToggableBody>
    </div>
  );
}
export default CharacterDetails;
