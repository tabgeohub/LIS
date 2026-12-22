import Buttons from "./Buttons";
import Form from "./Form";

export default function Step1({
  setStep,
}: {
  setStep: (value: number) => void;
}) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto p-2">
        <Form />
      </div>
      <Buttons setStep={setStep} />
    </div>
  );
}
