import clsx from "clsx";
import { useTranslation } from "react-i18next";
import { GoogleLogin } from "@react-oauth/google";
import { setCookie } from "typescript-cookie";
import Lucide from "@/components/Base/Lucide";
import useRedirectLoggedInUser from "@/hooks/auth/useRedirectLoggedInUser";
import useAuthHandler from "./hooks/useAuthHandler";
import Alert from "@/components/Base/Alert";
import Loading from "@/components/Loading";
import icon from "@/assets/images/favicon.svg";
import { useState } from "react";

function Main() {
  const { t } = useTranslation("login");

  const { handleAuthSuccess, isSigningUp, signingError } = useAuthHandler();
  const { isAuthStateLoading } = useRedirectLoggedInUser(isSigningUp);
  const [loginError, setloginError] = useState<boolean>(false);

  if (isAuthStateLoading) {
    return <Loading />;
  }

  if (isSigningUp) {
    return <Loading />;
  }

  return (
    <>
      <div className="container grid grid-cols-12 px-5 py-10 sm:px-10 sm:py-14 md:px-36 lg:h-screen lg:max-w-[1550px] lg:py-0 lg:pl-14 lg:pr-12 xl:px-24 2xl:max-w-[1750px]">
        <div
          className={clsx([
            "relative z-50 col-span-12 h-full rounded-2xl bg-white p-7 sm:p-14 lg:col-span-5 lg:bg-transparent lg:p-0 lg:pr-10 xl:pr-24 2xl:col-span-4",
            "before:absolute before:inset-0 before:mx-5 before:-mb-3.5 before:rounded-2xl before:bg-white/40 before:content-['']",
          ])}
        >
          <div className="relative z-10 flex size-full flex-col justify-center py-2 lg:py-32">
            <div className="flex max-h-[80px] items-center">
              <img src={icon} alt="" />
            </div>
            <div className="mt-10">
              <div className="text-2xl font-medium">{t("title")}</div>
              <Alert
                variant="outline-primary"
                className="my-7 flex items-center rounded-[0.6rem] border-primary/20 bg-primary/5 px-4 py-3 leading-[1.7]"
              >
                {({ dismiss }: { dismiss: () => void }) => (
                  <>
                    <div className="">
                      <Lucide
                        icon="Lightbulb"
                        className="mr-2 size-7 fill-primary/10 stroke-[0.8]"
                      />
                    </div>
                    <div className="ml-1 mr-8">
                      {t("welcome")}{" "}
                      <span className="font-medium">DnD app</span> !{" "}
                      {t("loginMessage")}
                    </div>
                    <Alert.DismissButton
                      type="button"
                      className="btn-close text-primary"
                      onClick={dismiss}
                      aria-label="Close"
                    >
                      <Lucide icon="X" className="size-5" />
                    </Alert.DismissButton>
                  </>
                )}
              </Alert>
              <div className="my-6">
                <div className="mt-5 flex justify-center text-center xl:mt-8 xl:text-left">
                  <GoogleLogin
                    onSuccess={(credentialResponse) => {
                      setloginError(false);
                      setCookie("jwt", credentialResponse.credential);
                      handleAuthSuccess(credentialResponse.credential ?? "");
                    }}
                    onError={() => {
                      console.log("Login Failed");
                      setloginError(true);
                    }}
                  />
                </div>
              </div>
              {(signingError ?? loginError) && (
                <Alert
                  variant="outline-danger"
                  className="my-7 flex items-center rounded-[0.6rem] border-danger/20 bg-danger/5 px-4 py-3 leading-[1.7]"
                >
                  {({ dismiss }: { dismiss: () => void }) => (
                    <>
                      <div className="">
                        <Lucide
                          icon="ShieldAlert"
                          className="mr-2 size-7 fill-danger/10 stroke-[0.8]"
                        />
                      </div>
                      <div className="ml-1 mr-8">{t("error")} </div>
                      <Alert.DismissButton
                        type="button"
                        className="btn-close text-danger"
                        onClick={dismiss}
                        aria-label="Close"
                      >
                        <Lucide icon="X" className="size-5" />
                      </Alert.DismissButton>
                    </>
                  )}
                </Alert>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="container fixed inset-0 grid h-screen w-screen grid-cols-12 pl-14 pr-12 lg:max-w-[1550px] xl:px-24 2xl:max-w-[1750px]">
        <div
          className={clsx([
            "relative z-20 col-span-12 h-screen lg:col-span-5 2xl:col-span-4",
            "after:absolute after:inset-y-0 after:right-0 after:hidden after:w-[800%] after:rounded-[0_1.2rem_1.2rem_0/0_1.7rem_1.7rem_0] after:bg-white after:bg-gradient-to-b after:from-white after:to-slate-100/80 after:content-[''] after:lg:block",
            "before:absolute before:inset-y-0 before:right-0 before:my-6 before:-mr-4 before:hidden before:w-[800%] before:rounded-[0_1.2rem_1.2rem_0/0_1.7rem_1.7rem_0] before:bg-white/50 before:bg-gradient-to-b before:from-white/10 before:to-slate-50/10 before:content-[''] before:lg:block",
          ])}
        />
        <div
          className={clsx([
            "col-span-7 h-full lg:relative 2xl:col-span-8",
            "before:absolute before:inset-y-0 before:left-0 before:w-screen before:bg-gradient-to-b before:from-theme-1 before:to-theme-2 before:content-[''] before:lg:-ml-10 before:lg:w-[800%]",
            "after:absolute after:inset-y-0 after:left-0 after:w-screen after:bg-texture-white after:bg-fixed after:bg-center after:bg-no-repeat after:content-[''] after:lg:w-[800%] after:lg:bg-[25rem_-25rem]",
          ])}
        >
          <div className="sticky top-0 z-10 ml-16 hidden h-screen flex-col justify-center lg:flex xl:ml-28 2xl:ml-36">
            <div className="text-[2.6rem] font-medium leading-[1.4]  xl:text-5xl xl:leading-[1.2]">
              {t("sideTitleFirstLine")}
              <br />
              {t("sideTitleSecondLine")}
            </div>
            <div className="mt-5 text-base leading-relaxed xl:text-lg">
              {t("sideMessage")}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Main;
