import { Switch } from "@headlessui/react";

export interface ToggleProps {
  readonly isToggled: boolean;
  readonly onToggle: (isToggled: boolean) => void;
}

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

export default function Toggle({ isToggled, onToggle }: ToggleProps) {
  const handleToggle = (toggled: boolean) => {
    onToggle(toggled);
  };

  return (
    <Switch
      checked={isToggled}
      onChange={handleToggle}
      className={classNames(
        isToggled ? "bg-skin-button-accent" : "bg-gray-200",
        "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-hidden focus:ring-2 focus:ring-primary focus:ring-offset-2",
      )}
    >
      <span className="sr-only">Use setting</span>
      <span
        aria-hidden="true"
        className={classNames(
          isToggled ? "translate-x-5" : "translate-x-0",
          "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out",
        )}
      />
    </Switch>
  );
}
