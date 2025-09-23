import { useTranslation } from "react-i18next";
import { useRef } from "react";
import Dialog from "@/components/Base/Headless/Dialog";
import Lucide from "@/components/Base/Lucide";
import Button from "@/components/Base/Button";
import LoadingIcon from "@/components/Base/LoadingIcon";
import Paragraph from "@/pages/dashboard/CharacterBuilder/components/Paragraph";
import ConfirmDeleteModalText from "@/locales/interfaces/Modals/ConfirmDeleteModalText";

interface ConfirmDeleteModalProps {
  readonly text: ConfirmDeleteModalText;
  readonly deleteIsPending?: boolean;
  readonly showDeleteModal: boolean;
  readonly setConfirmDelete: (val: boolean) => void;
  readonly setShowDeleteModal: (val: boolean) => void;
  readonly confirmButtonText?: string;
}

function ConfirmDeleteModal({
  text,
  deleteIsPending,
  setShowDeleteModal,
  showDeleteModal,
  setConfirmDelete,
  confirmButtonText,
}: ConfirmDeleteModalProps) {
  const deleteButtonRef = useRef(null);
  const { t } = useTranslation("modals", { keyPrefix: "confirmDelete" });

  return (
    <Dialog
      staticBackdrop
      open={showDeleteModal}
      onClose={() => {
        setShowDeleteModal(false);
      }}
      initialFocus={deleteButtonRef}
    >
      <Dialog.Panel>
        <div className="sm:mt-28 p-5 text-center">
          <Lucide
            icon="XCircle"
            className="mx-auto mt-3 h-16 w-16 text-danger"
          />
          <div className="mt-3 text-2xl">{text.title}</div>
          <div className="mt-2 text-slate-500 text-left px-8">
            <Paragraph
              paragraph={{
                content: text.message,
              }}
            />
          </div>
        </div>
        <div className="px-5 pb-8 text-center">
          <Button
            type="button"
            variant="outline-secondary"
            onClick={() => {
              setShowDeleteModal(false);
            }}
            className="mr-3 w-24"
          >
            {t("cancel")}
          </Button>
          <Button
            type="button"
            variant="danger"
            onClick={() => {
              setConfirmDelete(false);
            }}
            ref={deleteButtonRef}
          >
            {confirmButtonText ?? t("delete")}
            {deleteIsPending && (
              <LoadingIcon icon="oval" color="white" className="ml-2 h-4 w-4" />
            )}
          </Button>
        </div>
      </Dialog.Panel>
    </Dialog>
  );
}

export default ConfirmDeleteModal;
