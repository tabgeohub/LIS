import { useState } from "react";
import { EmailListStepType } from "..";
import Loading from "./Loading";
import { EmailType } from "Types";
import { useUpdateData } from "api-hooks/mutations";
import { isValidEmail } from "helpers/dom/isValidEmail";
import ScrollButtonsLayout from "Components/Common/ScrollButtonsLayout";
import { FiMail } from "react-icons/fi";
import toast from "react-hot-toast";
import useLogAction from "hooks/useLogAction";
import { useContent } from "hooks/useContent";

export default function EditEmail({
  selectedEmail,
  setSelectedEmail,
  setStep,
  refetch,
}: {
  selectedEmail: EmailType;
  setSelectedEmail: (value: EmailType | null) => void;
  setStep: (value: EmailListStepType) => void;
  refetch: () => void;
}) {
  const logAction = useLogAction();
  const [emailToEdit, setEmailToEdit] = useState(selectedEmail);
  const { update, loading } = useUpdateData(`/emails/${selectedEmail.id}`);
  const content = useContent();

  function handleUpdate() {
    if (isValidEmail(emailToEdit.email)) {
      update({
        data: { id: selectedEmail.id, email: emailToEdit.email },
        onSuccess: () => {
          setStep("list");
          setSelectedEmail(null);
          toast.success(content.tools.emailijst.edit.successToast);
          refetch();
        },
      });
      logAction({
        message: "User clicked 'Save' button",
        step: "Emailijst - Edit email",
        newData: { email: emailToEdit.email },
      });
    } else {
      toast.error(content.tools.emailijst.edit.failToast);
    }
  }

  return (
    <ScrollButtonsLayout className="observation-layout" buttons={
      <>
        <button type="button" onClick={handleUpdate} className="primary-button">
          {content.common.wijzigen}
        </button>
        <button
          type="button"
          onClick={() => {
            setStep("list");
            logAction({
              message: "User clicked 'Cancel' button",
              step: "Emailijst - Edit email",
            });
          }}
          className="quiet-button"
        >
          {content.common.annuleren}
        </button>
      </>
    }>
      <div className="p-3">
        <div className="space-y-3 rounded-lg border border-border bg-white p-3">
          <div className="flex items-center gap-3 text-sm font-semibold text-shell-text">
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-blue-50 text-primary"><FiMail className="size-5" aria-hidden /></span>
            <span>{content.common.wijzigen}</span>
          </div>
          <label htmlFor="email-edit" className="block text-sm font-medium text-shell-label">{content.tools.emailijst.edit.emailadres}</label>
          <input id="email-edit" type="email" autoComplete="email" className="inputClass" value={emailToEdit.email} onChange={(event) => setEmailToEdit({ ...emailToEdit, email: event.target.value })} />
        </div>
      </div>
      {loading && <Loading />}
    </ScrollButtonsLayout>
  );
}
