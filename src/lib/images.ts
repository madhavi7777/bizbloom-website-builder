/** Reads an image file and shrinks it to a JPEG/PNG data URL so the downloaded site stays self-contained and small. */
export async function fileToDataUrl(file: File, max = 1200): Promise<string> {
  if (!/^image\/(png|jpe?g|webp|gif)$/.test(file.type)) throw new Error("Please choose a PNG, JPG, WebP or GIF image.");
  if (file.size > 10 * 1024 * 1024) throw new Error("That image is over 10 MB — please choose a smaller one.");
  const url = URL.createObjectURL(file);
  try {
    const im = await new Promise<HTMLImageElement>((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error("We couldn't read that image.")); i.src = url; });
    const k = Math.min(1, max / Math.max(im.width, im.height));
    const c = document.createElement("canvas");
    c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
    c.getContext("2d")!.drawImage(im, 0, 0, c.width, c.height);
    return file.type === "image/png" ? c.toDataURL("image/png") : c.toDataURL("image/jpeg", 0.85);
  } finally { URL.revokeObjectURL(url); }
}
