import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import Paragraph from "@/pages/dashboard/CharacterBuilder/components/Paragraph";
import { CombatActionsKey } from "../../../utils/enum/combat-actions-keys";

interface Props {
  readonly actionText: CharacterSheetText["actions"]["combatActions"][CombatActionsKey];
  readonly combatActionKey: CombatActionsKey;
}

export default function ActionsInCombatSlideoverContent({
  actionText,
  combatActionKey,
}: Props) {
  return (
    <>
      {actionText.header && (
        <>
          <p className="mt-2">
            <em>{actionText.header}</em>
          </p>
          <hr />
        </>
      )}
      {actionText.description.paragraphs.map((paragraph, index) => (
        <div
          key={`actionDescription-${combatActionKey}-${index}`}
          className="not-first:mt-5 first-of-type:mt-3"
        >
          <Paragraph
            paragraph={paragraph}
            titleClassName="text-base! font-bold font-roboto-condensed leading-[1.3] text-left"
          />
        </div>
      ))}
    </>
  );
}
