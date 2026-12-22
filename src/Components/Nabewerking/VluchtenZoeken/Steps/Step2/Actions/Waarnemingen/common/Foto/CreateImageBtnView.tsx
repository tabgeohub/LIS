import { useContent } from "hooks/useContent";

export function CreateImageBtnView(props: {
  fileInputId: string;
  onFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  const content = useContent();
  return (
    <>
      <label
        className="primary-button inline-flex cursor-pointer items-center focus-within:ring-2 focus-within:ring-primary/40"
        htmlFor={props.fileInputId}
      >
        <span>
          {
            content.nabewerking.vluchtenZoeken.step2.waarnemingen
              .editPointDetails.addNewImage
          }
        </span>
      <input
        id={props.fileInputId}
        type="file"
        accept="image/*"
        onChange={props.onFileChange}
        className="sr-only"
      />
      </label>
    </>
  );
}
