import { useState } from "react";
import { Feature } from "~dtos/constants/classes/character-class";
import Paragraph from "../../../Paragraph";
import clsx from "clsx";

interface Props {
  readonly feature: Feature;
  readonly lang: string;
  readonly featureText: string;
  readonly levelText: string;
}

function ClassModalFeature({ feature, lang, featureText, levelText }: Props) {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div>
      <div
        className={clsx([
          "h-[65px] bg-clip-border px-4 relative z-[2] flex cursor-pointer items-center bg-paper-white bg-[length:100%_65px] transition-[background-image] duration-200",
          "[&.open]:bg-old-paper [&.open]:duration-100",
          { open: isOpen },
        ])}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-center">
            <div className="min-w-0 flex-1">
              <div className="font-roboto text-[15px] font-medium leading-[1.1]">
                {featureText}
              </div>
              <div className="mt-[3px] flex flex-wrap overflow-hidden text-ellipsis font-roboto text-[11px] leading-none text-[#12181ca3] ">
                <span>
                  {levelText} {feature.level}
                </span>
              </div>
            </div>
          </div>
        </div>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1792 1792"
          className="ml-[5px] size-4 cursor-pointer"
        >
          <path
            fill="#999999"
            d="M109,1138.5l742-741c12.7-12.7,27.7-19,45-19s32.3,6.3,45,19l742,741c12.7,12.7,19,27.8,19,45.5 c0,17.7-6.3,32.8-19,45.5l-166,165c-12.7,12.7-27.7,19-45,19s-32.3-6.3-45-19l-531-531l-531,531c-12.7,12.7-27.7,19-45,19 s-32.3-6.3-45-19l-166-165c-12.7-12.7-19-27.8-19-45.5C90,1166.3,96.3,1151.2,109,1138.5z"
          />
        </svg>
      </div>
      {isOpen && (
        <div className="relative top-[-10px] mx-0.5 block border-x-2 border-x-[#ece9e9] bg-white px-[15px] py-5 text-sm leading-[1.7] after:absolute after:inset-x-[-2px] after:bottom-[-8px] after:h-[28px] after:bg-paper-bottom after:bg-[length:100%_28px] after:bg-no-repeat after:content-[''] ">
          <div>
            <div>
              {lang === "en"
                ? feature.descriptionEn?.paragraphs.map((paragraph) => (
                    <Paragraph
                      key={`feat-paragraph-${paragraph.content[0]?.charAt(0)}`}
                      paragraph={paragraph}
                    />
                  ))
                : feature.descriptionFr?.paragraphs.map((paragraph) => (
                    <Paragraph
                      key={`feat-paragraph-${paragraph.content[0]?.length}`}
                      paragraph={paragraph}
                    />
                  ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default ClassModalFeature;
