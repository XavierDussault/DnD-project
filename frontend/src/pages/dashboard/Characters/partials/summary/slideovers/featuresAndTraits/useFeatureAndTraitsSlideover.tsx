// useFeatureAndTraitsSlideover.ts
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import CharacterFormProvider from "@/pages/dashboard/FormProviders/CharacterFormProvider";
import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { FeatureOwner, ResolvedFeatureUse } from "~dtos/utils/actionsUtils";
import { useSlideoverManager } from "../../../slideover/useSlideoverManager";
import ActionGrantDetails from "./ActionGrantDetails";
import LimitedUseSection from "./LimitedUseSection";
import OwnerDescription from "./OwnerDescription";

interface UseFeatureAndTraitsSlideoverParams {
  readonly action: ResolvedFeatureUse;
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly lang: string;
  readonly text: CharacterSheetText["actions"];
}

function getOwnerTitle(
  owner: FeatureOwner | undefined,
  text: CharacterSheetText["actions"],
  lang: string,
): string {
  if (!owner) {
    return "";
  }

  switch (owner.kind) {
    case "classFeature":
      return text.classFeatureNames[owner.feature.name];
    case "speciesFeature":
      return text.speciesFeatureNames[owner.feature.name];
    case "classFeat":
    case "speciesFeat":
    case "characterFeat":
      return text.featNames[owner.feat.name];
    case "constant":
      return lang === "en" ? owner.titleEn : owner.titleFr;
    default:
      return "";
  }
}

function getOwnerKey(
  owner: ResolvedFeatureUse["owner"],
  trackingId?: string,
): string {
  if (!owner) {
    return trackingId ?? "unknown";
  }
  if (
    owner.kind === "classFeat" ||
    owner.kind === "speciesFeat" ||
    owner.kind === "characterFeat"
  ) {
    return owner.feat.name;
  }
  if (owner.kind === "classFeature" || owner.kind === "speciesFeature") {
    return owner.feature.name;
  }
  return owner.titleEn;
}

export function useFeatureAndTraitsSlideover({
  action,
  character,
  equippedItems,
  lang,
  text,
}: UseFeatureAndTraitsSlideoverParams) {
  const { owner, trackingId, limitedUse, grant } = action;

  const content = useMemo(() => {
    if (!owner) {
      return null;
    }
    return (
      <>
        {limitedUse && (
          <LimitedUseSection
            limitedUse={limitedUse}
            trackingId={trackingId}
            character={character}
            equippedItems={equippedItems}
            text={text}
          />
        )}
        {grant && (
          <ActionGrantDetails
            grant={grant}
            character={character}
            equippedItems={equippedItems}
            text={text}
          />
        )}
        <div className="mt-2.5 border-t border-theme-1/60 pt-2.5">
          <CharacterFormProvider character={character}>
            <OwnerDescription
              owner={owner}
              character={character}
              lang={lang}
              text={text}
            />
          </CharacterFormProvider>
        </div>
      </>
    );
  }, [
    owner,
    limitedUse,
    trackingId,
    grant,
    character,
    equippedItems,
    text,
    lang,
  ]);

  const title = getOwnerTitle(owner, text, lang);
  const key = getOwnerKey(owner, trackingId);

  return useSlideoverManager({ title, content, deps: [content] }, key);
}
