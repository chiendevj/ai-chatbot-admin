import { useEffect, useState } from "react";
import { CardCustom, ModalCustom, TagPageCustom } from "../components/common";
import { Permission } from "../constants/enum";
import { useCan } from "../hooks/auth/use-can";
import { usePagination } from "../hooks/pagination/use-pagination";
import SettingFilter from "../views/setting/setting-filter";
import { useSettings, useUpdateSetting } from "../hooks/setting/use-setting";
import Pagination from "../components/common/pagination";
import useDebounce from "../hooks/use-debounce";
import SettingTable from "../views/setting/setting-table";
import { type TSetting, type TSettingPayload } from "../api/setting-api";
import { castValue } from "../utils/cast-value";
import { SettingModal } from "../views/setting/setting-modal";

function SettingPage() {
  const { can } = useCan();
  const updateSetting = useUpdateSetting();
  const { page, size, searchKey, keyword, handlePageChange, status } =
    usePagination(5, "search");
  const [searchValue, setSearchValue] = useState(searchKey ? keyword : "");
  const debouncedSearch = useDebounce(searchValue, 500);
  const { result, isLoading } = useSettings(page, size, debouncedSearch);
  const [formIsValid, setFormIsValid] = useState(false);
  const [triggerValidation, setTriggerValidation] = useState(false);
  const [editingSetting, setEditingSetting] = useState<
    (TSettingPayload & { key: string; type: string }) | undefined
  >();
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    document.title = "Settings - TCOM";
  }, []);

  const handleOpenEdit = (setting: TSetting) => {
    setEditingSetting({
      ...setting,
      value: castValue(setting.value),
    });
    setShowForm(true);
  };

  const handleUpdateSetting = () => {
    setTriggerValidation(true);
    if (!editingSetting || !can(Permission.Setting_Update)) return;

    const payload: TSettingPayload = {
      id: editingSetting.id,
      value: editingSetting.value + "",
      description: editingSetting.description,
    };
    updateSetting.mutate({ payload }, { onSuccess: () => setShowForm(false) });
  };
  const handleValidChange = (isValid: boolean) => {
    setFormIsValid(isValid);
  };

  const handleInputValue = (value: string) => {
    if (!editingSetting) return;

    setEditingSetting({
      ...editingSetting,
      value: castValue(value),
    });
  };

  useEffect(() => {
    handlePageChange(1, size, debouncedSearch.trim());
  }, [debouncedSearch, size]);

  return (
    <>
      <div className="flex flex-col">
        <TagPageCustom title="Settings" />

        <div className="flex-1 pt-6">
          <CardCustom
            title="Settings Manager"
            className="col-span-8 flex flex-col h-full"
          >
            <SettingFilter
              searchValue={searchValue}
              onSearchChange={setSearchValue}
            />
            <SettingTable
              settings={result?.data ?? []}
              onEdit={handleOpenEdit}
              isLoading={isLoading}
            />
            <Pagination
              page={page}
              total={result?.total ?? 0}
              size={size}
              onPageChange={(newPage) =>
                handlePageChange(newPage, size, debouncedSearch.trim(), status)
              }
            />
          </CardCustom>
        </div>
      </div>
      <ModalCustom
        title={`Edit Setting: ${editingSetting?.key}`}
        open={showForm}
        onClose={() => setShowForm(false)}
        size="xl"
        buttons={[
          {
            label: "Cancel",
            onClick: () => {
              setShowForm(false);
              setEditingSetting(undefined);
              setTriggerValidation(false);
            },
            variant: "outline",
            size: "sm",
          },
          {
            label: "Save",
            color: "green",
            onClick: handleUpdateSetting,
            variant: "outline",
            size: "sm",
            disabled: !formIsValid,
          },
        ]}
      >
        <SettingModal
          editingSetting={editingSetting}
          setEditingSetting={setEditingSetting}
          handleInputValue={handleInputValue}
          onValidChange={handleValidChange}
          triggerValidation={triggerValidation}
        />
      </ModalCustom>
    </>
  );
}

export default SettingPage;
