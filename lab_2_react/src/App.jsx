import { useEffect, useState } from 'react';
import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import ContactForm from './components/ContactForm';

function App() {
    const [theme, setTheme] = useState('light');

    useEffect(() => {
        const hours = new Date().getHours();
        setTheme(hours >= 7 && hours < 21 ? 'light' : 'dark');
    }, []);

    function toggleTheme() {
        setTheme(theme === 'light' ? 'dark' : 'light');
    }

    return (
        <div className={theme}>
            <div className="min-h-screen flex flex-col bg-stone-100 text-slate-800
                            dark:bg-slate-950 dark:text-slate-200">
                <Header theme={theme} onToggleTheme={toggleTheme} />
                <main className="grow w-full max-w-3xl mx-auto grid content-start gap-6 p-6 md:grid-cols-2">
                    <About />
                    <Experience />
                    <Education />
                    <Reviews />
                </main>
                <Footer />
                <ContactForm />
            </div>
        </div>
    );
}

export default App;
