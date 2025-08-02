/* =========================================
 * STRUTTURA DATI PER I PROGETTI
 * ========================================= */
const projects = [
    {
        id: 'progetto-1',
        title: 'Un Tuffo nel Blu',
        description: 'Un progetto di fotografia subacquea che cattura la bellezza e la fragilità degli ecosistemi marini. Abbiamo lavorato a stretto contatto con biologi marini per raccontare una storia di conservazione attraverso immagini mozzafiato.',
        coverImage: 'projects/progetto-1-subacquea/cover.jpg',
        videoUrl: 'https://www.youtube.com/embed/l592o_pI5Cg',
        images: [
            'projects/progetto-1-subacquea/img-1.jpg',
            'projects/progetto-1-subacquea/img-2.jpg',
            'projects/progetto-1-subacquea/img-3.jpg',
            'projects/progetto-1-subacquea/img-4.jpg'
        ]
    },
    {
        id: 'progetto-2',
        title: 'Storie dal Deserto',
        description: 'Un reportage video e fotografico realizzato in Marocco per un brand di moda eco-sostenibile. Il focus è stato sul legame tra artigianato locale, cultura e paesaggio, creando un racconto visivo autentico e coinvolgente.',
        coverImage: 'projects/progetto-2-deserto/cover.jpg',
        videoUrl: null,
        images: [
            'projects/progetto-2-deserto/img-1.jpg',
            'projects/progetto-2-deserto/img-2.jpg',
            'projects/progetto-2-deserto/img-3.jpg'
        ]
    },
    {
        id: 'progetto-3',
        title: 'Cibo e Passione',
        description: 'Collaborazione con uno chef stellato per la creazione di contenuti social e video promozionali. L\'obiettivo era trasmettere la passione per la cucina e la cura dei dettagli, unendo alta gastronomia e storytelling visivo.',
        coverImage: 'projects/progetto-3-cucina/cover.jpg',
        videoUrl: 'https://www.youtube.com/embed/tgbNymZ7vqY',
        images: [
            'projects/progetto-3-cucina/img-1.jpg',
            'projects/progetto-3-cucina/img-2.jpg',
        ]
    },
    {
        id: 'progetto-4',
        title: 'Musica e Colore',
        description: 'Produzione di un videoclip per un artista emergente. Un\'esplosione di colori e movimenti che riflette l\'energia della musica, catturata con tecniche di ripresa innovative e post-produzione creativa.',
        coverImage: 'projects/progetto-4-musica/cover.jpg',
        videoUrl: 'https://www.youtube.com/embed/G1I3zIqE3L0',
        images: [
            'projects/progetto-4-musica/img-1.jpg',
            'projects/progetto-4-musica/img-2.jpg',
            'projects/progetto-4-musica/img-3.jpg'
        ]
    },
];


