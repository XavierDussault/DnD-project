import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { useCallback, useMemo } from "react";
import { Weapon } from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { TimeUnit } from "~dtos/enums/time-unit";
import {
  getAllResolvedActions,
  ResolvedAction,
} from "~dtos/utils/actionsUtils";
import { getActiveEquipment } from "~dtos/utils/equipmentUtils";
import {
  COMBAT_ACTIONS,
  UNARMED_STRIKE_RESOLVED_ACTION,
} from "../../constants/combatActions.constants";
import useCharacterClasses from "../../hooks/useCharacterClasses";
import useCharacterSpells from "../../hooks/useCharacterSpells";
import SummarySection from "../summary/SummarySection";
import SummarySubSectionContainer from "../summary/SummarySubSectionContainer";
import SummaryTabs from "../summary/SummaryTabs";
import useSummaryTabs from "../summary/useSummaryTabs";
import ActionsSection from "./ActionsSection";
import { SupportedResolvedAction } from "./attackTable/AttackTable";

const TIME_UNIT_TABS = ["action", "bonus", "reaction", "other"] as const;

type TimeUnitTab = (typeof TIME_UNIT_TABS)[number];
type ActionTab = TimeUnitTab | "limitedUse";

const ACTION_TABS: readonly ActionTab[] = [...TIME_UNIT_TABS, "limitedUse"];

const TIME_UNIT_BY_TAB: Record<TimeUnitTab, TimeUnit> = {
  action: TimeUnit.ACTION,
  bonus: TimeUnit.BONUS_ACTION,
  reaction: TimeUnit.REACTION,
  other: TimeUnit.SPECIAL,
};

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText["actions"];
  readonly lang: string;
}

function isSupportedResolvedAction(
  action: ResolvedAction,
): action is SupportedResolvedAction {
  return action.grant.kind !== "action";
}

export default function CharacterActions({
  character,
  characterSheet,
  equippedItems,
  text,
  lang,
}: Props) {
  const { allSpellSources } = useCharacterSpells(character);
  const classes = useCharacterClasses(character);

  const extraAttacks = Math.max(
    0,
    ...classes.map(
      (c) =>
        c.unlockedFeatures.filter(
          (feature) => feature.name === ClassFeatureName.EXTRA_ATTACK,
        ).length,
    ),
  );

  const { selectedTab, setSelectedTab } = useSummaryTabs<ActionTab>();

  const tabLabels: Record<ActionTab, string> = useMemo(
    () => ({
      action: text.action,
      bonus: text.bonusAction,
      reaction: text.reaction,
      other: text.other,
      limitedUse: text.limitedUse,
    }),
    [text],
  );

  const allResolvedActions = useMemo(
    () =>
      getAllResolvedActions(character).concat(UNARMED_STRIKE_RESOLVED_ACTION),
    [character],
  );

  const equippedWeapons = useMemo(
    () =>
      equippedItems
        .map((item) => getActiveEquipment(item))
        .filter(
          (item) =>
            item !== null && item.equipmentType === EquipmentType.WEAPON,
        ) as Weapon[],
    [equippedItems],
  );

  const spellAttackSources = useMemo(
    () => allSpellSources.filter(({ spell }) => spell.attackRoll),
    [allSpellSources],
  );

  const buildSectionData = useCallback(
    (targetUnit: TimeUnit) => {
      const weapons = targetUnit === TimeUnit.ACTION ? equippedWeapons : [];

      const spellsForUnit = allSpellSources.filter(
        ({ spell }) => spell.castingTime.unit === targetUnit,
      );
      const spellAttacksForUnit = spellAttackSources.filter(
        ({ spell }) => spell.castingTime.unit === targetUnit,
      );
      const combatActionsForUnit = COMBAT_ACTIONS.filter(
        (action) => action.actionTime === targetUnit,
      );
      const actionsForUnit = allResolvedActions
        .filter((a) => a.grant.actionTime === targetUnit)
        .sort((a, b) =>
          lang === "en"
            ? a.grant.nameEn.localeCompare(b.grant.nameEn)
            : a.grant.nameFr.localeCompare(b.grant.nameFr),
        );

      const attackSources = [
        weapons
          .sort((a, b) =>
            text.equipmentNames[a.name].localeCompare(
              text.equipmentNames[b.name],
            ),
          )
          .map((weapon) => ({ weapon })),
        spellAttacksForUnit.map((spell) => ({ spell })),
        actionsForUnit
          .filter(isSupportedResolvedAction)
          .map((action) => ({ action })),
      ].flat();

      return {
        attackSources,
        combatActions: combatActionsForUnit,
        actions: actionsForUnit,
        spells: spellsForUnit,
      };
    },
    [
      equippedWeapons,
      allSpellSources,
      spellAttackSources,
      allResolvedActions,
      lang,
      text.equipmentNames,
    ],
  );

  const limitedUseSectionData = useMemo(() => {
    const actionsWithLimitedUse = allResolvedActions.filter(
      (a) => a.limitedUse !== undefined,
    );
    const attackSources = actionsWithLimitedUse
      .filter(isSupportedResolvedAction)
      .map((action) => ({ action }));

    return {
      attackSources,
      combatActions: [],
      actions: actionsWithLimitedUse,
      spells: [],
    };
  }, [allResolvedActions]);

  const sections: {
    title: string;
    data: ReturnType<typeof buildSectionData>;
    extraInfos?: string;
  }[] = useMemo(() => {
    if (selectedTab === "all") {
      return TIME_UNIT_TABS.map((tab) => ({
        title: tabLabels[tab],
        extraInfos:
          tab === "action"
            ? `${text.attackPerAction}: ${1 + extraAttacks}`
            : undefined,
        data: buildSectionData(TIME_UNIT_BY_TAB[tab]),
      }));
    }

    return [
      {
        title: tabLabels[selectedTab],
        data:
          selectedTab === "limitedUse"
            ? limitedUseSectionData
            : buildSectionData(TIME_UNIT_BY_TAB[selectedTab]),
      },
    ];
  }, [
    selectedTab,
    tabLabels,
    text.attackPerAction,
    buildSectionData,
    extraAttacks,
    limitedUseSectionData,
  ]);

  return (
    <SummarySection title={text.actions}>
      <>
        <SummaryTabs
          tabs={ACTION_TABS.map((key) => ({ key, label: tabLabels[key] }))}
          allLabel={text.all}
          selectedTab={selectedTab}
          onTabSelected={setSelectedTab}
        />
        <SummarySubSectionContainer>
          {sections
            .filter(
              ({ data }) =>
                data.attackSources.length > 0 ||
                data.combatActions.length > 0 ||
                data.actions.length > 0,
            )
            .map(({ title, data, extraInfos }) => (
              <ActionsSection
                key={title}
                title={title}
                extraInfos={extraInfos}
                character={character}
                characterSheet={characterSheet}
                equippedItems={equippedItems}
                attackSources={data.attackSources}
                combatActions={data.combatActions}
                spells={data.spells}
                actions={data.actions}
                lang={lang}
                text={text}
              />
            ))}
        </SummarySubSectionContainer>
      </>
    </SummarySection>
  );
}
