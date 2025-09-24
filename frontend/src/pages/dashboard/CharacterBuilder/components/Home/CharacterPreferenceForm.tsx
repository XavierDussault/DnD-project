import CustomSelect from "@/components/Select/CustomSelect";
import BuilderSettingsText from "@/locales/interfaces/CharacterBuilder/BuilderHomeText";
import { useTranslation } from "react-i18next";
import {
  getAdvancementTypes,
  getEncumbranceType,
  getHitPointTypes,
} from "./utils/constants";
import { FormSwitch } from "@/components/Base/Form";
import { useFormContext } from "react-hook-form";
import { CharacterUpdatable } from "~dtos/dto/character-dto";
import { useCallback } from "react";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import Loading from "@/components/Loading";
import useRouteData from "@/pages/dashboard/Characters/hooks/useRouteData";

function CharacterPreferenceForm() {
  const { characterId } = useRouteData();

  const { updatePreferences, isPending } = useCharacter(characterId);

  const { t, i18n } = useTranslation("characterBuilder");
  const PAGE_TEXT = t("settings", {
    returnObjects: true,
  }) as BuilderSettingsText;
  const { getValues, control } = useFormContext<CharacterUpdatable>();

  const characterPreferences = getValues().preferences;

  const changePreferences = useCallback(
    (field: string, value: string | boolean) => {
      updatePreferences({ ...getValues().preferences, [field]: value });
    },
    [updatePreferences],
  );

  if (isPending) {
    return <Loading />;
  }

  return (
    <>
      <p className="m-0 text-2xl leading-6 tracking-[0.15px]">
        {PAGE_TEXT.title}
      </p>
      <div className="flex flex-col gap-[25px] py-[25px] md:w-3/5">
        <CustomSelect
          name="preferences.advancementType"
          id="advancementType"
          label={PAGE_TEXT.advancement.label}
          description={PAGE_TEXT.advancement.description}
          options={getAdvancementTypes(i18n.language)}
          control={control}
          value={characterPreferences.advancementType}
          onChange={(value) => changePreferences("advancementType", value)}
        />
        <CustomSelect
          name="preferences.hitPointType"
          id="hitPointType"
          label={PAGE_TEXT.hitPoints.label}
          description={PAGE_TEXT.hitPoints.description}
          options={getHitPointTypes(i18n.language)}
          control={control}
          value={characterPreferences.hitPointType}
          onChange={(value) => changePreferences("hitPointType", value)}
        />
        <CustomSelect
          name="preferences.encumbranceType"
          id="encumbranceType"
          label={PAGE_TEXT.encumbrance.label}
          description={PAGE_TEXT.encumbrance.description}
          options={getEncumbranceType(i18n.language)}
          control={control}
          value={characterPreferences.encumbranceType}
          onChange={(value) => changePreferences("encumbranceType", value)}
        />
        <FormSwitch className="flex flex-col gap-1 items-start">
          <FormSwitch.Label className="m-0 font-roboto-condensed text-base font-bold">
            {PAGE_TEXT.coinWeight.label}
          </FormSwitch.Label>
          <p className="text-sm">{PAGE_TEXT.coinWeight.description}</p>
          <FormSwitch.Input
            name="preferences.coinWeight"
            type="checkbox"
            onChange={() =>
              changePreferences("coinWeight", !characterPreferences.coinWeight)
            }
          />
        </FormSwitch>
      </div>
    </>
  );
}

export default CharacterPreferenceForm;
