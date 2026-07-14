// Admin Panel Dashboard Logic
let localData = null;

// Browser-based image downscaling & compression utility
function compressImage(file, maxWidth, maxHeight, quality) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = (err) => reject(err);
    };
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
}

function compressBase64Image(base64Str, maxWidth, maxHeight, quality) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = base64Str;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;

      if (width > height) {
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
      } else {
        if (height > maxHeight) {
          width = Math.round((width * maxHeight) / height);
          height = maxHeight;
        }
      }

      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = (err) => reject(err);
  });
}

async function optimizeExistingImages() {
  let updated = false;

  // 1. Optimize profile avatar
  if (localData && localData.profile && localData.profile.avatar && localData.profile.avatar.startsWith('data:image/') && localData.profile.avatar.length > 150000) {
    try {
      localData.profile.avatar = await compressBase64Image(localData.profile.avatar, 300, 300, 0.8);
      updated = true;
    } catch(e) { console.error("Failed to compress avatar:", e); }
  }

  // 2. Optimize projects
  if (localData && localData.projects) {
    for (let i = 0; i < localData.projects.length; i++) {
      const proj = localData.projects[i];
      if (proj.image && proj.image.startsWith('data:image/') && proj.image.length > 150000) {
        try {
          proj.image = await compressBase64Image(proj.image, 800, 800, 0.75);
          updated = true;
        } catch(e) { console.error("Failed to compress project image:", e); }
      }
    }
  }

  // 3. Optimize certifications
  if (localData && localData.certifications) {
    for (let i = 0; i < localData.certifications.length; i++) {
      const cert = localData.certifications[i];
      if (cert.image && cert.image.startsWith('data:image/') && cert.image.length > 150000) {
        try {
          cert.image = await compressBase64Image(cert.image, 1000, 1000, 0.75);
          updated = true;
        } catch(e) { console.error("Failed to compress cert image:", e); }
      }
    }
  }

  if (updated) {
    showToast('Optimizing database size for faster loading...', 'info');
    try {
      await savePortfolioData(localData);
      showToast('Database optimized and compressed!', 'success');
      loadProfileData();
      loadProjectsList();
      loadCertsList();
    } catch (err) {
      console.error("Auto-optimize save failed:", err);
    }
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  // 1. Setup Auth Checking
  if (window.supabaseClient) {
    // Check if user is logged in
    const { data: { session } } = await window.supabaseClient.auth.getSession();
    if (!session) {
      showLoginScreen();
    } else {
      hideLoginScreen();
      await initializeDashboard();
    }

    // Listen for auth changes
    window.supabaseClient.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN') {
        hideLoginScreen();
        await initializeDashboard();
      } else if (event === 'SIGNED_OUT') {
        showLoginScreen();
      }
    });

    // Setup Login Form handler
    const loginForm = document.getElementById('admin-login-form');
    if (loginForm) {
      loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value.trim();
        const statusMsg = document.getElementById('login-status');
        statusMsg.textContent = 'Signing in...';

        const { error } = await window.supabaseClient.auth.signInWithPassword({ email, password });
        if (error) {
          statusMsg.textContent = error.message;
        } else {
          statusMsg.textContent = '';
        }
      });
    }

    // Setup Logout handler
    const logoutBtn = document.getElementById('btn-admin-logout');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', async () => {
        await window.supabaseClient.auth.signOut();
      });
    }
  } else {
    // No supabase client loaded, fallback to pure offline local mode
    await initializeDashboard();
  }
});

function showLoginScreen() {
  document.getElementById('admin-login-screen').style.display = 'flex';
}

function hideLoginScreen() {
  document.getElementById('admin-login-screen').style.display = 'none';
}

async function initializeDashboard() {
  localData = await getPortfolioData();
  
  setupNavigation();
  loadProfileData();
  loadExperienceList();
  loadSkillsList();
  loadProjectsList();
  loadCertsList();
  loadAchievementsList();
  loadReferencesList();
  loadInbox();
  setupBackupRestore();
  setupForms();

  // Run database background compression/optimization for large images
  setTimeout(() => {
    optimizeExistingImages();
  }, 1000);
}

