export default function Footer() {
    return (
        <footer className="footer sm:footer-horizontal footer-center bg-base-300 text-base-content/70 p-4 text-xs mt-auto">
            <aside className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
                <span>Fan-made Star Wars translator &mdash; not affiliated with Lucasfilm or Disney.</span>
                <span>&bull;</span>
                <a
                    href="https://github.com/LucianoP07/StarWars-Language-Translator"
                    target="_blank"
                    rel="noreferrer"
                    className="link link-hover"
                >
                    View on GitHub
                </a>
                <span>&bull;</span>
                <span className="italic">May the Force be with you</span>
            </aside>
        </footer>
    );
}