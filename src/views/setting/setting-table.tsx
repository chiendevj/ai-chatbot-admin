import {
  ButtonCustom,
  ModalCustom,
  StatusBadgeCustom,
} from "../../components/common";
import { Permission } from "../../constants/enum";
import Icons from "../../constants/icons";
import { useCan } from "../../hooks/auth/use-can";
import type { TAllowedSetting, TSetting } from "../../api/setting-api";
import { useState } from "react";
import dayjs from "dayjs";
import { castValue } from "../../utils/cast-value";
import Skeleton from "react-loading-skeleton";

type TSettingTableProps = {
  settings: TSetting[];
  onEdit: (setting: TSetting) => void;
  isLoading: boolean;
};

export default function SettingTable({
  settings,
  onEdit,
  isLoading,
}: TSettingTableProps) {
  const { can } = useCan();

  const [modalProps, setModalProps] = useState<{
    open: boolean;
    title: string;
    description: string;
    onConfirm: () => void;
    confirmLabel?: string;
    confirmColor?: "red" | "green" | "blue" | "yellow" | "gray" | undefined;
  }>({ open: false, title: "", description: "", onConfirm: () => {} });

  const handleShowingValue = (value: TAllowedSetting) => {
    value = castValue(value.toString());

    if (typeof value === "boolean") {
      return value ? (
        <StatusBadgeCustom
          status="Allowed"
          className="bg-green-100 text-green-700"
        />
      ) : (
        <StatusBadgeCustom
          status="Denied"
          className="bg-red-100 text-red-700"
        />
      );
    }

    return value.toString();
  };

  return (
    <>
      <div className="flex-1 overflow-y-auto">
        <table className="w-full text-sm border-collapse">
          <thead className="bg-gray-100 dark:bg-gray-800 sticky top-0">
            <tr>
              <th className="text-left p-2">Key</th>
              <th className="text-left p-2">Value</th>
              <th className="text-left p-2">Description</th>
              <th className="text-left p-2">Last Modified Date</th>
              <th className="text-left p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr
                  key={i}
                  className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <td className="p-2 w-80 font-bold">
                    <Skeleton height={18} width={300} />
                  </td>
                  <td className="p-2 text-left">
                    <Skeleton height={20} width={80} />
                  </td>
                  <td className="p-2 text-left w-120">
                    <Skeleton height={18} width={460} />
                  </td>
                  <td className="p-2 text-left">
                    <Skeleton height={16} width={120} />
                  </td>
                  <td className="p-2 text-left">
                    <Skeleton circle height={32} width={32} />
                  </td>
                </tr>
              ))
            ) : settings && settings.length > 0 ? (
              settings.map((setting, index) => (
                <tr
                  key={index}
                  className={`border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700`}
                >
                  <td className="p-2 font-bold">{setting.key}</td>
                  <td className="p-2">{handleShowingValue(setting.value)}</td>
                  <td className="p-2">
                    {setting.description || (
                      <i>There is no description to display</i>
                    )}
                  </td>
                  <td className="p-2">{dayjs(setting.updatedAt).fromNow()}</td>
                  <td className="p-2 text-left space-x-2">
                    {can(Permission.Setting_Update) && (
                      <ButtonCustom
                        variant="icon"
                        color="yellow"
                        size="sm"
                        icon={<Icons.EditIcon />}
                        onClick={() => onEdit(setting)}
                      />
                    )}
                    {!can(Permission.Setting_Update) && (
                      <span className="text-gray-400 italic">No actions</span>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="p-4 text-center text-gray-500 italic"
                >
                  Not found!
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <ModalCustom
          title={modalProps.title}
          description={modalProps.description}
          open={modalProps.open}
          onClose={() =>
            setModalProps((prev) => ({
              ...prev,
              open: false,
            }))
          }
          buttons={[
            {
              label: "Cancel",
              variant: "outline",
              onClick: () =>
                setModalProps((prev) => ({
                  ...prev,
                  open: false,
                })),
              size: "sm",
            },
            {
              label: modalProps.confirmLabel ?? "OK",
              variant: "outline",
              onClick: modalProps.onConfirm,
              color: modalProps.confirmColor ?? "red",
              size: "sm",
            },
          ]}
        />
      </div>
    </>
  );
}
