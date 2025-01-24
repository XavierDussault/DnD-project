import { useController } from "react-hook-form";
import { FormLabel } from "./Base/Form";
import { Option } from "~dtos/constants/classes/character-class";

interface Props {
  label: string;
  id: string;
  options: Option[];
  autoComplete?: string | undefined;
  rules?: Parameters<typeof useController>[0]["rules"];
  value?: string | undefined;
  placeHolder?: { value: string; label: string };
}

export function SelectField({
  label,
  id: inputName,
  options,
  autoComplete = undefined,
  value: defaultValue = undefined,
  rules = {},
  placeHolder = undefined,
  ...rest
}: Props & React.HTMLProps<HTMLSelectElement>) {
  const {
    field: { name, onBlur, onChange, ref, value },
    fieldState: { invalid, error: fieldError },
  } = useController<Record<typeof inputName, Props["value"]>>({
    name: inputName,
    rules,
    defaultValue,
  });

  return (
    <div className="mb-4">
      <FormLabel htmlFor={name}> {label}</FormLabel>
      <select
        name={name}
        onBlur={onBlur}
        onChange={onChange}
        ref={ref}
        value={value}
        autoComplete={autoComplete}
        className={`block w-full rounded-l rounded-r border-0 py-1.5 text-dark shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 ${
          invalid ? "border-red-500" : ""
        }`}
        {...rest}
      >
        {placeHolder && (
          <option value={placeHolder.value}>{placeHolder.label}</option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.text}
          </option>
        ))}
      </select>
      {invalid && (
        <p className="mt-2 text-sm text-red-600" id={`${name}-error`}>
          {fieldError?.message}
        </p>
      )}
    </div>
  );
}
