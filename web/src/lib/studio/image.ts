// Photo upload: PNG / JPEG / WebP only (checked by magic bytes), 10 MB cap, read as a data URL.
export const MAX_IMAGE_BYTES = 10 * 1024 * 1024;

function sniff(b: Uint8Array): "image/png" | "image/jpeg" | "image/webp" | null {
  if (b.length >= 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 && b[4] === 0x0d && b[5] === 0x0a && b[6] === 0x1a && b[7] === 0x0a) return "image/png";
  if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b.length >= 12 && b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) return "image/webp";
  return null;
}

/** Validates the file and resolves to a `data:image/...;base64,` URL using the sniffed type. */
export async function readImage(file: File): Promise<string> {
  if (file.size > MAX_IMAGE_BYTES) throw new Error("The photo is larger than 10 MB.");
  const type = sniff(new Uint8Array(await file.slice(0, 12).arrayBuffer()));
  if (!type) throw new Error("Use a PNG, JPEG or WebP photo.");
  const url = await new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => (typeof r.result === "string" ? resolve(r.result) : reject(new Error("Could not read the photo.")));
    r.onerror = () => reject(new Error("Could not read the photo."));
    r.readAsDataURL(new Blob([file], { type }));
  });
  if (!/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(url)) throw new Error("Could not read the photo.");
  return url;
}
