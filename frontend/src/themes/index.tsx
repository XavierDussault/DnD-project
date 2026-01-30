import { Transition } from "@headlessui/react";
import { Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { useRequireAuth } from "../hooks/auth/useRequireAuth";
import Layout from "./Layout";
import useCheckIfAccountOnboarded from "@/hooks/account/useCheckIfAccountOnboarded";

function Main() {
  const { user } = useRequireAuth();
  const { myAccount, isPendingAccount } = useCheckIfAccountOnboarded();

  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <div>
      <Transition
        as="div"
        show={!isPendingAccount}
        enter="transition-opacity duration-75"
        enterFrom="opacity-0"
        enterTo="opacity-100"
        leave="transition-opacity duration-150"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
      >
        <Layout myAccount={myAccount} />
        <Toaster />
      </Transition>
      <Transition
        as="div"
        show={isPendingAccount}
        enter="transition-opacity duration-75"
        enterFrom="opacity-0"
        enterTo="opacity-100"
        leave="transition-opacity duration-150"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
      >
        <svg
          className="fixed inset-0 m-auto size-10 animate-spin text-theme-1"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      </Transition>
    </div>
  );
}

export default Main;
