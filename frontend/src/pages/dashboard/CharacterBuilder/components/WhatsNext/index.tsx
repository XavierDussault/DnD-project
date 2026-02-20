import SheetIcon from "@/assets/icons/sheet.svg?react";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import useRouteData from "@/pages/dashboard/Characters/hooks/useRouteData";
import { useNavigate } from "react-router-dom";

function Main() {
  const { characterId } = useRouteData();
  const { character, error } = useCharacter(characterId);
  const navigate = useNavigate();

  if (error) {
    throw error;
  }

  const canNavigateToSheet =
    character?.classes.length &&
    character?.species &&
    Object.values(character?.abilityScores).every(
      (abilityScore) => abilityScore.baseScore,
    );

  return (
    <div>
      <p className="pb-3.75">
        Once you have completed creating your character, you can view your
        statistics on the digital character sheet or export it for printing.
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
            View Character Sheet{}
          <span className="block text-xs">
            Unavailable - Character Incomplete
          </span>
          </span>
        </button>
        {/* <button
          className="duration-250 box-border inline-flex flex-1 cursor-pointer items-center justify-center gap-4 rounded-sm border-0 bg-[#1c9aef] px-4 py-2.5 font-roboto-condensed text-[17px] uppercase leading-[1.733] tracking-normal text-white no-underline transition-all hover:bg-[color-mix(in_srgb,#1c9aef,#232b2f_20%)] disabled:cursor-default disabled:border-[#75838b] disabled:bg-[#75838b]"
          aria-disabled="false"
          disabled={!canNavigateToSheet}
        >
                    <PdfFileIcon className="size-8 fill-white" aria-hidden="true" />

          Export to PDF
        </button> */}
      </div>

      <div className="mt-8 flex flex-col items-center">
        <a
          className="flex w-fit flex-1 items-center gap-4 self-center rounded-sm border-0 bg-transparent px-3.5 py-2 font-roboto-condensed text-base text-[#1c9aef] no-underline underline-offset-4 hover:bg-[color-mix(in_srgb,#1c9aef,transparent_80%)]"
          href="/characters"
        >
          View all my characters
        </a>
        {/* <h2 className="mx-0 my-2 text-2xl font-normal">Come Together</h2>
        <p className="mb-3.75">
          Most D&amp;D characters don't work alone. Each character plays a role
          within a party, a group of adventurers working together for a common
          purpose. Talk to your fellow players and your DM to decide whether
          your characters know one another, how they met, and what sorts of
          quests the group might undertake.
        </p>
        <p className="mb-3.75">
          A campaign is a series of adventures undertaken by your group's
          characters. If your DM has a campaign, you can join it by visiting the
          invite link for the campaign. You can also start your own.
        </p>
        <a
          className="Button_button__B9Kr5 ButtonVariants_primary__TMQ5y ButtonSizes_medium__uHe8x styles_builder-text__RlIXo styles_button__qhAIh"
          href="/campaigns/create"
        >
          Start a new campaign
        </a> */}
      </div>
    </div>
  );
}

export default Main;
