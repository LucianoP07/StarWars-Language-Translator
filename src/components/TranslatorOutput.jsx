export default function TranslatorOutput() {
    return (
        <textarea
            placeholder="Translation appears here..."
            readOnly
            className="textarea textarea-lg w-full h-72 text-2xl p-4 resize-none pointer-events-none select-none"
            tabIndex={-1}
        />
    );
}