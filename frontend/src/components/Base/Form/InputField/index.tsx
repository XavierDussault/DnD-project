import { useFormContext } from "@/hooks/useFormContext";
import type { ReactNode } from "react";
import { RegisterOptions } from "react-hook-form";
import { twMerge } from "tailwind-merge";
import FormInput from "../FormInput";
import FormLabel from "../FormLabel";
import InputGroup from "../InputGroup";

interface Props {
  readonly label?: string;
  readonly name: string;
  readonly placeholder?: string;
  readonly rules?: RegisterOptions;
  readonly isReadonly?: boolean;
  readonly type?: string;
  readonly step?: number;
  readonly min?: number;
  readonly max?: number;
  readonly startContent?: string | ReactNode;
  readonly endContent?: string | ReactNode;
  readonly className?: string;
  readonly containerClassName?: string;
  readonly onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  readonly onBlur?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  readonly onClick?: (e: React.PointerEvent<HTMLInputElement>) => void;
}

export function InputField({
  label = undefined,
  name,
  placeholder = undefined,
  rules = {},
  isReadonly = false,
  type = "text",
  startContent = undefined,
  endContent = undefined,
  className = undefined,
  containerClassName = undefined,
  ...rest
}: Props) {
  const { getFieldState } = useFormContext<Record<typeof name, unknown>>();
  const { invalid, error } = getFieldState(name);

  return (
    <div className={twMerge("mt-2.5", containerClassName)}>
      {label && (
        <FormLabel htmlFor={name} className="text-sm">
          {label}
        </FormLabel>
      )}
      <InputGroup>
        {startContent && (
          <InputGroup.Text className={className}>
            {startContent}
          </InputGroup.Text>
        )}
        <FormInput
          name={name}
          rules={rules}
          readOnly={isReadonly}
          placeholder={placeholder}
          type={type}
          className={className}
          autoComplete="off"
          {...rest}
        />
        {endContent && (
          <InputGroup.Text className={className}>{endContent}</InputGroup.Text>
        )}
      </InputGroup>

      {invalid && (
        <p className="mt-2 text-sm text-red-600" id={`${name}-error`}>
          {error?.message}
        </p>
      )}
    </div>
  );
}
