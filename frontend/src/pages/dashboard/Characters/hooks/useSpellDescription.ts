import { SPELL_DESCRIPTIONS_KEY } from "@/utils/query-keys";
import { useQuery } from "@tanstack/react-query";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { SpellDescriptions } from "~dtos/constants/spells/descriptions/spell-descriptions.type";

const loadSpellDescriptions = async (
  lang: string,
): Promise<SpellDescriptions> => {
  if (lang === "en") {
    const { SPELL_DESCRIPTIONS_EN } = await import(
      "~dtos/constants/spells/descriptions/en/spell-descriptions"
    );
    return SPELL_DESCRIPTIONS_EN;
  }

  const { SPELL_DESCRIPTIONS_FR } = await import(
    "~dtos/constants/spells/descriptions/fr/spell-descriptions"
  );
  return SPELL_DESCRIPTIONS_FR;
};

function useSpellDescription(spellName: SpellName, lang: string) {
  const { data, isPending } = useQuery({
    queryKey: SPELL_DESCRIPTIONS_KEY(lang),
    queryFn: () => loadSpellDescriptions(lang),
    staleTime: Infinity,
    gcTime: Infinity,
    // The texts are static files, not API calls.
    networkMode: "always",
  });

  return { description: data?.[spellName], isPending };
}

export default useSpellDescription;
