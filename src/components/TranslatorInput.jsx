export default function TranslatorInput({ value, onChange }) {
    return (
        <textarea
            value={value}
            onChange={onChange}
            placeholder="Enter Text"
            className="textarea textarea-lg w-full h-72 text-4xl p-4 resize-none block"
        />
    );
}