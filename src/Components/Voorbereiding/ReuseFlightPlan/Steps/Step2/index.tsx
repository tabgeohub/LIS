import ScrollButtonsLayout from "Components/Common/ScrollButtonsLayout";
import Buttons from "./Buttons";
import CurrentPointsList from "./CurrentPointsList";
import CurrentGeometriesList from "./CurrentGeometriesList";
import FormInputs from "./FormInputs";
import NewPointsList from "./NewPointsList";
import NewGeometriesList from "./NewGeometriesList";
import { useContent } from "hooks/useContent";
import { usePanelHelp } from "Components/HomePage/Body/Left/Common/PanelHelp/usePanelHelp";

export default function Step2() {
  const content = useContent();
  usePanelHelp([
    content.voorbereiding.vluchtplanHergebruiken.step2.text1,
    content.voorbereiding.vluchtplanHergebruiken.step2.geometriesText1,
  ]);

  return (
    <ScrollButtonsLayout buttons={<Buttons />}>
      <FormInputs />

      <CurrentGeometriesList />
      <CurrentPointsList />

      <NewGeometriesList />
      <NewPointsList />
    </ScrollButtonsLayout>
  );
}
