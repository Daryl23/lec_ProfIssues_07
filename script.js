// Data
const categories = [
    { id: 'all', name: 'All Projects', icon: '🌐', color: 'bg-purple-500' },
    { id: 'safety', name: 'Human Safety', icon: '🛡️', color: 'bg-blue-500', sdg: 'SDG 3' },
    { id: 'environment', name: 'Environment', icon: '🌿', color: 'bg-green-500', sdg: 'SDG 13' },
    { id: 'privacy', name: 'Digital Safety', icon: '🛡️', color: 'bg-red-500', sdg: 'SDG 16' },
    { id: 'inclusion', name: 'Inclusivity', icon: '👥', color: 'bg-orange-500', sdg: 'SDG 4, 10' },
    { id: 'governance', name: 'Trust & Governance', icon: '📈', color: 'bg-indigo-500', sdg: 'SDG 16' }
];

const projects = [
    {
        id: 1,
        category: 'safety',
        title: 'E-BAR',
        subtitle: 'Elderly Bodily Assistance Robot',
        description: 'Mobile robot that aids sit-to-stand transitions, follows users, and deploys airbags to catch falls.',
        location: 'MIT, USA',
        year: '2025',
        impact: 'Improves independent living and reduces injury risk for elderly',
        link: 'https://news.mit.edu',
        sdg: 'SDG 3: Good Health'
    },
    {
        id: 2,
        category: 'safety',
        title: 'AI Fall Detection',
        subtitle: 'Computer Vision Safety Systems',
        description: 'Real-time fall detection and activity recognition in assisted-living environments using advanced AI models.',
        location: 'Global',
        year: '2024-2025',
        impact: 'Increases early response times while raising important privacy considerations',
        link: 'https://sciencedirect.com',
        sdg: 'SDG 3: Good Health'
    },
    {
        id: 3,
        category: 'environment',
        title: 'Bin-e',
        subtitle: 'AI Contactless Smart Waste Bin',
        description: 'Auto-sorting smart bin for public spaces that improves recycling streams and reduces contamination.',
        location: 'Poland & Global',
        year: '2020-ongoing',
        impact: 'Increases recycling efficiency and reduces waste contamination',
        link: 'https://waste360.com',
        sdg: 'SDG 12: Responsible Consumption'
    },
    {
        id: 4,
        category: 'environment',
        title: 'ETH Rare-Earth Recycling',
        subtitle: 'E-Waste Recovery Technology',
        description: 'New chemistry method enabling efficient recovery of rare-earths from lamps and e-waste.',
        location: 'ETH Zurich, Switzerland',
        year: '2024-2025',
        impact: 'Reduces mining dependence and environmental impact',
        link: 'https://ethz.ch',
        sdg: 'SDG 12: Responsible Production'
    },
    {
        id: 5,
        category: 'environment',
        title: 'Brickify',
        subtitle: 'Plastic-to-Bricks Upcycling',
        description: 'Converting plastic waste into durable building blocks for low-cost housing and pavements.',
        location: 'Nigeria',
        year: '2019-2024+',
        impact: 'Tackles plastic pollution while addressing housing needs',
        link: 'https://brickify.xyz',
        sdg: 'SDG 11, 12: Sustainable Cities'
    },
    {
        id: 6,
        category: 'environment',
        title: 'Dryad Silvanet',
        subtitle: 'Ultra-Early Wildfire Detection',
        description: 'Solar-powered IoT sensor network for minute-scale wildfire detection deployed globally.',
        location: 'Global (US/Europe/Asia)',
        year: '2024-2025',
        impact: 'Lowers risk to communities and ecosystems through early warning',
        link: 'https://dryad.net',
        sdg: 'SDG 13, 15: Climate & Life on Land'
    },
    {
        id: 7,
        category: 'privacy',
        title: 'UNESCO AI Ethics',
        subtitle: 'Global AI Standards',
        description: 'Global standard emphasizing human rights, transparency, and accountability in AI development.',
        location: 'Global',
        year: '2021-2024',
        impact: 'Provides baseline for responsible IS/IT development worldwide',
        link: 'https://unesco.org',
        sdg: 'SDG 16: Peace & Justice'
    },
    {
        id: 8,
        category: 'privacy',
        title: 'Deepfake Detection',
        subtitle: 'AI-Generated Content Safety',
        description: 'New detection tools protecting public figures and citizens from AI-generated impersonation.',
        location: 'Industry Global',
        year: '2024-2025',
        impact: 'Protects digital safety and information integrity',
        link: 'https://theverge.com',
        sdg: 'SDG 16: Strong Institutions'
    },
    {
        id: 9,
        category: 'inclusion',
        title: 'IMMERSE',
        subtitle: 'VR Language Learning Platform',
        description: 'VR + AI language immersion training increasing access for remote and underserved learners.',
        location: 'Global',
        year: '2024-2025',
        impact: 'Expands access to quality education through immersive technology',
        link: 'https://immerse.com',
        sdg: 'SDG 4: Quality Education'
    },
    {
        id: 10,
        category: 'inclusion',
        title: 'Microsoft Seeing AI',
        subtitle: 'Accessibility for Blind Users',
        description: 'App that narrates the environment for blind/low-vision users with generative AI features.',
        location: 'Global',
        year: '2023-2024',
        impact: 'Expands accessibility and independence for visually impaired users',
        link: 'https://microsoft.com/ai',
        sdg: 'SDG 10: Reduced Inequalities'
    },
    {
        id: 11,
        category: 'governance',
        title: 'Ethics Readiness Levels',
        subtitle: 'Ethical Framework for Tech',
        description: 'Framework linking Technology Readiness to Ethics Readiness for responsible development.',
        location: 'Research (arXiv)',
        year: '2025',
        impact: 'Provides practical tool for aligning ethical review with tech maturity',
        link: 'https://arxiv.org',
        sdg: 'SDG 16: Accountable Institutions'
    },
    {
        id: 12,
        category: 'governance',
        title: 'OECD Facts not Fakes',
        subtitle: 'Tackling Disinformation',
        description: 'Policy report detailing interventions to strengthen information integrity and platform transparency.',
        location: 'International',
        year: '2024',
        impact: 'Addresses top global risk of misinformation through coordinated action',
        link: 'https://oecd.org',
        sdg: 'SDG 16: Peace & Justice'
    },
    {
        id: 13,
        category: 'environment',
        title: 'Building Blocks',
        subtitle: 'Blockchain Cash Transfers',
        description: 'Blockchain-based digital ledger delivering cash transfers to refugees with reduced fees.',
        location: 'Jordan, Bangladesh',
        year: '2017-ongoing',
        impact: 'Enables efficient cash assistance to vulnerable populations',
        link: 'https://wfp.org',
        sdg: 'SDG 1: No Poverty'
    },
    {
        id: 14,
        category: 'environment',
        title: 'Smart Water Quality IoT',
        subtitle: 'Real-time Water Monitoring',
        description: 'Solar-powered sensors detecting unsafe water conditions in real-time for rural communities.',
        location: 'Global',
        year: '2024-2025',
        impact: 'Ensures access to safe water and prevents waterborne disease',
        link: 'https://mdpi.com',
        sdg: 'SDG 6: Clean Water'
    },
    {
        id: 15,
        category: 'governance',
        title: 'Urban Digital Twins',
        subtitle: 'Disaster-Resilient Infrastructure',
        description: 'Virtual city replicas integrated with AI to assess risks and plan infrastructure upgrades.',
        location: 'Patras, Greece & Global',
        year: '2024-2025',
        impact: 'Strengthens infrastructure and fosters sustainable innovation',
        link: 'https://sciencedirect.com',
        sdg: 'SDG 9: Innovation & Infrastructure'
    },
    {
        id: 16,
        category: 'environment',
        title: 'Greyparrot',
        subtitle: 'AI Waste Analytics',
        description: 'Computer vision analyzing waste streams to enable better sorting and recycling operations.',
        location: 'UK',
        year: '2024-2025',
        impact: 'Reduces landfill and improves circular economy resource use',
        link: 'https://relondon.gov.uk',
        sdg: 'SDG 12: Responsible Consumption'
    }
];