// Sidebar Navigation switcher
function setupNavigation() {
  const menuItems = document.querySelectorAll('.menu-item');
  const sections = document.querySelectorAll('.panel-section');
  const sidebar = document.getElementById('sidebar');
  const mobileToggle = document.getElementById('mobile-toggle');

  // Sidebar link switches
  menuItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetId = item.getAttribute('data-target');
      
      menuItems.forEach(i => i.classList.remove('active'));
      sections.forEach(s => s.classList.remove('active'));
      
      item.classList.add('active');
      document.getElementById(targetId).classList.add('active');
      
      // Update page header
      const pageTitle = document.getElementById('panel-page-title');
      pageTitle.textContent = item.textContent.trim().replace(/^[^a-zA-Z0-9]+\s*/, '').trim();

      // Collapse mobile menu
      sidebar.classList.remove('active');
    });
  });

  // Mobile menu button
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      sidebar.classList.toggle('active');
    });
  }
}

// 1. Load Profile section data
function loadProfileData() {
  const profile = localData.profile;
  document.getElementById('profile-name').value = profile.name;
  document.getElementById('profile-role').value = profile.role;
  document.getElementById('profile-tagline').value = profile.tagline;
  document.getElementById('profile-about').value = profile.about;
  document.getElementById('profile-email').value = profile.email;
  document.getElementById('profile-phone').value = profile.phone;
  document.getElementById('profile-address').value = profile.address;
  document.getElementById('profile-linkedin').value = profile.linkedin;
  document.getElementById('profile-languages').value = profile.languages.join(', ');
  document.getElementById('profile-interests').value = profile.interests.join(', ');
  
  // Avatar preview
  document.getElementById('avatar-img-preview').src = profile.avatar;
  
  // Listen to photo upload
  const fileInput = document.getElementById('avatar-upload');
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5000000) {
        showToast('Image size exceeds 5MB limit.', 'error');
        return;
      }
      showToast('Optimizing avatar image...', 'info');
      compressImage(file, 300, 300, 0.8).then(base64Str => {
        document.getElementById('avatar-img-preview').src = base64Str;
        localData.profile.avatar = base64Str;
        showToast('Avatar optimized!', 'success');
      }).catch(err => {
        showToast('Image compression failed.', 'error');
        console.error(err);
      });
    }
  });
}

// 2. Load Work Experience list
function loadExperienceList() {
  const container = document.getElementById('experience-list');
  container.innerHTML = '';
  
  localData.workExperience.forEach((exp, idx) => {
    const card = document.createElement('div');
    card.className = 'list-item-card';
    card.setAttribute('data-index', idx);
    card.innerHTML = `
      <button type="button" class="btn-remove-item" onclick="removeExperience(${idx})" title="Remove item">×</button>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label">Role *</label>
          <input type="text" class="form-control exp-role" value="${exp.role}" required>
        </div>
        <div class="form-group">
          <label class="form-label">Company / Client *</label>
          <input type="text" class="form-control exp-company" value="${exp.company}" required>
        </div>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label">Location</label>
          <input type="text" class="form-control exp-location" value="${exp.location}">
        </div>
        <div class="form-group">
          <label class="form-label">Duration *</label>
          <input type="text" class="form-control exp-duration" value="${exp.duration}" required>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Highlights / Bullet points (one per line) *</label>
        <textarea class="form-control exp-highlights" required>${exp.highlights.join('\n')}</textarea>
      </div>
    `;
    container.appendChild(card);
  });
}

window.addExperience = function() {
  localData.workExperience.push({
    id: 'exp_' + Date.now(),
    role: 'New Role',
    company: 'New Company',
    location: 'Surat',
    duration: 'Jan 2026 - Present',
    highlights: ['Created marketing collateral.', 'Analyzed campaign metrics.']
  });
  loadExperienceList();
};

window.removeExperience = function(idx) {
  localData.workExperience.splice(idx, 1);
  loadExperienceList();
};

