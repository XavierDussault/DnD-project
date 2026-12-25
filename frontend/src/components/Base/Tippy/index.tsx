import "@/assets/css/vendors/tippy.css";
import clsx from "clsx";
import { createRef, useEffect } from "react";
import tippy, {
  animateFill as animateFillPlugin,
  PopperElement,
  Props,
  roundArrow,
} from "tippy.js";

type TippyProps<C extends React.ElementType> = PolymorphicComponentPropWithRef<
  C,
  {
    getRef?: (el: PopperElement | null) => void;
    content?: string;
    as?: C;
    options?: Partial<Props>;
  }
>;

const init = <C extends React.ElementType>(
  el: PopperElement,
  props: TippyProps<C>,
) => {
  tippy(el, {
    plugins: [animateFillPlugin],
    content: props.content,
    arrow: roundArrow,
    popperOptions: {
      modifiers: [
        {
          name: "preventOverflow",
          options: {
            rootBoundary: "viewport",
          },
        },
      ],
    },
    animateFill: false,
    animation: "shift-away",
    ...props.options,
  });
};

function Tippy<C extends React.ElementType = "span">(props: TippyProps<C>) {
  const tippyRef = createRef<PopperElement>();
  const Component = props.as ?? "span";

  useEffect(() => {
    if (props.getRef) {
      props.getRef?.(tippyRef.current);
    }

    if (tippyRef.current !== null) {
      init<C>(tippyRef.current, props);
    }
  }, [props.content]);

  const { content, as, options, getRef, className, ...computedProps } = props;
  return (
    <Component
      ref={tippyRef}
      className={clsx(["cursor-pointer", className])}
      {...computedProps}
    >
      {props.children}
    </Component>
  );
}

export default Tippy;
