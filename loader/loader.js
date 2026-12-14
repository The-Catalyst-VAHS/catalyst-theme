const BASE =
    'https://the-catalyst-vahs.github.io/catalyst-theme/';

const compoments = [
    {
        selector: '.catalyst-print-edition',
        script: 'components/print-edition/print-edition.js',
        style: 'compenents/print-edition/print-edition.css'
    }
]

async function loadComponent(component) {
    if (!document.querySelector(component.selector)) return;

    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = BASE + component.style;
    document.head.append(stylesheet);

    const script = document.createElement('script');
    script.src = BASE + component.script;
    script.async = true;

    document.head.appendChild(script);
}

compoments.forEach(loadComponent)