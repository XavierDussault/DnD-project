import { useController } from "react-hook-form";
import FormLabel from "../FormLabel";
import FormSelect from "../FormSelect";

interface Props {
  label: string;
  id: string;
  options: { value: string | undefined; text: string }[];
  autoComplete?: string | undefined;
  rules?: Parameters<typeof useController>[0]["rules"];
  value?: string | undefined;
}

export function SelectField({
  label,
  id: inputName,
  options,
  autoComplete = undefined,
  value: defaultValue = undefined,
  rules = {},
}: Props & React.HTMLProps<HTMLSelectElement>) {
  const {
    field: { name, onBlur, onChange, value },
    fieldState: { invalid, error: fieldError },
  } = useController<Record<typeof inputName, Props["value"]>>({
    name: inputName,
    rules,
    defaultValue,
  });

  return (
    <div className="mb-4">
      <FormLabel>{label}</FormLabel>
      <FormSelect
        name={name}
        onBlur={onBlur}
        onChange={onChange}
        value={value}
        autoComplete={autoComplete}
      >
        <option value="">Select {label.toLowerCase()}</option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.text}
          </option>
        ))}
      </FormSelect>
      {invalid && (
        <p className="mt-2 text-sm text-red-600" id={`${name}-error`}>
          {fieldError?.message}
        </p>
      )}
    </div>
  );
}
