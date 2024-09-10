import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { useEffect } from "react";

interface EditablePluginProps {
  readonly isEditable: boolean;
}

function EditablePlugin({ isEditable }: EditablePluginProps) {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    editor.setEditable(isEditable);
  }, [editor, isEditable]);

  return null;
}

export default EditablePlugin;
