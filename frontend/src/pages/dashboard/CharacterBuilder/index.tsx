import { Outlet, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import BuilderMenu from "./components/Menu/BuilderMenu";
import { InputField } from "@/components/Base/Form/InputField";
import { FormProvider } from "@/components/Base/Form";
import { BUILDER_ROUTES } from "./components/Menu/utils/builder-menu-routes";
import { CharacterUpdatable } from "~dtos/dto/character-dto";
import useCharacter from "../Characters/hooks/useCharacter";
import Loading from "@/components/Loading";
import { useErrorBoundary } from "@/hooks/useErrorBoundary";
import { AdvancementType } from "~dtos/enums/advancement-type";
import { HitPointsManagement } from "~dtos/enums/hit-points-management";
import { EncumbraceType } from "~dtos/enums/encumbrance-type";

function Main() {
  const { pathname } = useLocation();
  const splittedPath = pathname.split("/");

  const page = splittedPath[splittedPath.length - 1];
  const characterId = splittedPath[splittedPath.length - 2];

  const pageIndex = BUILDER_ROUTES.indexOf(
    page?.replace("-manage", "").replace("-help", "") ?? "home",
  );
  const previousPage = BUILDER_ROUTES[pageIndex - 1];
  const nextPage = BUILDER_ROUTES[pageIndex + 1];

  const { showBoundary } = useErrorBoundary();
  const { character, updateName, updatePreferences, isPending, error } =
    useCharacter(characterId);

  const formProps = useForm<CharacterUpdatable>({
    values: character
      ? {
          ...character,
        }
      : {
          name: "",
          xp: 0,
          species: "",
          preferences: {
            advancementType: AdvancementType.XP,
            hitPointType: HitPointsManagement.FIXED,
            encumbranceType: EncumbraceType.USE,
            coinWeight: false,
          },
          healthPoints: { rolledHp: 1, hpModifier: 2, overrideHp: 0 },
          choices: { classSelection: [], background: [], species: [] },
        },
  });

  const { t } = useTranslation("characterBuilder");

  function updateCharacter() {
    // TODO make update work on nav Change

    if (formProps.formState.dirtyFields.preferences) {
      updatePreferences({ ...formProps.getValues().preferences });
    }
  }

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

  return (
    <div className="relative z-0">
      <div className="character-builder--dice-enabled pb-[53px] pt-[40px] text-base md:py-0 before:md:absolute before:md:inset-x-0 before:md:top-0 before:md:block before:md:h-[75px] before:md:bg-black/85 before:md:content-['']">
        <div className="relative inset-x-auto inset-y-0 mx-auto my-0">
          <BuilderMenu
            page={page}
            characterName={character?.name}
            navTitle={t("menu.title")}
          />
          {/* TODO gestion des hover, mobile*/}
          <div className="mx-auto md:max-w-[685px]">
            <div className="builder-navigation-large-link">
              <a
                className="builder-navigation-large-link"
                href={
                  previousPage &&
                  `/characters/builder/${characterId}/${previousPage}-${
                    page?.includes("manage") ? "manage" : "help"
                  }`
                }
                onClick={() => {
                  updateCharacter();
                }}
              >
                <div
                  className={`fixed right-1/2  top-[245px] mr-[340px] flex cursor-pointer items-center rounded-[3px] bg-[#1c9aef] text-white opacity-40 transition-all duration-200 hover:opacity-100 ${
                    previousPage ? "" : "bg-[#eaeaea] text-[#777777]"
                  }`}
                >
                  <div className="flex items-center justify-center size-[35px]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 1035 1612"
                      className="h-[24px] w-[15px]"
                    >
                      <path
                        fill="currentColor"
                        d="M1184,90q26.5,0,45.5,19l165,166q19,19,19,45t-19,45l-531,531,531,531q19,19,19,45t-19,45l-165,166q-19,19-45.5,19t-45.5-19l-741-742q-19-19-19-45t19-45l741-742Q1157.5,90,1184,90Z"
                        transform="translate(-378.5 -90)"
                      />
                    </svg>
                  </div>
                  <div className="box-content max-w-0 overflow-hidden text-center text-xs uppercase  transition-all duration-200 hover:mr-2.5 hover:max-w-[200px]">
                    {t("previous")}
                  </div>
                </div>
              </a>
            </div>
            <a
              className="builder-navigation-large-link"
              href={
                nextPage &&
                `/characters/builder/${characterId}/${nextPage}-${
                  page?.includes("manage") ? "manage" : "help"
                }`
              }
              onClick={() => {
                updateCharacter();
              }}
            >
              <div
                className={`fixed left-1/2  top-[245px] ml-[340px]  xl:ml-[420px] flex cursor-pointer items-center rounded-[3px] bg-[#1c9aef] text-white opacity-40 transition-all duration-200 hover:opacity-100 ${
                  nextPage ? "" : "bg-[#eaeaea] text-[#777777]"
                }`}
              >
                <div className="box-content max-w-0 overflow-hidden text-center text-xs uppercase  transition-all duration-200 hover:ml-2.5 hover:max-w-[200px]">
                  {t("next")}
                </div>
                <div className="flex size-[35px] items-center justify-center ">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1035 1612"
                    className="h-[24px] w-[15px]"
                  >
                    <path
                      fill="currentColor"
                      d="M653.5,109l741,742q19,19,19,45t-19,45l-741,742q-19,19-45.5,19t-45.5-19l-165-166q-19-19-19-45t19-45l531-531-531-531q-19-19-19-45t19-45l165-166q19-19,45.5-19T653.5,109Z"
                      transform="translate(-378.5 -90)"
                    />
                  </svg>
                </div>
              </div>
            </a>
          </div>
          <div className="mx-auto md:max-w-[685px]">
            <div className="p-[15px]">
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
