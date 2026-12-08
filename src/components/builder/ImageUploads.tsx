import { ImagePlus, X } from "lucide-react";
import { useState } from "react";
import { fileToDataUrl } from "@/lib/images";

export const MAX_PHOTOS = 6;

type Props = { logo: string; photos: string[]; onLogo: (v: string) => void; onPhotos: (v: string[]) => void };

export function ImageUploads({ logo, photos, onLogo, onPhotos }: Props) {
  const [error, setError] = useState("");
  const pickLogo = async (f?: File) => { if (!f) return; setError(""); try { onLogo(await fileToDataUrl(f, 400)); } catch (e) { setError((e as Error).message); } };
  const pickPhotos = async (fs: FileList | null) => {
    if (!fs?.length) return; setError("");
    const room = MAX_PHOTOS - photos.length;
    if (room <= 0) return setError(`You can add up to ${MAX_PHOTOS} photos.`);
    try { const next = await Promise.all([...fs].slice(0, room).map((f) => fileToDataUrl(f))); onPhotos([...photos, ...next]); if (fs.length > room) setError(`Only the first ${room} photo(s) were added — the limit is ${MAX_PHOTOS}.`); }
    catch (e) { setError((e as Error).message); }
  };
  const tile = "relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-border bg-muted";
  const rm = "absolute right-1 top-1 rounded-full bg-background/90 p-1 text-emerald-deep shadow-sm";
  const add = "flex h-24 w-24 shrink-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed border-input text-xs font-semibold text-muted-foreground transition hover:border-primary hover:text-primary focus-within:border-primary";
  return (
    <div className="sm:col-span-2 grid gap-6 sm:grid-cols-[auto_1fr]">
      <div>
        <p className="text-sm font-semibold text-emerald-deep">Logo <span className="font-normal text-muted-foreground">(optional)</span></p>
        <div className="mt-2">
          {logo ? <div className={tile}><img src={logo} alt="Your logo" className="h-full w-full object-cover" /><button type="button" aria-label="Remove logo" onClick={() => onLogo("")} className={rm}><X className="h-3.5 w-3.5" /></button></div>
            : <label className={add}><ImagePlus className="h-5 w-5" />Add logo<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" className="sr-only" aria-label="Upload logo" onChange={(e) => { void pickLogo(e.target.files?.[0]); e.target.value = ""; }} /></label>}
        </div>
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-emerald-deep">Photos <span className="font-normal text-muted-foreground">(optional, up to {MAX_PHOTOS})</span></p>
        <div className="mt-2 flex flex-wrap gap-3">
          {photos.map((p, i) => <div key={i} className={tile}><img src={p} alt={`Photo ${i + 1}`} className="h-full w-full object-cover" /><button type="button" aria-label={`Remove photo ${i + 1}`} onClick={() => onPhotos(photos.filter((_, j) => j !== i))} className={rm}><X className="h-3.5 w-3.5" /></button></div>)}
          {photos.length < MAX_PHOTOS && <label className={add}><ImagePlus className="h-5 w-5" />Add photos<input type="file" multiple accept="image/png,image/jpeg,image/webp,image/gif" className="sr-only" aria-label="Upload photos" onChange={(e) => { void pickPhotos(e.target.files); e.target.value = ""; }} /></label>}
        </div>
      </div>
      {error && <p role="alert" className="sm:col-span-2 text-sm text-destructive">{error}</p>}
    </div>
  );
}
