export default function TranslatorOutput({ value = "", isAurebesh = false }) {
    return (
        <div className="h-full flex flex-col gap-2">
            <label className="text-xs font-mono uppercase tracking-widest opacity-60">
                Translation
            </label>
            <div
                className={`flex-1 w-full min-h-[260px] rounded-box border border-base-300 bg-base-100/80 p-5 overflow-y-auto whitespace-pre-wrap break-words ${
                    isAurebesh
                        ? "font-aurebesh text-2xl sm:text-3xl leading-loose tracking-wider"
                        : "text-lg sm:text-xl leading-relaxed"
                }`}
            >
                {value || (
                    <span className="opacity-40 text-base font-sans">
                        Translation will appear here...
                    </span>
                )}
            </div>
        </div>
    );
}