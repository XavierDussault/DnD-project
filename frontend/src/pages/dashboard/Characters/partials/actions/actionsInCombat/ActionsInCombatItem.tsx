import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { useMemo } from "react";
import { ActionGrant } from "~dtos/types/action-grant";
import { CombatActionsKey } from "../../../utils/enum/combat-actions-keys";
import { useSlideoverManager } from "../../slideover/useSlideoverManager";
import ActionsInCombatSlideoverContent from "./ActionsInCombatSlideoverContent";

interface Props {
  readonly action: ActionGrant & { combatActionKey: CombatActionsKey };
  readonly text: CharacterSheetText["actions"];
  readonly lang: string;
  readonly isLast: boolean;
}

export default function ActionsInCombatItem({
  action,
  text,
  lang,
  isLast,
}: Props) {
  const { combatActionKey, nameEn, nameFr } = action;
  const actionText = text.combatActions[combatActionKey];

  const slideoverConent = useMemo(
    () => (
      <ActionsInCombatSlideoverContent
        combatActionKey={combatActionKey}
        actionText={actionText}
      />
    ),
    [combatActionKey, actionText],
  );

  const openSlideover = useSlideoverManager(
    {
      title: actionText.title,
      content: slideoverConent,
      deps: [slideoverConent],
    },
    combatActionKey,
  );

  return (
    <>
      <span
        className="cursor-pointer"
        onClick={openSlideover}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => handleKeyboardEvent(e, openSlideover)}
      >
        {lang === "en" ? nameEn : nameFr}
      </span>
      {!isLast && <span className="mr-1.25">,</span>}
    </>
  );
}
