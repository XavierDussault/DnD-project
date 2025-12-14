import { useState } from "react";
import {animated , useSpring } from "@react-spring/web";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ChooseUsername from "@/pages/dashboard/Onboarding/components/ChooseUsername";
import Button from "@/components/Base/Button";
import LoadingIcon from "@/components/Base/LoadingIcon";
import useMyAccount from "@/hooks/account/useMyAccount";
import Welcome from "@/pages/dashboard/Onboarding/components/Welcome";

function Main() {
  const [index, setIndex] = useState(1);
  const { myAccount, update, isAccountPending } = useMyAccount();
  const [userName, setUserName] = useState<string>("");
  const { t } = useTranslation("onboarding", { keyPrefix: "actions" });

  const navigate = useNavigate();
  const location = useLocation();

  const SLIDER_LENGTH = 2;

const AnimatedDiv = animated('div');


  const nextSlide = () => {
    setIndex((prev) => prev + 1);
  };

  const prevSlide = () => {
    setIndex((prev) => prev - 1);
  };

  const finishOnboarding = () => {
    const formattedName = userName.trim();

    if (myAccount && formattedName.length) {
      update(
        { ...myAccount, onboarded: true, userName: formattedName },
        {
          onSuccess: () => {
            navigate("/", { state: { from: location }, replace: true });
          },
        }
      );
    }
  };

  const slideProps = useSpring({
    transform: `translateX(${(index - 1) * -100}%)`,
    config: { mass: 1, tension: 210, friction: 20 },
  });

  const renderRenameButton = () => (
    <Button
      onClick={finishOnboarding}
      variant="soft-primary"
      className="me-3 rounded-lg"
      disabled={!userName.trim().length}
    >
      {t("finish")}
      {isAccountPending && (
        <LoadingIcon icon="oval" color="white" className="ml-2 size-4" />
      )}
    </Button>
  );

  const renderNextButton = () =>
    index !== SLIDER_LENGTH ? (
      <Button
        variant="outline-primary"
        onClick={nextSlide}
        disabled={isAccountPending}
      >
        {t("next")}
      </Button>
    ) : (
      <Button
        variant="outline-primary"
        onClick={finishOnboarding}
        disabled={isAccountPending}
      >
        {t("finish")}
      </Button>
    );

  const renderLastButton = () =>
    index === SLIDER_LENGTH ? renderRenameButton() : renderNextButton();
  return (
    <div className="box col-span-4 mx-auto h-full max-h-[658px] max-w-screen-md rounded-[0.6rem] p-1 shadow-sm md:col-span-2 xl:col-span-1">
      <div className="relative mx-auto w-full overflow-hidden">
        <AnimatedDiv className="flex" style={slideProps}>
          <div className="min-w-full ">
            <Welcome />
          </div>

          <div className="min-w-full ">
            <ChooseUsername setUserName={setUserName} userName={userName} />
          </div>
        </AnimatedDiv>

        <div className="absolute bottom-0 right-0 z-50 flex w-full justify-between bg-blue-50/[.4] py-2 pe-2 ps-2">
          <div>
            {index > 1 && (
              <Button
                onClick={prevSlide}
                variant="outline-primary"
                disabled={isAccountPending}
              >
                {t("previous")}
              </Button>
            )}
          </div>
          <div>{renderLastButton()}</div>
        </div>
      </div>
    </div>
  );
}

export default Main;
