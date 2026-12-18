import { useTabState } from "hooks/zustand/ui";
import { useSelectedBottomTabState } from "hooks/zustand/ui";
import { useOpeSideBarState } from "hooks/zustand/ui";

import ModalContainer from "./ModalContainer";
import usePopupController from "Components/HomePage/hooks/popUpModal/usePopupController";
import Header from "./Header";
import { usePopUpState } from "hooks/zustand/ui";
import useLogAction from "hooks/useLogAction";
import { useAuth } from "hooks/zustand/ui";
import { useContent } from "hooks/useContent";
import PanelActionButtons from "Components/Common/PanelActionButtons";
import { pointActionIcons } from "Components/Common/pointActionIcons";

export default function PopupModal() {
  const logAction = useLogAction();

  const { user } = useAuth();

  const { setSelectedTab } = useTabState();
  const { setSelectedBottomTab } = useSelectedBottomTabState();
  const { setOpenSideBar } = useOpeSideBarState();
  const { openModal, setOpenModal, clickedPoint } = usePopUpState();

  usePopupController(setOpenModal);

  const showDetials = () => {
    if (user.role === "admin") return true;

    if (clickedPoint?.regio_id === user.role) return true;

    return false;
  };

  const content = useContent();
  const editTabs = content.bottomSection.editPointTabs;

  return (
    <ModalContainer openModal={openModal}>
      <Header setOpenModal={setOpenModal} />

      {showDetials() && (
        <>
          <PanelActionButtons
            appearance="light"
            layout="stack"
            className="mt-lis-row flex flex-col gap-1.5"
            actions={[
              {
                label: editTabs.editPoint,
                variant: "secondary",
                iconPath: pointActionIcons.edit,
                onClick: () => {
                  setSelectedBottomTab("editSelectedPoint");
                  setOpenSideBar(true);
                  logAction({
                    message: "User clicked 'Aandachtspunt wijzigen' button",
                    step: "Pop-up Point Modal",
                  });
                },
              },
              {
                label: editTabs.deletePoint,
                variant: "danger",
                iconPath: pointActionIcons.delete,
                onClick: () => {
                  setSelectedBottomTab("deletePoint");
                  setOpenSideBar(true);
                  logAction({
                    message: "User clicked 'Aandachtspunt verwijderen' button",
                    step: "Pop-up Point Modal",
                  });
                },
              },
              {
                label: editTabs.viewObservations,
                variant: "secondary",
                iconPath: pointActionIcons.observations,
                onClick: () => {
                  setSelectedBottomTab("viewPlans");
                  setOpenSideBar(true);
                  logAction({
                    message: "User clicked 'Waarnemingen bekijken' button",
                    step: "Pop-up Point Modal",
                  });
                },
              },
              {
                label: editTabs.addToPlan,
                variant: "primary",
                iconPath: pointActionIcons.addToPlan,
                onClick: () => {
                  setSelectedBottomTab("addToPlan");
                  setOpenSideBar(true);
                  logAction({
                    message:
                      "User clicked 'Aandachtspunt toevoegen aan vluchtplan' button",
                    step: "Pop-up Point Modal",
                  });
                },
              },
            ]}
          />

          <div className="my-lis-section h-px w-full bg-border" />

          <PanelActionButtons
            appearance="light"
            layout="stack"
            className="mb-lis-row flex flex-col gap-1.5"
            actions={[
              {
                label: editTabs.viewDetails,
                variant: "secondary",
                iconPath: pointActionIcons.details,
                onClick: () => {
                  setSelectedBottomTab("viewSelectedPointDetails");
                  setSelectedTab("none");
                  setOpenSideBar(true);

                  logAction({
                    message: "User clicked 'Toon objectdetails' button",
                    step: "Pop-up Point Modal",
                  });
                },
              },
            ]}
          />
        </>
      )}

      {!showDetials() && (
        <div className="mb-lis-section mr-lis-section mt-lis-section text-sm font-medium text-danger">
          {content.pointPopUp.notAllowed}{" "}
        </div>
      )}
    </ModalContainer>
  );
}
