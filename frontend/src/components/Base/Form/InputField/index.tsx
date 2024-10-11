import { RegisterOptions } from "react-hook-form";
import FormLabel from "../FormLabel";
import { useFormContext } from "@/hooks/useFormContext";
import FormInput from "../FormInput";
import InputGroup from "../InputGroup";

interface Props {
  readonly label?: string;
  readonly name: string;
  readonly placeholder?: string;
  readonly rules?: RegisterOptions;
  readonly isReadonly?: boolean;
  readonly type?: string;
  readonly step?: number;
  readonly startText?: string;
  readonly endText?: string;
  readonly onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  readonly onBlur?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function InputField({
  label = undefined,
  name,
  placeholder = undefined,
  rules = {},
  isReadonly = false,
  type = "text",
  startText = undefined,
  endText = undefined,
  ...rest
}: Props) {
  const { getFieldState } = useFormContext<Record<typeof name, unknown>>();
  const { invalid, error } = getFieldState(name);

  return (
    <div className="mb-4">
      {label && <FormLabel htmlFor={name}> {label}</FormLabel>}
      <InputGroup>
        {startText && <InputGroup.Text>{startText}</InputGroup.Text>}
        <FormInput
          name={name}
          rules={rules}
          readOnly={isReadonly}
          placeholder={placeholder}
          type={type}
          {...rest}
        />
        {endText && <InputGroup.Text>{endText}</InputGroup.Text>}
      </InputGroup>

      {invalid && (
        <p className="mt-2 text-sm text-red-600" id={`${name}-error`}>
          {error?.message}
        </p>
      )}
    </div>
  );
}
