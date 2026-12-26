import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { getLevelProgression } from "../../CharacterBuilder/components/ClassName/utils/classUtils";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly text: CharacterSheetText["baseInfos"];
}

export default function CharacterBaseInfos({
  character,
  characterSheet,
  text,
}: Props) {
  const { currentLevel, nextLevel, progression, nextLevelXp } =
    getLevelProgression(character.xp);

  return (
    <div className="mr-2 min-w-0">
      <div>
        <div className="relative">
          <div className="flex cursor-pointer items-center">
            {/* TODO Insert character image */}
            <div className="z-1 min-w-0 flex-1">
              <div className="flex items-center">
                <h1 className="m-0 truncate font-roboto-condensed text-[1.125rem] font-normal leading-[1.4]">
                  {`${
                    characterSheet.hitPoints.deathSaves.failure === 3
                      ? `(${text.dead})`
                      : ""
                  } ${character.name}`}
                </h1>
                {/* <div className="ml-4">
                  <button className="min-h-5.5 p-1.25 inlie-block duration-50 m-0 cursor-pointer rounded-sm border border-theme-1 bg-transparent align-baseline font-roboto-condensed text-[8px] uppercase text-white transition-all ">
                    <span>Manage</span>
                  </button>
                </div> */}
              </div>
              <div>
                <div className="truncate text-[10px] text-[#75838b]">
                  {character.species && (
                    <span className="mr-1.25">
                      {text.speciesNames[character.species.name]}
                    </span>
                  )}
                  <span>
                    {character.classes
                      .map(
                        (classLevel) =>
                          `${text.classNames[classLevel.name]} ${
                            classLevel.level
                          }`,
                      )
                      .join(" / ")}
                  </span>
                </div>
              </div>
              <div>
                <div className="max-w-75 flex-1 ">
                  <div>
                    <div className="flex items-center">
                      <span className="text-[7px]">
                        <span>
                          {text.levelAbbreviation} {currentLevel}
                        </span>
                      </span>
                      <span className="px-1.25 block grow py-0 text-[7px]">
                        <span className="block bg-[#5f6473]">
                          <span
                            className="relative block h-px bg-theme-1"
                            style={{ width: `${progression}%` }}
                          ></span>
                        </span>
                      </span>
                      <span className="text-[7px]">
                        <span>
                          {text.levelAbbreviation} {nextLevel}
                        </span>
                      </span>
                    </div>
                    <div className="mt-0.75 text-center text-[7px] text-[#75838b]">
                      {character.xp} / {nextLevelXp} XP
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
