import { useState } from "react";
import type { Geometry } from "hooks/features";

export function useEditGeometryUiState() {
  const [filterTerm, setFilterTerm] = useState("");
  const [openFilter, setOpenFilter] = useState(false);
  const [criteriaGeometries, setCriteriaGeometries] = useState<Geometry[] | null>(
    null
  );
  const [selectedGeometry, setSelectedGeometry] = useState<Geometry | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [editingGeometry, setEditingGeometry] = useState<Geometry | null>(null);
  return {
    filterTerm,
    setFilterTerm,
    openFilter,
    setOpenFilter,
    criteriaGeometries,
    setCriteriaGeometries,
    selectedGeometry,
    setSelectedGeometry,
    showConfirmModal,
    setShowConfirmModal,
    isDeleting,
    setIsDeleting,
    editingGeometry,
    setEditingGeometry,
  };
}
