(() => {
    const storageKey = "krazy-tempo-manual-platform";

    function detectPlatform() {
        const ua = navigator.userAgent;

        if (/Android/i.test(ua)) {
            return "android";
        }

        if (
            /iPhone|iPad|iPod/i.test(ua) ||
            (navigator.platform === "MacIntel" &&
             navigator.maxTouchPoints > 1)
        ) {
            return "ios";
        }

        return "android";
    }

    let platform = detectPlatform();

    try {
        const saved = sessionStorage.getItem(storageKey);

        if (saved === "android" || saved === "ios") {
            platform = saved;
        }
    } catch {
        // Storage unavailable. Use device detection.
    }

    function selectPlatform(selected, remember = false) {
        platform = selected;

        document.querySelectorAll(
            ".platform-screen[data-platform]"
        ).forEach(screen => {
            screen.hidden =
                screen.dataset.platform !== platform;
        });

        document.querySelectorAll(
            ".platform-switch button[data-platform]"
        ).forEach(button => {
            button.setAttribute(
                "aria-pressed",
                String(button.dataset.platform === platform)
            );
        });

        if (remember) {
            try {
                sessionStorage.setItem(storageKey, platform);
            } catch {
                // Switching still works without storage.
            }
        }
    }

    document.querySelectorAll(
        ".platform-switch button[data-platform]"
    ).forEach(button => {
        button.addEventListener("click", () => {
            selectPlatform(button.dataset.platform, true);
        });
    });

    document.querySelectorAll(
        ".platform-switch"
    ).forEach(selector => {
        selector.hidden = false;
    });

    selectPlatform(platform);
})();
