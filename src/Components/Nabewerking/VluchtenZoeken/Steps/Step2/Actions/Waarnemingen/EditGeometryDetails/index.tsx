/* eslint-disable react-hooks/exhaustive-deps */
import { useState } from "react";
import Form from "./Actions/Form";
import Foto from "./Actions/Foto";

export default function EditGeometryDetails({
  setOpenEdit,
}: {
  setOpenEdit: (value: boolean) => void;
}) {
  const [actions, setAction] = useState("form");
  // const { resetFeatures } = useResetFeatures();

  // useEffect(() => {
  //   if (actions === "form") {
  //     resetFeatures();
  //   }
  // }, [actions]);

  return (
    <div className="relative h-full min-h-0">
      {actions === "form" && (
        <Form setOpenEdit={setOpenEdit} setAction={setAction} />
      )}

      {actions === "foto" && <Foto setAction={setAction} />}
    </div>
  );
}
