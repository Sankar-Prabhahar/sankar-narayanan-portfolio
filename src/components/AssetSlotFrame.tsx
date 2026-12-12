import Image from "next/image";
import { AssetSlot } from "@/config/projects";

interface AssetSlotFrameProps {
  asset: AssetSlot;
  className?: string;
  /** Above-the-fold media only: preload + high fetch priority (Next 16 replaces `priority`). */
  priority?: boolean;
  sizes?: string;
}

export function AssetSlotFrame({
  asset,
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: AssetSlotFrameProps) {
  return (
    <figure className={`flex flex-col ${className}`}>
      <div
        className="relative w-full overflow-hidden border border-[#171A18]/18 bg-instrument-grid"
        style={{ aspectRatio: asset.aspectRatio }}
      >
        {asset.isAvailable ? (
          <Image
            src={asset.expectedPath}
            alt={asset.alt}
            fill
            preload={priority}
            fetchPriority={priority ? "high" : "auto"}
            loading={priority ? "eager" : "lazy"}
            quality={75}
            sizes={sizes}
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between p-4 sm:p-5">
            <div className="flex items-start justify-between gap-2">
              <span className="border border-[#171A18]/20 bg-[#F2F1EB]/90 px-2 py-1 font-mono text-[10px] font-medium tracking-[0.08em] text-[#171A18]">
                {asset.label}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#777A73]">
                {asset.kind}
              </span>
            </div>

            <div className="my-auto py-4">
              <div className="mx-auto max-w-[34ch] border border-dashed border-[#171A18]/25 bg-[#F2F1EB]/85 p-3.5 text-center">
                <p className="font-mono text-[11px] font-medium text-[#171A18]">
                  Awaiting owner-supplied asset
                </p>
                <p className="mt-1 break-all font-mono text-[10px] text-[#3155D9]">
                  public{asset.expectedPath}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between font-mono text-[10px] text-[#777A73]">
              <span>RATIO {asset.aspectRatio}</span>
              <span>NO SYNTHETIC MEDIA</span>
            </div>
          </div>
        )}
      </div>
      <figcaption className="mt-2.5 text-[12px] leading-relaxed text-[#777A73]">
        {asset.caption}
      </figcaption>
    </figure>
  );
}
