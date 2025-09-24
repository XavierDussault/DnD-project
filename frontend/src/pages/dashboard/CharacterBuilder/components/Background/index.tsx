import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import useRouteData from "@/pages/dashboard/Characters/hooks/useRouteData";
import { BACKGROUNDS } from "~dtos/constants/background/background";
import OptionSelect from "../OptionSelect";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { useTranslation } from "react-i18next";
import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
import { OptionGroup } from "~dtos/constants/classes/character-class";
import CharacterDetails from "./partials/CharacterDetails";
import PhysicalCharacteristics from "./partials/PhysicalCharacteristics";
import Notes from "./partials/Notes";
import BackgroundFeature from "./partials/BackgroundFeature";
import SuggestedCharacteristics from "./partials/SuggestedCharacteristics";
import { translateOptionText } from "../../builder.utils";
import { findReferenceBackground } from "~dtos/utils/backgroundUtils";
import BackgroundProficiencies from "./partials/BackgroundProficiencies";
import { useFormContext } from "@/hooks/useFormContext";
import { Character } from "~dtos/dto/character-dto";
import PersonalCharacteristics from "./partials/PersonalCharacteristics";
import useCharacterBackground from "@/pages/dashboard/Characters/hooks/useCharacterBackground";

function Main() {
  const { characterId } = useRouteData();
  const { t, i18n } = useTranslation("characterBuilder");

  const lang = i18n.language;

  const { character, error, updateChoice } = useCharacter(characterId);
  const { updateCharacteristics } = useCharacterBackground(characterId);

  const { getValues, formState } = useFormContext<Character>();

  const handleSelectChange = (updateChoiceRequest: UpdateChoiceRequest) => {
    updateChoice(updateChoiceRequest);
  };

  const handleCharacteristicChange = () => {
    const allValues = getValues();
    const dirtyFields = formState.dirtyFields.characteristics ?? {};

    const dirtyCharacteristics = Object.keys(dirtyFields).reduce(
      (acc, key) => {
        acc[key as keyof typeof allValues.characteristics] =
          allValues.characteristics[
            key as keyof typeof allValues.characteristics
          ]?.trim();
        return acc;
      },
      {} as Partial<typeof allValues.characteristics>,
    );

    if (Object.keys(dirtyCharacteristics).length > 0) {
      updateCharacteristics(dirtyCharacteristics);
    }
  };

  if (error) {
    throw error;
  }

  const BACKGROUND_TEXT = t("background", {
    returnObjects: true,
  }) as BuilderBackgroundText;

  const referenceFeatureBackground =
    character && findReferenceBackground(character.background.feature);

  const referenceCharacteristicsBackground =
    character && findReferenceBackground(character.background.characteristics);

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
    upgrades: {
      times: 1,
    },
  };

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

            <BackgroundProficiencies
              character={character}
              referenceBackground={referenceFeatureBackground}
              text={BACKGROUND_TEXT}
              lang={lang}
              onSelectionChange={(value) => handleSelectChange(value)}
            />

            {character.background.feature && (
              <BackgroundFeature
                text={BACKGROUND_TEXT}
                feature={referenceFeatureBackground?.feature}
                lang={lang}
              />
            )}
            {character.background.characteristics &&
              referenceCharacteristicsBackground && (
                <SuggestedCharacteristics
                  text={BACKGROUND_TEXT}
                  character={character}
                  characteristics={
                    referenceCharacteristicsBackground?.characteristics
                  }
                  lang={lang}
                />
              )}
          </div>
          <div className="flex flex-col gap-2">
            <CharacterDetails
              character={character}
              text={BACKGROUND_TEXT}
              lang={lang}
              onHandleChange={handleCharacteristicChange}
              onSelectionChange={(value) => handleSelectChange(value)}
            />
            <PhysicalCharacteristics
              text={BACKGROUND_TEXT}
              onHandleChange={handleCharacteristicChange}
            />
            <PersonalCharacteristics
              text={BACKGROUND_TEXT}
              character={character}
              lang={lang}
              characteristics={
                referenceCharacteristicsBackground?.characteristics
              }
            />
            <Notes text={BACKGROUND_TEXT} character={character} />
          </div>
        </>
      )}
    </div>
  );
}
export default Main;
