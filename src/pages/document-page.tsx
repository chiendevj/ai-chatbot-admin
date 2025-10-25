import { useEffect, useState } from "react";
import {
  CardCustom,
  ModalCustom,
  PaginationCustom,
  TagPageCustom,
} from "../components/common";
import DocumentTable from "../views/document/document-table";
import { toast } from "react-toastify";
import Icons from "../constants/icons";
import { uploadFile } from "../api/file-api";
import { usePagination } from "../hooks/pagination/use-pagination";
import {
  useCreateDocument,
  useDocuments,
  useUpdateDocument,
} from "../hooks/document/use-document";
import type {
  TCreateDocument,
  DocumentResponseData,
} from "../api/document-api";
import useDebounce from "../hooks/use-debounce";
import { useCan } from "../hooks/auth/use-can";
import { Permission } from "../constants/enum";
import FileList from "../views/document/file-list";
import DocumentFilter from "../views/document/document-filter";
import DocumentModal from "../views/document/document-modal";

export type TFormDocument = {
  id: string;
  title: string;
  description: string;
};
export default function DocumentPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedServerFile, setSelectedServerFile] = useState<string | null>(
    null,
  );
  const [triggerValidation, setTriggerValidation] = useState(false);
  const [formIsValid, setFormIsValid] = useState(false);
  const [formDocument, setFormDocument] = useState<TFormDocument>({
    id: "",
    title: "",
    description: "",
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const { page, size, searchKey, keyword, handlePageChange } = usePagination(
    10,
    "searchTitleKeyword",
  );
  const { data, isLoading } = useDocuments(page, size, keyword);
  const createDocument = useCreateDocument();
  const updateDoc = useUpdateDocument();
  const { can } = useCan();
  const [searchValue, setSearchValue] = useState(searchKey ? keyword : "");
  const debouncedSearch = useDebounce(searchValue, 500);
  useEffect(() => {
    document.title = "Documents - TCOM";
  }, []);

  useEffect(() => {
    handlePageChange(1, size, debouncedSearch.trim());
  }, [debouncedSearch, size]);

  const arrTypeFile = [
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/pdf",
  ];

  const isInvalidFileName = (name: string) => {
    return /[\/\\:*?<>]/.test(name);
  };
  const handleValidChange = (isValid: boolean) => {
    setFormIsValid(isValid);
  };
  const handleUpload = async () => {
    setTriggerValidation(true);
    if (!can(Permission.Document_Create)) return;

    try {
      setIsProcessing(true);
      let filePath = "";
      if (selectedServerFile) {
        filePath = selectedServerFile;
      } else if (selectedFile) {
        if (selectedFile.size > 10 * 1024 * 1024) {
          toast.error("File size must be less than 10MB!");
          return;
        }

        let finalName = selectedFile.name
          .replace(/[\/\\:*?<>]/g, "")
          .replaceAll(" ", "_");

        if (isInvalidFileName(finalName)) {
          toast.error(
            "Invalid file name! (No spaces, no colons and outside sub folders)",
          );
          return;
        }

        const formData = new FormData();
        formData.append("file", selectedFile);
        formData.append("fileName", finalName);

        const res = await uploadFile(formData);
        filePath = res.data;
      } else {
        toast.error("No file selected!");
        return;
      }

      if (filePath) {
        const payload: TCreateDocument = {
          title: formDocument.title,
          description: formDocument.description,
          filePath,
        };
        await createDocument.mutateAsync(payload);
      }

      setSelectedFile(null);
      setSelectedServerFile(null);
      setFormDocument({ id: "", title: "", description: "" });
    } catch (error) {
      console.error(error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileSelect(e.dataTransfer.files);
      e.dataTransfer.clearData();
    }
  };

  const handleFileSelect = (files: FileList | null) => {
    if (files && files.length > 0) {
      const file = files[0];
      if (!arrTypeFile.includes(file.type)) {
        toast.error("Only PDF and DOCX files are allowed for upload!");
        return;
      }

      if (file.size > 10 * 1024 * 1024) {
        toast.error("File size must be less than 10MB!");
        return;
      }

      setSelectedFile(file);
      let finalName = file.name;
      const fnArr = finalName.split(".");
      fnArr.pop();
      finalName = fnArr.join(".");
      setFormDocument({ ...formDocument, title: finalName });
    }
  };

  const handleUpdate = async (docId: string) => {
    setTriggerValidation(true);

    if (formDocument.title === "") return;

    try {
      setIsProcessing(true);
      const payload: Partial<TCreateDocument> = {
        title: formDocument.title,
        description: formDocument.description,
      };

      await updateDoc.mutateAsync({ id: docId, payload });
      setFormDocument({ id: "", title: "", description: "" });
    } catch (error) {
      console.error(error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex flex-col">
      <TagPageCustom title="Document Admin" />
      <div className="flex-1 overflow-y-auto pt-6">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-4 flex flex-col gap-6">
            <CardCustom
              title="Data Sources"
              className="col-span-4 flex flex-col"
            >
              {can(Permission.File_Create) ? (
                <div
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-lg h-40 flex items-center flex-col justify-center text-sm cursor-pointer transition
                   ${
                     dragActive
                       ? "border-green-500 bg-green-50"
                       : "border-gray-300 text-gray-500"
                   }`}
                >
                  {dragActive ? (
                    <p className="text-green-600 font-medium">
                      Drop file here...
                    </p>
                  ) : (
                    <>
                      Drag & drop file or{" "}
                      <label className="underline cursor-pointer text-blue-500">
                        select file
                        <input
                          type="file"
                          hidden
                          onChange={(e) => {
                            handleFileSelect(e.target.files);
                            e.target.value = "";
                          }}
                        />
                      </label>
                      <br />
                      <strong className="text-xl flex gap-2">
                        <Icons.BsFiletypeDocx />
                        <Icons.BsFiletypePdf />
                      </strong>
                    </>
                  )}
                </div>
              ) : (
                <div className="border-2 border-dashed rounded-lg h-40 flex items-center flex-col justify-center text-sm cursor-not-allowed opacity-90 border-gray-200 bg-gray-50">
                  <p className="text-gray-400">
                    You don’t have permission to upload documents
                  </p>
                </div>
              )}
            </CardCustom>
            <CardCustom title="Files on Server" className="col-span-4">
              {can(Permission.File_Get) ? (
                <FileList
                  can={can}
                  setSelectedServerFile={setSelectedServerFile}
                  setFormDocument={setFormDocument}
                />
              ) : (
                <div className="border-2 border-dashed rounded-lg h-40 flex items-center flex-col justify-center text-sm cursor-not-allowed opacity-90 border-gray-200 bg-gray-50">
                  <p className="text-gray-400">
                    You don’t have permission to view files
                  </p>
                </div>
              )}
            </CardCustom>
          </div>
          <CardCustom
            title="Document Management"
            className="col-span-8 flex flex-col"
          >
            <div className="mb-4">
              <DocumentFilter
                searchValue={searchValue}
                onSearchChange={setSearchValue}
              />
            </div>
            <DocumentTable
              docs={
                (data?.data?.data as DocumentResponseData[] | undefined) ?? []
              }
              isLoading={isLoading}
              onEdit={(doc) => {
                setFormDocument({
                  id: doc.id,
                  title: doc.title,
                  description: doc.description ?? "",
                });
                setSelectedFile(null);
              }}
            />
            <PaginationCustom
              page={page}
              size={size}
              total={data?.data?.total ?? 0}
              onPageChange={(newPage) =>
                handlePageChange(newPage, size, debouncedSearch.trim())
              }
            />
          </CardCustom>
        </div>
      </div>
      <ModalCustom
        open={!!selectedFile || !!selectedServerFile || !!formDocument.id}
        title={formDocument.id ? "Update Document" : "Create Document"}
        onClose={() => {
          setSelectedFile(null);
          setFormDocument({ id: "", title: "", description: "" });
        }}
        buttons={[
          {
            label: "Close",
            onClick: () => {
              setSelectedFile(null);
              setSelectedServerFile(null);
              setFormDocument({ id: "", title: "", description: "" });
              setTriggerValidation(false);
            },
            variant: "outline",
            size: "sm",
            color: "red",
          },
          {
            label: formDocument.id ? "Update" : "Upload",
            onClick: () => {
              formDocument.id ? handleUpdate(formDocument.id) : handleUpload();
            },
            disabled:
              isProcessing ||
              Boolean(
                (!formDocument.id && !can(Permission.Document_Create)) ||
                  (formDocument.id && !can(Permission.Document_Update)) ||
                  !formIsValid,
              ),
            variant: "outline",
            size: "sm",
            color: "green",
            icon: isProcessing ? (
              <Icons.ImSpinner8 className="animate-spin h-4 w-4" />
            ) : null,
          },
        ]}
      >
        <DocumentModal
          triggerValidation={triggerValidation}
          formDocument={formDocument}
          setFormDocument={setFormDocument}
          onValidChange={handleValidChange}
        />
      </ModalCustom>
    </div>
  );
}
