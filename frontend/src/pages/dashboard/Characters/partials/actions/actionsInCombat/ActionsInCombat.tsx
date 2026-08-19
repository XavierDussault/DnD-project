import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { useMemo } from "react";
import { ActionGrant } from "~dtos/types/action-grant";
import { CombatActionsKey } from "../../../utils/enum/combat-actions-keys";
import ActionsInCombatItem from "./ActionsInCombatItem";

interface Props {
  readonly actions: (ActionGrant & { combatActionKey: CombatActionsKey })[];
  readonly text: CharacterSheetText["actions"];
  readonly lang: string;
}

export default function ActionsInCombat({ actions, text, lang }: Props) {
  const sortedActions = useMemo(
    () =>
      [...actions].sort((a, b) =>
        lang === "en"
          ? a.nameEn.localeCompare(b.nameEn)
          : a.nameFr.localeCompare(b.nameFr),
      ),
    [actions, lang],
  );

  return (
    <div className="mb-4">
      <div className="font-roboto-condensed font-bold leading-[1.2]">
        {text.actionsInCombat}
      </div>
      <div className="border-l-3 py-1.25 my-1.25 ml-1 border-[#eaeaea] pl-2 text-xs">
        <div className="flex flex-wrap">
          {sortedActions.map((action, index) => (
            <ActionsInCombatItem
              key={action.combatActionKey}
              action={action}
              text={text}
              lang={lang}
              isLast={index === sortedActions.length - 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
