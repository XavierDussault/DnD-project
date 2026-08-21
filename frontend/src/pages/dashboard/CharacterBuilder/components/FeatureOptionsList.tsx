import FormsText from "@/locales/interfaces/FormsText";
import { Character } from "~dtos/dto/character-dto";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { OptionGroup } from "~dtos/types/options.type";
import OptionSelect from "./OptionSelect";

interface Props {
  readonly optionsGroup: OptionGroup[];
  readonly lang: string;
  readonly text: FormsText;
  readonly character: Character | undefined;
  readonly isGroupVisible?: (optionGroup: OptionGroup) => boolean;
  readonly transformGroup?: (optionGroup: OptionGroup) => OptionGroup;
  readonly buildKey: (optionGroup: OptionGroup, groupIndex: number) => string;
  readonly buildId: (
    optionGroup: OptionGroup,
    groupIndex: number,
    choiceIndex: number,
  ) => string;
  readonly onSelectionChange: (value: UpdateChoiceRequest) => void;
  readonly displayFull?: boolean;
}

function FeatureOptionsList({
  optionsGroup,
  lang,
  text,
  character,
  isGroupVisible = () => true,
  transformGroup = (g) => g,
  buildKey,
  buildId,
  onSelectionChange,
  displayFull = false,
}: Props) {
  console.log(optionsGroup);

  return (
    <>
      {optionsGroup.map((optionGroup, groupIndex) => {
        if (!isGroupVisible(optionGroup)) {
          return null;
        }
        return (
          <div key={buildKey(optionGroup, groupIndex)}>
            {Array.from({ length: optionGroup.upgrades.times }).map((_, i) => (
              <OptionSelect
                id={buildId(optionGroup, groupIndex, i)}
                key={`${buildKey(optionGroup, groupIndex)}[${i}]`}
                lang={lang}
                optionGroup={transformGroup(optionGroup)}
                text={text}
                character={character}
                onSelectionChange={onSelectionChange}
              />
            ))}
          </div>
        );
      })}
    </>
  );
}
export default FeatureOptionsList;
