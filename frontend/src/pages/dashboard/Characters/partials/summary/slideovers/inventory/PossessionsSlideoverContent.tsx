import { TextArea } from "@/components/Base/Form/TextArea";
import { useFormContext } from "@/hooks/useFormContext";
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import useInventory from "@/pages/dashboard/Equipment/hooks/useInventory";
import { toastSuccess } from "@/utils/notification";
import { useCallback } from "react";
import { Inventory } from "~dtos/dto/inventory";

interface Props {
  readonly placeHolder: string;
  readonly inventoryId: string;
  readonly text: CharacterSheetText["inventory"];
}

export default function PossessionsSlideoverContent({
  placeHolder,
  inventoryId,
  text,
}: Props) {
  const { getValues } = useFormContext<Inventory>();
  const { updatePossessions } = useInventory(inventoryId);

  const handleChange = useCallback(() => {
    const value = getValues("possessions");

    updatePossessions(
      { possessions: value },
      {
        onSuccess: () => {
          toastSuccess(text.possessionsUpdated);
        },
      },
    );
  }, [getValues, text.possessionsUpdated, updatePossessions]);

  return (
    <div>
      <TextArea
        rows={1}
        placeholder={placeHolder}
        name="possessions"
        onBlur={handleChange}
      />
    </div>
  );
}
