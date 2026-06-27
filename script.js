/* ========================================
   LIGHT OF THE WORLD FOUNDATION
   COMPLETE JAVASCRIPT — ALL FEATURES
   ======================================== */

// ===== HOPE PLAN CONTENT (for Read More modal) =====
const hopePlans = {
    'winning-idea': {
        title: 'HOW TO GET THE WINNING IDEA',
        image: 'images/winning-idea.jpg',
        content: `
            <p>In the grand theater of life, the quest for success and innovation is an ever-rolling tide, driven by the pursuit of winning ideas that can transform our world. These ideas are the sparks of brilliance, the catalysts of change, and the dreams that breathe life into the ordinary.</p>
            <p>This study plan is not a mere compilation of theories; you'll discover not just spiritual wisdom but also the divine blueprint for getting winning ideas; it'll explore the profound realms of creativity and innovation. So, are you ready to unlock your creative potential, to discover the winning ideas that lie within you, and to manifest them in a way that impacts the world positively?</p>
            <p><strong>Let's begin!</strong></p>
        `
    },
    'innovative': {
        title: 'I WANT TO BE MORE INNOVATIVE',
        image: 'images/innovative.jpg',
        content: `
            <p>Think about this: who would have thought that David, with a stone and a sling, would take out Goliath, the giant of Gath, the champion of the Philistines? (1 Samuel 17:50). How could anyone explain how Isaac dug and found water in the same arid place everyone else had abandoned? Those were innovations inspired by the Spirit of God.</p>
            <p>At the end of this 5-day study plan, that same Spirit will give you innovative and creative ideas that'll make your name spread abroad. You're not disadvantaged in any way; the Helper is in you, and that's the Holy Spirit. During the course of this study, have your writing material with you, because He'll give you ideas for creativity, innovation, perfection, strategy, health and prosperity.</p>
            <p><strong>Congratulations!</strong></p>
        `
    },
    'future-hold': {
        title: 'WHAT DOES MY FUTURE HOLD?',
        image: 'images/future-hold.jpg',
        content: `
            <p>As Christians, we're the seed of Abraham, and it makes no difference what point you are at in life; God has established a glorious future for you. You never have to worry about your future. Your future is history with Him. Your future is bright.</p>
            <p>By yourself, you can't know the path of life that brings success, joy, victory and prosperity, but the Holy Spirit knows, and with this 5-day study plan, you learn to consistently follow Him as He leads you in the path of greatness.</p>
            <p><strong>Let's go!</strong></p>
        `
    },
    'courage': {
        title: 'COURAGE TO DARE THE IMPOSSIBLE',
        image: 'images/courage-impossible.jpg',
        content: `
            <p>In the realm of human achievement, amidst the annals of greatness and at the crossroads of dreams and reality, one attribute stands as a beacon of distinction—courage. It is courage that compels individuals to step beyond the boundaries of the known into the uncharted territories of the impossible. It is courage that fuels the audacity to dream, the resolve to pursue, and the determination to achieve the extraordinary.</p>
            <p>This 5-day study plan is a map that'll guide you through the formidable landscapes of faith, vision, and unwavering determination. It beckons you to transcend the limitations of your comfort zone and rise to the challenge of the extraordinary. It'll ignite in you the flame of courage to dare the impossible. Therefore, during the study, avoid distractions and pay attention as you embark on a transformative journey that'll help you leave an indelible mark on the tapestry of human history.</p>
            <p><strong>Congratulations!</strong></p>
        `
    },
    'tough-decisions': {
        title: 'GUIDANCE IN MAKING TOUGH DECISIONS',
        image: 'images/tough-decisions.jpg',
        content: `
            <p>In the grand tapestry of life, we're often faced with moments that require us to make choices, decisions that can shape our destiny, and alter the course of our journey. Some decisions are straightforward, while others weigh upon our hearts like burdens too heavy to bear alone. These are the tough decisions, the ones that demand not just our intellect but also the courage and guidance from God.</p>
            <p>This 5-day study plan is not merely a collection of verses and quotes; it is a spiritual compass that'll point you towards the path of discernment, clarity, and divine direction. It is a reservoir of divine guidance, a treasure trove of spiritual insight, and a source of unwavering faith. Are you ready to unlock the spiritual insights that will aid you in making the toughest choices life presents? Avoid distractions and be ready for a transformative journey!</p>
            <p><strong>Congratulations!</strong></p>
        `
    },
    'miracle': {
        title: 'I NEED A MIRACLE',
        image: 'images/miracle.jpg',
        content: `
            <p>Did you know that you can receive that miracle you desire today? While you were "waiting" on God to do something about your situation, He was waiting for you to effect the change! What are you supposed to do?</p>
            <p>You were born to work miracles. As we get into this 5-day study plan, get ready to deepen your understanding of faith, activate the power of your words, and align your thoughts with the miraculous possibilities that God has in store for you.</p>
            <p><strong>Let's go!</strong></p>
        `
    }
};

