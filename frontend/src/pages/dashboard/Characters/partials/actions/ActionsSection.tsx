import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { Weapon } from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import { ActionGrant } from "~dtos/types/action-grant";
import { ResolvedAction } from "~dtos/utils/actionsUtils";
import { CombatActionsKey } from "../../utils/enum/combat-actions-keys";
import ActionsInCombat from "./actionsInCombat/ActionsInCombat";
import AttackTable, {
  SupportedResolvedAction,
} from "./attackTable/AttackTable";
import { SpellAttackSource } from "./attackTable/SpellAttack";
import CharacterAction from "./CharacterAction";
import ActionsSpells from "./spells/ActionsSpells";

interface Props {
  readonly title: string;
  readonly extraInfos?: string;
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly equippedItems: Inventory["items"];
  readonly attackSources: {
    weapon?: Weapon;
    spell?: SpellAttackSource;
    action?: SupportedResolvedAction;
  }[];
  readonly actions: ResolvedAction[];
  readonly combatActions: (ActionGrant & {
    combatActionKey: CombatActionsKey;
  })[];
  readonly spells: SpellAttackSource[];
  readonly lang: string;
  readonly text: CharacterSheetText["actions"];
}

export default function ActionsSection({
  title,
  extraInfos,
  character,
  characterSheet,
  equippedItems,
  attackSources,
  actions,
  combatActions,
  spells,
  lang,
  text,
}: Props) {
  return (
    <div className="mb-2 last-of-type:mb-0">
      <div className="mb-2.5 border-b border-[#eaeaea] pb-0 font-roboto-condensed font-bold text-theme-1">
        <div className="uppercase">
          {title}
          {extraInfos && (
            <span className="font-normal text-black">{`• ${extraInfos}`}</span>
          )}
        </div>
      </div>
      <div>
        {attackSources.length > 0 && (
          <AttackTable
            attackSources={attackSources}
            character={character}
            characterSheet={characterSheet}
            equippedItems={equippedItems}
            text={text}
          />
        )}
        {combatActions.length > 0 && (
          <ActionsInCombat actions={combatActions} text={text} lang={lang} />
        )}
        {spells.length > 0 && (
          <ActionsSpells
            character={character}
            equippedItems={equippedItems}
            spells={spells}
            text={text}
            lang={lang}
          />
        )}
        {actions.map((action) => (
          <CharacterAction
            key={action.trackingId + action.grant.nameEn}
            character={character}
            equippedItems={equippedItems}
            action={action}
            lang={lang}
            text={text}
          />
        ))}
      </div>
    </div>
  );
}
