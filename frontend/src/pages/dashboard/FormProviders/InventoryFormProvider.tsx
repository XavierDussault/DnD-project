import { FormProvider } from "@/components/Base/Form";
import { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { Inventory } from "~dtos/dto/inventory";

interface Props {
  readonly inventory?: Inventory;
  readonly children: ReactNode;
}

export default function InventoryFormProvider({
  inventory = undefined,
  children,
}: Readonly<Props>) {
  const formProps = useForm<Inventory>({
    defaultValues: inventory
      ? {
          ...inventory,
        }
      : {
          id: "",
          items: [],
          currency: { CP: 0, SP: 0, EP: 0, GP: 0, PP: 0 },
          possessions: "",
        },
  });

  return <FormProvider props={formProps}>{children}</FormProvider>;
}
