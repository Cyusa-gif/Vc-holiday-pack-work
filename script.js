// Form Elements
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

// Storage Key
const STORAGE_KEY = 'entertainmentRegistrations';
let dynamicFieldCount = 0;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadSubmissions();
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    form.addEventListener('submit', handleFormSubmit);
    addFieldBtn.addEventListener('click', addDynamicField);
    clearAllBtn.addEventListener('click', clearAllData);

    // Real-time validation
    fullNameInput.addEventListener('blur', validateFullName);
    emailInput.addEventListener('blur', validateEmail);
    phoneInput.addEventListener('blur', validatePhone);
    courseSelect.addEventListener('change', validateCourse);
    experienceSelect.addEventListener('change', validateExperience);

    // Real-time feedback on input
    fullNameInput.addEventListener('input', () => validateFullName(false));
    emailInput.addEventListener('input', () => validateEmail(false));
    phoneInput.addEventListener('input', () => validatePhone(false));
}

// Validation Functions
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

// Add Dynamic Field
function addDynamicField() {
    dynamicFieldCount++;
    const fieldId = `dynamicField${dynamicFieldCount}`;
    
    const fieldGroup = document.createElement('div');
    fieldGroup.className = 'dynamic-field-group';
    fieldGroup.id = `group${fieldId}`;
    fieldGroup.innerHTML = `
        <label for="${fieldId}">Additional Interest #${dynamicFieldCount}</label>
        <input 
            type="text" 
            id="${fieldId}" 
            name="${fieldId}" 
            placeholder="Enter additional interest or skill"
        >
        <button type="button" class="btn-remove" onclick="removeDynamicField('group${fieldId}')">Remove Field</button>
    `;
    
    dynamicFieldsContainer.appendChild(fieldGroup);
}

// Remove Dynamic Field
function removeDynamicField(groupId) {
    const group = document.getElementById(groupId);
    if (group) {
        group.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => group.remove(), 300);
    }
}

// Handle Form Submit
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Validate all fields
    const isFullNameValid = validateFullName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isCourseValid = validateCourse();
    const isExperienceValid = validateExperience();
    
    if (!isFullNameValid || !isEmailValid || !isPhoneValid || !isCourseValid || !isExperienceValid) {
        alert('Please fix all errors before submitting');
        return;
    }
    
    // Collect dynamic fields
    const dynamicFields = [];
    const dynamicInputs = dynamicFieldsContainer.querySelectorAll('input[type="text"]');
    dynamicInputs.forEach((input, index) => {
        if (input.value.trim()) {
            dynamicFields.push(input.value.trim());
        }
    });
    
    // Create submission object
    const submission = {
        id: Date.now(),
        fullName: fullNameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        course: courseSelect.value,
        experience: experienceSelect.value,
        additionalInterests: dynamicFields,
        timestamp: new Date().toLocaleString()
    };
    
    // Save to localStorage
    saveSubmission(submission);
    
    // Reset form
    form.reset();
    dynamicFieldsContainer.innerHTML = '';
    dynamicFieldCount = 0;
    
    // Clear validation styles
    document.querySelectorAll('.input-valid, .input-invalid').forEach(el => {
        el.classList.remove('input-valid', 'input-invalid');
    });
    
    // Show success message
    alert('✅ Registration successful! Your data has been saved.');
    
    // Reload submissions
    loadSubmissions();
}

// Save Submission to localStorage
function saveSubmission(submission) {
    let submissions = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    submissions.push(submission);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
}

// Load and Display Submissions
function loadSubmissions() {
    const submissions = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    
    submissionsContainer.innerHTML = '';
    
    if (submissions.length === 0) {
        submissionsContainer.innerHTML = '<p class="empty-message">No registrations yet. Submit the form to see your data here.</p>';
        clearAllBtn.style.display = 'none';
        updateStatistics(submissions);
        return;
    }
    
    clearAllBtn.style.display = 'block';
    
    submissions.forEach(submission => {
        const card = document.createElement('div');
        card.className = 'submission-card';
        
        const courseLabel = getCourseLabel(submission.course);
        const experienceLabel = getExperienceLabel(submission.experience);
        
        let additionalHtml = '';
        if (submission.additionalInterests && submission.additionalInterests.length > 0) {
            additionalHtml = `
                <p>
                    <strong>Additional Interests:</strong>
                    <span class="value">${submission.additionalInterests.join(', ')}</span>
                </p>
            `;
        }
        
        card.innerHTML = `
            <h3>📝 ${submission.fullName}</h3>
            <p>
                <strong>Email:</strong>
                <span class="value">${submission.email}</span>
            </p>
            <p>
                <strong>Phone:</strong>
                <span class="value">${submission.phone}</span>
            </p>
            <p>
                <strong>Course:</strong>
                <span class="value">${courseLabel}</span>
            </p>
            <p>
                <strong>Experience:</strong>
                <span class="value">${experienceLabel}</span>
            </p>
            ${additionalHtml}
            <p>
                <strong>Registered:</strong>
                <span class="value">${submission.timestamp}</span>
            </p>
        `;
        
        submissionsContainer.appendChild(card);
    });
    
    updateStatistics(submissions);
}

// Helper Functions
function getCourseLabel(value) {
    const courses = {
        'acting': 'Acting & Performance',
        'filmmaking': 'Filmmaking & Cinematography',
        'music': 'Music Production',
        'dance': 'Dance & Choreography',
        'comedy': 'Comedy & Improv',
        'photography': 'Photography Essentials'
    };
    return courses[value] || value;
}

function getExperienceLabel(value) {
    const experiences = {
        'beginner': 'Beginner',
        'intermediate': 'Intermediate',
        'advanced': 'Advanced'
    };
    return experiences[value] || value;
}

// Clear All Data
function clearAllData() {
    if (confirm('⚠️ Are you sure you want to delete ALL registrations? This cannot be undone.')) {
        localStorage.removeItem(STORAGE_KEY);
        loadSubmissions();
        showNotification('✅ All data has been cleared.');
    }
}

// Update Statistics
function updateStatistics(submissions) {
    if (submissions.length === 0) {
        return;
    }
    
    // Count by course
    const courseCounts = {};
    const experienceCounts = {};
    
    submissions.forEach(sub => {
        courseCounts[sub.course] = (courseCounts[sub.course] || 0) + 1;
        experienceCounts[sub.experience] = (experienceCounts[sub.experience] || 0) + 1;
    });
    
    // Find most popular course
    const mostPopularCourse = Object.keys(courseCounts).reduce((a, b) =>
        courseCounts[a] > courseCounts[b] ? a : b
    );
    
    // Update stat cards
    const statCards = document.querySelectorAll('.stat-card');
    if (statCards.length >= 3) {
        statCards[0].querySelector('.stat-number').textContent = submissions.length;
        statCards[1].querySelector('.stat-value').textContent = getCourseLabel(mostPopularCourse) + ' (' + courseCounts[mostPopularCourse] + ')';
        
        const expDistribution = Object.keys(experienceCounts)
            .map(key => `${getExperienceLabel(key)}: ${experienceCounts[key]}`)
            .join(' | ');
        statCards[2].querySelector('.stat-value').textContent = expDistribution;
    }
}
