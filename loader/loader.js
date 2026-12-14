const BASE =
    'https://the-catalyst-vahs.github.io/catalyst-theme/';

const VERSION = '__ASSET_VERSION__'

const components = [
    {
        selector: '.catalyst-print-edition',
        script: 'components/print-edition/print-edition.js',
        style: 'components/print-edition/print-edition.css'
    }
]

function getAssetUrl(path) {
    const url = new URL(path, BASE);
    url.searchParams.set('v', VERSION);
    return url.href;
}

async function loadComponent(component) {
    if (!document.querySelector(component.selector)) return;

    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = getAssetUrl(component.style);
    document.head.append(stylesheet);

    const script = document.createElement('script');
    script.src = getAssetUrl(component.script);
    script.async = true;

    document.head.appendChild(script);
}

components.forEach(loadComponent)