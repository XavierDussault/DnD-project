import { Outlet, useParams } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "@/hooks/auth/firebase";
import useFollowUp from "@/pages/dashboard/FollowUp/hooks/useFollowUp";
import LoadingPage from "./Loading";
import { useErrorBoundary } from "@/hooks/useErrorBoundary";

function FollowUpGuard() {
  const { id: followUpId } = useParams<{ id: string }>();

  const { followUp, isPending, error } = useFollowUp(followUpId!);
  const { showBoundary } = useErrorBoundary();
  const [user] = useAuthState(auth);

  const isMyFollowUp = followUp?.members.find(
    (attendee) => attendee.email === user?.email,
  );

  if (isPending) {
    return <LoadingPage />;
  }

  if (error) {
    showBoundary(error);
  }

  if (!followUp || !isMyFollowUp) {
    return null;
  }

  return <Outlet />;
}

export default FollowUpGuard;
