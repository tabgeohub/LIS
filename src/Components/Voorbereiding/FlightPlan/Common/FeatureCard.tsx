import dayjs from "dayjs";
import "dayjs/locale/nl";
import { TbLine, TbMapPin, TbPolygon, TbRepeat } from "react-icons/tb";

const types = {
  point: { label: "Punt", icon: TbMapPin, tone: "bg-blue-50 text-blue-700" },
  line: { label: "Lijn", icon: TbLine, tone: "bg-green-50 text-green-700" },
  polygon: { label: "Veelhoek", icon: TbPolygon, tone: "bg-amber-50 text-amber-800" },
};

type Props = {
  type: keyof typeof types;
  title: string;
  activity?: string;
  organization?: string;
  note?: string;
  date?: string;
  repeat: boolean;
  selected?: boolean;
  onToggle?: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  /** When false, renders a preview card without a checkbox. */
  selectable?: boolean;
};

export default function FeatureCard(props: Props) {
  const { label, icon: Icon, tone } = types[props.type];
  const date = props.date ? dayjs(props.date).locale("nl") : null;
  const selectable = props.selectable !== false;
  const Wrapper = selectable ? "label" : "div";

  return (
    <Wrapper
      className={`flight-plan-card gap-2 p-3 ${selectable ? "cursor-pointer" : ""}`}
      data-selected={selectable ? props.selected : undefined}
      onMouseEnter={props.onMouseEnter}
      onMouseLeave={props.onMouseLeave}
    >
      {selectable && (
        <input
          type="checkbox"
          checked={Boolean(props.selected)}
          onChange={props.onToggle}
          className="mt-1.5 size-4 shrink-0 cursor-pointer accent-primary"
        />
      )}
      <span className={`grid size-7 shrink-0 place-items-center rounded-md ${tone}`}>
        <Icon size={18} aria-hidden />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1 text-xs leading-4 text-slate-500 [overflow-wrap:anywhere]">
        <span className="flex min-h-7 flex-wrap items-center justify-between gap-x-2 gap-y-1">
          <span className="min-w-0 flex-[1_1_5rem] text-sm font-semibold leading-5 text-slate-900">
            {props.title?.trim() || "Zonder naam"}
          </span>
          <span className={`rounded-md px-1.5 py-0.5 text-[11px] font-medium ${tone}`}>{label}</span>
        </span>
        {props.activity?.trim() && (
          <span className="text-[13px] leading-[18px] text-slate-700">{props.activity}</span>
        )}
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1 empty:hidden">
          {props.organization?.trim() && <span>{props.organization}</span>}
          {props.repeat && (
            <span className="inline-flex items-center gap-1">
              <TbRepeat aria-hidden size={14} />Herhalen
            </span>
          )}
          {date?.isValid() && (
            <time title="Aanmaakdatum" dateTime={date.format("YYYY-MM-DD")}>
              {date.format("D MMM YYYY").replace(".", "")}
            </time>
          )}
        </span>
        {props.note?.trim() && <span>Let op: {props.note}</span>}
      </span>
    </Wrapper>
  );
}
