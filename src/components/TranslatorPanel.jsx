import LanguageSelector from "./LanguageSelector";
import TranslatorInput from "./TranslatorInput";

export default function TranslatorPanel() {
    return (
        <main className="flex justify-center px-6 py-10">
            <div className="card bg-base-200 shadow-md w-full max-w-7xl p-6 gap-2">
                <div>
                    <LanguageSelector />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <TranslatorInput />
                    <TranslatorInput />
                </div>
            </div>
        </main>
    );
}