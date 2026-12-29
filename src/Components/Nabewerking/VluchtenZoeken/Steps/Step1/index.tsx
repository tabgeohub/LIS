/* eslint-disable react-hooks/exhaustive-deps */
import { useState } from "react";
import SinglePlan from "./Content/SinglePlan";
import Buttons from "./Content/Buttons";
import ScrollButtonsLayout from "Components/Common/ScrollButtonsLayout";
import Loading from "./Content/Loading";
import { usePartialFinishedPlans } from "api-hooks/finishedPlans";
import { useFinishedPlansState } from "Components/Nabewerking/VluchtenZoeken/useFinishedPlansState";
import { useFilterAndSortPlans } from "../../hooks/useFilterAndSortPlans";
import { useAuth } from "hooks/zustand/ui";
import { useContent } from "hooks/useContent";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";
import { vluchtenZoekenEmptyMessage } from "../../vluchtenZoekenEmptyMessage";

export default function Step1() {
  const [filterTerm, setFilterTerm] = useState("");

  const { user } = useAuth();

  const { data: plans, isPending: loading } = usePartialFinishedPlans(
    user.role
  );

  const { filteredPlans, setOpenFilter, periode, dateFrom, dateTo } =
    useFinishedPlansState();
  const content = useContent();
  const labels = content.nabewerking.vluchtenZoeken.step1;
  usePanelHelp(labels.text);

  useFilterAndSortPlans({ plans, filterTerm });

  const hasActiveFilter =
    Boolean(filterTerm.trim()) ||
    periode !== "Alle" ||
    Boolean(dateFrom) ||
    Boolean(dateTo);
  const emptyMessage = vluchtenZoekenEmptyMessage({
    hasSourcePlans: (plans?.length ?? 0) > 0,
    hasActiveFilter,
    noPlans: labels.noPlans,
    noFilteredPlans: labels.noFilteredPlans,
  });

  return (
    <div className="flex h-full flex-col bg-white">
      <ScrollButtonsLayout
        setFilterTerm={setFilterTerm}
        onOpenFilter={() => setOpenFilter(true)}
        buttons={<Buttons />}
        className="min-h-0 flex-1"
      >
        <div className="flight-plan-list">
          {loading && <Loading />}

          {!loading && filteredPlans?.length === 0 && (
            <div className="flex flex-col items-center justify-center px-lis-section py-lis-outer">
              <p className="text-center text-sm text-text-muted">{emptyMessage}</p>
            </div>
          )}

          {!loading &&
            filteredPlans?.map((plan) => (
              <SinglePlan plan={plan} key={plan.id} />
            ))}
        </div>
      </ScrollButtonsLayout>
    </div>
  );
}
