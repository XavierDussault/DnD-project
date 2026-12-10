import CharacterClassText from "@/locales/interfaces/Character/CharacterClassText";
import { useCharacterSpellContext } from "@/pages/dashboard/CharacterBuilder/components/ClassName/partials/hooks/useCharacterSpellContext";
import SpellManagementTabBody from "@/pages/dashboard/CharacterBuilder/components/ClassName/partials/SpellsManagement/SpellManagementTabBody";
import { DisplayMode } from "@/pages/dashboard/Characters/utils/enum/displayMode";

interface Props {
  readonly text: CharacterClassText;
}
export default function ClassSpellManagement({ text }: Props) {
  const { classLevel, referenceClass } = useCharacterSpellContext();

  return (
    <>
      <div className="mt-7.5">
        <div className="mb-2.5 flex items-center">
          <div className="mr-1.25">
            <img
              className="size-6 rounded-[3px]"
              alt=""
              src={referenceClass?.imageUrl}
            />
          </div>
          <div className="flex-1 font-roboto-condensed text-[15px] font-bold uppercase leading-none">
            {text[classLevel.name]}
          </div>
        </div>
      </div>
      <SpellManagementTabBody mode={DisplayMode.COMPACT} />
    </>
  );
}
