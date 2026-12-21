import Header from './components/Header'
import './App.css'
import TranslatorPanel from './components/TranslatorPanel'
import Footer from './components/Footer'

function App() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <TranslatorPanel />
            <Footer />
        </div>
    );
}

export default App
