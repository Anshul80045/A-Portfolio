// script.js

document.addEventListener('DOMContentLoaded', () => {
    
    // --- POPULATE DATA ---

    // 1. Profile Section
    document.getElementById('hero-name').textContent = portfolioData.profile.name;
    document.getElementById('hero-role').textContent = portfolioData.profile.role;
    document.getElementById('hero-desc').textContent = portfolioData.profile.description;
    document.getElementById('hero-img').src = portfolioData.profile.image;
    document.title = `${portfolioData.profile.name} - ${portfolioData.profile.role}`;

    // --- STATIC REVIEWS ---
    const staticReviews = [
        { id: '7', name: 'Vikram Mehta', rating: 5, comment: 'Anshul completely transformed our outdated website into a modern, high-converting platform. His attention to detail and ability to understand our business needs was exceptional. The project was delivered ahead of schedule!', date: new Date(Date.now() - 1 * 86400000).toISOString() },
        { id: '6', name: 'Neha Gupta', rating: 5, comment: 'I hired Anshul to build a custom dashboard for our logistics company. The UI is incredibly intuitive, and the backend is rock solid. He is definitely one of the best freelance developers I have worked with.', date: new Date(Date.now() - 3 * 86400000).toISOString() },
        { id: '5', name: 'Rahul Desai', rating: 4, comment: 'Great communication and solid technical skills. Anshul built our e-commerce store from scratch and integrated all the payment gateways flawlessly. Very happy with the final product.', date: new Date(Date.now() - 7 * 86400000).toISOString() },
        { id: '4', name: 'Sarah Williams', rating: 5, comment: 'Working with Anshul was a breeze. He took our basic Figma designs and turned them into a pixel-perfect, fully responsive web application. His React and Node.js skills are top-tier.', date: new Date(Date.now() - 14 * 86400000).toISOString() },
        { id: '3', name: 'Amit Chawla', rating: 5, comment: 'Highly professional and dedicated. Anshul not only delivered exactly what we asked for but also suggested SEO and performance improvements that significantly boosted our site speed.', date: new Date(Date.now() - 20 * 86400000).toISOString() },
        { id: '2', name: 'Priya Patel', rating: 5, comment: 'The UI/UX design is top-notch. Highly recommend Anshul for any custom web application needs. He is responsive and very easy to work with.', date: new Date(Date.now() - 30 * 86400000).toISOString() },
        { id: '1', name: 'Rohan Sharma', rating: 5, comment: 'Anshul built an incredible e-commerce platform for my business. Very professional and fast delivery! Will definitely hire again.', date: new Date(Date.now() - 45 * 86400000).toISOString() }
    ];

    function loadReviews() {
        const grid = document.getElementById('reviews-grid');
        grid.innerHTML = staticReviews.map(r => `
            <div class="review-card">
                <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
                <p class="review-text">"${r.comment}"</p>
                <div class="review-author">
                    <div class="review-avatar">${r.name.charAt(0).toUpperCase()}</div>
                    <div>
                        <strong>${r.name}</strong>
                        <div style="font-size: 0.8rem; color: var(--text-secondary);">${new Date(r.date).toLocaleDateString()}</div>
                    </div>
                </div>
            </div>
        `).join('');
    }
    loadReviews();

    // 2. Education Section
    const eduList = document.getElementById('education-list');
    portfolioData.education.forEach(edu => {
        const item = document.createElement('div');
        item.className = 'timeline-item';
        item.innerHTML = `
            <div class="timeline-year">${edu.year}</div>
            <h3 class="timeline-degree">${edu.degree}</h3>
            <div class="timeline-institution">${edu.institution}</div>
            <p style="color: var(--text-secondary); font-size: 0.95rem;">${edu.details}</p>
        `;
        eduList.appendChild(item);
    });

    // 3. Projects Section
    const projectsGrid = document.getElementById('projects-grid');
    portfolioData.projects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.innerHTML = `
            <div class="project-img-wrapper">
                <img src="${project.image}" alt="${project.title}" class="project-img">
            </div>
            <div class="project-info">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-desc">${project.description}</p>
                <a href="${project.link}" class="btn-secondary" style="padding: 0.5rem 1rem; font-size: 0.9rem;">View Project</a>
            </div>
        `;
        projectsGrid.appendChild(card);
    });

    // Set current year
    document.getElementById('current-year')?.remove(); // Assuming we removed the span, or keep it if needed. Actually it was removed in HTML cleanup.

    // Hamburger Menu Logic
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const navItems = document.querySelectorAll('.nav-item');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

});
