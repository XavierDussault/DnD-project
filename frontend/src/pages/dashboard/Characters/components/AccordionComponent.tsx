import { useState } from "react";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/solid";
import { NavLink } from "react-router-dom";
import type { ReactNode } from "react";

interface AccordionComponentProps {
 readonly items: { title: string; content: string | ReactNode }[];
}

function AccordionComponent({ items }: AccordionComponentProps) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? 0 : index));
  };

  return (
    <div>
      {items.map((item, index) => (
        <div key={item.title} className="mb-2">
          <NavLink
            to="#"
            className="flex cursor-pointer items-center justify-between border-gray-200 bg-primary p-2 px-4 py-5 sm:px-6"
            onClick={() => toggleAccordion(index)}
          >
            <h3 className="text-base font-semibold leading-6 text-white">
              {item.title}
            </h3>
            <span>
              {openIndex === index ? (
                <ChevronUpIcon className="size-4 font-bold text-white" />
              ) : (
                <ChevronDownIcon className="size-4 font-bold text-white" />
              )}
            </span>
          </NavLink>
          {openIndex === index && (
            <div className="border-t p-2">{item.content as string}</div>
          )}
        </div>
      ))}
    </div>
  );
}

export default AccordionComponent;
