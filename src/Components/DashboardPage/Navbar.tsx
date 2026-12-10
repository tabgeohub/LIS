import { useState } from "react";
import { getBackEndUrl } from "@helpers/http/getBackEndUrl";
import { useAuth } from "hooks/zustand/ui";
import { useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";
import { CgSpinner } from "react-icons/cg";

export default function Navbar() {
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    setIsLoggingOut(true);

    setUser({ user_id: 0, user_name: "", role: "" });

    try {
      const res = await fetch(`${getBackEndUrl()}/auth/logout`, {
        method: "POST",
        credentials: "include",
        headers: { Accept: "application/json" },
      });

      await res.json();

      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
      navigate("/");
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <nav className="border-b border-border bg-white px-6 py-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-text">LIS Admin</p>
        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="danger-button gap-2 px-4"
        >
          {isLoggingOut ? (
            <>
              <CgSpinner className="h-4 w-4 animate-spin" />
              Logging out...
            </>
          ) : (
            <>
              <FaSignOutAlt className="h-4 w-4" />
              Logout
            </>
          )}
        </button>
      </div>
    </nav>
  );
}
