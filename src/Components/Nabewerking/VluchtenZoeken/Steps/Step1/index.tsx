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
import { panelBodyClass } from "Components/HomePage/Body/Left/Common/leftPanelStyles";
import { classNames } from "helpers/dom/classNames";

export default function Step1() {
  const [filterTerm, setFilterTerm] = useState("");

  const { user } = useAuth();

  const { data: plans, isPending: loading } = usePartialFinishedPlans(
    user.role
  );

  const { filteredPlans } = useFinishedPlansState();

  // Filter and sort plans
  useFilterAndSortPlans({ plans, filterTerm });

  return (
    <div className="flex h-full flex-col bg-white">
      <p className={classNames(panelBodyClass, "!space-y-0 pb-lis-row text-[12px] leading-relaxed text-text-muted")}>
        Selecteer een vlucht om te bekijken. Gebruik de &apos;Filter
        resultaten&apos; balk om een vluchtplan te zoeken. Gebruik de
        &apos;Filteren&apos; knop om te filteren op periode.
      </p>

      <ScrollButtonsLayout
        setFilterTerm={setFilterTerm}
        buttons={<Buttons />}
        className="min-h-0 flex-1"
      >
        <div className="divide-y divide-border">
          {loading && <Loading />}

          {filteredPlans?.length === 0 && (
            <div className="flex flex-col items-center justify-center px-lis-section py-lis-outer">
              <p className="text-center text-[12px] text-text-muted">
                Er zijn geen vluchtplannen om te bekijken.{" "}
              </p>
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
