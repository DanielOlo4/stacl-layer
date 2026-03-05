
        (function() {
            const creationCard = document.getElementById('card-creation');
            const hoverPanel = document.getElementById('hoverPanel');

            if (creationCard && hoverPanel) {
                creationCard.addEventListener('mouseenter', () => {
                    hoverPanel.classList.add('visible');
                });
                creationCard.addEventListener('mouseleave', () => {
                    hoverPanel.classList.remove('visible');
                });

                // optional: keep panel visible if user moves mouse onto the panel itself?
                // to make it more user-friendly, we can also listen to hoverPanel
                hoverPanel.addEventListener('mouseenter', () => {
                    hoverPanel.classList.add('visible');
                });
                hoverPanel.addEventListener('mouseleave', () => {
                    hoverPanel.classList.remove('visible');
                });
            }
        })();
    