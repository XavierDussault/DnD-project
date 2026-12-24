import CharacterFeaturesText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterFeaturesText";
import { mapSourceToSourceCategory } from "@/pages/dashboard/Characters/utils/sourceUtils";
import { useMemo } from "react";
import { FEATS_2014 } from "~dtos/constants/feats-2014";
import { Character } from "~dtos/dto/character-dto";
import { FeatName } from "~dtos/enums/feat-name";
import { Feat } from "~dtos/types/feats.type";
import {
  BackendFeatureOwner,
  getAllFeatureOwners,
} from "~dtos/utils/actionsUtils";
import FeatGroup from "../../../utils/feat-group";
import FeatGroupList from "./FeatGroupList";
import UnavailableFeats from "./UnavailableFeats";

export type CreationFeatOwner = Extract<
  BackendFeatureOwner,
  { kind: "classFeat" | "speciesFeat" }
>;

interface Props {
  readonly character: Character;
  readonly lang: string;
  readonly text: CharacterFeaturesText["manageFeats"];
}

function groupFeats(feats: Feat[]): FeatGroup[] {
  const groups = new Map<string, FeatGroup>();
  feats.forEach((feat) => {
    const key = `${feat.source}-${feat.edition}`;
    const group = groups.get(key) ?? {
      source: mapSourceToSourceCategory(feat.source, feat.edition),
      feats: [],
    };
    group.feats.push(feat);
    groups.set(key, group);
  });

  return [...groups.values()];
}

export default function ManageFeatsSlideoverContent({
  character,
  lang,
  text,
}: Props) {
  const { availableGroups, unavailableGroups, creationFeats } = useMemo<{
    availableGroups: FeatGroup[];
    unavailableGroups: FeatGroup[];
    creationFeats: Map<FeatName, CreationFeatOwner>;
  }>(() => {
    const creationFeatOwners = new Map<FeatName, CreationFeatOwner>();
    getAllFeatureOwners(character).forEach((owner) => {
      if (owner.kind === "classFeat" || owner.kind === "speciesFeat") {
        creationFeatOwners.set(owner.feat.name, owner);
      }
    });
    const ownedFeats = new Set([
      ...creationFeatOwners.keys(),
      ...character.additionalFeats,
    ]);

    const available: Feat[] = [];
    const unavailable: Feat[] = [];

    FEATS_2014.forEach((feat) => {
      const isEligible =
        !feat.prerequesite || feat.prerequesite.condition(character);
      if (isEligible || ownedFeats.has(feat.name)) {
        available.push(feat);
      } else {
        unavailable.push(feat);
      }
    });

    return {
      availableGroups: groupFeats(available),
      unavailableGroups: groupFeats(unavailable),
      creationFeats: creationFeatOwners,
    };
  }, [character]);

  return (
    <>
      <div className="my-2.5">
        <div className="mb-5 border-b border-[color-mix(in_srgb,#75838b,transparent_50%)]">
          {availableGroups.map((group) => (
            <FeatGroupList
              key={group.source}
              character={character}
              group={group}
              creationFeats={creationFeats}
              text={text}
              lang={lang}
            />
          ))}
        </div>
      </div>
      <UnavailableFeats
        character={character}
        unavailableGroups={unavailableGroups}
        creationFeats={creationFeats}
        lang={lang}
        text={text}
      />
    </>
  );
}
