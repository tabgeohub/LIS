import { useState } from "react";
import { EmailListStepType } from "..";
import Buttons from "./Buttons";
import DeleteEmailModal from "../DeleteEmail";
import { EmailType } from "Types";
import useLogAction from "hooks/useLogAction";
import { useContent } from "hooks/useContent";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import ScrollButtonsLayout from "Components/Common/ScrollButtonsLayout";
import { FiCheck, FiMail } from "react-icons/fi";

export default function List({
  selectedEmail,
  setSelectedEmail,
  setStep,
  emails,
  refetch,
}: {
  selectedEmail: EmailType | null;
  setSelectedEmail: (value: EmailType | null) => void;
  setStep: (value: EmailListStepType) => void;
  emails: EmailType[];
  refetch: () => void;
}) {
  const logAction = useLogAction();

  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [search, setSearch] = useState("");

  const content = useContent();
  usePanelHelp(content.tools.emailijst.list.text);
  const filteredEmails = emails.filter((email) =>
    email.email.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="h-full">
        <ScrollButtonsLayout
          className="observation-layout"
          setFilterTerm={setSearch}
          buttons={
            <Buttons
              setOpenDeleteModal={setOpenDeleteModal}
              selectedEmail={selectedEmail}
              setStep={setStep}
            />
          }
        >
          <div className="flight-plan-list">
          {filteredEmails.length === 0 && (
            <p role="status" className="p-4 text-center text-sm text-shell-label">
              {search.trim() ? "Geen e-mailadressen gevonden." : "Er zijn geen e-mailadressen."}
            </p>
          )}
          {filteredEmails.map((email) => (
            <button
              key={email.id}
              type="button"
              aria-pressed={selectedEmail?.id === email.id}
              data-selected={selectedEmail?.id === email.id}
              className="flight-plan-card flex w-full items-center gap-3 p-3 text-left text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              onClick={() => {
                setSelectedEmail(email);

                logAction({
                  message: "User clicked on email",
                  step: "Emailijst",
                  newData: {
                    email: email.email,
                  },
                });
              }}
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-md bg-blue-50 text-primary"><FiMail className="size-5" aria-hidden /></span>
              <span className="min-w-0 flex-1 break-all font-medium text-shell-text">{email.email}</span>
              {selectedEmail?.id === email.id && <FiCheck className="size-5 shrink-0 text-primary" aria-hidden />}
            </button>
          ))}
          </div>
        </ScrollButtonsLayout>

      {selectedEmail && (
        <DeleteEmailModal
          selectedEmail={selectedEmail}
          open={openDeleteModal}
          setOpen={setOpenDeleteModal}
          refetch={refetch}
          onDeleted={() => setSelectedEmail(null)}
        />
      )}
    </div>
  );
}
