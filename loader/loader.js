(() => {
    'use strict';

    if (window.catalystLoaderStarted) return;
    window.catalystLoaderStarted = true;

    const BASE =
        'https://the-catalyst-vahs.github.io/catalyst-theme/';

    const VERSION = '__ASSET_VERSION__'

    const components = [
        {
            selector: '.catalyst-print-edition',
            html: 'components/print-edition/print-edition.html',
            script: 'components/print-edition/print-edition.js',
            style: 'components/print-edition/print-edition.css'
        }
    ]

    function getAssetUrl(path) {
        const url = new URL(path, BASE);
        url.searchParams.set('v', VERSION);
        return url.href;
    }

    function loadStylesheet(path) {
        const stylesheet = document.createElement('link');
        stylesheet.rel = 'stylesheet';
        stylesheet.href = getAssetUrl(path);
        document.head.append(stylesheet);
    }

    function loadScript(path) {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = getAssetUrl(path);
            script.onload = () => resolve();
            script.onerror = () => {
                reject(new Error(`Could not load script: ${path}`));
            };

            document.head.append(script);
        })
    }

    async function loadComponent(component) {
        const containers = document.querySelectorAll(component.selector);
        if (!containers.length) return;

        try{
            if (component.style) {
                loadStylesheet(component.style);
            }

            if (component.html) {
                const response = await fetch(getAssetUrl(component.html));

                if (!response.ok) {
                    throw new Error(
                        `Could not load template: ${component.html} (HTTP ${response.status})`
                    );
                }

                const html = await response.text();

                containers.forEach(container => {
                    container.innerHTML = html;
                });
            }

            if (component.script) {
                await loadScript(component.script);
            }
        } catch (error) {
            console.error(
                `Catalyst component failed: ${component.selector}`,
                error
            );
        }
    }

    function initialize() {
        components.forEach(loadComponent);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize, {
            once: true
        });
    } else {
        initialize();
    }
})();