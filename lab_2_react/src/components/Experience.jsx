function Experience() {
    return (
        <section className="bg-white rounded-2xl border-2 border-stone-200 p-6 shadow-md
                            transition duration-200 hover:border-emerald-500 hover:scale-105
                            dark:bg-slate-800 dark:border-slate-700">
            <h2 className="font-serif text-2xl font-semibold text-emerald-800 mb-3 dark:text-emerald-300">Досвід</h2>
            <ul className="list-disc pl-5 space-y-2 marker:text-emerald-600">
                <li className="hover:text-emerald-500">догляд за котиками</li>
                <li className="hover:text-emerald-500">догляд за собачками </li>
            </ul>
        </section>
    );
}

export default Experience;
