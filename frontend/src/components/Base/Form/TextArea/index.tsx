import FormLabel from "../FormLabel";
import FormTextarea from "../FormTextarea";
import { useFormContext } from "@/hooks/useFormContext";
import InputGroup from "../InputGroup";

interface Props {
  readonly label?: string;
  readonly name: string;
  readonly placeholder?: string;
  readonly isReadonly?: boolean;
  readonly rows?: number;
}

export function TextArea({
  label = undefined,
  name,
  placeholder = undefined,
  isReadonly = false,
  ...rest
}: Props) {
  const { getFieldState } = useFormContext<Record<typeof name, unknown>>();
  const { invalid, error } = getFieldState(name);

  return (
    <div>
      {label && <FormLabel htmlFor={name}> {label}</FormLabel>}
      <InputGroup>
        <FormTextarea
          name={name}
          readOnly={isReadonly}
          placeholder={placeholder}
          {...rest}
        />
      </InputGroup>

      {invalid && (
        <p className="mt-2 text-sm text-red-600" id={`${name}-error`}>
          {error?.message}
        </p>
      )}
    </div>
  );
}
