export const MAX_ATTACHMENTS = 3;
/** Stays below the 4.5 MB request body limit of common serverless hosts. */
export const MAX_ATTACHMENTS_TOTAL_BYTES = 4 * 1024 * 1024;

type Signature = readonly number[];

const ZIP: Signature = [0x50, 0x4b, 0x03, 0x04];
const OLE: Signature = [0xd0, 0xcf, 0x11, 0xe0];

/** Leading bytes each format must have. An empty list means the format has no fixed signature. */
const SIGNATURES_BY_EXTENSION: Readonly<Record<string, readonly Signature[]>> = {
  pdf: [[0x25, 0x50, 0x44, 0x46]],
  dwg: [[0x41, 0x43, 0x31]],
  dxf: [],
  xls: [OLE],
  xlsx: [ZIP],
  doc: [OLE],
  docx: [ZIP],
  jpg: [[0xff, 0xd8, 0xff]],
  jpeg: [[0xff, 0xd8, 0xff]],
  png: [[0x89, 0x50, 0x4e, 0x47]],
};

export const ATTACHMENT_ACCEPT = Object.keys(SIGNATURES_BY_EXTENSION)
  .map((extension) => `.${extension}`)
  .join(",");

export const ATTACHMENT_HINT =
  "PDF, DWG, DXF, Excel, Word, JPG or PNG. Up to 3 files, 4 MB in total.";

function extensionOf(name: string): string {
  const dot = name.lastIndexOf(".");
  return dot === -1 ? "" : name.slice(dot + 1).toLowerCase();
}

type FileFacts = Pick<File, "name" | "size">;

/** Checks that need no file contents. Runs in the browser and again on the server. */
export function findAttachmentError(files: readonly FileFacts[]): string | null {
  if (files.length > MAX_ATTACHMENTS) return `Attach up to ${MAX_ATTACHMENTS} files.`;
  for (const file of files) {
    if (!Object.hasOwn(SIGNATURES_BY_EXTENSION, extensionOf(file.name))) {
      return `"${file.name}" is not a supported file type. Use PDF, DWG, DXF, Excel, Word, JPG or PNG.`;
    }
    if (file.size === 0) return `"${file.name}" is empty. Choose the file again.`;
  }
  const totalBytes = files.reduce((sum, file) => sum + file.size, 0);
  if (totalBytes > MAX_ATTACHMENTS_TOTAL_BYTES) {
    return "The files are larger than 4 MB in total. Remove one, or share a download link in the project details.";
  }
  return null;
}

/** Server check: a renamed executable must not pass as a drawing. */
export function contentMatchesExtension(name: string, content: Uint8Array): boolean {
  const extension = extensionOf(name);
  if (!Object.hasOwn(SIGNATURES_BY_EXTENSION, extension)) return false;
  const signatures = SIGNATURES_BY_EXTENSION[extension];
  // DXF is plain text, or starts with this marker in its binary form. Neither starts like a program.
  if (signatures.length === 0) return !startsWith(content, [0x4d, 0x5a]) && !startsWith(content, [0x7f, 0x45]);
  return signatures.some((signature) => startsWith(content, signature));
}

function startsWith(content: Uint8Array, signature: Signature): boolean {
  return signature.every((byte, index) => content[index] === byte);
}
