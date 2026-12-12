document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.art-card');
    const modal = document.getElementById('artModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const modalTitle = document.getElementById('modalTitle');
    const modalDate = document.getElementById('modalDate');
    const modalDesc = document.getElementById('modalDesc');
    const modalImg = document.getElementById('modalImg');
    const modalDownloadBtn = document.getElementById('modalDownloadBtn');

    cards.forEach(card => {
        card.addEventListener('click', () => {
            const imgSrc = card.querySelector('img').getAttribute('src');
            const fileName = imgSrc.split('/').pop();
            modalTitle.textContent = card.dataset.title;
            modalDate.textContent = card.dataset.date;
            modalDesc.textContent = card.dataset.desc;
            modalImg.setAttribute('src', imgSrc);
            modalDownloadBtn.setAttribute('href', imgSrc);
            modalDownloadBtn.setAttribute('download', fileName);
            modal.classList.add('active');
        });
    });

    closeModalBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    const viewers = document.querySelectorAll('.cd-viewer');
    viewers.forEach(viewer => {
        const btn = viewer.querySelector('.model-poster-btn');
        if (!btn) return;

        btn.addEventListener('click', () => {
            const src = viewer.dataset.modelSrc;
            const alt = viewer.dataset.modelAlt || 'Modelo 3D';

            btn.textContent = '[ CARGANDO MODELO 3D... ]';

            const modelViewer = document.createElement('model-viewer');
            modelViewer.setAttribute('src', src);
            modelViewer.setAttribute('alt', alt);
            modelViewer.setAttribute('auto-rotate', '');
            modelViewer.setAttribute('camera-controls', '');
            modelViewer.setAttribute('shadow-intensity', '1');
            modelViewer.setAttribute('environment-image', 'neutral');

            modelViewer.addEventListener('load', () => {
                btn.remove();
            }, { once: true });

            viewer.appendChild(modelViewer);
        });
    });

    const playPauseBtn = document.getElementById('playPauseBtn');
    const bgAudio = document.getElementById('bgAudio');
    const discIcon = document.getElementById('discIcon');
    const playerStatus = document.getElementById('playerStatus');

    playPauseBtn.addEventListener('click', () => {
        if (bgAudio.paused) {
            bgAudio.play().then(() => {
                playPauseBtn.textContent = 'PAUSE';
                playerStatus.textContent = 'REPRODUCIENDO';
                discIcon.classList.add('playing');
            }).catch(() => {
                playerStatus.textContent = 'AGREGA BGM.MP3';
            });
        } else {
            bgAudio.pause();
            playPauseBtn.textContent = 'PLAY';
            playerStatus.textContent = 'PAUSADO';
            discIcon.classList.remove('playing');
        }
    });
});