document.addEventListener('DOMContentLoaded', function() {

    /* ========================================
       MOBILE MENU TOGGLE
       ======================================== */
    const menuBtn = document.querySelector('.mobile-menu');
    const allNavLinks = document.querySelectorAll('.nav-links');
    
    if (menuBtn) {
        menuBtn.addEventListener('click', function() {
            allNavLinks.forEach(nav => nav.classList.toggle('active'));
            menuBtn.textContent = menuBtn.textContent === '☰' ? '✕' : '☰';
        });

        allNavLinks.forEach(nav => {
            nav.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', function() {
                    if (window.innerWidth <= 968) {
                        allNavLinks.forEach(n => n.classList.remove('active'));
                        menuBtn.textContent = '☰';
                    }
                });
            });
        });
    }

    /* ========================================
       DROPDOWN TOGGLE (For ALL dropdowns)
       ======================================== */
    document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            if (window.innerWidth <= 968) {
                e.preventDefault();
                const parent = this.parentElement;
                document.querySelectorAll('.dropdown.active').forEach(d => {
                    if (d !== parent) d.classList.remove('active');
                });
                parent.classList.toggle('active');
            }
        });
    });

    document.addEventListener('click', function(e) {
        if (!e.target.closest('.dropdown')) {
            document.querySelectorAll('.dropdown.active').forEach(d => {
                d.classList.remove('active');
            });
        }
    });

    /* ========================================
       SEARCH FUNCTIONALITY
       ======================================== */
    const searchBtn = document.getElementById('searchBtn');
    const searchModal = document.getElementById('searchModal');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    const sitePages = [
        { title: 'Home', url: 'index.html', keywords: 'home main page your story matters' },
        { title: 'About Us', url: 'about.html', keywords: 'about us founder mission vision who we are' },
        { title: 'Founder - Leon Kambasha', url: 'about.html#founder', keywords: 'founder leon kambasha zimbabwe china biography pastor ane' },
        { title: 'Salvation', url: 'salvation.html', keywords: 'salvation christ jesus gospel born again saved light world message' },
        { title: 'Purpose', url: 'purpose.html', keywords: 'purpose calling destiny meaning why created message' },
        { title: 'Higher Life', url: 'higher-life.html', keywords: 'higher life growth spiritual abundant message' },
        { title: 'Better Future', url: 'better-future.html', keywords: 'better future victory success plan message' },
        { title: 'Hope', url: 'hope.html', keywords: 'hope faith trust encouragement future anchor message plans' },
        { title: 'Sickness', url: 'sickness.html', keywords: 'sickness healing health illness disease plan' },
        { title: 'Love', url: 'love.html', keywords: 'love relationship heart care plan' },
        { title: 'Depression', url: 'depression.html', keywords: 'depression sadness mental health plan' },
        { title: 'Spirituality', url: 'spirituality.html', keywords: 'spirituality spirit soul growth plan' },
        { title: 'Fear', url: 'fear.html', keywords: 'fear anxiety worry afraid plan' },
        { title: 'Anxiety', url: 'anxiety.html', keywords: 'anxiety stress nervous worry plan' },
        { title: 'Peace', url: 'peace.html', keywords: 'peace calm rest quiet plan' },
        { title: 'Anger', url: 'anger.html', keywords: 'anger mad rage frustration plan' },
        { title: 'Happiness', url: 'happiness.html', keywords: 'happiness joy glad smile plan' },
        { title: 'Guilty', url: 'guilty.html', keywords: 'guilty shame regret plan' },
        { title: 'Worry', url: 'worry.html', keywords: 'worry stress concern anxious plan' },
        { title: 'Events', url: 'events.html', keywords: 'events china outreach guet hezhou nanjing crusade campus' },
        { title: 'News', url: 'news.html', keywords: 'news updates announcements recent' },
        { title: 'Testimonies', url: 'chapters.html#testimony', keywords: 'testimonies stories people changed lives' },
        { title: 'Articles', url: 'articles.html', keywords: 'articles blog posts reading devotional' },
        { title: 'Chapters', url: 'chapters.html', keywords: 'chapters university school community connection campus china' },
        { title: 'Join Us', url: 'join.html', keywords: 'join volunteer sign up become member form' },
        { title: 'Shop', url: '#shop', keywords: 'shop store merchandise products buy resources' },
        { title: 'Contact Us', url: 'mailto:info@lightoftheworldfoundation.com', keywords: 'contact email reach out message' }
    ];

    if (searchBtn && searchModal) {
        searchBtn.addEventListener('click', function(e) {
            e.preventDefault();
            searchModal.classList.add('active');
            setTimeout(() => {
                if (searchInput) searchInput.focus();
            }, 100);
            performSearch('');
        });

        searchModal.addEventListener('click', function(e) {
            if (e.target === searchModal) {
                closeSearch();
            }
        });

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && searchModal.classList.contains('active')) {
                closeSearch();
            }
        });

        if (searchInput) {
            searchInput.addEventListener('input', function() {
                performSearch(this.value);
            });

            searchInput.addEventListener('keydown', function(e) {
                if (e.key === 'Enter') {
                    const firstResult = document.querySelector('.search-result-item');
                    if (firstResult) {
                        firstResult.click();
                    }
                }
            });
        }
    }

    function closeSearch() {
        if (searchModal) {
            searchModal.classList.remove('active');
            if (searchInput) searchInput.value = '';
            if (searchResults) searchResults.innerHTML = '';
        }
    }

    function performSearch(query) {
        if (!searchResults) return;
        
        const q = query.toLowerCase().trim();
        
        if (q === '') {
            renderResults(sitePages);
            return;
        }
        
        const results = sitePages.filter(page => {
            const searchText = (page.title + ' ' + page.keywords).toLowerCase();
            return searchText.includes(q);
        });
        
        renderResults(results);
    }

    function renderResults(results) {
        if (!searchResults) return;
        
        if (results.length === 0) {
            searchResults.innerHTML = `
                <div class="no-results">
                    <p>No results found for "<strong>${searchInput.value}</strong>"</p>
                    <p class="no-results-hint">Try: home, founder, salvation, hope, chapters</p>
                </div>
            `;
            return;
        }
        
        searchResults.innerHTML = results.map((page, index) => `
            <a href="${page.url}" class="search-result-item" data-index="${index}">
                <div class="search-result-icon">${index === 0 ? '⭐' : '📄'}</div>
                <div class="search-result-content">
                    <div class="search-result-title">${page.title}</div>
                    <div class="search-result-url">${page.url}</div>
                </div>
            </a>
        `).join('');
    }

    /* ========================================
       HOPE PLAN MODAL (Read More feature)
       ======================================== */
    const hopeModal = document.getElementById('hopeModal');
    const hopeModalTitle = document.getElementById('hopeModalTitle');
    const hopeModalBody = document.getElementById('hopeModalBody');
    const hopeModalImage = document.getElementById('hopeModalImage');
    const hopeModalClose = document.getElementById('hopeModalClose');
    const hopeReadMoreLinks = document.querySelectorAll('.hope-read-more');

    if (hopeReadMoreLinks.length > 0 && hopeModal) {
        hopeReadMoreLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const planId = this.getAttribute('data-plan');
                const plan = hopePlans[planId];
                
                if (plan) {
                    hopeModalTitle.textContent = plan.title;
                    hopeModalBody.innerHTML = plan.content;
                    hopeModalImage.style.backgroundImage = `url('${plan.image}')`;
                    hopeModal.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }
            });
        });

        if (hopeModalClose) {
            hopeModalClose.addEventListener('click', function() {
                hopeModal.classList.remove('active');
                document.body.style.overflow = '';
            });
        }

        hopeModal.addEventListener('click', function(e) {
            if (e.target === hopeModal) {
                hopeModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && hopeModal.classList.contains('active')) {
                hopeModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    /* ========================================
       SMOOTH SCROLL
       ======================================== */
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#' || href === '#shop' || href === '#news' || href === '#media') {
                e.preventDefault();
                return;
            }
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    /* ========================================
       FORM SUBMISSIONS
       ======================================== */
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }
            
            showNotification('🙏 Thank you! We have received your submission. God bless you!');
            form.reset();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    /* ========================================
       CHAPTER FILTERS
       ======================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.dataset.filter;
            const cards = document.querySelectorAll('.chapter-card, .card');
            
            cards.forEach(card => {
                if (filter === 'all' || card.dataset.type === filter) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    /* ========================================
       NOTIFICATION SYSTEM
       ======================================== */
    function showNotification(message) {
        const existing = document.querySelector('.notification');
        if (existing) existing.remove();
        
        const notif = document.createElement('div');
        notif.className = 'notification';
        notif.textContent = message;
        document.body.appendChild(notif);
        
        setTimeout(() => notif.classList.add('show'), 10);
        
        setTimeout(() => {
            notif.classList.remove('show');
            setTimeout(() => notif.remove(), 300);
        }, 5000);
    }

    /* ========================================
       SCROLL EFFECTS
       ======================================== */
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    /* ========================================
       ANIMATE ON SCROLL
       ======================================== */
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.message-box, .chapter-card, .event-mini-card, .chapter-mini, .journey-card, .step-card, .info-card, .form-card, .hope-plan-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    /* ========================================
       BACK TO TOP BUTTON
       ======================================== */
    const backToTop = document.createElement('button');
    backToTop.className = 'back-to-top';
    backToTop.innerHTML = '↑';
    backToTop.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(backToTop);
    
    backToTop.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    /* ========================================
       CONSOLE LOGO
       ======================================== */
    console.log('%c🕯️ Light of the World Foundation', 'color: #C5143E; font-size: 24px; font-weight: bold;');
});

