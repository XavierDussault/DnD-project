import Loading from "@/components/Loading";
import useCheckIfAccountOnboarded from "@/hooks/account/useCheckIfAccountOnboarded";
import { Transition } from "@headlessui/react";
import { Toaster } from "react-hot-toast";
import { Navigate } from "react-router-dom";
import { useRequireAuth } from "../hooks/auth/useRequireAuth";
import Layout from "./Layout";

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
      {isPendingAccount && <Loading />}
    </div>
  );
}

export default Main;
