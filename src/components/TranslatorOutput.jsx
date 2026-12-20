export default function TranslatorOutput({ value = "", isAurebesh = false }) {
    return (
        <textarea
            value={value}
            placeholder="Translation appears here..."
            readOnly
            tabIndex={-1}
            className={`textarea textarea-lg w-full h-72 text-4xl p-4 resize-none pointer-events-none select-none ${
                isAurebesh ? "font-[Aurebesh]" : ""
            }`}
        />
    );
}