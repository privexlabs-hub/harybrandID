import { MOOD_WORDS, PHOTO_DO, PHOTO_NO } from "@/data/hub/content";
import { MoodBoard } from "../MoodBoard";
import { K } from "../ui";

export function MoodView() {
  return (
    <section className="flex flex-col gap-8">
      <MoodBoard />
      <div className="flex flex-wrap gap-2">
        {MOOD_WORDS.map((w) => <span key={w} className="bg-charcoal px-3.5 py-2 text-[15px] text-ivory">{w}</span>)}
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-10">
        <div className="flex flex-col gap-2.5">
          <span className="text-[20px] font-medium">Photography: look for</span>
          <div className={K.rowList}>{PHOTO_DO.map((l) => <span key={l} className="border-b border-stone py-[11px] text-[15px]">{l}</span>)}</div>
        </div>
        <div className="flex flex-col gap-2.5">
          <span className="text-[20px] font-medium">Photography: avoid</span>
          <div className={K.rowList}>{PHOTO_NO.map((l) => <span key={l} className="border-b border-stone py-[11px] text-[15px] text-ash">{l}</span>)}</div>
        </div>
      </div>
    </section>
  );
}
