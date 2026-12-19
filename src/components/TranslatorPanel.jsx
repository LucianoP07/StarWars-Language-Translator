import LanguageSelector from "./LanguageSelector";
import TranslatorInput from "./TranslatorInput";
import TranslatorOutput from "./TranslatorOutput"

export default function TranslatorPanel() {
    return (
        <main className="flex justify-center px-6 py-10">
            <div className="card bg-base-200 shadow-md w-full max-w-7xl p-5 gap-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="hidden md:block" />
                    <div>
                        <LanguageSelector />
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <TranslatorInput />
                    <TranslatorOutput />
                </div>
            </div>
        </main>
    );
}