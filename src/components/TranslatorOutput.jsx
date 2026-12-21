import { useState } from "react";

export default function TranslatorOutput({ value = "", isAurebesh = false }) {
    const [copied, setCopied] = useState(false)

    async function handleCopy() {
        if (!value) return
        try {
            await navigator.clipboard.writeText(value)
            setCopied(true);
            setTimeout(() => setCopied(false), 1500)
        } catch (err) {
            console.error("Failed to copy text:", err)
        }
    }


    return (
        <div className="h-full flex flex-col gap-2">
            <label className="text-xs font-mono uppercase tracking-widest opacity-60">
                Translation
            </label>

            <div className="relative flex-1 w-full min-h-[260px] rounded-box border border-base-300 bg-base-100/80 flex flex-col overflow-hidden">
                <div
                    className={`flex-1 w-full p-5 pb-12 overflow-y-auto whitespace-pre-wrap break-words ${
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

                {value && (
                    <button
                        type="button"
                        onClick={handleCopy}
                        aria-label="Copy translation"
                        className={`btn btn-xs font-mono absolute bottom-3 right-3 transition-all ${
                            copied
                                ? "btn-success text-success-content"
                                : "btn-ghost bg-base-200/90 hover:bg-base-300 opacity-80 hover:opacity-100"
                        }`}
                    >
                        {copied ? "Copied!" : "Copy"}
                    </button>
                )}
            </div>
        </div>
    )
}