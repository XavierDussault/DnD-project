import useScreenSize from "@/hooks/useScreenSize";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { useTranslation } from "react-i18next";
import { Weapon } from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import { ActionGrant } from "~dtos/types/action-grant";
import { ResolvedAction } from "~dtos/utils/actionsUtils";
import ActionAttack from "./ActionAttack";
import SpellAttack, { SpellAttackSource } from "./SpellAttack";
import WeaponAttack from "./WeaponAttack";

export type SupportedActionGrant = Extract<
  ActionGrant,
  { kind: "attack" | "save-effect" | "attack-modifier" | "damage" }
>;

export type SupportedResolvedAction = ResolvedAction<SupportedActionGrant>;
interface Props {
  readonly attackSources: {
    weapon?: Weapon;
    spell?: SpellAttackSource;
    action?: SupportedResolvedAction;
  }[];
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText["actions"];
}

export default function AttackTable({
  attackSources,
  character,
  characterSheet,
  equippedItems,
  text,
}: Props) {
  const { i18n } = useTranslation();
  const lang = i18n.language;

  const { isSmallSize } = useScreenSize();

  function renderAttackRow(
    attackSource: {
      weapon?: Weapon;
      spell?: SpellAttackSource;
      action?: SupportedResolvedAction;
    },
    index: number,
  ) {
    if (attackSource.weapon) {
      return (
        <WeaponAttack
          key={index}
          character={character}
          characterSheet={characterSheet}
          weapon={attackSource.weapon}
          equippedItems={equippedItems}
          text={text}
          lang={lang}
        />
      );
    }
    if (attackSource.spell) {
      return (
        <SpellAttack
          key={index}
          character={character}
          spellAttack={attackSource.spell}
          equippedItems={equippedItems}
          text={text}
          lang={lang}
        />
      );
    }
    if (attackSource.action) {
      return (
        <ActionAttack
          key={index}
          character={character}
          equippedItems={equippedItems}
          resolvedAction={attackSource.action}
          text={text}
          lang={lang}
        />
      );
    }
    return null;
  }

  return (
    <div className="mb-3">
      <div className="flex text-center">
        <div className="py-1.25 w-6.75 font-roboto-condensed text-[11px] font-bold uppercase"></div>
        <div className="py-1.25 w-35 font-roboto-condensed text-[11px] font-bold uppercase">
          {text.attack}
        </div>
        <div className="py-1.25 w-13.75 font-roboto-condensed text-[11px] font-bold uppercase">
          {text.range}
        </div>
        <div className="py-1.25 w-13.75 font-roboto-condensed text-[11px] font-bold uppercase">
          {text.hitDc}
        </div>
        <div className="py-1.25 w-20 font-roboto-condensed text-[11px] font-bold uppercase">
          {text.damage}
        </div>
        {!isSmallSize && (
          <div className="py-1.25 flex-1 font-roboto-condensed text-[11px] font-bold uppercase">
            {text.notes}
          </div>
        )}
      </div>
      <div>
        {attackSources.map((attackSource, index) =>
          renderAttackRow(attackSource, index),
        )}
      </div>
    </div>
  );
}
