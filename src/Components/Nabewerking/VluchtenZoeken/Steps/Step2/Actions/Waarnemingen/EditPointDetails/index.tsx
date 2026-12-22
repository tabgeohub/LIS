/* eslint-disable react-hooks/exhaustive-deps */
import { useState } from "react";
import Form from "./Actions/Form";
import Foto from "./Actions/Foto";
import ChangePoint from "./Actions/ChangePoint";
import EditPointCoordinates from "./Actions/EditPointCoordinates";

export default function EditPointDetails({
  setOpenEdit,
}: {
  setOpenEdit: (value: boolean) => void;
}) {
  const [actions, setAction] = useState("form");

  // useEffect(() => {
  //   if (actions === "form") {
  //     resetFeatures();
  //   }
  // }, [actions]);

  return (
    <div className="relative flex h-full min-h-0 flex-col">
      {actions === "form" && (
        <Form setOpenEdit={setOpenEdit} setAction={setAction} />
      )}

      {actions === "foto" && <Foto setAction={setAction} />}

      {actions === "changePoint" && <ChangePoint setAction={setAction} />}

      {actions === "editPointCoordinates" && (
        <EditPointCoordinates setAction={setAction} />
      )}
    </div>
  );
}
