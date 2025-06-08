import Loading from "@/components/Loading";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";

import useRouteData from "@/pages/dashboard/Characters/hooks/useRouteData";
import { BACKGROUNDS } from "~dtos/constants/background/background";
import OptionSelect from "../OptionSelect";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { useTranslation } from "react-i18next";
import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/BuilderBackgroundText";
import { OptionGroup } from "~dtos/constants/classes/character-class";
import CharacterDetails from "./partials/CharacterDetails/CharacterDetails";
import PhysicalCharacteristics from "./partials/PhysicalCharacteristics/PhysicalCharacteristics";
import Notes from "./partials/Notes/Notes";
import BackgroundFeature from "./partials/BackgroundFeature";
import SuggestedCharacteristics from "./partials/SuggestedCharacteristics/SuggestedCharacteristics";
import { translateOptionText } from "../../builder.utils";
import { findReferenceBackground } from "~dtos/utils/backgroundUtils";
import { Skill } from "~dtos/constants/skills";
import { Tool } from "~dtos/enums/tools/tool";

function Main() {
  const { characterId } = useRouteData();
  const { t, i18n } = useTranslation("characterBuilder");

  const lang = i18n.language;

  const { character, isPending, error, updateChoice } =
    useCharacter(characterId);

  const handleSelectChange = (updateChoiceRequest: UpdateChoiceRequest) => {
    updateChoice(updateChoiceRequest);
  };

  if (isPending) {
    return <Loading />;
  }

  if (error) {
    throw error;
  }

  const BACKGROUND_TEXT: BuilderBackgroundText = t("background", {
    returnObjects: true,
  });

  /*
  Title
  background Select (includes description)

  skill,tool,language proficiencies (if applicable) (Custom select component)
  background feature (header + toggable content)
  suggested characteristics (header + toggable content)

  separator

 (header + toggable content)
  character details
  physical characteristics
  personal characteristics
  notes
  */

  const referenceBackground =
    character && findReferenceBackground(character.background.feature);

  const backgroundOptions: OptionGroup = {
    section: "background",
    type: "background",
    isInfinite: false,
    options: BACKGROUNDS.map((background) => ({
      text: translateOptionText("background", background.name, "background"),
      value: background.name,
      descriptionEn: background.descriptionEn,
      descriptionFr: background.descriptionFr,
    })),
    updgrades: {
      level: 0,
      times: 1,
    },
  };

  const toolsOption = referenceBackground?.tools?.options
    ? {
        ...referenceBackground.tools.options,
        options: referenceBackground.tools.options.options.map(
          (toolOption: any) => ({
            ...toolOption,
            text: translateOptionText("tools", toolOption.value, "background"),
          }),
        ),
      }
    : undefined;

  const languageOption = referenceBackground?.languages
    ? {
        ...referenceBackground.languages,
        options: referenceBackground.languages.options.map(
          (langOption: any) => ({
            ...langOption,
            text: translateOptionText(
              "languages",
              langOption.value,
              "background",
            ),
          }),
        ),
      }
    : undefined;

  // TODO add custom background option dans fields

  return (
    <div>
      {character && (
        <>
          <div className="mb-5 border-b border-[#eaeaea] pb-5 gap-2 flex flex-col">
            <div className="mb-2.5 text-center text-2xl md:text-left">
              {BACKGROUND_TEXT.title}
            </div>
            <OptionSelect
              id={"background"}
              lang={lang}
              optionGroup={backgroundOptions}
              text={BACKGROUND_TEXT.select}
              character={character}
              onSelectionChange={(value) => handleSelectChange(value)}
            />

            {referenceBackground?.skills && (
              <div>
                <div>
                  <span className="font-bold mr-[5px]">
                    {`${BACKGROUND_TEXT.skillSection.header}:`}
                  </span>
                  <div className="inline">
                    {(referenceBackground?.skills.proficiencie as Skill[])
                      .map(
                        (skill) =>
                          BACKGROUND_TEXT.skillSection.values[skill.name],
                      )
                      .join(", ")}
                  </div>
                </div>
              </div>
            )}

            {referenceBackground?.tools && (
              <div>
                <div>
                  <span className="font-bold mr-[5px]">
                    {`${BACKGROUND_TEXT.toolSection.header}:`}
                  </span>
                  <div className="inline">
                    {(referenceBackground.tools.proficiencie as Tool[])
                      .map(
                        (tool) => BACKGROUND_TEXT.toolSection.values[tool.name],
                      )
                      .join(", ")}
                  </div>
                  {toolsOption &&
                    Array(toolsOption.updgrades.times)
                      .fill(null)
                      .map((_, i) => (
                        <OptionSelect
                          id={`${toolsOption.section}.${toolsOption.type}.${i}`}
                          key={`${toolsOption.section}.${toolsOption.type}.${i}`}
                          lang={lang}
                          optionGroup={toolsOption}
                          text={BACKGROUND_TEXT.select}
                          character={character}
                          onSelectionChange={(value) =>
                            handleSelectChange(value)
                          }
                        />
                      ))}
                </div>
              </div>
            )}

            {referenceBackground?.languages && (
              <div>
                <div>
                  <span className="font-bold mr-[5px]">
                    {`${BACKGROUND_TEXT.language}:`}
                  </span>
                </div>
                {languageOption &&
                  Array(languageOption.updgrades.times)
                    .fill(null)
                    .map((_, i) => (
                      <OptionSelect
                        id={`${languageOption.section}.${languageOption.type}.${i}`}
                        key={`${languageOption.section}.${languageOption.type}.${i}`}
                        lang={lang}
                        optionGroup={languageOption}
                        text={BACKGROUND_TEXT.select}
                        character={character}
                        onSelectionChange={(value) => handleSelectChange(value)}
                      />
                    ))}
              </div>
            )}

            {character.background.feature && (
              <BackgroundFeature
                text={BACKGROUND_TEXT}
                feature={referenceBackground?.feature}
                lang={lang}
              />
            )}
            {character.background.characteristics && (
              <SuggestedCharacteristics
                text={BACKGROUND_TEXT}
                characteristics={referenceBackground?.characteristics}
                lang={lang}
              />
            )}
          </div>
          <CharacterDetails />
          <PhysicalCharacteristics />
          <Notes />
        </>
      )}
    </div>
  );
}
export default Main;
