const VARIANT = 25;
const MODAL_DELAY = 60 * 1000;

function saveSystemInfo() {
    localStorage.setItem('userAgent', navigator.userAgent);
    localStorage.setItem('platform', navigator.platform);
    localStorage.setItem('vendor', navigator.vendor);
    localStorage.setItem('language', navigator.language);
    localStorage.setItem('cookieEnabled', navigator.cookieEnabled);
    localStorage.setItem('cpuCores', navigator.hardwareConcurrency);
    localStorage.setItem('screen', `${screen.width}x${screen.height}`);
}

function showStorage() {
    const container = document.getElementById('storage-info');

    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        const row = document.createElement('p');
        row.textContent = `${key}: ${localStorage.getItem(key)}`;
        container.appendChild(row);
    }
}

async function loadComments() {
    const list = document.getElementById('comments-list');

    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`);
        const comments = await response.json();

        for (const comment of comments) {
            const item = document.createElement('article');
            item.className = 'comment';

            const name = document.createElement('h3');
            name.textContent = comment.name;

            const email = document.createElement('p');
            email.className = 'comment-email';
            email.textContent = comment.email;

            const body = document.createElement('p');
            body.textContent = comment.body;

            item.append(name, email, body);
            list.appendChild(item);
        }
    } catch (error) {
        list.textContent = 'Не вдалося завантажити відгуки.';
        console.error(error);
    }
}

function initModal() {
    const modal = document.getElementById('feedback-modal');
    const closeButton = document.getElementById('modal-close');

    setTimeout(function () {
        modal.classList.add('open');
    }, MODAL_DELAY);

    closeButton.addEventListener('click', function () {
        modal.classList.remove('open');
    });
}

function setTheme(theme) {
    const button = document.getElementById('theme-toggle');

    if (theme === 'dark') {
        document.body.classList.add('dark');
        button.textContent = 'Денна тема';
    } else {
        document.body.classList.remove('dark');
        button.textContent = 'Нічна тема';
    }
}

function initTheme() {
    const hours = new Date().getHours();
    const button = document.getElementById('theme-toggle');

    setTheme(hours >= 7 && hours < 21 ? 'light' : 'dark');

    button.addEventListener('click', function () {
        const isDark = document.body.classList.contains('dark');
        setTheme(isDark ? 'light' : 'dark');
    });
}

saveSystemInfo();
showStorage();
loadComments();
initModal();
initTheme();
