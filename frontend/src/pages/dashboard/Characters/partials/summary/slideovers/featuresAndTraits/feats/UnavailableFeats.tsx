import CharacterFeaturesText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterFeaturesText";
import CollapsibleSectionHeader from "@/pages/dashboard/CharacterBuilder/components/CollapsibleSectionHeader";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import { FeatName } from "~dtos/enums/feat-name";
import { BackendFeatureOwner } from "~dtos/utils/actionsUtils";
import FeatGroup from "../../../utils/feat-group";
import FeatGroupList from "./FeatGroupList";

interface Props {
  readonly character: Character;
  readonly unavailableGroups: FeatGroup[];
  readonly creationFeats: ReadonlyMap<
    FeatName,
    Extract<BackendFeatureOwner, { kind: "classFeat" | "speciesFeat" }>
  >;
  readonly lang: string;
  readonly text: CharacterFeaturesText["manageFeats"];
}

export default function UnavailableFeats({
  character,
  unavailableGroups,
  creationFeats,
  lang,
  text,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    unavailableGroups.length && (
      <div className="my-2.5">
        <CollapsibleSectionHeader
          isOpen={isOpen}
          onOpen={setIsOpen}
          title={
            <div className="flex flex-col items-start leading-[1.1]">
              {text.unavailable}
              <span className="text-[11px] font-normal text-[#75838b]">
                {text.prerequisitesNotMet}
              </span>
            </div>
          }
        />

        {isOpen && (
          <div className="relative m-2.5">
            {unavailableGroups.map((group) => (
              <FeatGroupList
                key={group.source}
                character={character}
                group={group}
                creationFeats={creationFeats}
                canAddFeat={false}
                text={text}
                lang={lang}
              />
            ))}
          </div>
        )}
      </div>
    )
  );
}