document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
     * LOGICA JAVASCRIPT PRINCIPALE
     * ========================================= */

    // Imposta l'anno corrente nel footer
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // Logica per il menu mobile
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });

    // Logica di animazione allo scroll (fadeIn e translateY)
    const animatedElements = document.querySelectorAll('.animated-element');
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });
    animatedElements.forEach(element => {
        observer.observe(element);
    });

    // Barra di progresso dello scroll
    const scrollProgressBar = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercentage = (window.scrollY / totalHeight) * 100;
        scrollProgressBar.style.width = scrollPercentage + '%';
    });

    // Indicatore per la prossima sezione
    const sections = document.querySelectorAll('section');
    const nextSectionIndicator = document.getElementById('next-section-indicator');
    const nextSectionTitle = document.getElementById('next-section-title');
    let nextSectionId = '';

    const nextSectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentSection = entry.target;
                const nextSectionIdValue = currentSection.getAttribute('data-next-section-id');
                const nextSectionTitleValue = currentSection.getAttribute('data-next-section-title');
                
                if (nextSectionIdValue && nextSectionTitleValue) {
                    nextSectionTitle.textContent = nextSectionTitleValue;
                    nextSectionId = nextSectionIdValue;
                    nextSectionIndicator.classList.remove('opacity-0');
                    nextSectionIndicator.classList.add('opacity-100');
                } else {
                    nextSectionIndicator.classList.remove('opacity-100');
                    nextSectionIndicator.classList.add('opacity-0');
                }
            }
        });
    }, {
        threshold: 0.5,
    });
    sections.forEach(section => {
        nextSectionObserver.observe(section);
    });
    nextSectionIndicator.addEventListener('click', () => {
        if (nextSectionId) {
            document.getElementById(nextSectionId).scrollIntoView({ behavior: 'smooth' });
        }
    });


    /* =========================================
     * LOGICA CAROSELLO 3D
     * ========================================= */
    const carouselInner = document.getElementById('carousel-inner');
    const prevButton = document.getElementById('carousel-prev');
    const nextButton = document.getElementById('carousel-next');
    const indicatorsContainer = document.getElementById('carousel-indicators');

    let currentProjectIndex = 0;
    const numProjects = projects.length;

    function createCarouselItem(project) {
        const item = document.createElement('div');
        item.classList.add('carousel-item', 'section-container', 'group');
        item.setAttribute('data-id', project.id);
        item.innerHTML = `
            <div class="block w-full h-full relative overflow-hidden rounded-lg cursor-pointer">
                <img src="${project.coverImage}" onerror="this.onerror=null;this.src='https://placehold.co/600x450/2a2a2a/9ca3af?text=${project.title.replace(/\s/g, '+')}'" alt="${project.title}" class="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500">
                <div class="absolute inset-0 p-8 flex items-end bg-gradient-to-t from-black/80 to-transparent">
                    <div>
                        <h3 class="text-2xl font-semibold text-white group-hover:text-accent-color transition-colors duration-300">${project.title}</h3>
                        <p class="text-gray-400 text-sm">Progetto</p>
                    </div>
                </div>
            </div>
        `;
        item.addEventListener('click', () => showProjectDetail(project.id));
        return item;
    }

    function initCarousel() {
        projects.forEach(project => {
            carouselInner.appendChild(createCarouselItem(project));
        });
        projects.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.classList.add('carousel-dot');
            dot.setAttribute('data-index', index);
            dot.addEventListener('click', () => {
                moveToIndex(index);
            });
            indicatorsContainer.appendChild(dot);
        });
        updateCarousel();
    }

    function updateCarousel() {
        const items = carouselInner.querySelectorAll('.carousel-item');
        items.forEach((item, index) => {
            item.classList.remove('active', 'prev', 'next');
            const prevIndex = (currentProjectIndex - 1 + numProjects) % numProjects;
            const nextIndex = (currentProjectIndex + 1) % numProjects;

            if (index === currentProjectIndex) {
                item.classList.add('active');
            } else if (index === prevIndex) {
                item.classList.add('prev');
            } else if (index === nextIndex) {
                item.classList.add('next');
            }
        });
        const dots = document.querySelectorAll('.carousel-dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentProjectIndex);
        });
    }

    function moveCarousel(direction) {
        currentProjectIndex = (currentProjectIndex + direction + numProjects) % numProjects;
        updateCarousel();
    }

    function moveToIndex(targetIndex) {
        if (targetIndex === currentProjectIndex) return;
        currentProjectIndex = targetIndex;
        updateCarousel();
    }

    prevButton.addEventListener('click', () => moveCarousel(-1));
    nextButton.addEventListener('click', () => moveCarousel(1));

    let startX = 0;
    let moveX = 0;
    let isDragging = false;
    carouselInner.addEventListener('mousedown', (e) => {
        e.preventDefault();
        isDragging = true;
        startX = e.clientX;
        carouselInner.classList.add('cursor-grabbing');
    });
    carouselInner.addEventListener('mouseup', () => {
        if (!isDragging) return;
        isDragging = false;
        carouselInner.classList.remove('cursor-grabbing');
        const dragThreshold = window.innerWidth / 10;
        if (moveX > dragThreshold) {
            moveCarousel(-1);
        } else if (moveX < -dragThreshold) {
            moveCarousel(1);
        }
        moveX = 0;
    });
    carouselInner.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        moveX = e.clientX - startX;
    });
    carouselInner.addEventListener('mouseleave', () => {
        if (isDragging) {
            carouselInner.classList.remove('cursor-grabbing');
            isDragging = false;
            moveX = 0;
        }
    });

    carouselInner.addEventListener('touchstart', (e) => {
        isDragging = true;
        startX = e.touches[0].clientX;
    });
    carouselInner.addEventListener('touchend', (e) => {
        if (!isDragging) return;
        isDragging = false;
        const dragThreshold = window.innerWidth / 10;
        if (moveX > dragThreshold) {
            moveCarousel(-1);
        } else if (moveX < -dragThreshold) {
            moveCarousel(1);
        }
        moveX = 0;
    });
    carouselInner.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        moveX = e.touches[0].clientX - startX;
    });

    initCarousel();


    /* =========================================
     * LOGICA PAGINA DI DETTAGLIO PROGETTO E MODALE IMMAGINI
     * ========================================= */
    const mainContent = document.getElementById('main-content');
    const projectDetailContainer = document.getElementById('project-detail-container');
    const backToPortfolioButton = document.getElementById('back-to-portfolio');

    const imageModal = document.getElementById('image-modal');
    const modalImage = document.getElementById('modal-image');
    const closeModalButton = document.getElementById('close-modal');

    closeModalButton.addEventListener('click', closeModal);
    imageModal.addEventListener('click', (e) => {
        if (e.target.id === 'image-modal') {
            closeModal();
        }
    });

    modalImage.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });

    function showProjectDetail(projectId) {
        const project = projects.find(p => p.id === projectId);
        if (!project) return;

        mainContent.classList.add('hidden');
        
        document.getElementById('project-detail-title').textContent = project.title;
        document.getElementById('project-detail-description').textContent = project.description;
        
        const videoContainer = document.getElementById('project-detail-video');
        videoContainer.innerHTML = '';
        if (project.videoUrl) {
            videoContainer.innerHTML = `
                <div class="relative pt-[56.25%] rounded-lg overflow-hidden">
                    <iframe class="absolute top-0 left-0 w-full h-full" src="${project.videoUrl}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                </div>
            `;
        }

        const imagesContainer = document.getElementById('project-detail-images');
        imagesContainer.innerHTML = '';
        project.images.forEach(imageUrl => {
            const imgElement = document.createElement('img');
            imgElement.src = imageUrl;
            imgElement.alt = project.title;
            imgElement.classList.add('w-full', 'h-auto', 'object-cover', 'rounded-lg', 'shadow-lg', 'cursor-zoom-in', 'transition-transform', 'duration-300', 'hover:scale-105');
            imgElement.addEventListener('click', () => {
                openImageModal(imageUrl);
            });
            imagesContainer.appendChild(imgElement);
        });
        
        projectDetailContainer.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function hideProjectDetail() {
        projectDetailContainer.classList.add('hidden');
        mainContent.classList.remove('hidden');
        document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' });
    }

    backToPortfolioButton.addEventListener('click', hideProjectDetail);

    function openImageModal(imageUrl) {
        modalImage.src = imageUrl;
        imageModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        imageModal.classList.add('hidden');
        modalImage.src = '';
        document.body.style.overflow = '';
    }
});