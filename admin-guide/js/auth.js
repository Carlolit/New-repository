// Telegram Auth Configuration
const AUTH_KEY = 'admin_auth';
const BOT_USERNAME = 'YOUR_BOT_USERNAME'; // Замени на username своего бота
const ALLOWED_ADMINS = [
    // Добавь сюда Telegram ID админов, которым разрешён доступ
    // Например: 123456789, 987654321
];

function checkAuth() {
    const auth = localStorage.getItem(AUTH_KEY);
    if (auth) {
        const user = JSON.parse(auth);
        if (isAdmin(user.id)) {
            showMainApp(user);
            return true;
        } else {
            localStorage.removeItem(AUTH_KEY);
            showError('У вас нет прав доступа');
        }
    }
    return false;
}

function isAdmin(userId) {
    // Если список пустой, разрешаем всем (для тестирования)
    if (ALLOWED_ADMINS.length === 0) return true;
    return ALLOWED_ADMINS.includes(userId);
}

function showMainApp(user) {
    document.getElementById('auth-screen').classList.add('hidden');
    document.getElementById('main-app').classList.remove('hidden');
    document.getElementById('user-name').textContent = user.first_name || user.username || 'Админ';
}

function showAuthScreen() {
    document.getElementById('auth-screen').classList.remove('hidden');
    document.getElementById('main-app').classList.add('hidden');
}

function showError(message) {
    alert(message);
}

// Telegram Login Widget Callback
window.onTelegramAuth = function(user) {
    if (!isAdmin(user.id)) {
        showError('У вас нет прав доступа к этой методичке');
        return;
    }
    
    localStorage.setItem(AUTH_KEY, JSON.stringify(user));
    showMainApp(user);
};

// Manual Login (для локального тестирования)
document.addEventListener('DOMContentLoaded', () => {
    const manualLoginBtn = document.getElementById('manual-login-btn');
    if (manualLoginBtn) {
        manualLoginBtn.addEventListener('click', () => {
            const userId = parseInt(document.getElementById('tg-id-input').value);
            const userName = document.getElementById('tg-name-input').value;
            
            if (!userId || !userName) {
                showError('Заполните все поля');
                return;
            }
            
            if (!isAdmin(userId)) {
                showError('Ваш ID не в списке админов');
                return;
            }
            
            const user = {
                id: userId,
                first_name: userName,
                auth_date: Date.now()
            };
            
            localStorage.setItem(AUTH_KEY, JSON.stringify(user));
            showMainApp(user);
        });
    }
    
    // Logout
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem(AUTH_KEY);
            showAuthScreen();
        });
    }
    
    // Initialize Telegram Widget
    initTelegramWidget();
});

function initTelegramWidget() {
    // Создаём Telegram Login Widget
    const container = document.getElementById('telegram-login-widget');
    if (container && BOT_USERNAME !== 'YOUR_BOT_USERNAME') {
        const script = document.createElement('script');
        script.src = 'https://telegram.org/js/telegram-widget.js?22';
        script.setAttribute('data-telegram-login', BOT_USERNAME);
        script.setAttribute('data-size', 'large');
        script.setAttribute('data-onauth', 'onTelegramAuth(user)');
        script.setAttribute('data-request-access', 'write');
        script.async = true;
        container.appendChild(script);
    }
}

// Check auth on load
if (!checkAuth()) {
    showAuthScreen();
}
