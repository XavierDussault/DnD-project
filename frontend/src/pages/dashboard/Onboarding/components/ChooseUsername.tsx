import { FormProvider } from "@/components/Base/Form";
import { InputField } from "@/components/Base/Form/InputField";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Account } from "~dtos/dto/account-dto";

interface ChooseUsernameProps {
  readonly setUserName: (userName: string) => void;
}

function ChooseUsername({ setUserName }: ChooseUsernameProps) {
  const { t } = useTranslation("onboarding", { keyPrefix: "chooseUsername" });

  const formProps = useForm<Account>();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserName(e.target.value);
  };

  return (
    <div className="mb-10 p-5">
      <h5 className="mb-8 text-center text-xl font-bold text-slate-800">
        {t("title")}
      </h5>

      <FormProvider props={formProps}>
        <div>
          <InputField
            label={t("userName")}
            name="userName"
            placeholder={t("userNamePlaceholder")}
            rules={{ required: t("userNameRule") }}
            onChange={handleInputChange}
          />
        </div>
      </FormProvider>
    </div>
  );
}

export default ChooseUsername;
