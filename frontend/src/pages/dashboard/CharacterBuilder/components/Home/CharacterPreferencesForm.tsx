import CustomSelect from "@/components/CustomSelect";
import BuilderHomeText from "@/locales/interfaces/CharacterBuilder/BuilderHomeText";
import { useTranslation } from "react-i18next";
import {
  getAdvancementTypes,
  getEncumbranceType,
  getHitPointTypes,
} from "./utils/constants";
import { FormSwitch } from "@/components/Base/Form";
import { useFormContext } from "react-hook-form";
import { Character } from "~dtos/dto/character-dto";
import { useEffect, useState } from "react";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import { useLocation } from "react-router-dom";

function CharacterPreferenceForm() {
  const { t, i18n } = useTranslation("characterBuilder");

  const PAGE_TEXT: BuilderHomeText = t("home", { returnObjects: true });
  const { updatePreferences } = useCharacter();
  const { getValues, control } = useFormContext<Character>();
  const characterPreferences = getValues().preferences;

  const [selectedAdvancement, setSelectedAdvancement] = useState<string>(
    characterPreferences.advancementType
  );
  const [selectedHitPoints, setSelectedHitPoints] = useState<string>(
    characterPreferences.hitPointType
  );

  const [selectedEncumbrance, setSelectedEncumbrance] = useState<string>(
    characterPreferences.encumbranceType
  );

  const [checkedCoinWeight, setCheckedCoinWeight] = useState<boolean>(
    characterPreferences.coinWeight
  );

  /* updatePreferences({
    advancementType: selectedAdvancement,
    hitPointType: selectedHitPoints,
    encumbranceType: selectedEncumbrance,
    coinWeight: checkedCoinWeight,
  }); */

  return (
    <>
      <p className="m-0 text-2xl leading-6 tracking-[0.15px]">
        {PAGE_TEXT.title}
      </p>
      <div className="flex flex-col gap-[25px] py-[25px] md:w-3/5">
        <CustomSelect
          name={"preferences.advancementType"}
          id={"advancementType"}
          label={PAGE_TEXT.advancement.label}
          description={PAGE_TEXT.advancement.description}
          options={getAdvancementTypes(i18n.language)}
          control={control}
          value={selectedAdvancement}
          onChange={(value) => setSelectedAdvancement(value)}
        ></CustomSelect>
        <CustomSelect
          name={"preferences.hitPointType"}
          id={"hitPointType"}
          label={PAGE_TEXT.hitPoints.label}
          description={PAGE_TEXT.hitPoints.description}
          options={getHitPointTypes(i18n.language)}
          control={control}
          value={selectedHitPoints}
          onChange={(value) => setSelectedHitPoints(value)}
        ></CustomSelect>

        <CustomSelect
          name={"preferences.encumbranceType"}
          id={"encumbranceType"}
          label={PAGE_TEXT.encumbrance.label}
          description={PAGE_TEXT.encumbrance.description}
          options={getEncumbranceType(i18n.language)}
          control={control}
          value={selectedEncumbrance}
          onChange={(value) => setSelectedEncumbrance(value)}
        ></CustomSelect>
        <FormSwitch className="flex flex-col gap-1 items-start">
          <FormSwitch.Label className="m-0 font-roboto-condensed text-base font-bold">
            {PAGE_TEXT.coinWeight.label}
          </FormSwitch.Label>
          <p className="text-sm">{PAGE_TEXT.coinWeight.description}</p>
          <FormSwitch.Input
            name="preferences.coinWeight"
            type="checkbox"
            checked={characterPreferences.coinWeight}
            onClick={() => {
              setCheckedCoinWeight(!checkedCoinWeight);
            }}
          ></FormSwitch.Input>
        </FormSwitch>
      </div>
    </>
  );
}

export default CharacterPreferenceForm;
