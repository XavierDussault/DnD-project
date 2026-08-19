import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import SpellDescription from "@/pages/dashboard/CharacterBuilder/components/ClassName/partials/SpellsManagement/SpellCard/SpellDescription";
import Spell from "~dtos/types/spell.type";

interface Props {
  readonly spell: Spell;
  readonly lang: string;
  readonly text: SpellCardText["description"];
  readonly extraInfo?: { dc?: number };
}

export default function SpellSlideoverContent({
  spell,
  lang,
  text,
  extraInfo,
}: Props) {
  return (
    <div className="mt-2">
      <SpellDescription
        spell={spell}
        lang={lang}
        text={text}
        extraInfo={extraInfo}
      />
    </div>
  );
}
