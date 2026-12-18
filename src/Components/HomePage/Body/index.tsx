import { useRef, useState } from "react";
import Left from "./Left";
import MapViewComp from "./MapViewComp";
import Right from "./Right";
import NotLoggedInWarning from "./Common/NotLoggedInWarning";
import { WorkspacePanels } from "./Common/WorkspacePanelContext";

export default function Body({
  bodyStyle,
}: {
  bodyStyle: React.CSSProperties;
}) {
  const mapDiv = useRef<HTMLDivElement>(null);

  const [vluchtnummer, setVluchtnummer] = useState("");

  return (
    <WorkspacePanels>
      <Left
        vluchtnummer={vluchtnummer}
        setVluchtnummer={setVluchtnummer}
        bodyStyle={bodyStyle}
      />

      <div className="flex-1 min-w-0 h-full overflow-hidden">
        <MapViewComp mapDiv={mapDiv} vluchtnummer={vluchtnummer} />
      </div>

      <Right bodyStyle={bodyStyle} />

      <NotLoggedInWarning />
    </WorkspacePanels>
  );
}
