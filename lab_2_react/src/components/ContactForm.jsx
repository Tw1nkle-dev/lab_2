import { useEffect, useState } from 'react';

const FORM_ENDPOINT = 'https://formspree.io/f/moewaynr';
const MODAL_DELAY = 60000;

const fieldClass = 'w-full rounded-lg border border-stone-300 p-2 dark:border-slate-600 dark:bg-slate-900';

function ContactForm() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsOpen(true), MODAL_DELAY);

        return () => clearTimeout(timer);
    }, []);

    return (
        <>
            {isOpen && (
                <div className="fixed inset-0 flex items-center justify-center bg-slate-900/60 p-4">
                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-800">
                        <h2 className="font-serif text-2xl font-semibold text-emerald-800 mb-4 dark:text-emerald-300">
                            Зворотний зв'язок
                        </h2>
                        <form action={FORM_ENDPOINT} method="POST" className="grid gap-3">
                            <input type="text" name="name" placeholder="Ім'я" required className={fieldClass} />
                            <input type="email" name="email" placeholder="Email" required className={fieldClass} />
                            <input type="tel" name="phone" placeholder="Номер телефону" className={fieldClass} />
                            <textarea name="message" placeholder="Повідомлення" rows="4" className={fieldClass} />
                            <div className="flex gap-3">
                                <button
                                    type="submit"
                                    className="grow rounded-lg bg-emerald-700 p-2 font-semibold text-white
                                               hover:bg-emerald-600"
                                >
                                    Надіслати
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsOpen(false)}
                                    className="rounded-lg border border-stone-300 px-4 hover:bg-stone-100
                                               dark:border-slate-600 dark:hover:bg-slate-700"
                                >
                                    Закрити
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}

export default ContactForm;
