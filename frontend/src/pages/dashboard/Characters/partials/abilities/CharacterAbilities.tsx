import Bear from "@/assets/icons/Bear.svg?react";
import Bull from "@/assets/icons/Bull.svg?react";
import Eagle from "@/assets/icons/Eagle.svg?react";
import Fox from "@/assets/icons/Fox.svg?react";
import Lynx from "@/assets/icons/Lynx.svg?react";
import Owl from "@/assets/icons/Owl.svg?react";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { ComponentType, ReactNode, SVGProps } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import useCharacterEquippedItems from "../../hooks/useCharacterEquippedItems";
import CharacterAbility from "./CharacterAbility";
import CharismaSlideoverContent from "./CharismaSlideoverContent";
import ConstitutionSlideoverContent from "./ConstitutionSlideoverContent";
import DexteritySlideoverContent from "./DexteritySlideoverContent";
import IntelligenceSlideoverContent from "./IntelligenceSlideoverContent";
import StrengthSlideoverContent from "./StrengthSlideoverContent";
import WisdomSlideoverContent from "./WisdomSlideoverContent";

interface Props {
  readonly character: Character;
  readonly text: CharacterSheetText["abilities"];
}

export default function CharacterAbilities({ character, text }: Props) {
  const { equippedItems } = useCharacterEquippedItems(character);

  const abilityIcons: Record<
    Ability,
    ComponentType<SVGProps<SVGSVGElement>>
  > = {
    [Ability.STRENGTH]: Bull,
    [Ability.DEXTERITY]: Lynx,
    [Ability.CONSTITUTION]: Bear,
    [Ability.INTELLIGENCE]: Fox,
    [Ability.WISDOM]: Owl,
    [Ability.CHARISMA]: Eagle,
  };

  const abilitySlideovers: Record<Ability, ReactNode> = {
    [Ability.STRENGTH]: (
      <StrengthSlideoverContent character={character} icon={Bull} text={text} />
    ),
    [Ability.DEXTERITY]: (
      <DexteritySlideoverContent
        character={character}
        icon={Lynx}
        text={text}
      />
    ),
    [Ability.CONSTITUTION]: (
      <ConstitutionSlideoverContent
        character={character}
        icon={Bear}
        text={text}
      />
    ),
    [Ability.INTELLIGENCE]: (
      <IntelligenceSlideoverContent
        character={character}
        icon={Fox}
        text={text}
      />
    ),
    [Ability.WISDOM]: (
      <WisdomSlideoverContent character={character} icon={Owl} text={text} />
    ),
    [Ability.CHARISMA]: (
      <CharismaSlideoverContent
        character={character}
        icon={Eagle}
        text={text}
      />
    ),
  };

  return (
    <section className="lg:w-108.75 flex flex-wrap justify-center md:justify-between">
      {Object.entries(character.abilityScores).map(
        ([abilityName, _abilityScore]) => (
          <CharacterAbility
            key={`${abilityName}-score`}
            ability={abilityName as Ability}
            character={character}
            icon={abilityIcons[abilityName as Ability]}
            abilitySlideover={abilitySlideovers[abilityName as Ability]}
            text={text}
            equippedItems={equippedItems}
          />
        ),
      )}
    </section>
  );
}
