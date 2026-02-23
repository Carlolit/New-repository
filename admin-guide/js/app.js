// Content data
const content = {
    navigator: {
        title: 'Навигатор',
        html: `
            <h2>Навигатор по методичке</h2>
            <p>Добро пожаловать в методичку для администраторов проекта!</p>
            
            <h3>Разделы методички:</h3>
            <ul>
                <li><strong>РП термины</strong> - словарь основных терминов ролевой игры</li>
                <li><strong>Правила проекта</strong> - основные правила и регламенты</li>
            </ul>
            
            <h3>Как пользоваться:</h3>
            <ul>
                <li>Используйте меню слева для навигации между разделами</li>
                <li>Поиск вверху страницы поможет быстро найти нужную информацию</li>
                <li>Все изменения сохраняются автоматически</li>
            </ul>
        `
    },
    'rp-terms': {
        title: 'РП термины',
        html: `
            <h2>РП термины</h2>
            <p>Основные термины, используемые в ролевой игре.</p>
            
            <h3>Основные термины:</h3>
            <ul>
                <li><strong>РП (Roleplay)</strong> - ролевая игра, отыгрыш персонажа</li>
                <li><strong>IC (In Character)</strong> - действия от лица персонажа</li>
                <li><strong>OOC (Out Of Character)</strong> - действия вне персонажа</li>
                <li><strong>Мета-гейминг</strong> - использование внеигровой информации в игре</li>
                <li><strong>Пауэр-гейминг</strong> - игра за других персонажей без их согласия</li>
                <li><strong>Бункер</strong> - безопасная зона</li>
                <li><strong>Отыгрыш</strong> - процесс игры за персонажа</li>
            </ul>
            
            <h3>Административные термины:</h3>
            <ul>
                <li><strong>Варн</strong> - предупреждение игроку</li>
                <li><strong>Бан</strong> - блокировка доступа</li>
                <li><strong>Кик</strong> - исключение с сервера</li>
                <li><strong>Мут</strong> - запрет на общение</li>
                <li><strong>Репорт</strong> - жалоба на игрока</li>
            </ul>
        `
    },
    rules: {
        title: 'Правила проекта',
        html: `
            <h2>Правила проекта</h2>
            <p>Основные правила и регламенты для администраторов.</p>
            
            <h3>Общие правила:</h3>
            <ul>
                <li>Соблюдайте уважение к игрокам</li>
                <li>Будьте объективны при рассмотрении жалоб</li>
                <li>Не злоупотребляйте административными полномочиями</li>
                <li>Ведите логи всех административных действий</li>
            </ul>
            
            <h3>Система наказаний:</h3>
            <ul>
                <li><strong>1-е нарушение:</strong> устное предупреждение</li>
                <li><strong>2-е нарушение:</strong> варн (предупреждение)</li>
                <li><strong>3-е нарушение:</strong> кик с сервера</li>
                <li><strong>4-е нарушение:</strong> временный бан (1-7 дней)</li>
                <li><strong>5-е нарушение:</strong> постоянный бан</li>
            </ul>
            
            <h3>Обязанности администратора:</h3>
            <ul>
                <li>Мониторинг чата и игрового процесса</li>
                <li>Рассмотрение жалоб игроков</li>
                <li>Помощь новым игрокам</li>
                <li>Проведение ивентов</li>
                <li>Поддержание порядка на сервере</li>
            </ul>
            
            <h3>Запрещено администраторам:</h3>
            <ul>
                <li>Использовать админ-панель в личных целях</li>
                <li>Разглашать личную информацию игроков</li>
                <li>Принимать решения в состоянии конфликта интересов</li>
                <li>Игнорировать жалобы игроков</li>
            </ul>
        `
    }
};

// Navigation
function initNavigation() {
    const navLinks = document.querySelectorAll('#nav-menu a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Load content
            const section = link.dataset.section;
            loadSection(section);
        });
    });
    
    // Load default section
    loadSection('navigator');
    navLinks[0].classList.add('active');
}

function loadSection(section) {
    if (content[section]) {
        displayContent(content[section]);
    }
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    if (checkAuth()) {
        initNavigation();
        initSearch();
    }
});
