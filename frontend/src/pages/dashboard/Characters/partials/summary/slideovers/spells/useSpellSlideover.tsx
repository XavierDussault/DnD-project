import { useMemo } from "react";

import SpellCardText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellCardText";
import ConcentrationIcon from "@/pages/dashboard/CharacterBuilder/components/ClassName/partials/SpellsManagement/ConcentrationIcon";
import RitualIcon from "@/pages/dashboard/CharacterBuilder/components/ClassName/partials/SpellsManagement/RitualIcon";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { getSpellSourceKey } from "../../../../utils/spellsUtils";
import { SpellAttackSource } from "../../../actions/attackTable/SpellAttack";
import { useSlideoverManager } from "../../../slideover/useSlideoverManager";
import SpellSlideoverContent from "./SpellSlideoverContent";

export function useSpellSlideover(
  character: Character,
  equippedItems: Inventory["items"],
  spellSource: SpellAttackSource,
  lang: string,
  text: SpellCardText,
  spellLevel?: number,
) {
  const { spell, fixedAttack } = spellSource;

  const slideoverContent = useMemo(
    () => (
      <SpellSlideoverContent
        character={character}
        equippedItems={equippedItems}
        spell={spellSource}
        lang={lang}
        text={text.description}
        extraInfo={{ dc: fixedAttack?.dc }}
        spellLevel={spellLevel}
      />
    ),
    [
      character,
      equippedItems,
      fixedAttack?.dc,
      lang,
      spellLevel,
      spellSource,
      text.description,
    ],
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
    getSpellSourceKey(spellSource),
  );
}
