import CharacterFeaturesText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterFeaturesText";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { getTrackingKey } from "~dtos/utils/actionsUtils";
import { useFeatureAndTraitsSlideover } from "../summary/slideovers/featuresAndTraits/useFeatureAndTraitsSlideover";
import type { CharacterFeatureItem } from "./CharacterFeatureList";
import ChosenOptionList from "./ChosenOptionList";
import FeatureUses from "./FeatureUses";

interface Props extends CharacterFeatureItem {
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterFeaturesText;
  readonly actionsText: CharacterSheetText["actions"];
  readonly lang: string;
}

export default function CharacterFeature({
  character,
  equippedItems,
  owner,
  optionGroups,
  section,
  text,
  actionsText,
  lang,
}: Props) {
  let featureName: string;

  if (owner.kind === "classFeature") {
    featureName = actionsText.classFeatureNames[owner.feature.name];
  } else if (owner.kind === "speciesFeature") {
    featureName = actionsText.speciesFeatureNames[owner.feature.name];
  } else {
    featureName = actionsText.featNames[owner.feat.name];
  }

  const openSlideover = useFeatureAndTraitsSlideover({
    character,
    equippedItems,
    lang,
    action: { owner, trackingId: getTrackingKey(owner) },
    text: actionsText,
  });

  return (
    <div
      className="cursor-pointer pb-4"
      onClick={openSlideover}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => handleKeyboardEvent(e, openSlideover)}
    >
      <div className="w-full text-left font-roboto-condensed font-bold leading-[1.2]">
        {featureName}
      </div>
      <div className="mt-1 text-[13px]">
        <FeatureUses
          owner={owner}
          character={character}
          equippedItems={equippedItems}
          lang={lang}
          text={actionsText}
        />
        {optionGroups.length > 0 && (
          <ChosenOptionList
            character={character}
            owner={owner}
            optionGroups={optionGroups}
            section={section}
            text={text}
          />
        )}
      </div>
    </div>
  );
}