// 3. Load Skills list
function loadSkillsList() {
  const container = document.getElementById('skills-list');
  container.innerHTML = '';

  localData.skills.forEach((skill, idx) => {
    const card = document.createElement('div');
    card.className = 'list-item-card';
    card.setAttribute('data-index', idx);
    card.innerHTML = `
      <button type="button" class="btn-remove-item" onclick="removeSkill(${idx})" title="Remove item">×</button>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label">Skill Name *</label>
          <input type="text" class="form-control skill-name" value="${skill.name}" required>
        </div>
        <div class="form-group">
          <label class="form-label">Proficiency Level (0-100%) *</label>
          <input type="number" class="form-control skill-level" min="0" max="100" value="${skill.level}" required>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

window.addSkill = function() {
  localData.skills.push({ name: 'New Skill', level: 80 });
  loadSkillsList();
};

window.removeSkill = function(idx) {
  localData.skills.splice(idx, 1);
  loadSkillsList();
};

// 4. Load Projects list
function loadProjectsList() {
  const container = document.getElementById('projects-list');
  container.innerHTML = '';

  localData.projects.forEach((proj, idx) => {
    const card = document.createElement('div');
    card.className = 'list-item-card';
    card.setAttribute('data-index', idx);
    card.innerHTML = `
      <button type="button" class="btn-remove-item" onclick="removeProject(${idx})" title="Remove item">×</button>
      
      <div class="avatar-edit-container" style="margin-bottom: 20px; gap: 15px; align-items: start;">
        <div class="proj-preview-box" style="max-width: 200px; max-height: 150px; border-radius: 4px; overflow: hidden; border: 1px solid var(--border-color); background-color: var(--bg-admin-base); display: flex; align-items: center; justify-content: center;">
          <img class="proj-img-preview" src="${proj.image || ''}" alt="Project Image Preview" style="max-width: 100%; max-height: 150px; object-fit: contain; width: auto; height: auto;">
        </div>
        <div>
          <p style="font-weight: 600; margin-bottom: 5px;">Work / Project Image</p>
          <label class="custom-file-upload" style="padding: 6px 12px; font-size: 0.85rem;">
            Upload Image
            <input type="file" class="proj-image-upload" accept="image/*" onchange="uploadProjectImage(event, ${idx})" style="display: none;">
          </label>
        </div>
      </div>

      <div class="form-grid">
        <div class="form-group" style="grid-column: span 2;">
          <label class="form-label">Project Title *</label>
          <input type="text" class="form-control proj-title" value="${proj.title}" required>
        </div>
        <div class="form-group">
          <label class="form-label">Category *</label>
          <select class="form-control proj-category">
            <option value="Social Media" ${proj.category === 'Social Media' ? 'selected' : ''}>Social Media</option>
            <option value="Paid Ads" ${proj.category === 'Paid Ads' ? 'selected' : ''}>Paid Ads</option>
            <option value="SEO/Content" ${proj.category === 'SEO/Content' ? 'selected' : ''}>SEO/Content</option>
            <option value="Other" ${proj.category === 'Other' ? 'selected' : ''}>Other</option>
          </select>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Project Description *</label>
        <textarea class="form-control proj-desc" required>${proj.description}</textarea>
      </div>
      <div class="form-group">
        <label class="form-label">Project Canva / Work Link (Optional)</label>
        <input type="url" class="form-control proj-link" value="${proj.link || ''}" placeholder="https://canva.com/... or https://youtube.com/...">
      </div>
    `;
    container.appendChild(card);
  });
}

window.uploadProjectImage = function(event, idx) {
  const file = event.target.files[0];
  if (file) {
    if (file.size > 5000000) {
      showToast('Image size exceeds 5MB limit.', 'error');
      return;
    }
    showToast('Optimizing project image...', 'info');
    compressImage(file, 800, 800, 0.75).then(base64Str => {
      localData.projects[idx].image = base64Str;
      loadProjectsList();
      showToast('Project image optimized!', 'success');
    }).catch(err => {
      showToast('Image compression failed.', 'error');
      console.error(err);
    });
  }
};

window.addProject = function() {
  localData.projects.push({
    id: 'proj_' + Date.now(),
    title: 'New Campaign Project',
    description: 'Detailed description of activities and achievements.',
    category: 'Social Media',
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='250' viewBox='0 0 400 250'><rect width='100%' height='100%' fill='%231b2336'/><path d='M80 180 L160 110 L240 140 L320 60' fill='none' stroke='%23f59e0b' stroke-width='4'/><circle cx='80' cy='180' r='6' fill='%23ffffff'/><circle cx='160' cy='110' r='6' fill='%23ffffff'/><circle cx='240' cy='140' r='6' fill='%23ffffff'/><circle cx='320' cy='60' r='6' fill='%23ffffff'/><text x='50%' y='85%' font-family='Arial, sans-serif' font-size='16' fill='%239ca3af' text-anchor='middle'>Digital Marketing Campaign</text></svg>",
    link: ""
  });
  loadProjectsList();
};

window.removeProject = function(idx) {
  localData.projects.splice(idx, 1);
  loadProjectsList();
};

// 5. Load Certifications list
function loadCertsList() {
  const container = document.getElementById('certs-list');
  container.innerHTML = '';

  localData.certifications.forEach((cert, idx) => {
    const card = document.createElement('div');
    card.className = 'list-item-card';
    card.setAttribute('data-index', idx);
    card.innerHTML = `
      <button type="button" class="btn-remove-item" onclick="removeCert(${idx})" title="Remove item">×</button>
      
      <div class="avatar-edit-container" style="margin-bottom: 20px; gap: 15px; align-items: start;">
        <div class="cert-preview-box" style="max-width: 200px; max-height: 150px; border-radius: 4px; overflow: hidden; border: 1px solid var(--border-color); background-color: var(--bg-admin-base); display: flex; align-items: center; justify-content: center;">
          <img class="cert-img-preview" src="${cert.image || ''}" alt="Certificate Preview" style="max-width: 100%; max-height: 150px; object-fit: contain; width: auto; height: auto;">
        </div>
        <div>
          <p style="font-weight: 600; margin-bottom: 5px;">Certificate Image</p>
          <label class="custom-file-upload" style="padding: 6px 12px; font-size: 0.85rem;">
            Upload Image
            <input type="file" class="cert-image-upload" accept="image/*" onchange="uploadCertImage(event, ${idx})" style="display: none;">
          </label>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Certification Details *</label>
        <input type="text" class="form-control cert-title" value="${cert.title}" required>
      </div>
    `;
    container.appendChild(card);
  });
}

window.uploadCertImage = function(event, idx) {
  const file = event.target.files[0];
  if (file) {
    if (file.size > 5000000) {
      showToast('Image size exceeds 5MB limit.', 'error');
      return;
    }
    showToast('Optimizing certificate image...', 'info');
    compressImage(file, 1000, 1000, 0.75).then(base64Str => {
      localData.certifications[idx].image = base64Str;
      loadCertsList();
      showToast('Certificate image optimized!', 'success');
    }).catch(err => {
      showToast('Image compression failed.', 'error');
      console.error(err);
    });
  }
};

window.addCert = function() {
  localData.certifications.push({
    id: 'cert_' + Date.now(),
    title: 'Digital Marketing Credentials – Example Institute',
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='280' viewBox='0 0 400 280'><rect width='100%' height='100%' fill='%23121824' stroke='%23f59e0b' stroke-width='8'/><rect x='15' y='15' width='370' height='250' fill='none' stroke='%23262f45' stroke-width='2'/><text x='50%' y='35%' font-family='Georgia, serif' font-size='20' fill='%23f59e0b' font-weight='bold' text-anchor='middle'>CERTIFICATE</text><text x='50%' y='55%' font-family='Arial, sans-serif' font-size='12' fill='%239ca3af' text-anchor='middle'>OF ACHIEVEMENT</text><line x1='100' y1='180' x2='300' y2='180' stroke='%23262f45' stroke-width='1'/><circle cx='200' cy='210' r='20' fill='%23f59e0b'/><path d='M192 225 L200 205 L208 225 Z' fill='%23d97706'/></svg>"
  });
  loadCertsList();
};

window.removeCert = function(idx) {
  localData.certifications.splice(idx, 1);
  loadCertsList();
};

// 6. Load Achievements list
function loadAchievementsList() {
  const container = document.getElementById('achievements-list');
  container.innerHTML = '';

  localData.achievements.forEach((ach, idx) => {
    const card = document.createElement('div');
    card.className = 'list-item-card';
    card.setAttribute('data-index', idx);
    card.innerHTML = `
      <button type="button" class="btn-remove-item" onclick="removeAchievement(${idx})" title="Remove item">×</button>
      <div class="form-group">
        <label class="form-label">Achievement Text *</label>
        <input type="text" class="form-control ach-title" value="${ach.title}" required>
      </div>
    `;
    container.appendChild(card);
  });
}

window.addAchievement = function() {
  localData.achievements.push({
    id: 'ach_' + Date.now(),
    title: 'Generated significant traffic metrics for target domains'
  });
  loadAchievementsList();
};

window.removeAchievement = function(idx) {
  localData.achievements.splice(idx, 1);
  loadAchievementsList();
};

// 7. Load References list
function loadReferencesList() {
  const container = document.getElementById('references-list');
  container.innerHTML = '';

  localData.references.forEach((ref, idx) => {
    const card = document.createElement('div');
    card.className = 'list-item-card';
    card.setAttribute('data-index', idx);
    card.innerHTML = `
      <button type="button" class="btn-remove-item" onclick="removeReference(${idx})" title="Remove item">×</button>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label">Reference Name *</label>
          <input type="text" class="form-control ref-name" value="${ref.name}" required>
        </div>
        <div class="form-group">
          <label class="form-label">Role *</label>
          <input type="text" class="form-control ref-role" value="${ref.role}" required>
        </div>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label">Institution / Organization *</label>
          <input type="text" class="form-control ref-institution" value="${ref.institution}" required>
        </div>
        <div class="form-group">
          <label class="form-label">Phone Number</label>
          <input type="text" class="form-control ref-phone" value="${ref.phone}">
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Email Address / Contact Info (Optional)</label>
        <input type="text" class="form-control ref-email" value="${ref.email || ''}" placeholder="e.g. contact@institution.com or Contact details available upon request.">
      </div>
    `;
    container.appendChild(card);
  });
}

window.addReference = function() {
  localData.references.push({
    id: 'ref_' + Date.now(),
    name: 'New Reference Person',
    role: 'Professor / Director',
    institution: 'University / Company',
    phone: '',
    email: ''
  });
  loadReferencesList();
};

window.removeReference = function(idx) {
  localData.references.splice(idx, 1);
  loadReferencesList();
};

// 8. Inbox panel setup
function loadInbox() {
  const container = document.getElementById('inbox-list');
  container.innerHTML = '<div style="text-align:center; padding: 20px;">Loading messages...</div>';

  fetchInboxMessages().then(messages => {
    container.innerHTML = '';
    if (messages.length === 0) {
      container.innerHTML = `<div class="empty-state">No messages in your inbox.</div>`;
      return;
    }

    messages.forEach((msg) => {
      const card = document.createElement('div');
      card.className = 'message-card';
      const msgId = msg.id;
      const msgDate = msg.created_at ? new Date(msg.created_at).toLocaleString() : (msg.date || '');
      card.innerHTML = `
        <button type="button" class="btn-remove-item" onclick="deleteMessage('${msgId}')" title="Delete message">×</button>
        <div class="message-header">
          <div>
            <span class="msg-sender">${msg.name}</span>
            <span class="msg-email">&lt;${msg.email}&gt;</span>
          </div>
          <span class="msg-date">${msgDate}</span>
        </div>
        <div class="msg-subject">Subject: ${msg.subject}</div>
        <div class="msg-body">${msg.message}</div>
      `;
      container.appendChild(card);
    });
  }).catch(err => {
    container.innerHTML = `<div class="empty-state" style="color: var(--danger-color);">Failed to load messages from cloud.</div>`;
  });
}

window.deleteMessage = function(id) {
  const parsedId = isNaN(id) ? id : parseInt(id, 10);
  deleteInboxMessage(parsedId).then(() => {
    loadInbox();
    showToast('Message deleted.', 'success');
  }).catch(err => {
    showToast('Error deleting message: ' + err.message, 'error');
  });
};

window.clearInbox = function() {
  if (confirm('Are you sure you want to delete all messages?')) {
    clearAllInboxMessages().then(() => {
      loadInbox();
      showToast('Inbox cleared.', 'success');
    }).catch(err => {
      showToast('Error clearing inbox: ' + err.message, 'error');
    });
  }
};

// Forms submit handlers
function setupForms() {
  // Profile Submit
  document.getElementById('profile-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Saving...';
    submitBtn.disabled = true;

    localData.profile.name = document.getElementById('profile-name').value.trim();
    localData.profile.role = document.getElementById('profile-role').value.trim();
    localData.profile.tagline = document.getElementById('profile-tagline').value.trim();
    localData.profile.about = document.getElementById('profile-about').value.trim();
    localData.profile.email = document.getElementById('profile-email').value.trim();
    localData.profile.phone = document.getElementById('profile-phone').value.trim();
    localData.profile.address = document.getElementById('profile-address').value.trim();
    localData.profile.linkedin = document.getElementById('profile-linkedin').value.trim();
    localData.profile.languages = document.getElementById('profile-languages').value.split(',').map(s => s.trim()).filter(Boolean);
    localData.profile.interests = document.getElementById('profile-interests').value.split(',').map(s => s.trim()).filter(Boolean);

    try {
      await savePortfolioData(localData);
      showToast('Profile data saved successfully!', 'success');
    } catch (err) {
      console.error(err);
      showToast('Failed to save to cloud: ' + err.message, 'error');
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });

  // Experience Submit
  document.getElementById('experience-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Saving...';
    submitBtn.disabled = true;

    const cards = document.querySelectorAll('#experience-list .list-item-card');
    const newList = [];

    cards.forEach(card => {
      const idx = card.getAttribute('data-index');
      const role = card.querySelector('.exp-role').value.trim();
      const company = card.querySelector('.exp-company').value.trim();
      const location = card.querySelector('.exp-location').value.trim();
      const duration = card.querySelector('.exp-duration').value.trim();
      const highlights = card.querySelector('.exp-highlights').value.split('\n').map(s => s.trim()).filter(Boolean);

      newList.push({
        id: localData.workExperience[idx]?.id || 'exp_' + Date.now() + Math.random(),
        role,
        company,
        location,
        duration,
        highlights
      });
    });

    localData.workExperience = newList;
    try {
      await savePortfolioData(localData);
      loadExperienceList();
      showToast('Experience records saved!', 'success');
    } catch (err) {
      console.error(err);
      showToast('Failed to save to cloud: ' + err.message, 'error');
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });

  // Skills Submit
  document.getElementById('skills-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Saving...';
    submitBtn.disabled = true;

    const cards = document.querySelectorAll('#skills-list .list-item-card');
    const newList = [];

    cards.forEach(card => {
      const name = card.querySelector('.skill-name').value.trim();
      const level = parseInt(card.querySelector('.skill-level').value);

      newList.push({ name, level });
    });

    localData.skills = newList;
    try {
      await savePortfolioData(localData);
      loadSkillsList();
      showToast('Skills configuration saved!', 'success');
    } catch (err) {
      console.error(err);
      showToast('Failed to save to cloud: ' + err.message, 'error');
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });

  // Projects Submit
  document.getElementById('projects-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Saving...';
    submitBtn.disabled = true;

    const cards = document.querySelectorAll('#projects-list .list-item-card');
    const newList = [];

    cards.forEach(card => {
      const idx = card.getAttribute('data-index');
      const title = card.querySelector('.proj-title').value.trim();
      const category = card.querySelector('.proj-category').value;
      const description = card.querySelector('.proj-desc').value.trim();
      const image = localData.projects[idx]?.image || '';
      const link = card.querySelector('.proj-link').value.trim();

      newList.push({
        id: localData.projects[idx]?.id || 'proj_' + Date.now() + Math.random(),
        title,
        description,
        category,
        image,
        link
      });
    });

    localData.projects = newList;
    try {
      await savePortfolioData(localData);
      loadProjectsList();
      showToast('Projects database updated!', 'success');
    } catch (err) {
      console.error(err);
      showToast('Failed to save to cloud: ' + err.message, 'error');
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });

  // Credentials Submit
  document.getElementById('credentials-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Saving...';
    submitBtn.disabled = true;
    
    // Certs list
    const certCards = document.querySelectorAll('#certs-list .list-item-card');
    const newCerts = [];
    certCards.forEach(card => {
      const idx = card.getAttribute('data-index');
      const title = card.querySelector('.cert-title').value.trim();
      const image = localData.certifications[idx]?.image || '';
      newCerts.push({
        id: localData.certifications[idx]?.id || 'cert_' + Date.now() + Math.random(),
        title,
        image
      });
    });

    // Achievements list
    const achCards = document.querySelectorAll('#achievements-list .list-item-card');
    const newAchs = [];
    achCards.forEach(card => {
      const idx = card.getAttribute('data-index');
      const title = card.querySelector('.ach-title').value.trim();
      newAchs.push({
        id: localData.achievements[idx]?.id || 'ach_' + Date.now() + Math.random(),
        title
      });
    });

    localData.certifications = newCerts;
    localData.achievements = newAchs;
    try {
      await savePortfolioData(localData);
      loadCertsList();
      loadAchievementsList();
      showToast('Credentials & highlights saved!', 'success');
    } catch (err) {
      console.error(err);
      showToast('Failed to save to cloud: ' + err.message, 'error');
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });

  // References Submit
  document.getElementById('references-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Saving...';
    submitBtn.disabled = true;

    const cards = document.querySelectorAll('#references-list .list-item-card');
    const newList = [];

    cards.forEach(card => {
      const idx = card.getAttribute('data-index');
      const name = card.querySelector('.ref-name').value.trim();
      const role = card.querySelector('.ref-role').value.trim();
      const institution = card.querySelector('.ref-institution').value.trim();
      const phone = card.querySelector('.ref-phone').value.trim();
      const email = card.querySelector('.ref-email').value.trim();

      newList.push({
        id: localData.references[idx]?.id || 'ref_' + Date.now() + Math.random(),
        name,
        role,
        institution,
        phone,
        email
      });
    });

    localData.references = newList;
    try {
      await savePortfolioData(localData);
      loadReferencesList();
      showToast('Reference records saved!', 'success');
    } catch (err) {
      console.error(err);
      showToast('Failed to save to cloud: ' + err.message, 'error');
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });
}

// Backup & Restore handlers
function setupBackupRestore() {
  // Export JSON file
  document.getElementById('btn-export-backup').addEventListener('click', () => {
    const dataStr = JSON.stringify(localData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'rachit_portfolio_data_backup.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    showToast('Backup JSON downloaded!', 'success');
  });

  // Import JSON file
  const fileInput = document.getElementById('import-file');
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function(evt) {
        try {
          const parsedData = JSON.parse(evt.target.result);
          
          // Basic schema verification
          if (parsedData.profile && parsedData.skills && parsedData.projects) {
            savePortfolioData(parsedData).then(() => {
              localData = parsedData;
              
              // Reload all
              loadProfileData();
              loadExperienceList();
              loadSkillsList();
              loadProjectsList();
              loadCertsList();
              loadAchievementsList();
              loadReferencesList();
              loadInbox();
              
              showToast('Backup restored successfully!', 'success');
              fileInput.value = ''; // clear input
            }).catch(err => {
              showToast('Failed to restore to cloud: ' + err.message, 'error');
            });
          } else {
            showToast('Invalid file structure. Verify backup file schema.', 'error');
          }
        } catch (err) {
          showToast('Failed to parse JSON backup file.', 'error');
        }
      };
      reader.readAsText(file);
    }
  });
}

// Custom Admin Panel Toast notifications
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
