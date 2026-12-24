import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { BaseFeature } from "~dtos/types/character-class.type";
import { Feat } from "~dtos/types/feats.type";
import { OptionGroup } from "~dtos/types/options.type";
import { SpeciesFeature } from "~dtos/types/species.type";
import { BackendFeatureOwner } from "~dtos/utils/actionsUtils";
import CharacterFeature from "./CharacterFeature";

export interface CharacterFeatureItem {
  readonly feature: BaseFeature | SpeciesFeature | Feat;
  readonly owner: BackendFeatureOwner;
  readonly optionGroups: OptionGroup[];
  readonly section: "className" | "species" | "characterFeat";
}

interface Props {
  readonly character: Character;
  readonly equippedItems: Inventory["items"];
  readonly features: CharacterFeatureItem[];
  readonly text: CharacterSheetText["featuresAndTraits"];
  readonly actionsText: CharacterSheetText["actions"];
  readonly lang: string;
}

export default function CharacterFeatureList({
  character,
  equippedItems,
  features,
  text,
  actionsText,
  lang,
}: Props) {
  return (
    <div>
      {features.map(({ feature, owner, optionGroups, section }, index) => (
        <CharacterFeature
          key={`${owner.kind}-${feature.name}-${index}`}
          character={character}
          feature={feature}
          owner={owner}
          optionGroups={optionGroups}
          section={section}
          equippedItems={equippedItems}
          text={text}
          actionsText={actionsText}
          lang={lang}
        />
      ))}
    </div>
  );
}
