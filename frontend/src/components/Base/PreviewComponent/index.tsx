import "@/assets/css/vendors/highlight.css";
import {
  createContext,
  createRef,
  ReactElement,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import jsBeautify from "js-beautify";
import hljs from "highlight.js";
import _ from "lodash";
import { twMerge } from "tailwind-merge";
import clsx from "clsx";
import Button from "../Button";
import Lucide from "../Lucide";

interface PreviewComponentProps {
  children: ReactElement | ((props: { toggle: () => void }) => ReactNode);
}

const previewCodeContext = createContext(true);

function PreviewComponent(
  props: PreviewComponentProps &
    Omit<React.ComponentPropsWithoutRef<"div">, keyof PreviewComponentProps>,
) {
  const [previewCode, setPreviewCode] = useState(true);
  return (
    <previewCodeContext.Provider value={previewCode}>
      <div className={props.className}>
        {typeof props.children === "function"
          ? props.children({
              toggle: () => {
                setPreviewCode(!previewCode);
              },
            })
          : props.children}
      </div>
    </previewCodeContext.Provider>
  );
}

type PreviewProps = React.PropsWithChildren;

function Preview(props: PreviewProps) {
  const previewCode = useContext(previewCodeContext);
  return <div>{previewCode ? props.children : ""}</div>;
}

type PreviewSourceProps = React.PropsWithChildren;

function Source(props: PreviewSourceProps) {
  const previewCode = useContext(previewCodeContext);
  return <div>{previewCode ? "":props.childrens}</div>;
}

interface HighlightProps
  extends React.PropsWithChildren,
    React.ComponentPropsWithoutRef<"div"> {
  copyButton: boolean;
  type: "html" | "javascript";
}

function Highlight(props: HighlightProps) {
  const [copyText, setCopyText] = useState("Copy example code");
  const highlightRef = createRef<HTMLDivElement>();
  const copySourceEl = createRef<HTMLTextAreaElement>();
  const [copySource, setCopySource] = useState("");

  useEffect(() => {
    if (highlightRef.current) {
      const [codeEl] = highlightRef.current.querySelectorAll("code");
      if (!codeEl) {
        return;
      }
      let source = codeEl.innerHTML;

      // Format for beautify
      source = _.replace(source, /&lt;/g, "<");
      source = _.replace(source, /&gt;/g, ">");

      // Beautify code
      source = jsBeautify.html(source);

      // Save for copy code function
      setCopySource(source);

      // Format for highlight.js
      source = _.replace(source, /</g, "&lt;");
      source = _.replace(source, />/g, "&gt;");

      codeEl.innerHTML = source;

      hljs.highlightElement(codeEl);
    }
  }, []);

  return (
    <div>
      {props.copyButton && (
        <Button
          variant="outline-secondary"
          className={clsx(["px-2 py-1", props.className])}
          onClick={() => {
            setCopyText("Copied!");
            setTimeout(() => {
              setCopyText("Copy example code");
            }, 1500);

            copySourceEl.current?.select();
            copySourceEl.current?.setSelectionRange(0, 99999);
            document.execCommand("copy");
          }}
        >
          <Lucide icon="File" className="mr-2 size-4" /> {copyText}
        </Button>
      )}
      <div
        ref={highlightRef}
        className={twMerge([
          "rounded-md overflow-hidden relative",
          props.copyButton && "mt-3",
          !props.copyButton && [props.className],
        ])}
      >
        <pre className="relative grid">
          <code
            data-language={props.type}
            className={clsx([
              "text-xs leading-relaxed [&.hljs]:bg-slate-50 [&.hljs]:px-5 [&.hljs]:py-4",
              "[&.hljs]:dark:bg-darkmode-700 [&.hljs]:dark:text-slate-200 [&.hljs_.hljs-attr]:dark:text-sky-500 [&.hljs_.hljs-name]:dark:text-emerald-500 [&.hljs_.hljs-string]:dark:text-slate-200 [&.hljs_.hljs-tag]:dark:text-slate-200",
              "before:font-roboto before:absolute before:right-0 before:top-0 before:block before:rounded-bl before:bg-slate-200/70 before:px-4 before:py-2 before:font-medium before:content-['HTML'] before:dark:bg-darkmode-400",
              "data-[language=javascript]:before:content-['JS']",
              props.type,
            ])}
          >
            {props.children}
          </code>
          <textarea
            ref={copySourceEl}
            value={copySource}
            onChange={() => {}}
            className="absolute -ml-1 -mt-1 size-0 p-0"
          />
        </pre>
      </div>
    </div>
  );
}

Highlight.defaultProps = {
  copyButton: true,
  type: "html",
  className: "",
};

export { PreviewComponent, Preview, Source, Highlight };
