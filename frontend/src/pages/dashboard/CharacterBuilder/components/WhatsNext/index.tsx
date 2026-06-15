import SheetIcon from "@/assets/icons/sheet.svg?react";
import BuilderWhatsNextText from "@/locales/interfaces/CharacterBuilder/BuilderWhatsNextText";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import useRouteData from "@/pages/dashboard/Characters/hooks/useRouteData";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

function Main() {
  const { characterId } = useRouteData();
  const { character, error } = useCharacter(characterId);
  const navigate = useNavigate();
  const { t } = useTranslation("characterBuilder");

  const TEXT: BuilderWhatsNextText = t("whatsNext", { returnObjects: true }) as BuilderWhatsNextText;

  if (error) {
    throw error;
  }

  const canNavigateToSheet =
    character?.classes.length &&
    character?.species &&
    character?.choices.abilityScores.length &&
    Object.values(character?.abilityScores).every(
      (abilityScore) => abilityScore.baseScore,
    );

  return (
    <div>
      <p className="pb-3.75">
        {TEXT.explanations}
      </p>
      <div className="mt-6 flex flex-col gap-4 md:flex-row">
        <button
          className="duration-250 box-border inline-flex flex-1 cursor-pointer items-center justify-center gap-4 rounded-sm border-0 bg-[#1c9aef] px-4 py-2.5 font-roboto-condensed text-[17px] uppercase leading-[1.733] tracking-normal text-white no-underline transition-all hover:bg-[color-mix(in_srgb,#1c9aef,#232b2f_20%)] disabled:cursor-default disabled:border-[#75838b] disabled:bg-[#75838b]"
          aria-disabled="false"
          disabled={!canNavigateToSheet}
          onClick={() =>
            navigate(`/characters/${characterId}`, { replace: true })
          }
        >
          <SheetIcon className="size-8 fill-white" aria-hidden="true" />
          <span className="block">
            {TEXT.viewSheet}{ }
            <span className="block text-xs">
              {TEXT.unavailable}
            </span>
          </span>
        </button>
        {/* <button
          className="duration-250 box-border inline-flex flex-1 cursor-pointer items-center justify-center gap-4 rounded-sm border-0 bg-[#1c9aef] px-4 py-2.5 font-roboto-condensed text-[17px] uppercase leading-[1.733] tracking-normal text-white no-underline transition-all hover:bg-[color-mix(in_srgb,#1c9aef,#232b2f_20%)] disabled:cursor-default disabled:border-[#75838b] disabled:bg-[#75838b]"
          aria-disabled="false"
          disabled={!canNavigateToSheet}
        >
                    <PdfFileIcon className="size-8 fill-white" aria-hidden="true" />

           {TEXT.exportToPDF}
        </button> */}
      </div>

      <div className="mt-8 flex flex-col items-center">
        <a
          className="flex w-fit flex-1 items-center gap-4 self-center rounded-sm border-0 bg-transparent px-3.5 py-2 font-roboto-condensed text-base text-[#1c9aef] no-underline underline-offset-4 hover:bg-[color-mix(in_srgb,#1c9aef,transparent_80%)]"
          href="/characters"
        >
          {TEXT.viewAllCharacters}
        </a>
        {/* <h2 className="mx-0 my-2 text-2xl font-normal">{TEXT.comeTogether}</h2>
        <p className="mb-3.75">
          {TEXT.campaignFirstParagraph}
        </p>
        <p className="mb-3.75">
          {TEXT.campaignSecondParagraph}
        </p>
        <a
          className="flex w-fit flex-1 items-center gap-4 self-center rounded-sm border-0 bg-transparent px-3.5 py-2 font-roboto-condensed text-base text-[#1c9aef] no-underline underline-offset-4 hover:bg-[color-mix(in_srgb,#1c9aef,transparent_80%)]"
          href="/campaigns/create"
        >
          {TEXT.createCampaign}
        </a> */}
      </div>
    </div>
  );
}

export default Main;
