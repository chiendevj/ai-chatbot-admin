import { useRef, useState } from "react";
import Icons from "../../constants/icons";
import { Permission } from "../../constants/enum";
import { createDocumentTitle } from "../../utils/document";
import {
  useDeleteFile,
  useFiles,
  useRenameFile,
} from "../../hooks/file/use-file";
import { ButtonCustom, ModalCustom } from "../../components/common";
import { validateValue } from "../../utils/validation";
import Skeleton from "react-loading-skeleton";

export default function FileList({
  can,
  setSelectedServerFile,
  setFormDocument,
}: {
  can: (permission: Permission) => boolean;
  setSelectedServerFile: (fileName: string) => void;
  setFormDocument: (form: {
    id: string;
    title: string;
    description: string;
  }) => void;
}) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [menuDirection, setMenuDirection] = useState<"up" | "down">("down");
  const [editingFile, setEditingFile] = useState<string | null>(null);
  const [newName, setNewName] = useState("");
  const [page, setPage] = useState(1);
  const SIZE_PAGE = 5;
  const containerRef = useRef<HTMLDivElement>(null);

  const { data: filesData, isLoading: isLoadingFiles } = useFiles(
    page,
    SIZE_PAGE,
  );
  const renameFile = useRenameFile();
  const deleteFile = useDeleteFile();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteFileName, setDeleteFileName] = useState<string | null>(null);

  const toggleMenu = (file: string, e: React.MouseEvent<HTMLButtonElement>) => {
    if (openMenu === file) {
      setOpenMenu(null);
      return;
    }

    const container = containerRef.current;
    if (container) {
      const containerRect = container.getBoundingClientRect();
      const itemRect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      if (itemRect.bottom > containerRect.top + containerRect.height / 2) {
        setMenuDirection("up");
      } else {
        setMenuDirection("down");
      }
    }
    setOpenMenu(file);
  };

  const handleRename = (oldName: string) => {
    if (newName.trim() && newName !== oldName) {
      renameFile.mutate({ filePath: oldName, fileName: newName });
    }
    setEditingFile(null);
    setNewName("");
  };
  const handleConfirmDelete = () => {
    if (deleteFileName) {
      deleteFile.mutate(deleteFileName);
    }
    setShowDeleteModal(false);
    setDeleteFileName(null);
  };

  if (isLoadingFiles) {
    return (
      <div className="divide-y divide-gray-200 rounded-lg relative max-h-96 overflow-y-auto min-h-60">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="border-none px-2 py-2">
            <Skeleton height={20} />
          </div>
        ))}
      </div>
    );
  }

  if (!filesData?.data?.data || filesData?.data?.data.length === 0) {
    return (
      <div className="text-gray-400 text-sm text-center italic">
        No files available
      </div>
    );
  }

  if (!filesData?.data?.data || filesData?.data?.data.length === 0)
    return (
      <div className="text-gray-400 text-sm text-center italic">
        No files available
      </div>
    );

  const {
    data: fileList,
    page: currentPage,
    total,
    totalInPage,
    totalPage,
    size,
  } = filesData.data;
  const hasAnyPermission =
    can(Permission.Document_Create) ||
    can(Permission.File_Update) ||
    can(Permission.File_Delete);
  return (
    <div className="flex flex-col gap-2">
      <div
        ref={containerRef}
        className="divide-y divide-gray-200 rounded-lg relative max-h-96 overflow-y-auto min-h-60"
      >
        {fileList?.map((f: string) => (
          <div
            key={f}
            className={`flex items-center justify-between py-2 px-2 relative transition border-none ${
              openMenu === f
                ? "bg-gray-100 overflow-visible"
                : "hover:bg-gray-50 "
            }`}
          >
            <div className="flex items-center gap-2 min-w-50">
              <Icons.CiFileOn className="w-6 h-6 text-gray-400 flex-shrink-0" />
              {editingFile === f ? (
                <input
                  value={newName}
                  autoFocus
                  onChange={(e) => {
                    const val = e.target.value;
                    const err = validateValue(val, "filename", {
                      minLength: 0,
                      maxLength: 100,
                    });
                    if (err === null) {
                      setNewName(val);
                    }
                  }}
                  onBlur={() => handleRename(f)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleRename(f);
                    if (e.key === "Escape") {
                      setEditingFile(null);
                      setNewName("");
                    }
                  }}
                  style={{
                    width: `${Math.max(f.length, 1)}ch`,
                    minWidth: "8rem",
                  }}
                  className="text-sm px-2 py-1 rounded-md border border-gray-300 
             focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500
             bg-white text-gray-900 transition duration-150"
                />
              ) : (
                <span
                  onDoubleClick={() => {
                    if (can(Permission.File_Update)) {
                      setEditingFile(f);
                      setNewName(f);
                    }
                  }}
                  className="truncate text-sm text-gray-700 cursor-pointer"
                  title={f}
                >
                  {f}
                </span>
              )}
            </div>

            {hasAnyPermission && (
              <button
                onClick={(e) => toggleMenu(f, e)}
                className="p-1 rounded-full hover:bg-gray-200 cursor-pointer"
              >
                <Icons.BiDotsHorizontalRounded className="w-5 h-5 text-gray-500 " />
              </button>
            )}

            {openMenu === f && hasAnyPermission && (
              <>
                <div
                  className="fixed inset-0 bg-black/5 z-10"
                  onClick={() => setOpenMenu(null)}
                />
                <div
                  className={`absolute right-0 w-fit rounded-xl 
                  bg-white shadow-xl border-gray-200 border
                  ring-1 ring-black/5 z-20 overflow-hidden animate-fadeIn
                  ${menuDirection === "down" ? "top-1/3 mt-1" : "bottom-1/3 mb-1"}`}
                >
                  <div className="flex flex-col">
                    {can(Permission.Document_Create) && (
                      <button
                        onClick={() => {
                          setSelectedServerFile(f);
                          setFormDocument({
                            id: "",
                            title: createDocumentTitle(f),
                            description: "",
                          });
                          setOpenMenu(null);
                        }}
                        className="px-4 py-2 text-sm text-blue-600  text-left 
                        hover:bg-blue-50 transition cursor-pointer"
                      >
                        Create new document
                      </button>
                    )}
                    {can(Permission.File_Update) && (
                      <button
                        onClick={() => {
                          setEditingFile(f);
                          setNewName(f);
                          setOpenMenu(null);
                        }}
                        className="px-4 py-2 text-sm text-blue-600 text-left 
                        hover:bg-blue-50 transition cursor-pointer"
                      >
                        Rename file
                      </button>
                    )}
                    {can(Permission.File_Delete) && (
                      <button
                        onClick={() => {
                          setDeleteFileName(f);
                          setShowDeleteModal(true);
                          setOpenMenu(null);
                        }}
                        className="px-4 py-2 text-sm text-red-600 text-left 
                        hover:bg-red-50 transition cursor-pointer"
                      >
                        Delete file
                      </button>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
      <div className="flex justify-between items-center mt-3 text-sm text-gray-500">
        <span>
          Show {(currentPage - 1) * size + 1} –{" "}
          {(currentPage - 1) * size + totalInPage} / {total}
        </span>
        <div className="flex items-center gap-2">
          <ButtonCustom
            disabled={currentPage === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            label="Prev"
            variant="outline"
            size="sm"
          />
          <ButtonCustom
            disabled={currentPage === totalPage}
            onClick={() => setPage((p) => Math.min(totalPage, p + 1))}
            label="Next"
            variant="outline"
            size="sm"
          />
        </div>
      </div>
      <ModalCustom
        title={`Erase File: "${deleteFileName}"?`}
        description={`Are you sure you want to erase the file "${deleteFileName}"? Deleting a file may cause errors such as broken attachments, missing media in conversations, or unavailable resources for ongoing classes. This action cannot be undone.`}
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        buttons={[
          {
            label: "Cancel",
            variant: "outline",
            onClick: () => setShowDeleteModal(false),
            size: "sm",
          },
          {
            label: "Delete",
            variant: "outline",
            color: "red",
            onClick: handleConfirmDelete,
            size: "sm",
          },
        ]}
      />
    </div>
  );
}
