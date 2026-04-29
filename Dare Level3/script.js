class MortyversoApp {
    constructor() {
        this.currentCategory = 'character';
        this.currentPage = 1;
        this.searchTerm = '';
        this.selectedItem = null;
        this.init();
    }

    init() {
        this.createCustomCursor();
        this.bindEvents();
        this.loadCategory('character');
    }

    createCustomCursor() {
        const cursor = document.createElement('div');
        cursor.classList.add('custom-cursor');
        document.body.appendChild(cursor);
        
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = (e.clientX - 12.5) + 'px';
            cursor.style.top = (e.clientY - 12.5) + 'px';
        });

        // Detectar hover en elementos interactivos
        const interactiveElements = ['.card', '.category-btn', '.modal-close', '.carousel-btn', '#searchBtn', '.social-links a'];
        
        interactiveElements.forEach(selector => {
            document.querySelectorAll(selector).forEach(el => {
                el.addEventListener('mouseenter', () => {
                    cursor.classList.add('hover');
                });
                
                el.addEventListener('mouseleave', () => {
                    cursor.classList.remove('hover');
                });
            });
        });
    }

    bindEvents() {
        // Search
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');
        
        searchInput.addEventListener('input', (e) => {
            this.searchTerm = e.target.value;
            this.performSearch();
        });
        
        searchBtn.addEventListener('click', () => this.performSearch());

        // Category buttons
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setCategory(e.target.dataset.category);
            });
        });

        // Cards click
        document.addEventListener('click', (e) => {
            if (e.target.closest('.card')) {
                const card = e.target.closest('.card');
                const itemData = card.dataset.item ? JSON.parse(card.dataset.item) : null;
                if (itemData) {
                    this.showDetails(itemData);
                }
            }
        });

        // Modal close
        document.getElementById('detailModal').addEventListener('click', (e) => {
            if (e.target.classList.contains('modal') || e.target.classList.contains('modal-close')) {
                this.closeModal();
            }
        });

        // ESC key to close modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });

        // Carousel
        document.querySelector('.prev').addEventListener('click', () => this.prevSlide());
        document.querySelector('.next').addEventListener('click', () => this.nextSlide());
        setInterval(() => this.nextSlide(), 5000);
    }

    async loadCategory(category) {
        this.currentCategory = category;
        this.currentPage = 1;
        this.searchTerm = '';
        document.getElementById('searchInput').value = '';
        this.closeModal();
        
        document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-category="${category}"]`).classList.add('active');
        
        await this.fetchData();
    }

    async performSearch() {
        this.currentPage = 1;
        this.closeModal();
        await this.fetchData();
    }

    async fetchData() {
        const loading = document.getElementById('loading');
        const container = document.getElementById('cardsContainer');
        
        loading.style.display = 'block';
        container.innerHTML = '';

        try {
            let url;
            
            if (this.searchTerm.trim()) {
                url = `https://rickandmortyapi.com/api/${this.currentCategory}/?name=${encodeURIComponent(this.searchTerm.trim())}`;
            } else {
                url = `https://rickandmortyapi.com/api/${this.currentCategory}`;
            }

            const response = await fetch(url);
            
            if (response.status === 404) {
            this.renderCards && this.renderCards([]);
            return;
        }
        if (!response.ok) {
                throw new Error(`Error ${response.status}: No se pudo cargar el portal dimensional`);
            }
            
            const data = await response.json();
            const results = data.results || [];
            
            this.renderCards(results);
            
        } catch (error) {
            console.error('Error:', error);
            container.innerHTML = `
                <div class="card full-width" style="grid-column: 1/-1;">
                    <h3>🚫 Portal Fallido</h3>
                    <p>${error.message}</p>
                    <p>Intenta de nuevo o cambia de categoría 🌀</p>
                </div>
            `;
        } finally {
            loading.style.display = 'none';
        }
    }

    renderCards(items) {
        const container = document.getElementById('cardsContainer');
        
        if (items.length === 0) {
            container.innerHTML = `
                <div class="card full-width" style="grid-column: 1/-1;">
                    <h3>👀 Nada encontrado</h3>
                    <p>No hay resultados para "${this.searchTerm}". Intenta con otro nombre.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = items.map(item => this.createMinimalCard(item)).join('');
    }

    createMinimalCard(item) {
        const itemData = JSON.stringify(item);
        let imageContent = '';

        switch (this.currentCategory) {
            case 'character':
                imageContent = `<img src="${item.image}" alt="${item.name}" class="card-image" loading="lazy">`;
                break;
            case 'location':
                imageContent = `<div class="card-image-placeholder"><span>📍</span></div>`;
                break;
            case 'episode':
                imageContent = `<div class="card-image-placeholder episode"><span>📺</span></div>`;
                break;
        }

        return `
            <div class="card" data-item='${itemData}'>
                ${imageContent}
                <h3>${item.name}</h3>
            </div>
        `;
    }

    showDetails(item) {
        this.selectedItem = item;
        const modal = document.getElementById('detailModal');
        const modalBody = document.getElementById('modalBody');
        
        let content = '';
        
        switch (this.currentCategory) {
            case 'character':
                content = this.createCharacterDetail(item);
                break;
            case 'location':
                content = this.createLocationDetail(item);
                break;
            case 'episode':
                content = this.createEpisodeDetail(item);
                break;
        }
        
        modalBody.innerHTML = content;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    createCharacterDetail(item) {
        return `
            <img src="${item.image}" alt="${item.name}" class="card-image">
            <h2>${item.name}</h2>
            <span class="card-status status-${item.status.toLowerCase()}">${item.status}</span>
            <div class="modal-info">
                <div class="info-group">
                    <h4>👽 Información</h4>
                    <p><strong>Especie:</strong> ${item.species}</p>
                    <p><strong>Género:</strong> ${item.gender}</p>
                    <p><strong>Origen:</strong> ${item.origin.name}</p>
                    <p><strong>Actual:</strong> ${item.location.name}</p>
                </div>
                <div class="info-group">
                    <h4>📺 Apariciones</h4>
                    <p><strong>Episodios:</strong> ${item.episode.length}</p>
                    <p><strong>URL:</strong> ${item.url.split('/').pop()}</p>
                    <p><strong>Creado:</strong> ${new Date(item.created).toLocaleDateString()}</p>
                </div>
            </div>
        `;
    }

    createLocationDetail(item) {
        return `
            <div class="card-image-placeholder" style="height: 350px; font-size: 6rem;">
                <span>📍</span>
            </div>
            <h2>${item.name}</h2>
            <div class="modal-info">
                <div class="info-group">
                    <h4>📋 Detalles</h4>
                    <p><strong>Tipo:</strong> ${item.type}</p>
                    <p><strong>Dimensión:</strong> ${item.dimension}</p>
                    <p><strong>Residentes:</strong> ${item.residents.length}</p>
                    <p><strong>URL:</strong> ${item.url.split('/').pop()}</p>
                </div>
                <div class="info-group">
                    <h4>👥 Residentes (${Math.min(10, item.residents.length)})</h4>
                    <div class="residents-list">
                        ${item.residents.slice(0, 10).map(url => {
                            const id = url.split('/').pop();
                            return `<a href="#" class="resident-item" data-url="${url}">👽 ID: ${id}</a>`;
                        }).join('')}
                        ${item.residents.length > 10 ? `<p style="color: #ff00ff; font-size: 0.9rem; margin-top: 1rem;">+${item.residents.length - 10} residentes más...</p>` : ''}
                    </div>
                </div>
            </div>
        `;
    }

    createEpisodeDetail(item) {
        return `
            <div class="card-image-placeholder episode" style="height: 350px; font-size: 6rem;">
                <span>📺</span>
            </div>
            <h2>${item.name}</h2>
            <div class="modal-info">
                <div class="info-group">
                    <h4>📺 Episodio</h4>
                    <p><strong>Código:</strong> ${item.episode}</p>
                    <p><strong>Fecha:</strong> ${item.air_date}</p>
                    <p><strong>Personajes:</strong> ${item.character.length}</p>
                    <p><strong>URL:</strong> ${item.url.split('/').pop()}</p>
                </div>
                <div class="info-group">
                    <h4>📅 Info</h4>
                    <p><strong>Creado:</strong> ${new Date(item.created).toLocaleDateString()}</p>
                </div>
            </div>
        `;
    }

    closeModal() {
        const modal = document.getElementById('detailModal');
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
        this.selectedItem = null;
    }

    // Carousel functionality
    currentSlide = 0;
    totalSlides = 3;

    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
        this.updateCarousel();
    }

    prevSlide() {
        this.currentSlide = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
        this.updateCarousel();
    }

    updateCarousel() {
        document.querySelectorAll('.hero-slide').forEach((slide, index) => {
            slide.classList.toggle('active', index === this.currentSlide);
        });
    }

    setCategory(category) {
        this.loadCategory(category);
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MortyversoApp();
});