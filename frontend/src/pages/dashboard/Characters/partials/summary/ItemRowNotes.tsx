import { Fragment } from "react/jsx-runtime";
import { NotePart } from "./utils/notesUtils";

interface Props {
  readonly parts: NotePart[];
}

export default function ItemRowNotes({ parts }: Props) {
  return (
    <div>
      {parts.map((part, index) => (
        <Fragment key={part.key}>
          {part.node}
          {index < parts.length - 1 && (
            <span className="text-[#75838b]">, </span>
          )}
        </Fragment>
      ))}
    </div>
  );
}
