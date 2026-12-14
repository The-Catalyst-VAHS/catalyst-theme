(() => {
    'use strict';

    function loadFlipbook() {
        const container = document.querySelector(
            '.catalyst-print-edition__flipbook'
        );

        if (!container) return;

        fetch('/wp-json/catalyst/v1/flipbook')
            .then(response => {
                if (!response.ok) {
                    throw new Error('HTTP error: ' + response.status);
                }

                return response.json();
            })
            .then(data => {
                if (!data.html) {
                    throw new Error('No flipbook HTML returned');
                }

                const parsed = new DOMParser().parseFromString(
                    data.html,
                    'text/html'
                );

                const scripts = Array.from(parsed.querySelectorAll('script'));

                // The scripts for the flipbook will not automatically run when we insert this on the page
                // so we need to append them later which allows them to be executed
                scripts.forEach(script => script.remove());

                container.innerHTML = parsed.body.innerHTML;

                scripts.forEach(oldScript => {
                    const newScript = document.createElement('script');

                    Array.from(oldScript.attributes).forEach(attribute => {
                        newScript.setAttribute(attribute.name, attribute.value);
                    });

                    newScript.textContent = oldScript.textContent;

                    document.body.appendChild(newScript);
                    newScript.remove();
                });
            })
            .catch(error => {
                console.error('Catalyst flipbook loading failed:', error);

                container.textContent =
                    'The print edition could not be loaded.';
            });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', loadFlipbook, {
            once: true
        });
    } else {
        loadFlipbook();
    }
})();