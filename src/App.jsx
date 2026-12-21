import Header from './components/Header'
import './App.css'
import TranslatorPanel from './components/TranslatorPanel'
import Footer from './components/Footer'

function App() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <TranslatorPanel />
            </main>
            <Footer />
        </div>
    );
}

export default App
