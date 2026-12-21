import { useState } from "react";
import LanguageSelector from "./LanguageSelector";
import TranslatorInput from "./TranslatorInput";
import TranslatorOutput from "./TranslatorOutput";
import Lightsaber from "./Lightsaber";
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

    const themeStyles = {
        "": "border-base-300",
        basic: "border-orange-400/35 shadow-[0_0_20px_rgba(251,146,60,0.10)]",
        aurebesh: "border-sky-400/40 shadow-[0_0_24px_rgba(56,189,248,0.12)]",
        mandoa: "border-slate-200/40 shadow-[0_0_22px_rgba(226,232,240,0.12)]",
        huttese: "border-emerald-500/35 shadow-[0_0_20px_rgba(16,185,129,0.10)]",
    };

    function handleLanguageChange(e) {
        const nextLang = e.target.value;
        const nextPhrase = pickRandomPhrase(PHRASES[nextLang], samplePhrase);

        setLanguage(nextLang);
        setSamplePhrase(nextPhrase);
    }

    const translatedText = translateText(inputText, language);

    return (
        <main className="flex-1 flex flex-col px-3 sm:px-5 py-3">
            <div className={`card bg-base-200 w-full max-w-[1400px] mx-auto flex-1 p-7 sm:p-8 gap-4 border transition-all duration-300 ${
                    themeStyles[language] || themeStyles[""]
                }`}>
                <Lightsaber language={language} />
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 min-h-[340px]">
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


