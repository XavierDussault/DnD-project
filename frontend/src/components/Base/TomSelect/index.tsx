import "@/assets/css/vendors/tom-select.css";
import { createRef, useEffect, useMemo, useRef } from "react";
import { RecursivePartial, TomInput, TomSettings } from "tom-select/src/types";
import TomSelectPlugin from "tom-select";
import clsx from "clsx";
import type { RegisterOptions } from "react-hook-form";
import { init, setValue, updateValue } from "./tom-select";
import { useFormContext } from "../../../hooks/useFormContext";

export interface TomSelectElement
  extends HTMLSelectElement,
    Omit<TomInput, keyof HTMLSelectElement | "tomselect"> {
  TomSelect: TomSelectPlugin;
}

export interface TomSelectProps<T extends string | string[] = string | string[]>
  extends React.PropsWithChildren,
    Omit<React.ComponentPropsWithoutRef<"select">, "onChange"> {
  name: string;
  rules?: RegisterOptions;
  value: T;
  onOptionAdd: (value: string) => void;
  onChange: (e: {
    target: {
      value: T;
    };
  }) => void;
  options: RecursivePartial<TomSettings>;
  getRef: (el: TomSelectElement) => void;
}

function TomSelect<T extends string | string[]>(props: TomSelectProps<T>) {
  const initialRender = useRef(true);
  const tomSelectRef = createRef<TomSelectElement>();

  // Compute all default options
  const computedOptions = useMemo(() => {
    let options: TomSelectProps<T>["options"] = {
      ...props.options,
      create: props.options.create ?? true,
      plugins: {
        dropdown_input: {},
        ...props.options.plugins,
      },
    };

    if (Array.isArray(props.value)) {
      options = {
        persist: false,
        onDelete(values: string[]) {
          return confirm(
            values.length > 1
              ? `Are you sure you want to remove these ${values.length} items?`
              : `Are you sure you want to remove?`,
          );
        },
        ...options,
        plugins: {
          remove_button: {
            title: "Remove this item",
          },
          ...options.plugins,
        },
      };
    }

    return options;
  }, [props.options]);

  useEffect(() => {
    if (tomSelectRef.current) {
      props.getRef(tomSelectRef.current);

      if (initialRender.current) {
        // Unique attribute
        tomSelectRef.current.setAttribute(
          "data-id",
          `_${Math.random().toString(36).substr(2, 9)}`,
        );

        // Clone the select element to prevent tom select remove the original element
        const clonedEl = tomSelectRef.current.cloneNode(
          true,
        ) as TomSelectElement;

        // Save initial classnames
        const classNames = tomSelectRef.current?.getAttribute("class");
        classNames && clonedEl.setAttribute("data-initial-class", classNames);

        // Hide original element
        tomSelectRef.current?.parentNode &&
          tomSelectRef.current?.parentNode.appendChild(clonedEl);
        tomSelectRef.current.setAttribute("hidden", "true");

        // Initialize tom select
        setValue(clonedEl, props);
        init(tomSelectRef.current, clonedEl, props, computedOptions);

        initialRender.current = false;
      } else {
        const clonedEl = document.querySelectorAll(
          `[data-id='${tomSelectRef.current.getAttribute(
            "data-id",
          )}'][data-initial-class]`,
        )[0] as TomSelectElement;
        const { value } = props;
        updateValue(
          tomSelectRef.current,
          clonedEl,
          value,
          props,
          computedOptions,
        );
      }
    }
  }, [tomSelectRef, props.value, props.className]);

  const { register, setValue: setFieldValue } = useFormContext();
  const {
    options,
    value,
    name,
    rules,
    onOptionAdd,
    onChange,
    getRef,
    ...computedProps
  } = props;

  useEffect(() => {
    setFieldValue(name, value);
  }, [name, setFieldValue, value]);

  return (
    <select
      {...computedProps}
      {...register(name, rules)}
      ref={tomSelectRef}
      className={clsx(["tom-select", props.className])}
    >
      {props.children}
    </select>
  );
}

TomSelect.defaultProps = {
  className: "",
  options: {},
  rules: {},
  value: "",
  name: "",
  onOptionAdd: () => {},
  onChange: () => {},
  getRef: () => {},
};

export default TomSelect;
