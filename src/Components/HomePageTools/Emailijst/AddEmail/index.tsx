import { useState } from "react";
import { EmailListStepType } from "..";
import Loading from "./Loading";
import { useCreateData } from "api-hooks/mutations";
import { isValidEmail } from "helpers/dom/isValidEmail";
import ScrollButtonsLayout from "Components/Common/ScrollButtonsLayout";
import { FiMail } from "react-icons/fi";
import toast from "react-hot-toast";
import { useAuth } from "hooks/zustand/ui";
import useLogAction from "hooks/useLogAction";
import { useContent } from "hooks/useContent";

export default function AddEmail({
  setStep,
  refetch,
}: {
  setStep: (value: EmailListStepType) => void;
  refetch: () => void;
}) {
  const logAction = useLogAction();

  const [emailToAdd, setEmailToAdd] = useState("");

  const { user } = useAuth();

  const { create, loading } = useCreateData("/emails");

  const content = useContent();

  function handleCreate() {
    if (isValidEmail(emailToAdd)) {
      create({ data: { email: emailToAdd, regio: user.role }, onSuccess: () => {
        setStep("list");
        refetch();
      },});

      logAction({
        message: "User clicked 'Save' button to add email",
        step: "Emailijst - Add email",
        newData: {
          email: emailToAdd,
        },
      });
    } else {
      toast.error(content.tools.emailijst.edit.failToast);
    }
  }

  return (
    <ScrollButtonsLayout className="observation-layout" buttons={
      <>
        <button
          type="button"
          disabled={emailToAdd === ""}
          onClick={handleCreate}
          className="primary-button"
        >
          {content.common.toevoegen}
        </button>

        <button
          type="button"
          onClick={() => {
            setStep("list");

            logAction({
              message: "User clicked 'Cancel' button",
              step: "Emailijst - Add email",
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
            <span>{content.common.toevoegen}</span>
          </div>
          <label htmlFor="email-add" className="block text-sm font-medium text-shell-label">{content.tools.emailijst.edit.emailadres}</label>
          <input id="email-add" type="email" autoComplete="email" className="inputClass" value={emailToAdd} onChange={(event) => setEmailToAdd(event.target.value)} />
        </div>
      </div>
      {loading && <Loading />}
    </ScrollButtonsLayout>
  );
}
