import { useEffect, useState } from 'react';

const VARIANT = 25;

function Reviews() {
    const [comments, setComments] = useState([]);
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`)
            .then((response) => response.json())
            .then((data) => setComments(data))
            .catch(() => setHasError(true));
    }, []);

    return (
        <section className="md:col-span-2 bg-white rounded-2xl border-2 border-stone-200 p-6 shadow-md
                            dark:bg-slate-800 dark:border-slate-700">
            <h2 className="font-serif text-2xl font-semibold text-emerald-800 mb-3 dark:text-emerald-300">
                Відгуки роботодавців
            </h2>
            {hasError && <p className="text-red-600">Не вдалося завантажити відгуки.</p>}
            <div className="grid gap-4">
                {comments.map((comment) => (
                    <article
                        key={comment.id}
                        className="rounded-xl border-l-4 border-emerald-600 bg-stone-50 p-4 dark:bg-slate-900"
                    >
                        <h3 className="font-semibold">{comment.name}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{comment.email}</p>
                        <p className="mt-2 leading-relaxed">{comment.body}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Reviews;
