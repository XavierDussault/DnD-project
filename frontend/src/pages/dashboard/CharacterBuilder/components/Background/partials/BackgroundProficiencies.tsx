import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
import { Skill } from "~dtos/constants/skills";
import { Character } from "~dtos/dto/character-dto";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { Background } from "~dtos/types/background.type";
import { Tool } from "~dtos/types/tool.type";
import { translateOptionText } from "../../../builder.utils";
import OptionSelect from "../../OptionSelect";

interface Props {
  readonly character: Character;
  readonly referenceBackground?: Background;
  readonly text: BuilderBackgroundText;
  readonly lang: string;
  readonly onSelectionChange: (value: UpdateChoiceRequest) => void;
}
function BackgroundProficiencies({
  character,
  referenceBackground = undefined,
  text,
  lang,
  onSelectionChange,
}: Props) {
  const toolsOption = referenceBackground?.tools?.options
    ? {
        ...referenceBackground.tools.options,
        options: referenceBackground.tools.options.options.map(
          (toolOption) => ({
            ...toolOption,
            text: translateOptionText("tools", toolOption.value, "background"),
          }),
        ),
      }
    : undefined;

  const languageOption = referenceBackground?.languages
    ? {
        ...referenceBackground.languages,
        options: referenceBackground.languages.options.map((langOption) => ({
          ...langOption,
          text: translateOptionText(
            "languages",
            langOption.value,
            "background",
          ),
        })),
      }
    : undefined;

  return (
    <>
      {referenceBackground?.skills && (
        <div>
          <div>
            <span className="mr-1.25 font-bold">
              {`${text.skillSection.header}:`}
            </span>
            <div className="inline">
              {(referenceBackground?.skills.proficiencie as Skill[])
                .map((skill) => text.skillSection.values[skill.name])
                .join(", ")}
            </div>
          </div>
        </div>
      )}
      {referenceBackground?.tools && (
        <div>
          <div>
            <span className="mr-1.25 font-bold">
              {`${text.toolSection.header}:`}
            </span>
            <div className="inline">
              {(referenceBackground.tools.proficiencie as Tool[])
                .map(
                  (tool) =>
                    text.toolSection.values[
                      tool.name as keyof typeof text.toolSection.values
                    ],
                )
                .join(", ")}
            </div>
            {toolsOption &&
              Array.from({ length: toolsOption.upgrades.times })
                .fill(null)
                .map((_, i) => (
                  <OptionSelect
                    id={`${toolsOption.section}.${toolsOption.type}.${i}`}
                    key={`${toolsOption.section}.${toolsOption.type}.${i}`}
                    lang={lang}
                    optionGroup={toolsOption}
                    text={text.select}
                    character={character}
                    onSelectionChange={onSelectionChange}
                  />
                ))}
          </div>
        </div>
      )}
      {referenceBackground?.languages && (
        <div>
          <div>
            <span className="mr-1.25 font-bold">{`${text.language}:`}</span>
          </div>
          {languageOption &&
            Array.from({ length: languageOption.upgrades.times })
              .fill(null)
              .map((_, i) => (
                <OptionSelect
                  id={`${languageOption.section}.${languageOption.type}.${i}`}
                  key={`${languageOption.section}.${languageOption.type}.${i}`}
                  lang={lang}
                  optionGroup={languageOption}
                  text={text.select}
                  character={character}
                  onSelectionChange={onSelectionChange}
                />
              ))}
        </div>
      )}
    </>
  );
}
export default BackgroundProficiencies;
