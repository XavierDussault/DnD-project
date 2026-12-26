import Blinded from "@/assets/icons/conditions/Blinded.svg?react";
import Charmed from "@/assets/icons/conditions/Charmed.svg?react";
import Deafened from "@/assets/icons/conditions/Deafened.svg?react";
import ExhaustionIcon from "@/assets/icons/conditions/Exhaustion.svg?react";
import Frightened from "@/assets/icons/conditions/Frightened.svg?react";
import Grappled from "@/assets/icons/conditions/Grappled.svg?react";
import Incapacitated from "@/assets/icons/conditions/Incapacitated.svg?react";
import Invisible from "@/assets/icons/conditions/Invisible.svg?react";
import Paralyzed from "@/assets/icons/conditions/Paralyzed.svg?react";
import Petrified from "@/assets/icons/conditions/Petrified.svg?react";
import Poisoned from "@/assets/icons/conditions/Poisoned.svg?react";
import Prone from "@/assets/icons/conditions/Prone.svg?react";
import Restrained from "@/assets/icons/conditions/Restrained.svg?react";
import Stunned from "@/assets/icons/conditions/Stunned.svg?react";
import Unconscious from "@/assets/icons/conditions/Unconscious.svg?react";
import { ComponentType, SVGProps } from "react";
import { Condition } from "~dtos/enums/conditions";

interface Props {
  readonly condition: Condition | "exhaustion";
  readonly className?: string;
}

const conditionIcons: Record<
  Condition | "exhaustion",
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  [Condition.BLINDED]: Blinded,
  [Condition.CHARMED]: Charmed,
  [Condition.DEAFENED]: Deafened,
  [Condition.FRIGHTENED]: Frightened,
  [Condition.GRAPPLED]: Grappled,
  [Condition.INCAPACITATED]: Incapacitated,
  [Condition.INVISIBLE]: Invisible,
  [Condition.PARALYZED]: Paralyzed,
  [Condition.PETRIFIED]: Petrified,
  [Condition.POISONED]: Poisoned,
  [Condition.PRONE]: Prone,
  [Condition.RESTRAINED]: Restrained,
  [Condition.STUNNED]: Stunned,
  [Condition.UNCONSCIOUS]: Unconscious,
  exhaustion: ExhaustionIcon,
};

export default function ConditionIcon({ condition, className }: Props) {
  const Icon = conditionIcons[condition];

  return <Icon className={className} />;
}
