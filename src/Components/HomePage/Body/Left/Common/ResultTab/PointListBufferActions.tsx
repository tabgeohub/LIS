export function PointListBufferActions(input: {
  onClear: () => void;
  onCancel: () => void;
  onBuffer: () => void;
}) {
  return (
    <div className="flex flex-wrap justify-end gap-lis-row pt-lis-row">
      <button type="button" onClick={input.onClear} className="danger-button">
        Verwijderen
      </button>
      <button type="button" onClick={input.onCancel} className="secondary-button">
        Annuleren
      </button>
      <button type="button" onClick={input.onBuffer} className="primary-button">
        Doorgaan
      </button>
    </div>
  );
}
