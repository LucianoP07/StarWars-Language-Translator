import { useState } from "react";
import LanguageSelector from "./LanguageSelector";
import TranslatorInput from "./TranslatorInput";
import TranslatorOutput from "./TranslatorOutput";
import { PHRASES, translateText } from "../data/translatorData";

function pickRandomPhrase(phrases, previousPhrase) {
    if (!phrases || phrases.length === 0) return "";
    if (phrases.length === 1) return phrases[0];

    const candidates = phrases.filter((p) => p !== previousPhrase);
    return candidates[Math.floor(Math.random() * candidates.length)];
}

export default function TranslatorPanel() {
    const [language, setLanguage] = useState("");
    const [samplePhrase, setSamplePhrase] = useState("");
    const [inputText, setInputText] = useState("");

    function handleLanguageChange(e) {
        const nextLang = e.target.value;
        const nextPhrase = pickRandomPhrase(PHRASES[nextLang], samplePhrase);

        setLanguage(nextLang);
        setSamplePhrase(nextPhrase);
    }

    const translatedText = translateText(inputText, language);

    return (
        <main className="flex-1 flex items-center justify-center px-7 pb-16 pt-6">
            <div className="card bg-base-200 shadow-md w-full max-w-7xl p-6 gap-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                    <div className="flex items-center pb-1 min-h-10">
                        {samplePhrase ? (
                            <p className="text-sm italic opacity-80">
                                Try: &ldquo;{samplePhrase}&rdquo;
                            </p>
                        ) : (
                            <span className="text-sm opacity-50">
                                Pick a language to see a sample phrase
                            </span>
                        )}
                    </div>
                    <div>
                        <LanguageSelector
                            value={language}
                            onChange={handleLanguageChange}
                        />
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <TranslatorInput
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                    />
                    <TranslatorOutput
                        value={translatedText}
                        isAurebesh={language === "aurebesh"}
                    />
                </div>
            </div>
        </main>
    );
}