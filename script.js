// Portfolio Rendering and Dynamic Behavior
document.addEventListener('DOMContentLoaded', () => {
  // Load instantly from cache
  const cachedData = getPortfolioDataSync();
  renderPortfolio(cachedData);
  
  setupNavigation();
  setupContactForm();
  setupScrollAnimations();
  setupLightbox();

  // Async background sync with Supabase
  getPortfolioData().then(dbData => {
    if (dbData && JSON.stringify(dbData) !== JSON.stringify(cachedData)) {
      renderPortfolio(dbData);
    }
  }).catch(err => console.warn("Supabase background sync skipped:", err));
});

// Render elements using data.js structure
function renderPortfolio(data) {
  // 1. Render Hero Section
  document.getElementById('hero-avatar-img').src = data.profile.avatar;
  document.getElementById('hero-name').textContent = data.profile.name;
  document.getElementById('hero-tagline').textContent = data.profile.tagline;

  // 2. Render About Section Details
  document.getElementById('about-role').textContent = data.profile.role;
  document.getElementById('about-description').textContent = data.profile.about;
  document.getElementById('about-email').textContent = data.profile.email;
  document.getElementById('about-phone').textContent = data.profile.phone;
  document.getElementById('about-address').textContent = data.profile.address;
  document.getElementById('about-linkedin').href = data.profile.linkedin;
  document.getElementById('about-linkedin-text').textContent = data.profile.linkedin.replace('https://', '');

  // Languages Chips
  const langContainer = document.getElementById('languages-chips');
  langContainer.innerHTML = '';
  data.profile.languages.forEach(lang => {
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.textContent = lang;
    langContainer.appendChild(chip);
  });

  // Interests Chips
  const interestContainer = document.getElementById('interests-chips');
  interestContainer.innerHTML = '';
  data.profile.interests.forEach(interest => {
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.textContent = interest;
    interestContainer.appendChild(chip);
  });

  // 3. Render Education Timeline
  const eduTimeline = document.getElementById('education-timeline');
  eduTimeline.innerHTML = '';
  data.education.forEach(edu => {
    const item = document.createElement('div');
    item.className = 'timeline-item';
    item.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-date">${edu.duration}</div>
      <h4 class="timeline-title">${edu.degree}</h4>
      <div class="timeline-sub">${edu.institution} | ${edu.location}</div>
      ${edu.grade ? `<div class="timeline-grade" style="font-size:0.9rem; color:var(--accent-color); font-weight:600;">${edu.grade}</div>` : ''}
    `;
    eduTimeline.appendChild(item);
  });

  // 4. Render Work Experience Timeline
  const expTimeline = document.getElementById('experience-timeline');
  expTimeline.innerHTML = '';
  data.workExperience.forEach(exp => {
    const card = document.createElement('div');
    card.className = 'exp-card';
    
    let bulletsHtml = '';
    exp.highlights.forEach(bullet => {
      bulletsHtml += `<li>${bullet}</li>`;
    });

    card.innerHTML = `
      <div class="exp-header">
        <div class="exp-role-comp">
          <h4>${exp.role}</h4>
          <span>${exp.company} | ${exp.location}</span>
        </div>
        <div class="exp-duration">${exp.duration}</div>
      </div>
      <ul class="exp-bullets">
        ${bulletsHtml}
      </ul>
    `;
    expTimeline.appendChild(card);
  });

  // 5. Render Skills (Separated into columns)
  const skillsContainer = document.getElementById('skills-bars-container');
  skillsContainer.innerHTML = '';
  
  // Left and Right Columns
  const leftCol = document.createElement('div');
  leftCol.className = 'skills-column';
  leftCol.innerHTML = `<h3>Core Marketing & Technical Skills</h3>`;
  
  const rightCol = document.createElement('div');
  rightCol.className = 'skills-column';
  rightCol.innerHTML = `<h3>Creative & Management Skills</h3>`;

  data.skills.forEach((skill, index) => {
    const skillBar = document.createElement('div');
    skillBar.className = 'skill-bar';
    skillBar.innerHTML = `
      <div class="skill-info">
        <span class="skill-name">${skill.name}</span>
        <span class="skill-percentage">${skill.level}%</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" data-level="${skill.level}"></div>
      </div>
    `;

    if (index % 2 === 0) {
      leftCol.appendChild(skillBar);
    } else {
      rightCol.appendChild(skillBar);
    }
  });

  skillsContainer.appendChild(leftCol);
  skillsContainer.appendChild(rightCol);

  // 6. Render Projects & Grid Filtering
  const portfolioGrid = document.getElementById('portfolio-grid');
  portfolioGrid.innerHTML = '';
  
  data.projects.forEach(project => {
    const card = document.createElement('div');
    card.className = 'portfolio-card';
    card.setAttribute('data-category', project.category);
    card.innerHTML = `
      ${project.image ? `<div class="portfolio-card-img"><img src="${project.image}" alt="${project.title}" class="lightbox-trigger" data-caption="${project.title}" loading="lazy"></div>` : ''}
      <div class="portfolio-card-content">
        <div class="project-category">${project.category}</div>
        <h4 class="project-title">${project.title}</h4>
        <p class="project-desc" style="margin-bottom: 20px;">${project.description}</p>
        ${project.link ? `<a href="${project.link}" target="_blank" class="project-link-btn">🔗 View Project</a>` : ''}
      </div>
    `;
    portfolioGrid.appendChild(card);
  });

  // Filter Buttons Hook
  setupPortfolioFilters();

  // 7. Render Certifications Checklist
  const certsGrid = document.getElementById('certifications-grid');
  certsGrid.innerHTML = '';
  data.certifications.forEach(cert => {
    const card = document.createElement('div');
    card.className = 'cert-card';
    card.innerHTML = `
      ${cert.image ? `<img src="${cert.image}" alt="${cert.title}" class="cert-thumb lightbox-trigger" data-caption="${cert.title}" loading="lazy">` : '<div class="cert-icon">📜</div>'}
      <div class="cert-title">${cert.title}</div>
    `;
    certsGrid.appendChild(card);
  });

  // 8. Render Achievements
  const achGrid = document.getElementById('achievements-grid');
  achGrid.innerHTML = '';
  const icons = ['🏆', '📈', '🔥', '🚀', '⭐', '✨'];
  data.achievements.forEach((ach, index) => {
    const card = document.createElement('div');
    card.className = 'achievement-card';
    const icon = icons[index % icons.length];
    card.innerHTML = `
      <div class="ach-icon">${icon}</div>
      <div class="ach-text">${ach.title}</div>
    `;
    achGrid.appendChild(card);
  });

  // 9. Render Contact Cards & References
  document.getElementById('contact-card-email').textContent = data.profile.email;
  document.getElementById('contact-card-phone').textContent = data.profile.phone;
  document.getElementById('contact-card-address').textContent = data.profile.address;

  const refsContainer = document.getElementById('references-container');
  refsContainer.innerHTML = '';
  data.references.forEach(ref => {
    const card = document.createElement('div');
    card.className = 'reference-card';
    
    // Build contact info section dynamically
    let contactInfoHTML = '';
    if (ref.phone) {
      contactInfoHTML += `<span><strong>Phone:</strong> ${ref.phone}</span>`;
    }
    if (ref.email) {
      if (ref.email.includes('@')) {
        contactInfoHTML += `<span><strong>Email:</strong> <a href="mailto:${ref.email}">${ref.email}</a></span>`;
      } else {
        contactInfoHTML += `<span>${ref.email}</span>`;
      }
    }
    if (!ref.phone && !ref.email) {
      contactInfoHTML += `<span style="font-style: italic; color: var(--text-muted); display: block; margin-top: 5px;">Contact details available upon request.</span>`;
    }

    card.innerHTML = `
      <h4>Professional Reference</h4>
      <div class="ref-name">${ref.name}</div>
      <div class="ref-role">${ref.role} | ${ref.institution}</div>
      <div class="ref-contact-info">
        ${contactInfoHTML}
      </div>
    `;
    refsContainer.appendChild(card);
  });
}

// Navigation functionality (Scroll event & Sticky header)
function setupNavigation() {
  const navbarContainer = document.getElementById('navbar-container');
  const heroSection = document.getElementById('home');
  const navLinks = document.querySelectorAll('.nav-links a');
  const menuToggle = document.getElementById('menu-toggle');
  const navLinksContainer = document.getElementById('nav-links-container');

  // Mobile menu toggle
  menuToggle.addEventListener('click', () => {
    navLinksContainer.classList.toggle('active');
  });

  // Sticky Navigation Bar trigger
  window.addEventListener('scroll', () => {
    const heroHeight = heroSection.offsetHeight;
    if (window.scrollY >= heroHeight - 10) {
      navbarContainer.classList.add('fixed');
      document.body.style.paddingTop = navbarContainer.offsetHeight + 'px';
    } else {
      navbarContainer.classList.remove('fixed');
      document.body.style.paddingTop = '0px';
    }

    // Scroll spy: Active section indicators
    let current = '';
    const sections = document.querySelectorAll('section, header');
    const scrollPosition = window.scrollY + navbarContainer.offsetHeight + 100;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
  });

  // Smooth scroll and collapse mobile menu on click
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      navLinksContainer.classList.remove('active');

      const offsetTop = targetSection.offsetTop - navbarContainer.offsetHeight;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    });
  });
}

// Portfolio Category Filter Grid Setup
function setupPortfolioFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle button active classes
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      cards.forEach(card => {
        if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
          card.style.display = 'block';
          // Force a reflow to trigger restart of animation
          card.style.animation = 'none';
          card.offsetHeight; /* trigger reflow */
          card.style.animation = null;
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// Contact form controller (writes to local storage inbox)
function setupContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const subject = document.getElementById('form-subject').value.trim();
    const message = document.getElementById('form-message').value.trim();

    if (!name || !email || !message) {
      showToast('Please fill out all required fields.', 'error');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    if (window.supabaseClient) {
      window.supabaseClient
        .from('inbox_messages')
        .insert([{ name, email, subject: subject || 'No Subject', message }])
        .then(({ error }) => {
          submitBtn.textContent = originalBtnText;
          submitBtn.disabled = false;
          if (error) {
            console.error('Supabase error:', error);
            showToast('Error sending message. Please try again.', 'error');
          } else {
            showToast('Message sent successfully! Thank you.', 'success');
            form.reset();
          }
        })
        .catch(err => {
          submitBtn.textContent = originalBtnText;
          submitBtn.disabled = false;
          console.error('Supabase exception:', err);
          showToast('Error sending message. Please try again.', 'error');
        });
    } else {
      // Local storage fallback
      const data = getPortfolioDataSync();
      const newMessage = {
        id: 'msg_' + Date.now(),
        name,
        email,
        subject: subject || 'No Subject',
        message,
        date: new Date().toLocaleString()
      };
      data.inbox.push(newMessage);
      savePortfolioDataSync(data);
      submitBtn.textContent = originalBtnText;
      submitBtn.disabled = false;
      showToast('Message sent successfully! Thank you.', 'success');
      form.reset();
    }
  });
}

// Scroll Intersection Observer animations
function setupScrollAnimations() {
  // Skill bar loader animation
  const skillSection = document.getElementById('skills');
  if (skillSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fills = entry.target.querySelectorAll('.progress-fill');
          fills.forEach(fill => {
            const level = fill.getAttribute('data-level');
            fill.style.width = level + '%';
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    observer.observe(skillSection);
  }
}

// Create custom Toast Notifications
function showToast(message, type = 'success') {
  let toastContainer = document.getElementById('toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  const icon = type === 'success' ? '✅' : '⚠️';
  toast.innerHTML = `
    <span>${icon}</span>
    <span>${message}</span>
  `;

  toastContainer.appendChild(toast);

  // Remove toast after duration
  setTimeout(() => {
    toast.style.animation = 'slideIn 0.3s ease reverse forwards';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 4000);
}

// Setup Image Lightbox Modal Viewer
function setupLightbox() {
  const lightbox = document.getElementById('image-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');

  if (!lightbox) return;

  // Add listener to all elements with class .lightbox-trigger
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('lightbox-trigger')) {
      lightbox.classList.add('active');
      lightboxImg.src = e.target.src;
      lightboxCaption.textContent = e.target.getAttribute('data-caption') || '';
      document.body.style.overflow = 'hidden'; // block scrolling
    }
  });

  // Close lightbox on button click
  closeBtn.addEventListener('click', () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  });

  // Close lightbox on background click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}
