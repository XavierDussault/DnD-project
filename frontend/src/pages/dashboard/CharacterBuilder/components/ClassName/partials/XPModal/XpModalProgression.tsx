import { useTranslation } from "react-i18next";
import { getLevelProgression } from "../../utils/classUtils";

interface Props {
  readonly currentXp: number;
}

function XpModalProgression({ currentXp }: Props) {
  const { t } = useTranslation("characterBuilder", {
    keyPrefix: "className.xpModal.progression",
  });

  const { currentLevel, nextLevel, progression, previousLevelXp, nextLevelXp } =
    getLevelProgression(currentXp);

  return (
    <div className="mb-5 border-b border-b-[#f1f1f1] pb-5 ">
      <div className="mb-5 text-center font-roboto-condensed text-[15px] font-bold">
        {t("xpTotal", { xp: currentXp, level: currentLevel })}
      </div>
      <div className="mx-auto my-0 max-w-[350px]">
        <div className="flex items-center">
          <span className="font-roboto-condensed text-sm font-bold">
            <span>
              {t("levelAbr")} {currentLevel}
            </span>
          </span>
          <span className="grow px-2.5 py-0 text-[7px]">
            <span className="block bg-[#5f6473]">
              <span
                className="relative block h-[3px] bg-[#c53131]"
                style={{ width: `${progression}%` }}
              >
                <span className="absolute right-0 top-0 before:absolute before:left-[-3px] before:top-[-3px] before:block before:size-[9px] before:rounded-full before:bg-[#c53131] before:content-['']">
                  <span className="absolute bottom-full left-[-8px] mb-1 text-xs">
                    {currentXp}
                  </span>
                </span>
              </span>
            </span>
          </span>
          <span className="font-roboto-condensed text-sm font-bold">
            <span>
              {t("levelAbr")} {nextLevel}
            </span>
          </span>
        </div>
      </div>
      <div className="mx-auto my-0 flex max-w-[350px] justify-between text-xs uppercase">
        <div>{previousLevelXp}</div>
        <div>{nextLevelXp}</div>
      </div>
    </div>
  );
}
export default XpModalProgression;
