import FormsText from "@/locales/interfaces/FormsText";
import {
  formatCurrency,
  translateOptionText,
} from "@/pages/dashboard/CharacterBuilder/builder.utils";
import OptionSelect from "@/pages/dashboard/CharacterBuilder/components/OptionSelect";
import { LIFESTYLES } from "~dtos/constants/lifestyle";
import { Character } from "~dtos/dto/character-dto";
import { Alignment } from "~dtos/enums/alignment";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { OptionGroup } from "~dtos/types/options.type";

type ChoiceType = "alignment" | "lifestyle";

interface Props {
  readonly type: ChoiceType;
  readonly character: Character;
  readonly lang: string;
  readonly label: string;
  readonly text: FormsText;
  readonly onSelectionChange: (value: UpdateChoiceRequest) => void;
  readonly sortOptions?: boolean;
}

function getOptionGroup(type: ChoiceType): OptionGroup {
  const options =
    type === "alignment"
      ? Object.values(Alignment).map((alignment) => ({
          text: translateOptionText("alignment", alignment, "background"),
          value: alignment,
        }))
      : Object.values(LIFESTYLES).map((lifestyle) => ({
          text: `${translateOptionText(
            "lifestyle",
            lifestyle.name,
            "background",
          )} ${formatCurrency(lifestyle.cost)}`,
          value: lifestyle.name,
        }));

  return {
    section: "background",
    type,
    isInfinite: false,
    options,
    upgrades: { times: 1 },
  };
}

export default function BackgroundCharacteristicSelect({
  type,
  character,
  lang,
  label,
  text,
  onSelectionChange,
  sortOptions,
}: Props) {
  return (
    <OptionSelect
      id={`characteristics.${type}`}
      character={character}
      lang={lang}
      label={label}
      onSelectionChange={onSelectionChange}
      text={text}
      sortOptions={sortOptions}
      optionGroup={getOptionGroup(type)}
    />
  );
}
