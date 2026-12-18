import { useAuth } from "hooks/zustand/ui/useAuth";

let generation = 0;
useAuth.subscribe((state, previous) => {
  if (state.user.user_id !== previous.user.user_id || state.user.role !== previous.user.role) generation++;
});

export function getFeatureSessionGeneration() {
  return generation;
}
