import CharacterFeaturesText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterFeaturesText";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { recalculateClassOptions } from "@/pages/dashboard/CharacterBuilder/components/ClassName/utils/classOptionsUtils";
import {
  recalculateSpeciesOptions,
  sliceFeatOwnOptions,
} from "@/pages/dashboard/CharacterBuilder/components/Species/utils/speciesOptionsUtils";
import { useMemo } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import {
  BackendFeatureOwner,
  getAllFeatureOwners,
} from "~dtos/utils/actionsUtils";
import { useSlideoverManager } from "../slideover/useSlideoverManager";
import ManageFeatsSlideoverContent from "../summary/slideovers/featuresAndTraits/feats/ManageFeatsSlideoverContent";
import SummarySubSection from "../summary/SummarySubSection";
import CharacterFeatureList, {
  CharacterFeatureItem,
} from "./CharacterFeatureList";

interface Props {
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterFeaturesText;
  readonly actionsText: CharacterSheetText["actions"];
  readonly lang: string;
}

function isFeatOwner(
  owner: BackendFeatureOwner,
): owner is Extract<
  BackendFeatureOwner,
  { kind: "classFeat" | "speciesFeat" | "characterFeat" }
> {
  return (
    owner.kind === "classFeat" ||
    owner.kind === "speciesFeat" ||
    owner.kind === "characterFeat"
  );
}

export default function CharacterFeats({
  character,
  equippedItems,
  text,
  actionsText,
  lang,
}: Props) {
  const features = useMemo(
    () =>
      getAllFeatureOwners(character)
        .filter(isFeatOwner)
        .map((owner): CharacterFeatureItem => {
          if (owner.kind === "classFeat") {
            const classBaseOptionsLength =
              (owner.feature.options?.length ?? 0) + 1;
            const classOptions = recalculateClassOptions(
              character,
              owner.classLevel,
              owner.feature.name,
              owner.feature.options,
            );
            return {
              owner,
              feature: owner.feat,
              optionGroups: sliceFeatOwnOptions(
                classBaseOptionsLength,
                classOptions ?? [],
              ),
              section: "className",
            };
          }

          if (owner.kind === "characterFeat") {
            return {
              owner,
              feature: owner.feat,
              optionGroups: owner.feat.options ?? [],
              section: "characterFeat",
            };
          }

          const baseOptionsLength = owner.feature.options?.length ?? 0;
          const options = recalculateSpeciesOptions(
            character,
            owner.feature.name,
            owner.feature.options,
          );
          return {
            owner,
            feature: owner.feat,
            optionGroups: sliceFeatOwnOptions(baseOptionsLength, options ?? []),
            section: "species",
          };
        }),
    [character],
  );

  const manageFeatsContent = useMemo(
    () => (
      <ManageFeatsSlideoverContent
        character={character}
        lang={lang}
        text={text.manageFeats}
      />
    ),
    [character, lang, text.manageFeats],
  );
  const openManageFeats = useSlideoverManager(
    {
      title: text.manageFeats.manage,
      content: manageFeatsContent,
      deps: [manageFeatsContent],
    },
    `manage-feats-${character.id}`,
  );

  return (
    <SummarySubSection sectionTitle={text.sections.feats}>
      <>
        <div className="mb-2.5 border-b border-[#eaeaea] pb-2.5 text-center">
          <button
            className="duration-50 min-h-5.5 p-1.25 ml-1.25 inline-block cursor-pointer rounded-sm border border-theme-1 font-roboto text-[8px] uppercase text-theme-1 transition-all hover:bg-white hover:shadow-[0_0_2px_#e6e6e6]"
            type="button"
            onClick={openManageFeats}
          >
            <span>{text.manageFeats.manage}</span>
          </button>
        </div>
        {features.length ? (
          <CharacterFeatureList
            character={character}
            equippedItems={equippedItems}
            features={features}
            text={text}
            actionsText={actionsText}
            lang={lang}
          />
        ) : (
          <p className="text-sm">{text.noChoiceMade}</p>
        )}
      </>
    </SummarySubSection>
  );
}
