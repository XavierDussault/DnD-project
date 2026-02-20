import { useState } from "react";
import clsx from "clsx";
import { SelectField } from "@/components/SelectField";
import ManageXpModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ManageXpModalText";
import { FormInput, FormLabel } from "@/components/Base/Form";
import { useFormContext } from "@/hooks/useFormContext";
import { XP_TABLE } from "~dtos/constants/xp-table";
import { handleKeyboardEvent } from "@/utils/eventHelper";

interface Props {
  readonly text: ManageXpModalText["form"];
  readonly currentXp: number;
  readonly setNewXpTotal: (value: number) => void;
}

function XPModalForm({ text, currentXp, setNewXpTotal }: Props) {
  const levelOptions = Array.from({ length: 20 }, (_, i) => {
    const value = i + 1;
    return { value: value.toString(), text: value.toString() };
  });
  const tabNames: (keyof ManageXpModalText["form"]["tabs"])[] = Object.keys(
    text.tabs,
  ) as (keyof ManageXpModalText["form"]["tabs"])[];

  const [selectedTab, setSelectedTab] = useState(tabNames[0]);

  const { setValue } = useFormContext();

  return (
    <div className="max-w-87.5 mx-auto my-0 flex flex-wrap">
      <div className="mb-2.5 flex w-1/2 items-center">
        <div className="font-roboto-condensed text-sm font-bold">
          <SelectField
            label={text.setLevel}
            id="setLevel"
            options={levelOptions}
            placeHolder={{ value: "", label: "--" }}
            onChange={(e) => {
              const { value } = e.currentTarget;

              setValue("setLevel", value);
              setValue("setXp", "");
              setValue("changeXp", "");
              setNewXpTotal(XP_TABLE[Number.parseInt(value, 10) - 1] ?? 1);
            }}
          />
        </div>
      </div>
      <div className="mb-2.5 flex w-1/2 items-center justify-end">
        <div className="font-roboto-condensed text-sm font-bold">
          <FormLabel htmlFor={"setXP"}> {text.setXp}</FormLabel>
          <FormInput
            name="setXP"
            type="number"
            min={0}
            onChange={(e) => {
              const { value } = e.currentTarget;
              const numericValue = Number.parseInt(value, 10);

              setValue("setLevel", "--");
              setValue("setXP", value);
              setValue("changeXp", "");
              setNewXpTotal(Math.max(numericValue, 0));
            }}
          />
        </div>
      </div>
      <div className="mt-3.75 w-full">
        <div className=" mb-3.75 flex ">
          {tabNames.map((tab) => (
            <div
              key={tab}
              className={clsx(
                [
                  "py-0.75 xp-manager-change-type-active mr-5 cursor-pointer whitespace-nowrap border-b-2 border-b-transparent px-0 font-roboto-condensed text-xs uppercase  text-[#aab0b7]",
                  "text-black",
                  tab === selectedTab ? "border-b-[#96bf6b]" : "",
                ],
              )}
              onClick={() => setSelectedTab(tab)}
              onKeyDown={e=>handleKeyboardEvent(e,()=>setSelectedTab(tab))}
              tabIndex={0}
              role="button"
            >
              {text.tabs[tab]}
            </div>
          ))}
        </div>
        <div>
          <FormInput
            name={"changeXp"}
            type="number"
            placeholder={text.xpPlaceholder}
            min={0}
            onChange={(e) => {
              const { value } = e.currentTarget;
              const numericValue = value ? Number.parseInt(value, 10) : 0;
              setValue("setLevel", "--");
              setValue("setXP", "");
              setValue("changeXp", value);
              setNewXpTotal(
                selectedTab === "addXp"
                  ? currentXp + numericValue
                  :  Math.max(currentXp - numericValue, 0),
              );
            }}
          />
        </div>
      </div>
    </div>
  );
}
export default XPModalForm;
