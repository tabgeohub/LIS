import { useConstSelectOptions } from "hooks/consts/useConstSelectOptions";
import { Field } from "formik";
import InputFormik from "Components/Voorbereiding/SelectedPoint/Common/InputFormik";
import SelectFormik from "Components/Voorbereiding/SelectedPoint/Common/SelectFormik";
import Step1Buttons from "./Step1Buttons";

export default function Step1({
  setStep,
}: {
  setStep: (value: number) => void;
}) {
  const organizations = useConstSelectOptions("organisaties");
  const activities = useConstSelectOptions("activiteiten");

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto bg-shell-ribbon p-3">
      <div className="space-y-3 rounded-lg border border-shell-border bg-white p-3">
      <div className="flex items-center gap-2 text-sm text-shell-text">
        <Field id="herhalen" name="herhalen" type="checkbox" placeholder="herhalen" className="size-4 accent-primary" />

        <label htmlFor="herhalen">Herhalen</label>
      </div>

      <InputFormik label="Omschrijving" name="omschrijving" />

      <InputFormik
        disabled={true}
        label="Datum"
        name="datum"
        type="datetime-local"
      />

      <InputFormik disabled={true} label="Aanmaker" name="aanmaker" />

      <InputFormik disabled={true} label="Regio" name="regio_id" />

      <SelectFormik
        label="Activiteit"
        name="activiteit_id"
        options={activities}
      />

      <SelectFormik
        label="Organisatie"
        name="organisatie_id"
        options={organizations}
      />

      <InputFormik
        label="Specifiek letten op"
        name="specifiek_letten_op"
        type="textarea"
      />

      <InputFormik disabled={true} label="RD (X, Y)" name="rd" />

      <InputFormik disabled={true} label="WGS84 (Lat, Lon)" name="wgs84" />

      <InputFormik disabled={true} label="Vertrouwelijk" name="vertrouwelijk" />
      </div>
      </div>
      <Step1Buttons setStep={setStep} />
    </div>
  );
}
