import CustomSelect from "@/components/CustomSelect";
import BuilderHomeText from "@/locales/interfaces/CharacterBuilder/BuilderHomeText";
import { useTranslation } from "react-i18next";
import { getAdvancementTypes, getHitPointTypes } from "./utils/constants";
import { FormSwitch } from "@/components/Base/Form";

function CharacterPreferenceForm() {
  const { t, i18n } = useTranslation("characterBuilder");

  const PAGE_TEXT: BuilderHomeText = t("home", { returnObjects: true });

  return (
    <>
      <p className="m-0 text-2xl leading-6 tracking-[0.15px]">
        {PAGE_TEXT.title}
      </p>
      <div className="flex flex-col gap-[25px] py-[25px] md:w-3/5">
        <CustomSelect
          name={"advancementType"}
          id={"advancementType"}
          label={PAGE_TEXT.advancement.label}
          description={PAGE_TEXT.advancement.description}
          options={getAdvancementTypes(i18n.language)}
        ></CustomSelect>
        <CustomSelect
          name={"hitPoints"}
          id={"hitPoints"}
          label={PAGE_TEXT.hitPoints.label}
          description={PAGE_TEXT.hitPoints.description}
          options={getHitPointTypes(i18n.language)}
        ></CustomSelect>

        <CustomSelect
          name={"encumbrance"}
          id={"encumbrance"}
          label={PAGE_TEXT.encumbrance.label}
          description={PAGE_TEXT.encumbrance.description}
          options={getHitPointTypes(i18n.language)}
        ></CustomSelect>
        <FormSwitch className="flex flex-col gap-1 items-start">
          <FormSwitch.Label className="m-0 font-roboto-condensed text-base font-bold">
            {PAGE_TEXT.coinWeight.label}
          </FormSwitch.Label>
          <p className="text-sm">{PAGE_TEXT.coinWeight.description}</p>
          <FormSwitch.Input
            name="coinWeight"
            type="checkbox"
          ></FormSwitch.Input>
        </FormSwitch>
      </div>
    </>
  );
}

export default CharacterPreferenceForm;
