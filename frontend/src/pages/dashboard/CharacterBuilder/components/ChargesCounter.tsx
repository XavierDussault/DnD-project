import ChargesCheckboxCounter from "./ChargesCheckboxCounter";
import ChargesInputCounter from "./ChargesInputCounter";

interface Props {
  readonly chargesAmount: number;
  readonly chargeUsed: number;
  readonly onChargeUpdated: (chargeUsed: number) => void;
  readonly checkboxKeyPrefix: string;
  readonly text: {
    readonly confirm: string;
    readonly clear: string;
  };
}

export default function ChargesCounter({
  chargesAmount,
  chargeUsed,
  onChargeUpdated,
  checkboxKeyPrefix,
  text,
}: Props) {
  return chargesAmount >= 10 ? (
    <ChargesInputCounter
      chargesAmount={chargesAmount}
      chargeUsed={chargeUsed}
      onChargeUpdated={onChargeUpdated}
      text={text}
    />
  ) : (
    <ChargesCheckboxCounter
      chargesAmount={chargesAmount}
      chargeUsed={chargeUsed}
      onChargeUpdated={onChargeUpdated}
      checkboxKeyPrefix={checkboxKeyPrefix}
    />
  );
}
