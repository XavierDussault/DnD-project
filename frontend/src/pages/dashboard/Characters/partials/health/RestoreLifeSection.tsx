import Checkbox from "@/components/CheckBox";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import clsx from "clsx";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import useCharacterSheet from "../../hooks/useCharacterSheet";

interface Props {
  readonly characterSheet: CharacterSheet;
  readonly totalHp: number;
  readonly text: CharacterSheetText["hitPoints"];
}

export default function RestoreLifeSection({
  characterSheet,
  totalHp,
  text,
}: Props) {
  const [checkedOption, setCheckedOption] = useState<"fullHP" | "1HP" | null>(
    null,
  );

  const { updateSheet } = useCharacterSheet(characterSheet.id);

  const { i18n } = useTranslation();
  const lang = i18n.language;

  const RESTORE_LIFE_OPTIONS = [
    { value: "fullHP", label: text.restoreLifeWithFullHP },
    { value: "1HP", label: text.restoreLifeWith1HP },
  ] as const;

  const handleUpdateSheet = () => {
    updateSheet(
      {
        hitPoints: {
          currentHP: checkedOption === "fullHP" ? totalHp : 1,
          deathSaves: {
            success: 0,
            failure: 0,
          },
        },
      },
      { onSuccess: () => setCheckedOption(null) },
    );
  };

  return (
    <div className="border-b border-theme-1/60 pb-5">
      <h2 className="mb-2.5 font-roboto-condensed text-xl font-bold uppercase">
        {text.restoreLife}
      </h2>
      <div className="my-1.25 rounded-sm border border-[#eaeaea] bg-white">
        {RESTORE_LIFE_OPTIONS.map((option) => (
          <div
            className={clsx(
              "not-first:border-t not-first:border-dotted not-first:border-[#f2f2f2] relative flex cursor-pointer p-2.5 ",
              checkedOption === option.value && "font-bold",
              checkedOption !== null &&
                checkedOption !== option.value &&
                "bg-[#f2f2f2] text-[#aaaaaa]",
              `not-first:before:left-8.25 not-first:before:p-1.25 not-first:before:-top-2.75 not-first:before:absolute not-first:before:bg-transparent not-first:before:text-[11px] not-first:before:uppercase not-first:before:leading-none not-first:before:text-[#979a9e] ${
                lang === "en"
                  ? "not-first:before:content-['or']"
                  : "not-first:before:content-['ou']"
              }`,
            )}
            key={option.value}
          >
            <Checkbox
              checked={checkedOption === option.value}
              onChange={() => setCheckedOption(option.value)}
              label={option.label}
            />
          </div>
        ))}
      </div>
      {checkedOption !== null && (
        <div className="flex flex-row justify-center gap-2">
          <button
            className="py-2.25 px-3.75 duration-50 inline-block rounded-sm border border-transparent bg-theme-1 text-[10px] font-normal uppercase text-white transition-all hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa]"
            onClick={handleUpdateSheet}
          >
            {text.applyChanges}
          </button>
          <button
            className="py-2.25 px-3.75 duration-50 inline-block rounded-sm border border-theme-1 bg-[#fefefe] text-[10px] font-normal uppercase text-theme-1 transition-all hover:shadow-[0_0_2px_color-mix(in_srgb,#c53131,#232b2f_20%)] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa]"
            onClick={() => setCheckedOption(null)}
          >
            {text.cancel}
          </button>
        </div>
      )}
    </div>
  );
}
