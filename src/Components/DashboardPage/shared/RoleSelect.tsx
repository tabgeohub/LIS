import { AvailableRole } from "./keycloakRoleTypes";

type RoleSelectProps = {
  id: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  roles: AvailableRole[];
  loading?: boolean;
  placeholder?: string;
};

export default function RoleSelect({
  id,
  name,
  value,
  onChange,
  roles,
  loading = false,
  placeholder = "Select a role",
}: RoleSelectProps) {
  if (loading) {
    return <div className="py-2 text-sm text-text-muted">Loading roles...</div>;
  }

  return (
    <select
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      className="inputClass"
    >
      <option value="">{placeholder}</option>
      {roles.map((role) => (
        <option key={role.id} value={role.name}>
          {role.name}
        </option>
      ))}
    </select>
  );
}
