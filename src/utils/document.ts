export const formatSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export function createDocumentTitle(filePath: string): string {
  let fileName = filePath.split(/[/\\]/).pop() || filePath;

  const extRegex = /\.[a-zA-Z0-9]+/g;
  const extensions = fileName.match(extRegex);

  if (extensions && extensions.length > 1) {
    const lastExt = extensions[extensions.length - 1];
    fileName = fileName.replace(
      new RegExp(`\\.${extensions.join("|\\.")}$`, "i"),
      lastExt,
    );
  }
  fileName = fileName.replace(/\.[^/.]+$/, "");
  fileName = fileName.replace(
    /(\d{4}-\d{2}-\d{2}T\d{2}[-:]\d{2}[-:]\d{2}(\.\d+)?Z?)$/g,
    "",
  );
  fileName = fileName.replace(
    /\b(\d{8,})\b|\b(\d{4}[-_]\d{2}[-_]\d{2})\b/g,
    "",
  );

  fileName = fileName.replace(/[_\-]+/g, " ");
  fileName = fileName.replace(/\s+/g, " ").trim();
  fileName = fileName.replace(/\b\w/g, (char) => char.toUpperCase());

  return fileName;
}
