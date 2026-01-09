// ===== CRIMSON ENTERTAINMENT ACADEMY - SPA APPLICATION =====

// ===== CONSTANTS =====
const STORAGE_KEY = 'crimson_registrations';
const COURSES_DATA = {
    'acting': { name: 'Acting & Performance', duration: '12 weeks', level: 'All Levels' },
    'filmmaking': { name: 'Filmmaking & Cinematography', duration: '16 weeks', level: 'Intermediate+' },
    'music': { name: 'Music Production', duration: '14 weeks', level: 'All Levels' },
    'dance': { name: 'Dance & Choreography', duration: '10 weeks', level: 'All Levels' },
    'comedy': { name: 'Comedy & Improv', duration: '8 weeks', level: 'Beginner+' },
    'photography': { name: 'Photography Essentials', duration: '6 weeks', level: 'Beginner' }
};

// ===== STATE MANAGEMENT =====
let dynamicFieldCount = 0;
let currentPage = 'home';

// ===== DOM ELEMENTS =====
const form = document.getElementById('registrationForm');
const fullNameInput = document.getElementById('fullName');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const courseSelect = document.getElementById('course');
const experienceSelect = document.getElementById('experience');
const addFieldBtn = document.getElementById('addFieldBtn');
const dynamicFieldsContainer = document.getElementById('dynamicFieldsContainer');
const submissionsContainer = document.getElementById('submissionsContainer');
const clearAllBtn = document.getElementById('clearAllBtn');
const navButtons = document.querySelectorAll('.nav-btn');
const pages = document.querySelectorAll('.page');

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    loadSubmissions();
    generateCoursesPage();
});

// ===== EVENT LISTENERS SETUP =====
function setupEventListeners() {
    // Form events
    form.addEventListener('submit', handleFormSubmit);
    addFieldBtn.addEventListener('click', addDynamicField);
    clearAllBtn.addEventListener('click', clearAllData);

    // Input validation
    fullNameInput.addEventListener('blur', () => validateFullName());
    fullNameInput.addEventListener('input', () => validateFullName(false));
    
    emailInput.addEventListener('blur', () => validateEmail());
    emailInput.addEventListener('input', () => validateEmail(false));
    
    phoneInput.addEventListener('blur', () => validatePhone());
    phoneInput.addEventListener('input', () => validatePhone(false));
    
    courseSelect.addEventListener('change', () => validateCourse());
    experienceSelect.addEventListener('change', () => validateExperience());

    // Navigation
    navButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const pageName = e.target.dataset.page;
            navigateTo(pageName);
        });
    });
}

