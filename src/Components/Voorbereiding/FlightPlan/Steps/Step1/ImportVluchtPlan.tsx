import { useConstSelectOptions } from "hooks/consts/useConstSelectOptions";
import { useRef, useState } from "react";
import { LuFileSpreadsheet } from "react-icons/lu";
import FlightPlanChoice from "./FlightPlanChoice";
import { useResetFeatures } from "hooks/features/useResetFeatures";
import { useAuth } from "hooks/zustand/ui";
import toast from "react-hot-toast";
import useLogAction from "hooks/useLogAction";
import { useCreateData } from "api-hooks/mutations";
import { useFlightPlanState } from "Components/Voorbereiding/FlightPlan/useFlightPlanState";
import { useContent } from "hooks/useContent";
import { PointImportRow } from "helpers/points/pointColumnKeys";
import {
  isCsvFileName,
  mapImportRowsToPoints,
  parseCsvRows,
  parseExcelRows,
  splitImportedPointIds,
} from "../../helpers/parsePointImportFile";
import { flightPlanCreateImportStatusClass } from "../../flightPlanCreateChrome";

type BulkImportResponse = {
  ok: boolean;
  created: number;
  existing: number;
  total: number;
  points: Array<PointImportRow & { id: number | null }>;
  message?: string;
};

export default function ImportVluchtPlan() {
  const fileInput = useRef<HTMLInputElement>(null);
  const [importing, setImporting] = useState(false);
  const [importedFile, setImportedFile] = useState("");
  const organizations = useConstSelectOptions("organisaties");
  const { setSelectedPoints, setSelectedPoints2 } = useFlightPlanState();
  const { resetFeatures } = useResetFeatures();
  const { user } = useAuth();
  const logAction = useLogAction();
  const step = useContent().voorbereiding.vluchtAanmaken.step1;
  const { create } = useCreateData<{ rows: PointImportRow[] }, BulkImportResponse>(
    "/points/import"
  );

  const orgMap = new Map(
    organizations.map(({ label, value }) => [label.trim().toLowerCase(), value])
  );

  function resolveOrgValue(rawLabel: string): string {
    const cleanLabel = String(rawLabel ?? "")
      .replace(/[\n\r"]/g, "")
      .trim()
      .toLowerCase();
    return orgMap.get(cleanLabel) ?? "";
  }

  function applyImportSuccess(resp: BulkImportResponse, fileName: string) {
    if (!resp.ok || !resp.points.length) {
      toast.error(resp.message ?? step.toasts.importFailed);
      return;
    }

    toast.success(
      step.toasts.importCompleted
        .replace("{created}", String(resp.created))
        .replace("{existing}", String(resp.existing))
    );

    const { herhalen, nietHerhalen } = splitImportedPointIds(resp.points);
    setSelectedPoints(herhalen);
    setSelectedPoints2(nietHerhalen);
    setImportedFile(fileName);
    resetFeatures();
  }

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";
    setImporting(true);

    try {
      const buffer = await file.arrayBuffer();
      const rows = isCsvFileName(file.name)
        ? parseCsvRows(new TextDecoder("windows-1252").decode(buffer))
        : parseExcelRows(buffer);

      if (rows.length < 2) {
        toast.error(step.toasts.fileMissingData);
        return;
      }

      const pointObjects = mapImportRowsToPoints({
        rows,
        userId: String(user.user_id),
        resolveOrgValue,
      });
      if (!pointObjects.length) {
        toast.error(step.toasts.noValidRows);
        return;
      }

      await create({
        data: { rows: pointObjects },
        onSuccess: (response) => applyImportSuccess(response, file.name),
        disableSuccessMessage: true,
      });
    } catch {
      toast.error(step.toasts.importFailed);
    } finally {
      setImporting(false);
    }
  }

  return (
    <div>
      <FlightPlanChoice
        icon={LuFileSpreadsheet}
        iconClassName="bg-green-50 text-green-700"
        title={step.importLabel}
        description={step.importDescription}
        disabled={importing}
        onClick={() => {
          fileInput.current?.click();
          logAction({
            message: "User clicked 'Import' button",
            step: "First step",
          });
        }}
      />
      <input
        hidden
        ref={fileInput}
        type="file"
        accept=".xlsx,.xls,.csv"
        onChange={handleFileUpload}
      />
      <div role="status" className={flightPlanCreateImportStatusClass}>
        {importing ? (
          <p className="mt-2">{step.importing}</p>
        ) : importedFile && (
          <p className="mt-2">
            <strong>{importedFile}</strong> · {step.importReady}
          </p>
        )}
      </div>
    </div>
  );
}
