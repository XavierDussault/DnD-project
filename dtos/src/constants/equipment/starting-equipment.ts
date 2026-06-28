import { OptionGroup } from "~dtos/types/options.type";
import { AllEquipmentNames } from "./equipment";

interface StartingEquipmentBundleItem {
  name: AllEquipmentNames;
  quantity: number;
}

interface StartingEquipmentBundleChoice {
  choices: OptionGroup;
}

type StartingEquipmentBundleEntry =
  | StartingEquipmentBundleItem
  | StartingEquipmentBundleChoice;

export default interface StartingEquipmentItem {
  name?: AllEquipmentNames;
  gold?: number;
  en: string;
  fr: string;
  requireProficiency: boolean;
  quantity: number;
  choices?: OptionGroup;
  bundleItems?: StartingEquipmentBundleEntry[];
}