// ===== NAVIGATION (SPA) =====
function navigateTo(pageName) {
    // Update active page
    pages.forEach(page => page.classList.remove('active'));
    document.getElementById(`${pageName}-page`).classList.add('active');

    // Update active nav button
    navButtons.forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-page="${pageName}"]`).classList.add('active');

    // Reset form on navigation away from register
    if (currentPage === 'register' && pageName !== 'register') {
        form.reset();
        dynamicFieldsContainer.innerHTML = '';
        dynamicFieldCount = 0;
        clearValidationStyles();
    }

    currentPage = pageName;
    window.scrollTo(0, 0);
}

// Global function for onclick handlers
function navigateTo(pageName) {
    document.getElementById(`${pageName}-page`).classList.add('active');
    pages.forEach(page => {
        if (page.id !== `${pageName}-page`) {
            page.classList.remove('active');
        }
    });
    navButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.page === pageName) {
            btn.classList.add('active');
        }
    });
    currentPage = pageName;
    window.scrollTo(0, 0);
}

// ===== VALIDATION FUNCTIONS =====
function validateFullName(showError = true) {
    const value = fullNameInput.value.trim();
    const errorEl = document.getElementById('fullNameError');
    
    if (!value) {
        if (showError) {
            errorEl.textContent = 'Full name is required';
            fullNameInput.classList.add('input-invalid');
            fullNameInput.classList.remove('input-valid');
        }
        return false;
    }
    
    if (value.length < 3) {
        if (showError) {
            errorEl.textContent = 'Name must be at least 3 characters';
            fullNameInput.classList.add('input-invalid');
            fullNameInput.classList.remove('input-valid');
        }
        return false;
    }
    
    if (!/^[a-zA-Z\s]+$/.test(value)) {
        if (showError) {
            errorEl.textContent = 'Name can only contain letters and spaces';
            fullNameInput.classList.add('input-invalid');
            fullNameInput.classList.remove('input-valid');
        }
        return false;
    }
    
    errorEl.textContent = '';
    fullNameInput.classList.remove('input-invalid');
    fullNameInput.classList.add('input-valid');
    return true;
}

function validateEmail(showError = true) {
    const value = emailInput.value.trim();
    const errorEl = document.getElementById('emailError');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!value) {
        if (showError) {
            errorEl.textContent = 'Email is required';
            emailInput.classList.add('input-invalid');
            emailInput.classList.remove('input-valid');
        }
        return false;
    }
    
    if (!emailRegex.test(value)) {
        if (showError) {
            errorEl.textContent = 'Please enter a valid email address';
            emailInput.classList.add('input-invalid');
            emailInput.classList.remove('input-valid');
        }
        return false;
    }
    
    errorEl.textContent = '';
    emailInput.classList.remove('input-invalid');
    emailInput.classList.add('input-valid');
    return true;
}

function validatePhone(showError = true) {
    const value = phoneInput.value.trim();
    const errorEl = document.getElementById('phoneError');
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    
    if (!value) {
        if (showError) {
            errorEl.textContent = 'Phone number is required';
            phoneInput.classList.add('input-invalid');
            phoneInput.classList.remove('input-valid');
        }
        return false;
    }
    
    if (!phoneRegex.test(value)) {
        if (showError) {
            errorEl.textContent = 'Please enter a valid phone number (at least 10 digits)';
            phoneInput.classList.add('input-invalid');
            phoneInput.classList.remove('input-valid');
        }
        return false;
    }
    
    errorEl.textContent = '';
    phoneInput.classList.remove('input-invalid');
    phoneInput.classList.add('input-valid');
    return true;
}

function validateCourse(showError = true) {
    const value = courseSelect.value;
    const errorEl = document.getElementById('courseError');
    
    if (!value) {
        if (showError) {
            errorEl.textContent = 'Please select a course';
            courseSelect.classList.add('input-invalid');
            courseSelect.classList.remove('input-valid');
        }
        return false;
    }
    
    errorEl.textContent = '';
    courseSelect.classList.remove('input-invalid');
    courseSelect.classList.add('input-valid');
    return true;
}

function validateExperience(showError = true) {
    const value = experienceSelect.value;
    const errorEl = document.getElementById('experienceError');
    
    if (!value) {
        if (showError) {
            errorEl.textContent = 'Please select experience level';
            experienceSelect.classList.add('input-invalid');
            experienceSelect.classList.remove('input-valid');
        }
        return false;
    }
    
    errorEl.textContent = '';
    experienceSelect.classList.remove('input-invalid');
    experienceSelect.classList.add('input-valid');
    return true;
}

function clearValidationStyles() {
    document.querySelectorAll('.input-valid, .input-invalid').forEach(el => {
        el.classList.remove('input-valid', 'input-invalid');
    });
    document.querySelectorAll('.error-message').forEach(el => {
        el.textContent = '';
    });
}

// ===== DYNAMIC FIELDS =====
function addDynamicField() {
    dynamicFieldCount++;
    const fieldId = `dynamicField${dynamicFieldCount}`;
    
    const fieldGroup = document.createElement('div');
    fieldGroup.className = 'skill-input-group';
    fieldGroup.id = `group${fieldId}`;
    fieldGroup.innerHTML = `
        <input 
            type="text" 
            id="${fieldId}" 
            name="${fieldId}" 
            placeholder="Enter a skill or interest"
        >
        <button type="button" class="skill-remove-btn" onclick="removeDynamicField('group${fieldId}')">Remove</button>
    `;
    
    dynamicFieldsContainer.appendChild(fieldGroup);
}

function removeDynamicField(groupId) {
    const group = document.getElementById(groupId);
    if (group) {
        group.style.opacity = '0';
        group.style.transform = 'translateX(-20px)';
        setTimeout(() => group.remove(), 300);
    }
}

// ===== FORM SUBMISSION =====
function handleFormSubmit(e) {
    e.preventDefault();
    
    const isFullNameValid = validateFullName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isCourseValid = validateCourse();
    const isExperienceValid = validateExperience();
    
    if (!isFullNameValid || !isEmailValid || !isPhoneValid || !isCourseValid || !isExperienceValid) {
        showNotification('❌ Please fix all errors before submitting', 'error');
        return;
    }
    
    const dynamicFields = [];
    const dynamicInputs = dynamicFieldsContainer.querySelectorAll('input[type="text"]');
    dynamicInputs.forEach((input) => {
        if (input.value.trim()) {
            dynamicFields.push(input.value.trim());
        }
    });
    
    const submission = {
        id: Date.now(),
        fullName: fullNameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        course: courseSelect.value,
        experience: experienceSelect.value,
        skills: dynamicFields,
        timestamp: new Date().toLocaleString()
    };
    
    saveSubmission(submission);
    
    form.reset();
    dynamicFieldsContainer.innerHTML = '';
    dynamicFieldCount = 0;
    clearValidationStyles();
    
    showNotification('✅ Registration Successful! Welcome to CRIMSON', 'success');
    
    setTimeout(() => {
        navigateTo('members');
        loadSubmissions();
    }, 1500);
}

// ===== STORAGE FUNCTIONS =====
function saveSubmission(submission) {
    let submissions = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    submissions.push(submission);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
}

function loadSubmissions() {
    const submissions = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    
    submissionsContainer.innerHTML = '';
    
    if (submissions.length === 0) {
        submissionsContainer.innerHTML = `
            <div class="empty-state">
                <span class="empty-icon">👤</span>
                <span>No members yet. Register to be part of CRIMSON elite!</span>
            </div>
        `;
        clearAllBtn.style.display = 'none';
        updateStatistics(submissions);
        return;
    }
    
    clearAllBtn.style.display = 'block';
    
    submissions.forEach(submission => {
        const card = document.createElement('div');
        card.className = 'member-card';
        
        const courseLabel = COURSES_DATA[submission.course]?.name || submission.course;
        const experienceLabel = submission.experience.charAt(0).toUpperCase() + submission.experience.slice(1);
        
        let skillsHtml = '';
        if (submission.skills && submission.skills.length > 0) {
            skillsHtml = `
                <div class="member-skills">
                    <div class="member-skills-title">SKILLS & INTERESTS</div>
                    <div class="skills-list">
                        ${submission.skills.map(skill => `<span class="skill-badge">${skill}</span>`).join('')}
                    </div>
                </div>
            `;
        }
        
        card.innerHTML = `
            <h3>🌟 ${submission.fullName}</h3>
            <div class="member-info">
                <div class="member-info-row">
                    <span class="member-info-label">EMAIL:</span>
                    <span class="member-info-value">${submission.email}</span>
                </div>
                <div class="member-info-row">
                    <span class="member-info-label">PHONE:</span>
                    <span class="member-info-value">${submission.phone}</span>
                </div>
                <div class="member-info-row">
                    <span class="member-info-label">COURSE:</span>
                    <span class="member-info-value">${courseLabel}</span>
                </div>
                <div class="member-info-row">
                    <span class="member-info-label">LEVEL:</span>
                    <span class="member-info-value">${experienceLabel}</span>
                </div>
                <div class="member-info-row">
                    <span class="member-info-label">JOINED:</span>
                    <span class="member-info-value">${submission.timestamp}</span>
                </div>
                ${skillsHtml}
            </div>
        `;
        
        submissionsContainer.appendChild(card);
    });
    
    updateStatistics(submissions);
}

// ===== STATISTICS =====
function updateStatistics(submissions) {
    if (submissions.length === 0) {
        document.getElementById('totalMembers').textContent = '0';
        document.getElementById('popularCourse').textContent = '-';
        document.getElementById('topExperience').textContent = '-';
        document.getElementById('totalSkills').textContent = '0';
        return;
    }
    
    const courseCounts = {};
    const experienceCounts = {};
    let totalSkills = 0;
    
    submissions.forEach(sub => {
        courseCounts[sub.course] = (courseCounts[sub.course] || 0) + 1;
        experienceCounts[sub.experience] = (experienceCounts[sub.experience] || 0) + 1;
        totalSkills += sub.skills ? sub.skills.length : 0;
    });
    
    const mostPopularCourse = Object.keys(courseCounts).reduce((a, b) =>
        courseCounts[a] > courseCounts[b] ? a : b
    );
    
    const topExperience = Object.keys(experienceCounts).reduce((a, b) =>
        experienceCounts[a] > experienceCounts[b] ? a : b
    );
    
    document.getElementById('totalMembers').textContent = submissions.length;
    document.getElementById('popularCourse').textContent = `${COURSES_DATA[mostPopularCourse]?.name || mostPopularCourse} (${courseCounts[mostPopularCourse]})`;
    document.getElementById('topExperience').textContent = topExperience.toUpperCase();
    document.getElementById('totalSkills').textContent = totalSkills;
    
    // Generate charts
    generateCourseChart(courseCounts);
    generateExperienceChart(experienceCounts);
}

function generateCourseChart(courseCounts) {
    const chartContainer = document.getElementById('courseChart');
    chartContainer.innerHTML = '';
    
    Object.entries(courseCounts).forEach(([course, count]) => {
        const bar = document.createElement('div');
        bar.className = 'chart-bar';
        bar.innerHTML = `
            <div class="chart-bar-title">${COURSES_DATA[course]?.name?.split('&')[0].trim() || course}</div>
            <div class="chart-bar-value">${count}</div>
        `;
        chartContainer.appendChild(bar);
    });
}

function generateExperienceChart(experienceCounts) {
    const chartContainer = document.getElementById('experienceChart');
    chartContainer.innerHTML = '';
    
    Object.entries(experienceCounts).forEach(([exp, count]) => {
        const bar = document.createElement('div');
        bar.className = 'chart-bar';
        bar.innerHTML = `
            <div class="chart-bar-title">${exp.toUpperCase()}</div>
            <div class="chart-bar-value">${count}</div>
        `;
        chartContainer.appendChild(bar);
    });
}

// ===== COURSES PAGE GENERATION =====
function generateCoursesPage() {
    const coursesGrid = document.getElementById('detailedCoursesGrid');
    coursesGrid.innerHTML = '';
    
    Object.entries(COURSES_DATA).forEach(([key, course]) => {
        const card = document.createElement('div');
        card.className = 'detailed-course-card';
        card.innerHTML = `
            <div class="detailed-course-header">${course.name.toUpperCase()}</div>
            <div class="detailed-course-body">
                <h3>Course Overview</h3>
                <p>Master the art of ${course.name.toLowerCase()} with our comprehensive program designed for ${course.level.toLowerCase()} learners.</p>
                <div class="course-duration">
                    <strong>Duration:</strong>
                    <span>${course.duration}</span>
                </div>
                <div class="course-level">
                    <strong>Level:</strong>
                    <span>${course.level}</span>
                </div>
            </div>
        `;
        coursesGrid.appendChild(card);
    });
}

// ===== NOTIFICATIONS =====
function showNotification(message, type = 'info') {
    const container = document.getElementById('notificationContainer');
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    container.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 300);
    }, 3500);
}

// ===== CLEAR ALL DATA =====
function clearAllData() {
    if (confirm('⚠️ DELETE ALL DATA? This cannot be undone!')) {
        localStorage.removeItem(STORAGE_KEY);
        loadSubmissions();
        showNotification('🗑️ All data has been cleared', 'info');
    }
}
