import { useEffect, useState } from "react";
import { InputCustom } from "../../components/common";
import type { TFormDocument } from "../../pages/document-page";
import { validateValue } from "../../utils/validation";
import TextareaCustom from "../../components/common/textarea-custom";

type TDocumentModalProps = {
  triggerValidation?: boolean;
  formDocument: TFormDocument;
  setFormDocument: React.Dispatch<React.SetStateAction<TFormDocument>>;
  onValidChange?: (isValid: boolean) => void;
};
export default function DocumentModal({
  triggerValidation,
  formDocument,
  setFormDocument,
  onValidChange,
}: TDocumentModalProps) {
  const [documentTitle, setDocumentTitle] = useState(
    formDocument.title ? formDocument.title : "",
  );
  const [documentDescription, setDocumentDescription] = useState(
    formDocument.description ? formDocument.description : "",
  );
  const [documentTitleError, setDocumentTitleError] = useState<string | null>(
    null,
  );
  const [documentDescriptionError, setDocumentDescriptionError] = useState<
    string | null
  >(null);
  const [documentTitleTouched, setDocumentTitleTouched] = useState(false);

  useEffect(() => {
    const formHasError =
      Boolean(documentTitleError) || Boolean(documentDescriptionError);
    const isValid = !formHasError;

    if (onValidChange) {
      onValidChange(isValid);
    }
  }, [documentTitleError, documentDescriptionError, onValidChange]);

  useEffect(() => {
    const needRequired = triggerValidation || documentTitleTouched;
    const err = validateValue(documentTitle, "filename", {
      minLength: 0,
      maxLength: 50,
      required: needRequired,
    });
    setDocumentTitleError(err);
    if (!err) {
      setFormDocument({
        ...formDocument,
        title: documentTitle.trim() !== "" ? documentTitle : "",
      });
    }
  }, [documentTitle, triggerValidation, documentTitleTouched]);

  useEffect(() => {
    const err = validateValue(documentDescription, "description", {
      minLength: 0,
      maxLength: 500,
      required: false,
    });
    setDocumentDescriptionError(err);
    if (!err) {
      setFormDocument({
        ...formDocument,
        description:
          documentDescription.trim() !== "" ? documentDescription : "",
      });
    }
  }, [documentDescription, triggerValidation]);

  return (
    <div className="mt-3 space-y-3">
      <InputCustom
        type="text"
        labelOut="Title"
        sizes={"sm"}
        placeholder="Optional custom name (no spaces)"
        value={documentTitle}
        onChange={(e) => setDocumentTitle(e.target.value)}
        onBlur={() => setDocumentTitleTouched(true)}
        error={documentTitleError ?? undefined}
        isRequire={true}
      />

      <TextareaCustom
        labelOut="Description"
        placeholder="Enter description"
        value={documentDescription}
        onChange={(e) => setDocumentDescription(e.target.value)}
        rows={5}
        error={documentDescriptionError ?? undefined}
      />
    </div>
  );
}
