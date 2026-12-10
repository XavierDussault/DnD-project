import BigFrame from "@/assets/frame/BigFrame.svg?react";
import useScreenSize from "@/hooks/useScreenSize";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { useCallback, useMemo, useState } from "react";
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
import { getReferenceEquipment } from "~dtos/utils/equipmentUtils";
import {
  COMBAT_ACTIONS,
  UNARMED_STRIKE_RESOLVED_ACTION,
} from "../../constants/combatActions.constants";
import useCharacterClasses from "../../hooks/useCharacterClasses";
import useCharacterSpells from "../../hooks/useCharacterSpells";
import ActionsFilters from "./ActionsFilters";
import ActionsSection from "./ActionsSection";
import { SupportedResolvedAction } from "./attackTable/AttackTable";

const FILTER_KEY_TO_TIME_UNIT: Partial<Record<string, TimeUnit>> = {
  action: TimeUnit.ACTION,
  bonus: TimeUnit.BONUS_ACTION,
  reaction: TimeUnit.REACTION,
  other: TimeUnit.SPECIAL,
};

const TIME_UNIT_SECTION_KEYS = [
  "action",
  "bonus",
  "reaction",
  "other",
] as const;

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
  const { isMediumSize } = useScreenSize();
  const { allSpellSources } = useCharacterSpells(character);
  const classes = useCharacterClasses(character);

  const extraAttacks = Math.max(
    ...classes.map(
      (c) =>
        c.unlockedFeatures.filter(
          (feature) => feature.name === ClassFeatureName.EXTRA_ATTACK,
        ).length,
    ),
  );

  const [activeButtonKey, setActiveButtonKey] = useState("all");

  const actionFiltersButtons = useMemo(
    () => [
      { key: "all", label: text.all },
      { key: "action", label: text.action },
      { key: "bonus", label: text.bonusAction },
      { key: "reaction", label: text.reaction },
      { key: "other", label: text.other },
      { key: "limitedUse", label: text.limitedUse },
    ],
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
        .map((item) => getReferenceEquipment(item))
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
    (targetUnit?: TimeUnit) => {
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
    if (activeButtonKey === "all") {
      return TIME_UNIT_SECTION_KEYS.map((key) => {
        const timeUnit = FILTER_KEY_TO_TIME_UNIT[key];
        const buttonLabel =
          actionFiltersButtons.find((btn) => btn.key === key)?.label ?? key;
        return {
          title: buttonLabel,
          extraInfos:
            timeUnit === TimeUnit.ACTION
              ? `${text.attackPerAction}: ${1 + extraAttacks}`
              : undefined,
          data: buildSectionData(timeUnit),
        };
      });
    }

    if (activeButtonKey === "limitedUse") {
      const buttonLabel =
        actionFiltersButtons.find((btn) => btn.key === "limitedUse")?.label ??
        "";
      return [
        {
          title: buttonLabel,
          data: limitedUseSectionData,
        },
      ];
    }

    const targetUnit = FILTER_KEY_TO_TIME_UNIT[activeButtonKey];
    const label =
      actionFiltersButtons.find((btn) => btn.key === activeButtonKey)?.label ??
      text.all;
    if (!targetUnit) {
      return [
        {
          title: label,
          data: buildSectionData(TimeUnit.ACTION),
        },
      ];
    }
    return [
      {
        title: label,
        data: buildSectionData(targetUnit),
      },
    ];
  }, [
    activeButtonKey,
    actionFiltersButtons,
    text.all,
    text.attackPerAction,
    buildSectionData,
    extraAttacks,
    limitedUseSectionData,
  ]);

  return (
    <div className="flex min-h-0 flex-col bg-transparent p-3 md:p-5 lg:p-0">
      {isMediumSize && (
        <div className="absolute inset-0 overflow-hidden">
          <BigFrame className="size-full" />
        </div>
      )}
      <div className="relative">
        {isMediumSize && (
          <div className="py-2.5 text-center font-roboto-condensed text-sm font-bold uppercase">
            <span className="relative">{text.actions}</span>
          </div>
        )}
        <ActionsFilters
          buttons={actionFiltersButtons}
          activeButtonKey={activeButtonKey}
          onButtonClick={setActiveButtonKey}
        />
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
      </div>
    </div>
  );
}
