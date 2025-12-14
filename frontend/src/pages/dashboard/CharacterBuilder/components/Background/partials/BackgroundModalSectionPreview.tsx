import { Trans } from "react-i18next";
import parse from "html-react-parser";
import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
import type { ReactNode } from "react";

interface Props {
  readonly text: BuilderBackgroundText;
  readonly section: string;
  readonly contentPreview?: string;
  readonly setShowCharacteristicModal: (value: boolean) => void;
  readonly children: ReactNode;
}

function BackgroundModalSectionPreview({
  text,
  section,
  contentPreview = undefined,
  setShowCharacteristicModal,
  children,
}: Props) {
  return (
    <div className="my-4 rounded-[.1875rem] bg-white p-3 shadow-[rgba(0,0,0,0.2)_0px_0px_5px_0px]">
      <header className="flex items-center justify-between">
        <h3 className="m-0 font-roboto-condensed text-sm font-bold uppercase">
          {section}
        </h3>
        <button
          type="button"
          className="inline-block min-h-[22px] min-w-[43px] rounded-[3px] border border-transparent bg-[#96bf6b] p-[5px] text-[8px] font-normal uppercase text-white transition-all duration-[50ms]  hover:shadow-[inset_0_0_4px_2px_#e6e6e6] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa] "
          onClick={() => setShowCharacteristicModal(true)}
        >
          {section ? text.edit : text.add}
        </button>
      </header>
      {contentPreview && (
        <div className="whitespace-pre-wrap pt-2.5">
          <Trans>
            <p className="mx-0 mb-3.5 list-disc whitespace-pre-wrap font-roboto font-normal">
              {parse(contentPreview)}
            </p>
          </Trans>
        </div>
      )}

      {children}
    </div>
  );
}
export default BackgroundModalSectionPreview;
