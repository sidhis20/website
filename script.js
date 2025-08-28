(function () {
    'use strict';

    /**
     * Render festival cards from window.FESTIVALS defined in config.js
     * Clicking a card opens the image in a new tab
     */
    function createFestivalCard(festival) {
        const card = document.createElement('article');
        card.className = 'card';
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', festival.title + ' - ' + festival.state);

        const media = document.createElement('div');
        media.className = 'card-media';

        // Add festival image
        if (festival.imageUrl) {
            const img = document.createElement('img');
            img.src = festival.imageUrl;
            img.alt = festival.title;
            img.loading = 'lazy';
            media.appendChild(img);
        }

        const body = document.createElement('div');
        body.className = 'card-body';

        const textWrap = document.createElement('div');

        const title = document.createElement('h3');
        title.className = 'card-title';
        title.textContent = festival.title;

        const meta = document.createElement('p');
        meta.className = 'card-meta';
        meta.textContent = festival.state;

        const openIcon = document.createElement('span');
        openIcon.className = 'open-icon';
        openIcon.textContent = 'Open image';

        textWrap.appendChild(title);
        textWrap.appendChild(meta);
        body.appendChild(textWrap);
        body.appendChild(openIcon);
        card.appendChild(media);
        card.appendChild(body);

        const openImage = function () {
            if (!festival.imageUrl) return;
            
            // Create fullscreen image viewer
            const fullscreenViewer = document.createElement('div');
            fullscreenViewer.className = 'fullscreen-viewer';
            fullscreenViewer.innerHTML = `
                <div class="fullscreen-content">
                    <img src="${festival.imageUrl}" alt="${festival.title}" class="fullscreen-image">
                    <button class="fullscreen-close" aria-label="Close fullscreen view">×</button>
                </div>
            `;
            
            document.body.appendChild(fullscreenViewer);
            
            // Prevent body scroll when fullscreen is open
            document.body.style.overflow = 'hidden';
            
            // Close fullscreen on close button click
            const closeBtn = fullscreenViewer.querySelector('.fullscreen-close');
            closeBtn.addEventListener('click', closeFullscreen);
            
            // Close fullscreen on escape key
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape') {
                    closeFullscreen();
                }
            });
            
            // Close fullscreen on background click
            fullscreenViewer.addEventListener('click', function(e) {
                if (e.target === fullscreenViewer) {
                    closeFullscreen();
                }
            });
            
            function closeFullscreen() {
                document.body.removeChild(fullscreenViewer);
                document.body.style.overflow = '';
                document.removeEventListener('keydown', arguments.callee);
            }
            
            // Add loading state
            fullscreenViewer.classList.add('loading');
            
            // Animate in with delay for smooth transition
            setTimeout(() => {
                fullscreenViewer.classList.remove('loading');
                fullscreenViewer.classList.add('active');
            }, 100);
            
            // Add image load event for smooth appearance
            const img = fullscreenViewer.querySelector('.fullscreen-image');
            img.addEventListener('load', function() {
                fullscreenViewer.classList.add('image-loaded');
            });
        };

        card.addEventListener('click', openImage);
        card.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openImage();
            }
        });

        return card;
    }

    function createDetailSection(festival) {
        const wrap = document.createElement('section');
        wrap.className = 'detail';

        const header = document.createElement('div');
        header.className = 'detail-header';

        const accent = document.createElement('div');
        accent.className = 'detail-accent ' + (festival.accent ? ('accent-' + festival.accent) : '');
        header.appendChild(accent);

        const title = document.createElement('h3');
        title.className = 'detail-title';
        title.textContent = festival.title;

        const state = document.createElement('p');
        state.className = 'detail-state';
        state.textContent = festival.state;

        header.appendChild(title);
        header.appendChild(state);

        const body = document.createElement('div');
        body.className = 'detail-body';

        const desc = document.createElement('p');
        desc.className = 'detail-desc';
        desc.textContent = festival.description || '';

        // Stretch page length for scroll by adding a little more content rhythmically
        const extra = document.createElement('p');
        extra.className = 'detail-desc';
        extra.textContent = 'Highlights: cultural performances, traditional cuisine, local crafts, and community celebrations. Experience the colors, music, and stories that define this festival.';

        body.appendChild(desc);
        body.appendChild(extra);

        wrap.appendChild(header);
        wrap.appendChild(body);
        return wrap;
    }

    function renderGrid() {
        const grid = document.getElementById('festivalGrid');
        if (!grid) return;
        const data = Array.isArray(window.FESTIVALS) ? window.FESTIVALS : [];
        grid.innerHTML = '';
        data.forEach(function (f) { grid.appendChild(createFestivalCard(f)); });
    }

    function renderDetails() {
        const container = document.getElementById('festivalDetails');
        if (!container) return;
        const data = Array.isArray(window.FESTIVALS) ? window.FESTIVALS : [];
        container.innerHTML = '';
        data.forEach(function (f) { container.appendChild(createDetailSection(f)); });
    }

    function createParticles() {
        const particleCount = 15;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 15 + 's';
            particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
            document.body.appendChild(particle);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function(){ 
            renderGrid(); 
            renderDetails(); 
            createParticles();
        });
    } else {
        renderGrid();
        renderDetails();
        createParticles();
    }
})();


