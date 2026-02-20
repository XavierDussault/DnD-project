import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import useRouteData from "@/pages/dashboard/Characters/hooks/useRouteData";
import SheetIcon from "@/assets/icons/sheet.svg?react";

function Main() {
  const { characterId } = useRouteData();
  const { error } = useCharacter(characterId);

  if (error) {
    throw error;
  }

  return (
    <div>
      <p className="pb-3.75">
        Once you have completed creating your character, you can view your
        statistics on the digital character sheet or export it for printing.
      </p>
      <div className="mt-6 flex flex-col gap-4 md:flex-row">
        <a
          className="duration-250 box-border inline-flex flex-1 cursor-pointer items-center justify-center gap-4 rounded-b-sm border-0 bg-[#1c9aef] px-4 py-2.5 font-roboto-condensed text-[17px] uppercase leading-[1.733] tracking-normal text-white no-underline transition-all hover:bg-[color-mix(in_srgb,#1c9aef,#232b2f_20%)]"
          aria-disabled="false"
          href="/characters/144273735"
        >
          <SheetIcon className="size-8 fill-white" aria-hidden="true" />
          <span className="styles_buttonText__YmHHQ">View Character Sheet</span>
        </a>
      </div>
      <div className="styles_section__enRzv">
        <a
          className="Button_button__B9Kr5 ButtonVariants_primary__TMQ5y ButtonSizes_medium__uHe8x styles_builder-text__RlIXo styles_button__qhAIh"
          href="/characters"
        >
          View all my characters
        </a>
        <h2 className="page_title__xL1kF">Come Together</h2>
        <p>
          Most D&amp;D characters don't work alone. Each character plays a role
          within a party, a group of adventurers working together for a common
          purpose. Talk to your fellow players and your DM to decide whether
          your characters know one another, how they met, and what sorts of
          quests the group might undertake.
        </p>
        <p>
          A campaign is a series of adventures undertaken by your group's
          characters. If your DM has a campaign, you can join it by visiting the
          invite link for the campaign. You can also start your own.
        </p>
        <a
          className="Button_button__B9Kr5 ButtonVariants_primary__TMQ5y ButtonSizes_medium__uHe8x styles_builder-text__RlIXo styles_button__qhAIh"
          href="/campaigns/create"
        >
          Start a new campaign
        </a>
      </div>
    </div>
  );
}

export default Main;
