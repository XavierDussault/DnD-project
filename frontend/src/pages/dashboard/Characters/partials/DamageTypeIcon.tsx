import AcidIcon from "@/assets/icons/damageTypes/Acid.svg?react";
import BludgeoningIcon from "@/assets/icons/damageTypes/Bludgeoning.svg?react";
import ColdIcon from "@/assets/icons/damageTypes/Cold.svg?react";
import FireIcon from "@/assets/icons/damageTypes/Fire.svg?react";
import ForceIcon from "@/assets/icons/damageTypes/Force.svg?react";
import HealingIcon from "@/assets/icons/damageTypes/Healing.svg?react";
import LightningIcon from "@/assets/icons/damageTypes/Lightning.svg?react";
import NecroticIcon from "@/assets/icons/damageTypes/Necrotic.svg?react";
import PiercingIcon from "@/assets/icons/damageTypes/Piercing.svg?react";
import PoisonIcon from "@/assets/icons/damageTypes/Poison.svg?react";
import PsychicIcon from "@/assets/icons/damageTypes/Psychic.svg?react";
import RadiantIcon from "@/assets/icons/damageTypes/Radiant.svg?react";
import SlashingIcon from "@/assets/icons/damageTypes/Slashing.svg?react";
import ThunderIcon from "@/assets/icons/damageTypes/Thunder.svg?react";
import Tippy from "@/components/Base/Tippy";

import DamageTypeText from "@/locales/interfaces/Character/DamageTypeText";
import clsx from "clsx";
import { ComponentType, SVGProps } from "react";
import { DamageType } from "~dtos/enums/damage-type";

function EmptyIcon(_: SVGProps<SVGSVGElement>) {
  return null;
}

const damageTypeIcons: Record<
  DamageType,
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  [DamageType.ACID]: AcidIcon,
  [DamageType.BLUDGEONING]: BludgeoningIcon,
  [DamageType.COLD]: ColdIcon,
  [DamageType.FIRE]: FireIcon,
  [DamageType.FORCE]: ForceIcon,
  [DamageType.HEALING]: HealingIcon,
  [DamageType.LIGHTNING]: LightningIcon,
  [DamageType.NECROTIC]: NecroticIcon,
  [DamageType.PIERCING]: PiercingIcon,
  [DamageType.POISON]: PoisonIcon,
  [DamageType.PSYCHIC]: PsychicIcon,
  [DamageType.RADIANT]: RadiantIcon,
  [DamageType.SLASHING]: SlashingIcon,
  [DamageType.THUNDER]: ThunderIcon,
  [DamageType.NONE]: EmptyIcon,
};

interface Props {
  readonly damageType: DamageType;
  readonly text: DamageTypeText;
  readonly className?: string;
}

export default function DamageTypeIcon({ damageType, text, className }: Props) {
  const Icon = damageTypeIcons[damageType];

  return (
    <Tippy
      content={text[damageType]}
      className={clsx("inline-block size-4 align-top", className)}
    >
      <Icon className="size-full" />
    </Tippy>
  );
}
