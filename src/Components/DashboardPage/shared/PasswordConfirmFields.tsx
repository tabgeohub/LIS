type PasswordConfirmFieldsProps = {
  password: string;
  confirmPassword: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  passwordLabel?: string;
  confirmLabel?: string;
};

export default function PasswordConfirmFields({
  password,
  confirmPassword,
  onChange,
  passwordLabel = "Password *",
  confirmLabel = "Confirm Password *",
}: PasswordConfirmFieldsProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div>
        <label htmlFor="password" className="labelClass mb-1">
          {passwordLabel}
        </label>
        <input
          type="password"
          id="password"
          name="password"
          value={password}
          onChange={onChange}
          required
          className="inputClass"
          placeholder={passwordLabel.replace(" *", "")}
        />
      </div>

      <div>
        <label htmlFor="confirmPassword" className="labelClass mb-1">
          {confirmLabel}
        </label>
        <input
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          value={confirmPassword}
          onChange={onChange}
          required
          className="inputClass"
          placeholder={confirmLabel.replace(" *", "")}
        />
      </div>
    </div>
  );
}
