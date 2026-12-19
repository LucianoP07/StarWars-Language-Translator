export default function TranslatorInput() {
    return (
        <div className="flex justify-center w-full p-6">
            <textarea
                placeholder="Enter Text"
                className="textarea textarea-lg w-full max-w-xl h-72 text-4xl p-4 resize-none"
            />
        </div>
    );
}