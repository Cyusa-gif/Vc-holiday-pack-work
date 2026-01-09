# Entertainment Course Registration System

A practical Git & GitHub learning project for SEZERANO ALPHA's Innovate Company Ltd.

## Project Overview

This project demonstrates three key learning outcomes:
1. **Setup Repository** - Basic form creation and Git setup
2. **Manipulate Files** - File operations and branch management
3. **Ship Codes** - Pull requests and merging

## Features

✅ **Entertainment Course Registration Form**
- Full Name validation (letters and spaces only, min 3 chars)
- Email format validation
- Phone number validation (10+ digits)
- Course selection dropdown (6 entertainment courses)
- Experience level selection
- Dynamic field addition for additional interests
- Real-time validation feedback with error messages

✅ **Data Management**
- localStorage integration to persist registrations
- Display all submitted registrations in card format
- Clear all data functionality
- Timestamp tracking for each registration

✅ **Responsive Design**
- Flexbox-based responsive layout
- Works on desktop, tablet, and mobile
- Beautiful gradient header and modern UI
- Smooth animations and transitions

## Form Fields

1. **Full Name** - Text input with validation
2. **Email** - Email input with format check
3. **Phone** - Tel input with format validation
4. **Course** - Dropdown selection
   - Acting & Performance
   - Filmmaking & Cinematography
   - Music Production
   - Dance & Choreography
   - Comedy & Improv
   - Photography Essentials
5. **Experience Level** - Dropdown (Beginner, Intermediate, Advanced)
6. **Additional Interests** - Dynamic fields (add as many as needed)

## Getting Started

### Prerequisites
- Git installed
- GitHub account
- Text editor (VS Code, Sublime, etc.)

### Installation

```bash
# Clone the repository
git clone https://github.com/Cyusa-gif/Vc-holiday-pack-work.git
cd Vc-holiday-pack-work

# Navigate to project folder
cd entertainment-registration

# Open in browser
open index.html  # macOS
start index.html # Windows
```

### Git Commands Reference

```bash
# Check Git version
git --version

# Configure Git
git config --global user.name "Your Name"
git config --global user.email "your@email.com"

# Initialize repository
git init

# Check status
git status

# Add changes
git add .
git add specific-file

# Reset changes
git reset

# Remove files
git rm file.html

# Commit
git commit -m "Descriptive message"
git commit --amend

# Branching
git branch
git branch feature-form-enhance
git checkout feature-form-enhance
git branch -m new-name

# Merging
git fetch origin
git pull origin main
git push origin main
git push -u origin feature-branch

# View history
git log --oneline
```

## File Structure

```
entertainment-registration/
├── index.html          # HTML structure
├── styles.css          # Responsive styling
├── script.js           # Form logic & validation
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

## Technologies Used

- **HTML5** - Semantic markup with 5+ input fields
- **CSS3** - Flexbox for responsive design, gradients, animations
- **JavaScript (Vanilla)** - Form validation, localStorage, DOM manipulation
- **Git** - Version control
- **GitHub** - Repository hosting

## Validation Features

✨ Real-time feedback
✨ Error messages
✨ Input styling (valid/invalid states)
✨ Required field validation
✨ Pattern matching (email, phone, name)

## Data Persistence

All registrations are saved to browser's localStorage:
```javascript
const STORAGE_KEY = 'entertainmentRegistrations';
```

Data format:
```json
{
  "id": 1704900000000,
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "+1 (555) 123-4567",
  "course": "acting",
  "experience": "beginner",
  "additionalInterests": ["singing", "stage presence"],
  "timestamp": "1/9/2026, 10:00:00 AM"
}
```

## Learning Outcomes Achieved

### LO1: Repository Setup
- ✅ Git initialization
- ✅ .gitignore configuration
- ✅ Initial commit
- ✅ Remote repository setup
- ✅ Collaborator invitation

### LO2: File Manipulation
- ✅ Form enhancement with dropdowns
- ✅ Dynamic field JavaScript functionality
- ✅ Improved validation with real-time feedback
- ✅ File creation and modification
- ✅ Branch creation and management
- ✅ Meaningful commit messages

### LO3: Code Shipping
- ✅ localStorage implementation
- ✅ Data display as list
- ✅ Git synchronization (fetch, pull, push)
- ✅ Pull request creation
- ✅ Merge operations
- ✅ Clean commit history

## Collaborators

- nyirinkindimarcel@gmail.com (Invited reviewer)

## Repository

GitHub: [Vc-holiday-pack-work](https://github.com/Cyusa-gif/Vc-holiday-pack-work.git)

## License

Educational Project - SEZERANO ALPHA's Innovate Company Ltd

## Support

For issues or questions, please create a GitHub issue in the repository.

---

**Project Type:** Git & GitHub Learning  
**Duration:** 4 hours per Learning Outcome  
**Created:** January 9, 2026
