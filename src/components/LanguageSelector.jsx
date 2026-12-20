import { LANGUAGES } from "../data/translatorData";

export default function LanguageSelector({ value, onChange }) {
    return (
        <fieldset className="fieldset p-0 m-0">
            <legend className="fieldset-legend p-1 pb-1">Pick a Language to translate</legend>
            <select
                value={value}
                onChange={onChange}
                className="select w-full max-w-xs"
            >
                <option value="" disabled>Pick a Language</option>
                {LANGUAGES.map((lang) => (
                    <option key={lang.value} value={lang.value}>
                        {lang.label}
                    </option>
                ))}
            </select>
        </fieldset>
    );
}