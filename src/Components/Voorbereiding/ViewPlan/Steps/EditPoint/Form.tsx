import { useConstSelectOptions } from "hooks/consts/useConstSelectOptions";
import { useViewPlanState } from "Components/Voorbereiding/ViewPlan/useViewPlanState";
import { useOpenTable } from "hooks/zustand/ui";
import SelectComp from "Components/Common/FormComponents/SelectComp";
import CheckBoxComp from "Components/Common/FormComponents/CheckBoxComp";
import InputComp from "Components/Common/FormComponents/InputComp";
import { InputCompNum } from "Components/Common/FormComponents/InputCompNum";

export default function Form({
  omschrijving,
  herhalen,
  activiteit,
  organisatie,
  specifiekLettenOp,
  regio_id,
  vertrouwelijk,
  user_id,
  setRegioId,
  setVertrouwelijk,
  setUser_id,
  setHerhalen,
  setOmschrijving,
  setActiviteit,
  setOrganisatie,
  setSpecifiekLettenOp,
}: {
  omschrijving: string;
  herhalen: boolean;
  activiteit: string;
  organisatie: string;
  specifiekLettenOp: string;
  regio_id: string;
  vertrouwelijk: number;
  user_id: number;
  setHerhalen: (value: boolean) => void;
  setOmschrijving: (value: string) => void;
  setActiviteit: (value: string) => void;
  setOrganisatie: (value: string) => void;
  setSpecifiekLettenOp: (value: string) => void;
  setRegioId: (value: string) => void;
  setVertrouwelijk: (value: number) => void;
  setUser_id: (value: number) => void;
}) {
  const { clickedPoint } = useViewPlanState();
  const { pointsTable } = useOpenTable();

  const organizations = useConstSelectOptions("organisaties");

  const activities = useConstSelectOptions("activiteiten");

  return (
    <div className="thin-scrollbar min-h-0 flex-1 space-y-3 overflow-y-auto p-3">
      <CheckBoxComp
        checked={herhalen}
        value={herhalen}
        setValue={setHerhalen}
        label="Herhalen"
      />
      <InputComp
        label="Omschrijving"
        value={omschrijving}
        setValue={setOmschrijving}
        stacked
      />
      <InputComp
        label="Datum"
        value={pointsTable[clickedPoint].datum}
        setValue={() => {}}
        disabled={true}
        stacked
      />

      <InputCompNum
        label="Indiener"
        value={user_id}
        setValue={setUser_id}
        disabled={true}
        stacked
      />
      <InputComp
        label="Regio"
        value={regio_id}
        setValue={setRegioId}
        disabled={true}
        stacked
      />
      <InputCompNum
        label="Vertrouwelijk"
        value={vertrouwelijk}
        setValue={setVertrouwelijk}
        disabled={true}
        stacked
      />
      <SelectComp
        label="Activiteit"
        value={activiteit}
        setValue={setActiviteit}
        required={true}
        options={activities}
        stacked
      />
      <SelectComp
        label="Organisatie"
        value={organisatie}
        setValue={setOrganisatie}
        required={true}
        options={organizations}
        stacked
      />
      <InputComp
        label="Specifiek letten op"
        value={specifiekLettenOp}
        setValue={setSpecifiekLettenOp}
        stacked
      />
      <InputComp
        label="RD (X, Y)"
        value={`(${pointsTable[clickedPoint].xcoordinaat_rd}, ${pointsTable[clickedPoint].ycoordinaat_rd})`}
        setValue={() => {}}
        disabled={true}
        stacked
      />
    </div>
  );
}