// State
let currentPage = 'intro';
let selectedCategory = 'all';
let searchTerm = '';
let selectedProject = null;

// DOM Elements
const introPage = document.getElementById('intro-page');
const projectsPage = document.getElementById('projects-page');
const exploreBtn = document.getElementById('explore-btn');
const backBtn = document.getElementById('back-btn');
const searchInput = document.getElementById('search-input');
const categoryPills = document.getElementById('category-pills');
const projectsGrid = document.getElementById('projects-grid');
const noResults = document.getElementById('no-results');
const projectModal = document.getElementById('project-modal');
const modalBackdrop = document.querySelector('.modal-backdrop');
const modalClose = document.getElementById('modal-close');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderCategoryPills();
    renderProjects();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    exploreBtn.addEventListener('click', () => {
        currentPage = 'projects';
        updatePage();
    });

    backBtn.addEventListener('click', () => {
        currentPage = 'intro';
        updatePage();
    });

    searchInput.addEventListener('input', (e) => {
        searchTerm = e.target.value;
        renderProjects();
    });

    modalBackdrop.addEventListener('click', () => {
        closeModal();
    });

    modalClose.addEventListener('click', () => {
        closeModal();
    });

    // Scroll tracking (optional)
    window.addEventListener('scroll', () => {
        // Can add scroll effects here if needed
    });
}

