import { useFormContext } from "@/hooks/useFormContext";
import { Controller } from "react-hook-form";
import FormLabel from "../FormLabel";
import FormTextarea from "../FormTextarea";
import InputGroup from "../InputGroup";

interface Props {
  readonly label?: string;
  readonly name: string;
  readonly placeholder?: string;
  readonly isReadonly?: boolean;
  readonly defaultValue?: string;
  readonly rows?: number;
  readonly onBlur?: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
}

export function TextArea({
  label = undefined,
  name,
  placeholder = undefined,
  isReadonly = false,
  onBlur = undefined,
  ...rest
}: Props) {
  const { getFieldState, setValue, control } = useFormContext();
  const { invalid, error } = getFieldState(name);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <div>
          {label && <FormLabel htmlFor={field.name}> {label}</FormLabel>}
          <InputGroup>
            <FormTextarea
              name={field.name}
              readOnly={isReadonly}
              placeholder={placeholder}
              onChange={(e) => {
                setValue(field.name, e.target.value);
              }}
              onBlur={onBlur}
              value={field.value}
              {...rest}
            />
          </InputGroup>

          {invalid && (
            <p className="mt-2 text-sm text-red-600" id={`${name}-error`}>
              {error?.message}
            </p>
          )}
        </div>
      )}
    />
  );
}
