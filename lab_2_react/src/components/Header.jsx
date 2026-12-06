function Header({ theme, onToggleTheme }) {
    return (
        <header className="bg-emerald-800 text-emerald-50 text-center py-12 px-6 shadow-lg dark:bg-emerald-950">
            <h1 className="font-serif text-5xl font-bold tracking-wide mb-3">Пркопик Віктор</h1>
            <p className="text-sm uppercase tracking-widest text-emerald-200">Студент, НУЛП, група КБ-308</p>
            <button
                type="button"
                onClick={onToggleTheme}
                className="mt-6 rounded-full border border-emerald-300 px-5 py-2 text-sm
                           transition hover:bg-emerald-600"
            >
                {theme === 'light' ? 'Нічна тема' : 'Денна тема'}
            </button>
        </header>
    );
}

export default Header;