// Page Management
function updatePage() {
    if (currentPage === 'intro') {
        introPage.classList.add('active');
        projectsPage.classList.remove('active');
    } else {
        introPage.classList.remove('active');
        projectsPage.classList.add('active');
    }
}

// Render Category Pills
function renderCategoryPills() {
    categoryPills.innerHTML = '';
    categories.forEach(cat => {
        const pill = document.createElement('button');
        pill.className = `category-pill ${cat.color} ${selectedCategory === cat.id ? 'active' : ''}`;
        pill.innerHTML = `
            <span class="category-pill-icon">${cat.icon}</span>
            <span>${cat.name}</span>
            ${cat.sdg && selectedCategory === cat.id ? `<span class="category-pill-sdg">${cat.sdg}</span>` : ''}
        `;
        pill.addEventListener('click', () => {
            selectedCategory = cat.id;
            renderCategoryPills();
            renderProjects();
        });
        categoryPills.appendChild(pill);
    });
}

// Filter Projects
function getFilteredProjects() {
    return projects.filter(project => {
        const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
        const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             project.description.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });
}

// Render Projects
function renderProjects() {
    const filtered = getFilteredProjects();
    projectsGrid.innerHTML = '';

    if (filtered.length === 0) {
        noResults.classList.remove('hidden');
        return;
    }

    noResults.classList.add('hidden');

    filtered.forEach((project, idx) => {
        const category = categories.find(c => c.id === project.category);
        const card = document.createElement('div');
        card.className = 'project-card';
        card.style.animationDelay = `${idx * 50}ms`;
        
        card.innerHTML = `
            <div class="project-color-bar ${category.color}"></div>
            <div class="project-card-body">
                <div class="project-header">
                    <div class="project-title-group">
                        <h3 class="project-title">${project.title}</h3>
                        <p class="project-subtitle">${project.subtitle}</p>
                    </div>
                    <svg class="project-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M9 18l6-6-6-6"/>
                    </svg>
                </div>
                <p class="project-description">${project.description}</p>
                <div class="project-tags">
                    <span class="project-tag location">${project.location}</span>
                    <span class="project-tag year">${project.year}</span>
                </div>
                <div class="project-impact">
                    <p class="project-impact-label">Impact:</p>
                    <p class="project-impact-text">${project.impact}</p>
                </div>
                <div class="project-sdg">
                    <span class="project-sdg-badge">${project.sdg}</span>
                </div>
            </div>
        `;

        card.addEventListener('click', () => {
            openModal(project);
        });

        projectsGrid.appendChild(card);
    });
}

// Modal Functions
function openModal(project) {
    selectedProject = project;
    const category = categories.find(c => c.id === project.category);
    
    document.getElementById('modal-color-bar').className = `modal-color-bar ${category.color}`;
    document.getElementById('modal-title').textContent = project.title;
    document.getElementById('modal-subtitle').textContent = project.subtitle;
    document.getElementById('modal-description').textContent = project.description;
    document.getElementById('modal-impact').textContent = project.impact;
    document.getElementById('modal-link').href = project.link;

    const modalTags = document.getElementById('modal-tags');
    modalTags.innerHTML = `
        <span class="modal-tag location">📍 ${project.location}</span>
        <span class="modal-tag year">📅 ${project.year}</span>
        <span class="modal-tag sdg">${project.sdg}</span>
    `;

    projectModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    selectedProject = null;
    projectModal.classList.add('hidden');
    document.body.style.overflow = '';
}

