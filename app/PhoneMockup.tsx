// PhoneMockup.tsx
export function PhoneMockup({
  src,
  alt = "app screen",
  cover = true,
}: { src: string; alt?: string; cover?: boolean }) {
  return (
    <div className="relative mx-auto w-[220px] aspect-[9/19.5]">
      {/* 베젤(외곽) */}
      <div className="absolute inset-0 rounded-[32px] bg-black/90 shadow-xl ring-1 ring-black/40" />

      {/* 화면 영역 */}
      <div className="absolute inset-[10px] rounded-[24px] bg-black overflow-hidden">
        <img
          src={src}
          alt={alt}
          className={
            "h-full w-full " +
            (cover ? "object-cover" : "object-contain bg-black") +
            " rounded-[20px]"
          }
        />
      </div>

      {/* 노치 */}
      <div className="absolute top-[10px] left-1/2 -translate-x-1/2 h-6 w-28 rounded-b-2xl bg-black" />

      {/* 사이드 버튼(장식) */}
      <div className="absolute right-0 top-24 h-10 w-0.5 bg-black/60 rounded" />
      <div className="absolute left-0 top-20 h-8 w-0.5 bg-black/60 rounded" />
      <div className="absolute left-0 top-32 h-12 w-0.5 bg-black/60 rounded" />
    </div>
  );
}
