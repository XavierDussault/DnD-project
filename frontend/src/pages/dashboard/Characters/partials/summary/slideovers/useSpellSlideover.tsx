import { useMemo } from "react";

import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import ConcentrationIcon from "@/pages/dashboard/CharacterBuilder/components/ClassName/partials/SpellsManagement/ConcentrationIcon";
import RitualIcon from "@/pages/dashboard/CharacterBuilder/components/ClassName/partials/SpellsManagement/RitualIcon";
import { SpellAttackSource } from "../../actions/attackTable/SpellAttack";
import { useSlideoverManager } from "../../slideover/useSlideoverManager";
import SpellSlideoverContent from "./SpellSlideoverContent";

export function useSpellSlideover(
  spellSource: SpellAttackSource,
  lang: string,
  text: SpellCardText,
) {
  const { spell, fixedAttack } = spellSource;

  const slideoverContent = useMemo(
    () => (
      <SpellSlideoverContent
        spell={spell}
        lang={lang}
        text={text.description}
        extraInfo={{ dc: fixedAttack?.dc }}
      />
    ),
    [fixedAttack?.dc, lang, spell, text.description],
  );

  return useSlideoverManager(
    {
      title: (
        <span className="italic text-[#12181c]">
          {text.header.names[spell.name]}
          {spell.concentration && (
            <ConcentrationIcon
              className="ml-0.75 mr-0 inline-block size-3"
              aria-hidden="true"
            />
          )}
          {spell.ritual && (
            <RitualIcon
              className="ml-0.75 mr-0 inline-block size-3"
              aria-hidden="true"
            />
          )}
        </span>
      ),
      titlePreview: (
        <img
          className="mr-1.25 block h-auto"
          src={spell.school.imageUrl}
          alt={`Icon for the ${spell.school.name} school of magic`}
          width="32"
        />
      ),
      content: slideoverContent,
      deps: [slideoverContent],
    },
    spell.name,
  );
}
