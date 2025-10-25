import type { TPermission, TRolePayload } from "../../api/role-api";
import ToggleCustom from "../../components/common/toggle-custom";

type TPermissionGroup = Record<string, TPermission[]>;

export default function PermissionTable({
  permissions,
  newRole,
  setNewRole,
}: {
  permissions: TPermissionGroup;
  newRole: TRolePayload;
  setNewRole: React.Dispatch<React.SetStateAction<TRolePayload>>;
}) {
  const togglePermission = (
    perm_id: string,
    action: "get" | "create" | "update" | "delete",
    group: string,
  ) => {
    setNewRole((prev) => {
      let updated = [...prev.permissions];
      const exists = updated.includes(perm_id);

      if (exists) {
        if (action === "get") {
          const perms = permissions[group] ?? [];
          ["create", "update", "delete"].forEach((act) => {
            const related = perms.find((p) =>
              p.name.toLowerCase().includes(act),
            );
            if (related) {
              updated = updated.filter((id) => id !== related.id);
            }
          });
        }
        updated = updated.filter((id) => id !== perm_id);
      } else {
        if (["create", "update", "delete"].includes(action)) {
          const viewPerm = permissions[group]?.find((p) =>
            p.name.toLowerCase().includes("get"),
          );
          if (viewPerm && !updated.includes(viewPerm.id)) {
            updated.push(viewPerm.id);
          }
        }
        updated.push(perm_id);
      }

      return { ...prev, permissions: updated };
    });
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 text-left">Feature</th>
            <th className="px-4 py-2 text-center">View</th>
            <th className="px-4 py-2 text-center">Create</th>
            <th className="px-4 py-2 text-center">Update</th>
            <th className="px-4 py-2 text-center">Delete</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(permissions).map(([group, perms]) => {
            const getPerm = (action: string) =>
              perms.find((p) => p.name.toLowerCase().includes(action));

            return (
              <tr key={group} className="hover:bg-gray-50">
                <td className="px-4 py-2 font-semibold">{group}</td>
                {(["get", "create", "update", "delete"] as const).map(
                  (action) => {
                    const perm = getPerm(action);
                    return (
                      <td key={action} className="px-4 py-2 text-center">
                        {perm && (
                          <ToggleCustom
                            enabled={newRole.permissions.includes(perm.id)}
                            onToggle={() =>
                              togglePermission(perm.id, action, group)
                            }
                          />
                        )}
                      </td>
                    );
                  },
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
