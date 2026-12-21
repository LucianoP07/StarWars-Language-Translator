const saberColors = {
    "": {
        blade: "bg-transparent shadow-none",
        core: "",
        ignited: false,
    },
    basic: {
        blade: "shadow-[0_0_8px_#fb923c,0_0_18px_rgba(251,146,60,0.85)]",
        core: "bg-orange-100",
        ignited: true,
    },
    aurebesh: {
        blade: "shadow-[0_0_8px_#38bdf8,0_0_18px_rgba(56,189,248,0.85)]",
        core: "bg-sky-100",
        ignited: true,
    },
    mandoa: {
        blade: "shadow-[0_0_6px_rgba(255,255,255,0.9),0_0_18px_rgba(226,232,240,0.65)]",
        core: "bg-zinc-950 border border-zinc-300/70",
        ignited: true,
    },
    huttese: {
        blade: "shadow-[0_0_8px_#10b981,0_0_18px_rgba(16,185,129,0.85)]",
        core: "bg-emerald-100",
        ignited: true,
    },
};

export default function Lightsaber({ language }) {
    const normalized = (language || "").toLowerCase().replace(/[^a-z]/g, "");
    const saber = saberColors[normalized] || saberColors[""];

    return (
        <div className="flex items-center w-full mb-3 select-none" aria-hidden="true">
            {/* Minimal Hilt */}
            <div className="flex items-center shrink-0">
                <div className="w-3 h-3 rounded-l-sm bg-zinc-700 border border-zinc-500" />
                <div className="w-8 h-2.5 bg-zinc-400 border-y border-zinc-300 flex items-center justify-evenly">
                    <span className="w-0.5 h-full bg-zinc-800" />
                    <span className="w-0.5 h-full bg-zinc-800" />
                    <span className="w-0.5 h-full bg-zinc-800" />
                </div>
                <div className="w-2 h-3 bg-zinc-600 rounded-r-[2px] border border-zinc-400" />
            </div>

            {/* Glowing Blade Track */}
            <div className="flex-1 min-w-0 h-2 ml-0.5 flex items-center overflow-hidden">
                <div
                    className={`h-1.5 rounded-r-full transition-all duration-500 ease-out ${
                        saber.ignited ? "flex-1 opacity-100" : "w-0 flex-none opacity-0"
                    } ${saber.core} ${saber.blade}`}
                />
            </div>
        </div>
    );
}