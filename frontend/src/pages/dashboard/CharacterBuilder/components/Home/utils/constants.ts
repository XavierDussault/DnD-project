import i18next from "i18next";
import { AdvancementType } from "~dtos/enums/advancement-type";
import { EncumbraceType } from "~dtos/enums/encumbrance-type";
import { HitPointsManagement } from "~dtos/enums/hit-points-management";

const PREFERENCES_TRANSLATION_PATH = "characterBuilder:settings";

export const getAdvancementTypes = (lng: string) => [
  {
    value: AdvancementType.XP,
    text: i18next.t(
      `${PREFERENCES_TRANSLATION_PATH}.advancement.${AdvancementType.XP}`,
      { lng },
    ),
  },
  {
    value: AdvancementType.MILESTONE,
    text: i18next.t(
      `${PREFERENCES_TRANSLATION_PATH}.advancement.${AdvancementType.MILESTONE}`,
      { lng },
    ),
  },
];

export const getHitPointTypes = (lng: string) => [
  {
    value: HitPointsManagement.FIXED,
    text: i18next.t(
      `${PREFERENCES_TRANSLATION_PATH}.hitPoints.${HitPointsManagement.FIXED}`,
      { lng },
    ),
  },
  {
    value: HitPointsManagement.MANUAL,
    text: i18next.t(
      `${PREFERENCES_TRANSLATION_PATH}.hitPoints.${HitPointsManagement.MANUAL}`,
      { lng },
    ),
  },
];

export const getEncumbranceType = (lng: string) => [
  {
    value: EncumbraceType.USE,
    text: i18next.t(
      `${PREFERENCES_TRANSLATION_PATH}.encumbrance.${EncumbraceType.USE}`,
      { lng },
    ),
  },
  {
    value: EncumbraceType.IGNORE,
    text: i18next.t(
      `${PREFERENCES_TRANSLATION_PATH}.encumbrance.${EncumbraceType.IGNORE}`,
      { lng },
    ),
  },

  {
    value: EncumbraceType.VARIANT,
    text: i18next.t(
      `${PREFERENCES_TRANSLATION_PATH}.encumbrance.${EncumbraceType.VARIANT}`,
      { lng },
    ),
  },
];