/* ========================================
   INJECTED STYLES
   ======================================== */
const dynamicStyles = document.createElement('style');
dynamicStyles.textContent = `
    .notification {
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #C5143E, #A01030);
        color: white;
        padding: 18px 28px;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(197, 20, 62, 0.5);
        z-index: 9999;
        font-weight: 600;
        font-size: 0.95rem;
        max-width: 400px;
        opacity: 0;
        transform: translateX(400px);
        transition: opacity 0.3s ease, transform 0.3s ease;
        font-family: -apple-system, BlinkMacSystemFont, sans-serif;
    }
    
    .notification.show {
        opacity: 1;
        transform: translateX(0);
    }
    
    .back-to-top {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #C5143E, #A01030);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 1.5rem;
        font-weight: bold;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transform: translateY(20px);
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 8px 20px rgba(197, 20, 62, 0.4);
    }
    
    .back-to-top.visible {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
    }
    
    .back-to-top:hover {
        transform: translateY(-3px);
    }
    
    .navbar.scrolled {
        box-shadow: 0 6px 25px rgba(0, 0, 0, 0.1);
    }
    
    .search-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.85);
        backdrop-filter: blur(8px);
        z-index: 9999;
        display: none;
        align-items: flex-start;
        justify-content: center;
        padding-top: 100px;
    }
    
    .search-modal.active {
        display: flex;
    }
    
    .search-modal-content {
        background: white;
        padding: 30px;
        border-radius: 16px;
        width: 90%;
        max-width: 650px;
        box-shadow: 0 25px 60px rgba(0, 0, 0, 0.3);
        animation: slideDown 0.3s ease;
    }
    
    @keyframes slideDown {
        from { opacity: 0; transform: translateY(-20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    .search-input-wrapper {
        display: flex;
        align-items: center;
        border: 2px solid #EAEAEA;
        border-radius: 12px;
        padding: 0 15px;
        margin-bottom: 20px;
        transition: border-color 0.3s;
    }
    
    .search-input-wrapper:focus-within {
        border-color: #C5143E;
    }
    
    .search-input-wrapper svg {
        width: 20px;
        height: 20px;
        color: #666;
        flex-shrink: 0;
    }
    
    #searchInput {
        flex: 1;
        padding: 15px;
        border: none;
        outline: none;
        font-size: 1.1rem;
        font-family: -apple-system, BlinkMacSystemFont, sans-serif;
        background: transparent;
    }
    
    .search-results {
        max-height: 400px;
        overflow-y: auto;
    }
    
    .search-result-item {
        display: flex;
        align-items: center;
        gap: 15px;
        padding: 15px;
        border-radius: 10px;
        text-decoration: none;
        color: #111;
        transition: background 0.2s;
        border-bottom: 1px solid #F0F0F0;
    }
    
    .search-result-item:last-child {
        border-bottom: none;
    }
    
    .search-result-item:hover {
        background: #F8F8F8;
    }
    
    .search-result-icon {
        font-size: 1.5rem;
        flex-shrink: 0;
        width: 40px;
        height: 40px;
        background: #FFF0F3;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .search-result-content { flex: 1; }
    
    .search-result-title {
        font-weight: 600;
        font-size: 1rem;
        color: #111;
        margin-bottom: 3px;
    }
    
    .search-result-url {
        font-size: 0.8rem;
        color: #C5143E;
        font-weight: 500;
    }
    
    .no-results {
        text-align: center;
        padding: 30px 20px;
        color: #666;
    }
    
    .no-results p {
        margin-bottom: 10px;
    }
    
    .no-results-hint {
        font-size: 0.85rem;
        color: #999;
        font-style: italic;
    }
`;
document.head.appendChild(dynamicStyles);
