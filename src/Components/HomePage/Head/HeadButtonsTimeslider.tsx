import { getTrackBackground } from "react-range";
import { useContent } from "hooks/useContent";
import { useAuth } from "hooks/zustand/ui";
import "react-datepicker/dist/react-datepicker.css";
import TimesliderDateField from "./timeslider/TimesliderDateField";
import { useTimesliderRange } from "./timeslider/useTimesliderRange";
import { TimesliderLoadingShell } from "./timeslider/TimesliderLoadingShell";
import TimesliderRangeTrack from "./timeslider/TimesliderRangeTrack";

const PRIMARY_HEX = "#1F73D9"; // LISClassicColors.primaryBlue
const TRACK_OUTER_HEX = "#EDEDED"; // surface-sunken / railBackground

export default function HeadButtonsTimeslider() {
  const content = useContent();
  const { user } = useAuth();
  const regioId = user?.role || undefined;

  const {
    loading,
    maxStep,
    safeValues,
    dateFrom,
    dateTo,
    orderHint,
    handleSliderChange,
    handleFromChange,
    handleToChange,
  } = useTimesliderRange(regioId);

  if (loading) {
    return <TimesliderLoadingShell />;
  }

  const invalidHint = content.layout.timeslider.invalidRangeHint;
  const trackBackground = getTrackBackground({
    values: safeValues,
    min: 0,
    max: maxStep,
    colors: [TRACK_OUTER_HEX, PRIMARY_HEX, TRACK_OUTER_HEX],
  });

  return (
    <div className="flex min-h-[108px] w-full items-center px-3 py-2">
      <div className="flex h-full w-full items-center px-2 py-1">
        <div className="flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <TimesliderDateField
            variant="from"
            label={content.layout.timeslider.van}
            selected={dateFrom}
            onChange={(date) => handleFromChange(date, invalidHint)}
          />

          <TimesliderRangeTrack
            maxStep={maxStep}
            values={safeValues}
            trackBackground={trackBackground}
            onChange={handleSliderChange}
          />

          <div className="flex shrink-0 flex-col items-end gap-0.5">
            <TimesliderDateField
              variant="to"
              label={content.layout.timeslider.tot}
              selected={dateTo}
              onChange={(date) => handleToChange(date, invalidHint)}
            />
            {orderHint ? (
              <p
                className="max-w-[280px] text-right text-sm font-medium leading-tight text-danger"
                role="status"
              >
                {orderHint}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
