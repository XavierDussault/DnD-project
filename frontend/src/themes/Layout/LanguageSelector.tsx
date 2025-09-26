import clsx from "clsx";
import { useForm } from "react-hook-form";
import CustomSelect from "@/components/Select/CustomSelect";
import { getLanguages } from "@/pages/dashboard/Characters/utils/constants";

interface Props {
  readonly activeMobileMenu: boolean;
  readonly selectedLanguage: string;
  readonly setSelectedLanguage: (language: string) => void;
}

export default function LanguageSelector({
  activeMobileMenu,
  selectedLanguage,
  setSelectedLanguage,
}: Props) {
  const { control } = useForm();

  return (
    <div className="mt-auto w-full">
      <CustomSelect
        id="language"
        options={getLanguages()}
        name="language"
        value={selectedLanguage}
        control={control}
        onChange={(language) => setSelectedLanguage(language)}
        className={clsx([
          "mt-3 w-full",
          {
            " group-[.side-menu--collapsed.side-menu--on-hover]:block group-[.side-menu--collapsed]:hidden":
              !activeMobileMenu,
          },
        ])}
      />
      <div
        className={clsx([
          "hidden text-center",
          {
            "group-[.side-menu--collapsed.side-menu--on-hover]:hidden group-[.side-menu--collapsed]:block":
              !activeMobileMenu,
          },
        ])}
      >
        <span className="uppercase">
          {getLanguages().find(
            (language) => language.value === selectedLanguage,
          )?.value ?? "EN"}
        </span>
      </div>
    </div>
  );
}
