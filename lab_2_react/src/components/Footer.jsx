import { useEffect, useState } from 'react';

function Footer() {
    const [systemInfo, setSystemInfo] = useState({});

    useEffect(() => {
        localStorage.setItem('userAgent', navigator.userAgent);
        localStorage.setItem('platform', navigator.platform);

        setSystemInfo({
            userAgent: localStorage.getItem('userAgent'),
            platform: localStorage.getItem('platform'),
        });
    }, []);

    return (
        <footer className="bg-slate-900 text-slate-300 text-center tracking-wide py-6 px-4">
            <p>
                Контакти:{' '}
                <a
                    href="https://t.me/Tw1nkl3330"
                    className="font-semibold text-emerald-400 underline-offset-4 hover:text-emerald-300 hover:underline"
                >
                    tg
                </a>
            </p>
            <div className="mt-4 max-w-3xl mx-auto text-left text-xs text-slate-400 break-all">
                {Object.entries(systemInfo).map(([key, value]) => (
                    <p key={key}>
                        {key}: {value}
                    </p>
                ))}
            </div>
        </footer>
    );
}

export default Footer;
