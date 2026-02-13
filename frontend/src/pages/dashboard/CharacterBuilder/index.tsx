import { FormProvider } from "@/components/Base/Form";
import { InputField } from "@/components/Base/Form/InputField";
import Lucide from "@/components/Base/Lucide";
import Loading from "@/components/Loading";
import { useErrorBoundary } from "@/hooks/useErrorBoundary";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Outlet } from "react-router-dom";
import { CharacterUpdatable } from "~dtos/dto/character-dto";
import { AdvancementType } from "~dtos/enums/advancement-type";
import { EncumbraceType } from "~dtos/enums/encumbrance-type";
import { HitPointsManagement } from "~dtos/enums/hit-points-management";
import useCharacter from "../Characters/hooks/useCharacter";
import useNavigationData from "../Characters/hooks/useNavigationData";
import BuilderMenu from "./components/Menu/BuilderMenu";

function Main() {
  const { characterId, page, previousPage, nextPage, canNavigate } =
    useNavigationData();
  const { showBoundary } = useErrorBoundary();
  const { character, updateName, isPending, error } = useCharacter(characterId);

  const formProps = useForm<CharacterUpdatable>({
    values: character
      ? {
          ...character,
        }
      : {
          name: "",
          xp: 0,
          preferences: {
            advancementType: AdvancementType.XP,
            hitPointType: HitPointsManagement.FIXED,
            encumbranceType: EncumbraceType.USE,
            coinWeight: false,
          },
          healthPoints: { rolledHp: 1, hpModifier: 2, overrideHp: 0 },
          choices: {
            classSelection: [],
            background: [],
            species: [],
            abilityScores: [],
            equipment:[],
          },
          spells: [],
          spellbook: [],
          characteristics: {},
          notes: {},
          abilityScores: {
            Charisma: { bonus: 0 },
            Constitution: { bonus: 0 },
            Dexterity: { bonus: 0 },
            Intelligence: { bonus: 0 },
            Strength: { bonus: 0 },
            Wisdom: { bonus: 0 },
          },
          diceGroups: [],
          inventory: {
            items: [],
            currency: { CP: 0, SP: 0, EP: 0, GP: 0, PP: 0 },
            possessions:"",
          },
        },
  });

  useEffect(() => {
    if (character) {
      formProps.reset({ ...character });
    }
  }, [character]);

  const { t } = useTranslation("characterBuilder");

  function updateCharacterName(value: string) {
    const name = value.trim();
    if (name !== character?.name) {
      updateName({ name });
    }
    if (!name.length) {
      formProps.setValue("name", character?.name ?? "New Character");
    }
  }

  if (isPending) {
    return <Loading />;
  }

  if (error) {
    showBoundary(error);
  }

  const navText = { previous: t("previous"), next: t("next") };

  return (
    <div className="relative z-0">
      <div className="character-builder--dice-enabled pb-13.25 pt-10 text-base md:py-0 before:md:absolute before:md:inset-x-0 before:md:top-0 before:md:block before:md:h-18.75 before:md:bg-black/85 before:md:content-['']">
        <div className="relative inset-x-auto inset-y-0 mx-auto my-0">
          <BuilderMenu
            page={page}
            character={character}
            navTitle={t("menu.title")}
            navButtonText={navText}
          />
          {/* TODO gestion des hover, mobile*/}
          <a
            href={
              previousPage &&
              `/characters/builder/${characterId}/${previousPage}-${
                page?.includes("manage") ? "manage" : "help"
              }`
            }
            onClick={(e) => {
              if (!canNavigate) {
                e.preventDefault();
              }
            }}
          >
            <div
              className={`absolute md:left-[calc(5%-2.5rem)] lg:left-[calc(12.5%-5rem)] top-61.25 hidden cursor-pointer items-center rounded-[3px] bg-[#1c9aef] text-white opacity-40 transition-all duration-200 hover:opacity-100 ${
                previousPage && canNavigate ? "" : "bg-[#eaeaea] text-[#777777]"
              } md:inline-flex`}
            >
              <div className="flex items-center justify-center size-8.75">
                <Lucide icon="ChevronLeft" strokeWidth={4} size={30} />
              </div>
              <div className="box-content max-w-0 overflow-hidden text-center text-xs uppercase  transition-all duration-200 hover:mr-2.5 hover:max-w-50">
                {navText.previous}
              </div>
            </div>
          </a>
          <a
            href={
              nextPage &&
              `/characters/builder/${characterId}/${nextPage}-${
                page?.includes("manage") ? "manage" : "help"
              }`
            }
            onClick={(e) => {
              if (!canNavigate) {
                e.preventDefault();
              }
            }}
          >
            <div
              className={`absolute md:right-[calc(5%-2.5rem)] lg:right-[calc(12.5%-5rem)]  top-61.25 hidden cursor-pointer items-center rounded-[3px] bg-[#1c9aef] text-white opacity-40 transition-all duration-200 hover:opacity-100 ${
                nextPage && canNavigate ? "" : "bg-[#eaeaea] text-[#777777]"
              } md:inline-flex`}
            >
              <div className="box-content max-w-0 overflow-hidden text-center text-xs uppercase  transition-all duration-200 hover:ml-2.5 hover:max-w-50">
                {navText.next}
              </div>
              <div className="flex size-8.75 items-center justify-center ">
                <Lucide icon="ChevronRight" strokeWidth={4} size={30} />
              </div>
            </div>
          </a>
          <div className="mx-auto md:max-w-171.25">
            <div className="p-3.75">
              <div className="">
                <div className="mb-5 border-b border-b-black pb-5">
                  <div className="flex items-center gap-2 md:w-3/5">
                    <div>{/* TODO Add Image */}</div>
                    {/* TODO Add Input */}
                    <div className="relative flex flex-1">
                      <div className="m-0 w-full">
                        <FormProvider props={formProps}>
                          <InputField
                            label={t("characterName.label")}
                            name="name"
                            onBlur={(e) =>
                              updateCharacterName(e.currentTarget.value)
                            }
                          />
                        </FormProvider>
                      </div>
                    </div>
                  </div>
                </div>
                <FormProvider props={formProps}>
                  <Outlet />
                </FormProvider>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
