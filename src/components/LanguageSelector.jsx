export default function LanguageSelector() {
    const LANGUAGES = [
    { value: "basic", label: "Galactic Basic (English)" },
    { value: "aurebesh", label: "Aurebesh" },
    { value: "ur-kittat", label: "Ur-Kittât" },
    { value: "huttese", label: "Huttese" },
    { value: "mandoa", label: "Mando'a" },
];
    return (
        <fieldset className="fieldset p-0 m-0">
            <legend className="fieldset-legend p-1 pb-1">Pick a Language to translate</legend>
            <select defaultValue="" className="select w-full max-w-xs">
                <option value="" disabled>Pick a Language</option>
                {LANGUAGES.map((lang) => (
                    <option key={lang.value} value={lang.value}>
                        {lang.label}
                    </option>
                ))}
            </select>
        </fieldset>
    )
}