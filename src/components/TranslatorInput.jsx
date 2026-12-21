export default function TranslatorInput({ value, onChange }) {
    return (
        <div className="h-full flex flex-col gap-2">
            <label className="text-xs font-mono uppercase tracking-widest opacity-60">
                Input
            </label>
            <textarea
                value={value}
                onChange={onChange}
                placeholder="Type something to translate..."
                className="textarea textarea-bordered flex-1 w-full min-h-[260px] resize-none text-base sm:text-lg leading-relaxed p-4 bg-base-100/80"
            />
        </div>
    );
}