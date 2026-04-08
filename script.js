const items = document.querySelectorAll('.gallery-item');

        items.forEach(item => {
            item.addEventListener('mouseenter', () => {
                items.forEach(i => i.classList.remove('active'));
                item.classList.add('active');
            });

            item.addEventListener('mousemove', (e) => {
                if (!item.classList.contains('active')) return;

                const img = item.querySelector('img');
                const { left, top, width, height } = item.getBoundingClientRect();
                
                const x = (e.clientX - left) / width - 0.5;
                const y = (e.clientY - top) / height - 0.5;

                img.style.transform = `scale(1.2) translate(${x * 30}px, ${y * 30}px)`;
            });

            item.addEventListener('mouseleave', () => {
                const img = item.querySelector('img');
                img.style.transform = `scale(1) translate(0, 0)`;
            });
        });

        window.addEventListener('keydown', (e) => {
            let activeIndex = Array.from(items).indexOf(document.querySelector('.active'));
            if (e.key === 'ArrowRight' && activeIndex < items.length - 1) {
                items[activeIndex + 1].dispatchEvent(new Event('mouseenter'));
            } else if (e.key === 'ArrowLeft' && activeIndex > 0) {
                items[activeIndex - 1].dispatchEvent(new Event('mouseenter'));
            }
        });