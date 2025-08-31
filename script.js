// Function to handle tab switching in the "About Me" section
function setupTabSwitching() {
    const tabLinks = document.querySelectorAll('.tab-links');
    const tabContents = document.querySelectorAll('.tab-contents');

    tabLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            const tabName = event.currentTarget.dataset.tabName;
            
            tabLinks.forEach(l => l.classList.remove('active-link'));
            tabContents.forEach(c => c.classList.remove('active-tab'));

            event.currentTarget.classList.add('active-link');
            document.getElementById(tabName).classList.add('active-tab');
        });
    });
}

// Rewritten function to render dynamic, interactive content
function renderDynamicContent() {
    const skillsContainer = document.getElementById('skills');
    const experienceContainer = document.getElementById('experience');
    const educationContainer = document.getElementById('education');

    // Render Skills as a grid of cards with brand colors
    const skillsHTML = skillsData.map(skill => `
        <div class="skill-card" style="--skill-color: ${skill.color};">
            <i class="${skill.icon}"></i>
            <h3>${skill.title}</h3>
        </div>
    `).join('');
    skillsContainer.innerHTML = `<div class="skills-grid">${skillsHTML}</div>`;

    // Helper function to create timeline items with animation delays
    const createTimelineItem = (item, index) => `
        <div class="timeline-item fade-in" style="transition-delay: ${index * 150}ms;">
            <div class="timeline-content">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
            </div>
        </div>
    `;

    // Render Experience and Education as timelines
    experienceContainer.innerHTML = `<div class="timeline">${experienceData.map(createTimelineItem).join('')}</div>`;
    educationContainer.innerHTML = `<div class="timeline">${educationData.map(createTimelineItem).join('')}</div>`;
}

// Function to render project cards into the portfolio section
function renderProjects() {
    const workList = document.querySelector('.work-list');
    if (!workList) return;

    workList.innerHTML = projectsData.map(project => `
        <div class="work" data-project-id="${project.id}">
            <i class="project-icon ${project.icon}"></i> 
            <div class="layer">
                <h3>${project.title}</h3>
                <a class="project-link-icon"><i class="fas fa-external-link-alt"></i></a>
            </div>
        </div>
    `).join('');
}


// Setup typing animation using Typed.js library
function setupTypedAnimation() {
    const options = {
        strings: ["a Java Developer.", "a Problem Solver.", "a Lifelong Learner."],
        typeSpeed: 50,
        backSpeed: 25,
        loop: true,
    };
    new Typed('#typed-text', options);
}

// Functions for mobile navigation (hamburger menu)
const sidemenu = document.getElementById('sidemenu');
function openmenu() {
    sidemenu.style.right = "0";
}
function closemenu() {
    sidemenu.style.right = "-200px";
}

// Logic for fade-in animations on scroll using Intersection Observer
function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 }); // Trigger when 10% of the element is visible

    // Observes main sections AND the individual timeline items
    document.querySelectorAll('.fade-in').forEach(element => {
        observer.observe(element);
    });
}

// Handle contact form submission
function setupContactForm() {
    const form = document.querySelector('form[action*="formspree"]');
    const msg = document.getElementById('msg');
    
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            
            try {
                const response = await fetch(form.action, {
                    method: form.method,
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                
                if (response.ok) {
                    msg.innerHTML = "Message sent successfully!";
                    form.reset();
                } else {
                    msg.innerHTML = "Oops! There was a problem.";
                }
            } catch (error) {
                msg.innerHTML = "Oops! There was a problem.";
            }

            setTimeout(() => { msg.innerHTML = "" }, 5000);
        });
    }
}

// Logic for the project modal
function setupPortfolioModal() {
    const modal = document.getElementById('project-modal');
    const overlay = document.getElementById('modal-overlay');
    const closeBtn = document.getElementById('modal-close-btn');
    const workList = document.querySelector('.work-list');

    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalTechStack = document.getElementById('modal-tech-stack');

    if (!modal || !overlay || !closeBtn || !workList) return;

    const openModal = (projectId) => {
        const project = projectsData.find(p => p.id === projectId);
        if (!project) return;

        // Clear previous GitHub button if it exists
        const existingBtn = modal.querySelector('.modal-btn');
        if (existingBtn) {
            existingBtn.remove();
        }

        modalTitle.textContent = project.title;
        modalDescription.textContent = project.description;
        modalTechStack.innerHTML = project.techStack.map(tech => `<span>${tech}</span>`).join('');
        
        // --- NEW: Add GitHub button if link exists ---
        if (project.githubLink) {
            const githubButton = `
                <a href="${project.githubLink}" target="_blank" class="btn modal-btn">
                    <i class="fa-brands fa-github"></i> View on GitHub
                </a>`;
            modalDescription.insertAdjacentHTML('afterend', githubButton);
        }

        modal.classList.add('open');
        overlay.classList.add('open');
    };

    const closeModal = () => {
        modal.classList.remove('open');
        overlay.classList.remove('open');
    };

    workList.addEventListener('click', (e) => {
        const linkIcon = e.target.closest('.project-link-icon');
        if (linkIcon) {
            const projectCard = linkIcon.closest('.work');
            const projectId = projectCard.dataset.projectId;
            openModal(projectId);
        }
    });

    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', closeModal);
}


// Run all setup functions when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    setupTabSwitching();
    renderDynamicContent();
    renderProjects();
    setupTypedAnimation();
    setupScrollAnimations();
    setupContactForm();
    setupPortfolioModal();
});

