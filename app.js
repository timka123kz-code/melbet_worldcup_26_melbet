document.addEventListener(\'DOMContentLoaded\', () => {
    const installButton = document.getElementById(\'installButton\');
    let deferredPrompt;

    // Ваша реферальная ссылка
    const referralLink = \'https://refpa3665.com/L?tag=d_5379963m_2170c_reg&site=5379963&ad=2170\';

    window.addEventListener(\'beforeinstallprompt\', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        installButton.style.display = \'block\'; // Показываем кнопку установки
    });

    installButton.addEventListener(\'click\', async () => {
        if (deferredPrompt) {
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            console.log(`User response to the install prompt: ${outcome}`);
            deferredPrompt = null;
            installButton.style.display = \'none\'; // Скрываем кнопку после запроса

            // Логика редиректа после попытки установки
            window.location.href = referralLink;
        } else {
            // Если PWA уже установлено или браузер не поддерживает установку
            // Можно сразу перенаправить пользователя
            window.location.href = referralLink;
        }
    });

    // Дополнительная логика для перенаправления при запуске PWA с главного экрана
    // Это может быть реализовано через Service Worker или проверку display-mode
    if (window.matchMedia(\'(display-mode: standalone)\\' ).matches || navigator.standalone) {
        // Если PWA запущено в standalone режиме (с главного экрана)
        // Перенаправляем на реферальную ссылку
        window.location.href = referralLink;
    }
});
