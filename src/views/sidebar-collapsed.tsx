import { FiLogOut } from "react-icons/fi";
import LinkCustom from "../components/common/link-custom";
import type { ISidebarItem } from "../constants/interfaces";
import { useNavigate } from "react-router-dom";
import URLS from "../constants/urls";
import { useAuth } from "../hooks/auth/use-auth";
import { useCan } from "../hooks/auth/use-can";

export default function SidebarCollapsed({ items }: { items: ISidebarItem[] }) {
  const { logout, user } = useAuth();
  const { can } = useCan();
  const navigate = useNavigate();
  function handleLogout() {
    logout();
    navigate(URLS.LOGIN, { replace: true });
  }
  return (
    <div className="flex flex-col justify-between h-full py-6">
      <div className="flex flex-col items-center space-y-6">
        <img
          src={`https://avatar.iran.liara.run/username?username=${user?.fullname}`}
          alt="User Avatar"
          className="w-10 h-10 rounded-full border-2 border-indigo-500"
        />
        {items.map((item, idx) => {
          if (item.href === URLS.HOME) {
            return (
              <span className="w-full" key={idx}>
                <LinkCustom href={item.href} icon={item.icon} />
              </span>
            );
          }
          return (
            can(item.permission) && (
              <span className="w-full" key={idx}>
                <LinkCustom href={item.href} icon={item.icon} />
              </span>
            )
          );
        })}
      </div>
      <div className="flex flex-col items-center space-y-4 border-t pt-3 border-t-gray-200">
        <button
          onClick={handleLogout}
          title="Logout"
          className="pt-3 px-3 cursor-pointer rounded-lg text-gray-600 dark:text-gray-900
                     transition-colors group relative hover:text-red-500 "
        >
          <FiLogOut size={18} />
        </button>
      </div>
    </div>
  );
}
