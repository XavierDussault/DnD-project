import Loading from "@/components/Loading";
import { useErrorBoundary } from "@/hooks/useErrorBoundary";
import { useTranslation } from "react-i18next";
import useCharacter from "../Characters/hooks/useCharacter";
import useNavigationData from "../Characters/hooks/useNavigationData";
import CharacterFormProvider from "../FormProviders/CharacterFormProvider";
import CharacterBuilderContent from "./components/MainView/CharacterBuilderContent";
import CharacterBuilderNavigationButton from "./components/MainView/CharacterBuilderNavigationButton";
import BuilderMenu from "./components/Menu/BuilderMenu";

function Main() {
  const { characterId, page, previousPage, nextPage, canNavigate } =
    useNavigationData();
  const { showBoundary } = useErrorBoundary();
  const { character, updateName, isPending, error } = useCharacter(characterId);

  const { t } = useTranslation("characterBuilder");

  function updateCharacterName(value: string) {
    const name = value.trim();
    if (name !== character?.name) {
      updateName({ name });
    }
  }

  if (isPending || !character) {
    return <Loading />;
  }

  if (error) {
    showBoundary(error);
  }

  const navText = { previous: t("previous"), next: t("next") };
  const section = page?.includes("manage") ? "manage" : "help";
  const title = t("menu.title");

  return (
    <div className="relative z-0">
      <div className="character-builder--dice-enabled pb-13.25 before:md:h-18.75 pt-10 text-[15px] md:py-0 before:md:absolute before:md:inset-x-0 before:md:top-0 before:md:block before:md:bg-black/85 before:md:content-['']">
        <div className="relative inset-x-auto inset-y-0 mx-auto my-0">
          <BuilderMenu
            page={page}
            character={character}
            navTitle={title}
            navButtonText={navText}
          />
          <CharacterBuilderNavigationButton
            href={
              previousPage && characterId
                ? `/characters/builder/${characterId}/${previousPage}-${section}`
                : undefined
            }
            isDisabled={!canNavigate}
            side="previous"
            text={navText.previous}
          />
          <CharacterBuilderNavigationButton
            href={
              nextPage && characterId
                ? `/characters/builder/${characterId}/${nextPage}-${section}`
                : undefined
            }
            isDisabled={!canNavigate}
            side="next"
            text={navText.next}
          />
          <div className="md:max-w-171.25 mx-auto">
            <div className="p-3.75">
              <div>
                <CharacterFormProvider character={character}>
                  <CharacterBuilderContent
                    character={character}
                    onUpdateName={updateCharacterName}
                    characterNameLabel={title}
                  />
                </CharacterFormProvider>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
