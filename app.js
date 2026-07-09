document.addEventListener('DOMContentLoaded', () => {
    function escapeHTML(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    // ----------------------------------------------------
    // 0. Splash/Transition Screen Multilingual Character Cipher Animation
    // ----------------------------------------------------
    const splashScreen = document.getElementById('splash-screen');
    const splashWord = document.getElementById('splash-word');
    
    if (splashScreen && splashWord) {
        // Aligned character pools representing translations of knowledge/gnosis in various languages:
        // Languages mapped: English (Gnosis), Greek (Γνώσις), Russian (Знание), Sanskrit (ज्ञानम्), Arabic (عرفاني), French (Savoir), Latin (Cognis), Japanese (知識/悟/智)
        const characterSlots = [
            ['Γ', 'З', 'ज', 'ع', 'C', 'S', '知', 'G'], // Slot 0 -> resolves to G
            ['ν', 'н', 'ञ', 'ر', 'o', 'a', '識', 'n'], // Slot 1 -> resolves to n
            ['ώ', 'а', 'ा', 'ف', 'g', 'v', '門', 'o'], // Slot 2 -> resolves to o
            ['σ', 'н', 'न', 'ا', 'n', 'o', '悟', 's'], // Slot 3 -> resolves to s
            ['ι', 'и', 'म', 'ن', 'i', 'i', '覚', 'i'], // Slot 4 -> resolves to i
            ['ς', 'е', '्', 'ي', 's', 'r', '智', 's']  // Slot 5 -> resolves to s
        ];

        const finalWord = 'Gnosis';
        splashWord.innerHTML = '';
        
        // Render initial empty span structure
        const letterSpans = [];
        for (let i = 0; i < finalWord.length; i++) {
            const span = document.createElement('span');
            span.className = 'splash-letter';
            span.textContent = finalWord[i];
            splashWord.appendChild(span);
            letterSpans.push(span);
        }

        const activeIntervals = [];

        // Start cycling each character slot independently with a stagger
        letterSpans.forEach((span, slotIndex) => {
            const chars = characterSlots[slotIndex];
            let charIndex = 0;
            let fontIndex = 0;

            setTimeout(() => {
                const interval = setInterval(() => {
                    // Update content
                    span.textContent = chars[charIndex];
                    
                    // Cycle font formats (0 to 4)
                    span.className = 'splash-letter';
                    fontIndex = (fontIndex + 1) % 5;
                    span.classList.add(`font-style-${fontIndex}`);
                    
                    // Stagger transform wobble
                    span.style.transform = `translateY(${(Math.random() - 0.5) * 6}px) rotate(${(Math.random() - 0.5) * 12}deg)`;
                    
                    // Increment character index
                    charIndex = (charIndex + 1) % chars.length;
                }, 130 + (slotIndex * 15)); // Different cycle speeds per slot for organic resolver look
                
                activeIntervals.push(interval);
            }, slotIndex * 60); // Stagger startup delays
        });

        // After 2.0 seconds, lock the letters one by one into the final "Gnosis" branding (all style-0 / clean)
        setTimeout(() => {
            activeIntervals.forEach((interval) => clearInterval(interval));
            
            letterSpans.forEach((span, i) => {
                setTimeout(() => {
                    // Remove styling and set to final character
                    span.className = 'splash-letter font-style-0';
                    span.textContent = finalWord[i];
                    span.style.transform = '';
                    span.style.color = '#ffffff';
                    
                    // Lock pop bounce
                    span.style.transform = 'scale(1.3)';
                    span.style.transition = 'transform 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                    
                    setTimeout(() => {
                        span.style.transform = '';
                    }, 150);
                }, i * 100); // Staggered lock of 100ms per letter
            });
        }, 2000);

        // Fade out splash screen completely at 3.0 seconds
        setTimeout(() => {
            splashScreen.classList.add('fade-out');
        }, 2900);
    }

    // ----------------------------------------------------
    // 1. Password Visibility Toggle
    // ----------------------------------------------------
    const passwordInput = document.getElementById('password');
    const togglePasswordBtn = document.getElementById('toggle-password');
    
    togglePasswordBtn.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Toggle Icon
        const icon = togglePasswordBtn.querySelector('i');
        if (type === 'text') {
            icon.setAttribute('data-lucide', 'eye-off');
        } else {
            icon.setAttribute('data-lucide', 'eye');
        }
        if (window.lucide) {
            lucide.createIcons();
        }
    });

    // ----------------------------------------------------
    // 2. Form Validation & Submission
    // ----------------------------------------------------
    const loginForm = document.getElementById('login-form');
    const emailInput = document.getElementById('email');
    const submitBtn = document.getElementById('submit-btn');
    const formError = document.getElementById('form-error');

    // OTP Elements
    const otpForm = document.getElementById('otp-form');
    const otpCodeInput = document.getElementById('otp-code');
    const otpSubmitBtn = document.getElementById('otp-submit-btn');
    const otpError = document.getElementById('otp-error');
    const otpSubtitle = document.getElementById('otp-subtitle');
    const resendOtpBtn = document.getElementById('resend-otp-btn');
    const cancelOtpBtn = document.getElementById('cancel-otp-btn');
    const dividerEl = document.querySelector('.divider');
    const socialEl = document.querySelector('.social-login-grid');
    const signupPromos = document.querySelectorAll('.signup-promo');

    // Forgot / Reset Password Elements
    const forgotLink = document.querySelector('.forgot-link');
    const forgotPasswordForm = document.getElementById('forgot-password-form');
    const resetPasswordForm = document.getElementById('reset-password-form');
    const forgotEmailInput = document.getElementById('forgot-email');
    const forgotSubmitBtn = document.getElementById('forgot-submit-btn');
    const forgotError = document.getElementById('forgot-error');
    const resetCodeInput = document.getElementById('reset-code');
    const resetNewPasswordInput = document.getElementById('reset-new-password');
    const resetSubmitBtn = document.getElementById('reset-submit-btn');
    const resetError = document.getElementById('reset-error');
    const resetSubtitle = document.getElementById('reset-subtitle');

    // Custom Toast Notification System
    const toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);

    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        let lucideName = 'check-circle';
        if (type === 'error') lucideName = 'x-circle';
        if (type === 'info') lucideName = 'info';
        
        toast.innerHTML = `
            <div class="toast-icon"><i data-lucide="${lucideName}"></i></div>
            <div class="toast-message">${message}</div>
        `;
        
        toastContainer.appendChild(toast);
        if (window.lucide) {
            lucide.createIcons();
        }
        
        setTimeout(() => toast.classList.add('show'), 10);
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 4000);
    }

    // Dashboard Variables & Elements
    const dashboardWrapper = document.getElementById('dashboard-wrapper');
    const loginCardWrapper = document.querySelector('.login-card-wrapper');
    const loginPanel = document.querySelector('.login-panel');
    const userEmailDisplay = document.getElementById('user-email-display');
    const dashboardLogoutBtn = document.getElementById('dashboard-logout-btn');
    const chatbotContainer = document.getElementById('chatbot-container');

    // Sidebar selectors
    const sidebarEl = document.querySelector('.calendar-sidebar');
    const sidebarToggleBtn = document.getElementById('sidebar-toggle-btn');
    const btnNewEvent = document.getElementById('btn-new-event');
    const miniMonthYear = document.getElementById('mini-month-year');
    const miniPrevBtn = document.getElementById('mini-prev-btn');
    const miniNextBtn = document.getElementById('mini-next-btn');
    const miniCalGrid = document.getElementById('mini-cal-grid');
    const calFilterCheckboxes = document.querySelectorAll('.cal-filter-checkbox');

    // Main header controls selectors
    const btnToday = document.getElementById('btn-today');
    const btnPrevDate = document.getElementById('btn-prev-date');
    const btnNextDate = document.getElementById('btn-next-date');
    const calendarTitleLabel = document.getElementById('calendar-title-label');
    const calendarSearchInput = document.getElementById('calendar-search-input');
    const tabViewDay = document.getElementById('tab-view-day');
    const tabViewWeek = document.getElementById('tab-view-week');
    const tabViewMonth = document.getElementById('tab-view-month');

    // View containers selectors
    const calendarMonthView = document.getElementById('calendar-month-view');
    const monthGridContainer = document.getElementById('month-grid-container');
    const calendarWeekView = document.getElementById('calendar-week-view');
    const weekHeaderCols = document.getElementById('week-header-cols');
    const weekHourLabels = document.getElementById('week-hour-labels');
    const weekGridColumns = document.getElementById('week-grid-columns');
    const calendarDayView = document.getElementById('calendar-day-view');
    const dayAllDayRow = document.getElementById('day-all-day-row');
    const dayHourLabels = document.getElementById('day-hour-labels');
    const dayEventsColumn = document.getElementById('day-events-column');

    // Modal selectors
    const eventCreateModal = document.getElementById('event-create-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalCancelBtn = document.getElementById('modal-cancel-btn');
    const newEventForm = document.getElementById('new-event-form');
    const eventInputTitle = document.getElementById('event-input-title');
    const eventInputDate = document.getElementById('event-input-date');
    const eventInputAllday = document.getElementById('event-input-allday');
    const eventInputTime = document.getElementById('event-input-time');
    const eventInputDuration = document.getElementById('event-input-duration');
    const eventInputCategory = document.getElementById('event-input-category');
    const eventInputRemarks = document.getElementById('event-input-remarks');
    const timeInputsContainer = document.getElementById('time-inputs-container');

    const btnEditEvent = document.getElementById('btn-edit-event');
    const btnDeleteEvent = document.getElementById('btn-delete-event');

    // Calendar Engine Variables
    let currentUserEmail = '';
    let previousViewInfo = { type: 'dashboard', secondaryView: null, element: null };
    let eventsList = [];
    let activeDate = new Date();
    let miniCalActiveMonth = new Date(); // Month displayed on sidebar calendar
    let activeView = 'month'; // 'month', 'week', 'day'
    let activeFilters = new Set(['Work', 'Personal', 'Family', 'Travel', 'Birthdays', 'Holidays in US', 'Academic Calendar', 'National Holidays']);
    let searchQuery = '';
    let editingEventId = null;
    let currentDetailEvent = null;

    const ACADEMIC_CALENDAR_EVENTS = [
        { id: 'ac-1', text: 'Course Wish list Registration by students', date: '2026-05-29', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-2', text: 'Course Allocation and Scheduling by Schools', date: '2026-06-01', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-3', text: 'Mock Registration by Students', date: '2026-06-22', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-4', text: 'Course Registration by Students', date: '2026-06-27', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-5', text: 'Commencement of Fall Semester 2026-2027', date: '2026-07-06', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-6', text: 'Course Add/Drop option to students', date: '2026-07-06', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-7', text: 'Last date for the payment of Re-registration fees', date: '2026-07-17', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-8', text: 'Continuous Assessment Test - I', date: '2026-08-08', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-9', text: 'Continuous Assessment Test - I', date: '2026-08-09', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-10', text: 'Continuous Assessment Test - I', date: '2026-08-10', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-11', text: 'Continuous Assessment Test - I', date: '2026-08-11', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-12', text: 'Continuous Assessment Test - I', date: '2026-08-12', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-13', text: 'Continuous Assessment Test - I', date: '2026-08-13', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-14', text: 'Continuous Assessment Test - I', date: '2026-08-14', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-15', text: 'Independence Day (Holiday)', date: '2026-08-15', category: 'National Holidays', allDay: true, completed: false, time: '' },
        { id: 'ac-16', text: 'Meelad-un-Nabi / Onam (No Instructional Day)', date: '2026-08-26', category: 'National Holidays', allDay: true, completed: false, time: '' },
        { id: 'ac-17', text: 'Course Withdraw option for Students', date: '2026-08-31', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-18', text: 'Course Withdraw option for Students', date: '2026-09-01', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-19', text: 'Course Withdraw option for Students', date: '2026-09-02', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-20', text: 'TechnoVIT\'26', date: '2026-09-03', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-21', text: 'TechnoVIT\'26', date: '2026-09-04', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-22', text: 'TechnoVIT\'26', date: '2026-09-05', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-23', text: 'Vinayakar Chathurthi (Holiday)', date: '2026-09-14', category: 'National Holidays', allDay: true, completed: false, time: '' },
        { id: 'ac-24', text: 'Continuous Assessment Test - II', date: '2026-09-25', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-25', text: 'Continuous Assessment Test - II', date: '2026-09-26', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-26', text: 'Continuous Assessment Test - II', date: '2026-09-27', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-27', text: 'Continuous Assessment Test - II', date: '2026-09-28', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-29', text: 'Continuous Assessment Test - II', date: '2026-09-29', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-30', text: 'Continuous Assessment Test - II', date: '2026-09-30', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-31', text: 'Continuous Assessment Test - II', date: '2026-10-01', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-32', text: 'Gandhi Jayanthi (Holiday)', date: '2026-10-02', category: 'National Holidays', allDay: true, completed: false, time: '' },
        { id: 'ac-33', text: 'Ayutha Pooja (Holiday)', date: '2026-10-19', category: 'National Holidays', allDay: true, completed: false, time: '' },
        { id: 'ac-34', text: 'Last Instructional Day for Laboratory Courses', date: '2026-10-24', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-35', text: 'Final Assessment Test (FAT) for Laboratory Courses', date: '2026-10-26', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-36', text: 'Final Assessment Test (FAT) for Laboratory Courses', date: '2026-10-27', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-37', text: 'Final Assessment Test (FAT) for Laboratory Courses', date: '2026-10-28', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-38', text: 'Final Assessment Test (FAT) for Laboratory Courses', date: '2026-10-29', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-39', text: 'Final Assessment Test (FAT) for Laboratory Courses', date: '2026-10-30', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-40', text: 'Last Instructional Day for Theory Courses & Last date for assignment/project upload', date: '2026-11-03', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-41', text: 'Deepavali (Holiday for Students)', date: '2026-11-04', category: 'National Holidays', allDay: true, completed: false, time: '' },
        { id: 'ac-42', text: 'Deepavali (Holiday for Students)', date: '2026-11-05', category: 'National Holidays', allDay: true, completed: false, time: '' },
        { id: 'ac-43', text: 'Deepavali (Holiday for Students)', date: '2026-11-06', category: 'National Holidays', allDay: true, completed: false, time: '' },
        { id: 'ac-44', text: 'Deepavali (Holiday for Students)', date: '2026-11-07', category: 'National Holidays', allDay: true, completed: false, time: '' },
        { id: 'ac-45', text: 'Deepavali (Holiday for Students)', date: '2026-11-08', category: 'National Holidays', allDay: true, completed: false, time: '' },
        { id: 'ac-46', text: 'Deepavali (Holiday for Students)', date: '2026-11-09', category: 'National Holidays', allDay: true, completed: false, time: '' },
        { id: 'ac-47', text: 'Deepavali (Holiday for Students)', date: '2026-11-10', category: 'National Holidays', allDay: true, completed: false, time: '' },
        { id: 'ac-48', text: 'Deepavali (Holiday for Students)', date: '2026-11-11', category: 'National Holidays', allDay: true, completed: false, time: '' },
        { id: 'ac-49', text: 'Commencement of Final Assessment Test (FAT) for Theory Courses', date: '2026-11-12', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-50', text: 'End of Final Assessment Test (FAT) for Theory Courses', date: '2026-12-01', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-51', text: 'Commencement of Winter Semester 2026-2027 (Tentative)', date: '2026-12-02', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-52', text: 'Winter Vacation for the students (Tentative)', date: '2026-12-20', category: 'Academic Calendar', allDay: true, completed: false, time: '' },
        { id: 'ac-53', text: 'End of Winter Vacation (Tentative)', date: '2027-01-03', category: 'Academic Calendar', allDay: true, completed: false, time: '' }
    ];

    // SUCCESS TRANSITION TO DASHBOARD
    function showSuccessState(message) {
        otpForm.style.display = 'none';
        loginForm.style.display = 'none';
        if (dividerEl) dividerEl.style.display = 'none';
        if (socialEl) socialEl.style.display = 'none';
        if (signupPromoContainer) signupPromoContainer.style.display = 'none';
        
        let successDiv = document.getElementById('success-state');
        if (!successDiv) {
            successDiv = document.createElement('div');
            successDiv.id = 'success-state';
            successDiv.style.textAlign = 'center';
            successDiv.style.padding = '2rem 0';
            successDiv.style.animation = 'fadeIn 0.5s ease';
            otpForm.parentNode.appendChild(successDiv);
        }
        
        successDiv.innerHTML = `
            <div style="font-size: 4rem; color: #10b981; margin-bottom: 1.5rem; animation: pulseLogo 2s infinite alternate; display: flex; align-items: center; justify-content: center;">
                <i data-lucide="check-circle" style="width: 64px; height: 64px; stroke-width: 1.5px;"></i>
            </div>
            <h2 style="font-size: 2rem; font-weight: 700; margin-bottom: 0.5rem; color: var(--text-primary);">Success!</h2>
            <p style="color: var(--text-secondary); font-size: 1rem; line-height: 1.5;">${message}</p>
        `;
        if (window.lucide) {
            lucide.createIcons();
        }
        successDiv.style.display = 'block';

        // Wait 1.2s then transition to Dashboard
        setTimeout(() => {
            successDiv.style.display = 'none';
            const email = emailInput.value || (window.googleUserEmail || 'user@workspace.com');
            initializeDashboard(email);
        }, 1200);
    }

    // Dynamic tab state control variables
    let activeTab = 'dashboard'; // 'dashboard' or 'studies'

    // Function to render/populate the student dashboard overview
    // Helper to get deterministic student overview data from email
    function getStudentData(email) {
        if (!email) return { gpa: "0.00", creditsCompleted: 0, coursesCount: 0, semesterProgress: "0%", semesterWeek: "Week 0 of 16", gpaBreakdown: [] };
        
        let hash = 0;
        for (let i = 0; i < email.length; i++) {
            hash = email.charCodeAt(i) + ((hash << 5) - hash);
        }
        hash = Math.abs(hash);
        
        const gpaVal = (2.5 + (hash % 151) / 100).toFixed(2);
        const coursesCount = 4 + (hash % 3);
        const creditsCompleted = 12 + (hash % 37);
        const progressPercent = 50 + (hash % 31);
        const semesterWeek = 8 + (hash % 7);
        
        const coursesPool = [
            { name: "CS 301", color: "#3b82f6" },
            { name: "MATH 240", color: "#10b981" },
            { name: "PHYS 202", color: "#f59e0b" },
            { name: "ENG 110", color: "#8b5cf6" },
            { name: "STAT 215", color: "#ec4899" },
            { name: "CHEM 101", color: "#009688" }
        ];
        
        const gradesPool = [
            { grade: "A+", progress: 97 },
            { grade: "A", progress: 93 },
            { grade: "A-", progress: 90 },
            { grade: "B+", progress: 87 },
            { grade: "B", progress: 83 },
            { grade: "B-", progress: 80 }
        ];
        
        const gpaBreakdown = [];
        for (let i = 0; i < coursesCount; i++) {
            const course = coursesPool[i % coursesPool.length];
            const gradeInfo = gradesPool[(hash + i) % gradesPool.length];
            gpaBreakdown.push({
                course: course.name,
                grade: gradeInfo.grade,
                progress: gradeInfo.progress,
                color: course.color
            });
        }
        
        return {
            gpa: gpaVal,
            creditsCompleted,
            coursesCount,
            semesterProgress: `${progressPercent}%`,
            semesterWeek: `Week ${semesterWeek} of 16`,
            gpaBreakdown
        };
    }

    function getLatestCourseAttempts(courses) {
        const groups = {};
        courses.forEach(c => {
            const code = (c.courseCode && c.courseCode.trim() && c.courseCode.trim() !== '—') 
                ? c.courseCode.trim().toLowerCase() 
                : null;
            const name = (c.courseName && c.courseName.trim()) 
                ? c.courseName.trim().toLowerCase() 
                : '';
            const key = code ? code : name;
            
            if (!groups[key]) {
                groups[key] = [];
            }
            groups[key].push(c);
        });

        const latestCourses = [];
        Object.keys(groups).forEach(key => {
            const attempts = groups[key];
            attempts.sort((a, b) => {
                const timeA = a.createdAt ? new Date(a.createdAt).getTime() : parseInt(a.id) || 0;
                const timeB = b.createdAt ? new Date(b.createdAt).getTime() : parseInt(b.id) || 0;
                return timeB - timeA;
            });
            latestCourses.push(attempts[0]);
        });
        return latestCourses;
    }

    async function renderOverviewDashboard() {
        if (!currentUserEmail) return;

        // 1. Dynamic Greeting Name
        let displayName = "Student";
        if (currentUserEmail) {
            let localPart = currentUserEmail.split('@')[0];
            displayName = localPart.split(/[\._-]/).map(word => 
                word.charAt(0).toUpperCase() + word.slice(1)
            ).join(' ');
        }
        const greetingTextEl = document.getElementById('overview-greeting-text');
        if (greetingTextEl) {
            const hour = new Date().getHours();
            let timeGreeting = "Good morning";
            if (hour >= 12 && hour < 17) {
                timeGreeting = "Good afternoon";
            } else if (hour >= 17) {
                timeGreeting = "Good evening";
            }
            greetingTextEl.textContent = `${timeGreeting}, ${displayName}.`;
        }

        // 2. Dynamic Date Display
        const dateEl = document.getElementById('overview-current-date');
        if (dateEl) {
            const options = { weekday: 'long', month: 'long', day: 'numeric' };
            dateEl.textContent = new Date().toLocaleDateString('en-US', options);
        }

        // Fetch user semesters and courses to get real non-hardcoded data
        let userCourses = [];
        let userAssignments = [];
        let semesters = [];
        let activeSemId = null;
        let currentSemName = "Active Semester";
        try {
            // Fetch semesters
            const semRes = await fetch(`/api/semesters?email=${encodeURIComponent(currentUserEmail)}`);
            const semData = await semRes.json();
            if (semData.success && semData.semesters && semData.semesters.length > 0) {
                semesters = semData.semesters;
                const currentSem = semData.semesters.find(s => s.isCurrent) || semData.semesters[0];
                activeSemId = currentSem.id;
                currentSemName = currentSem.name;
            }
            
            // Fetch all courses for GPA/CGPA calculation
            const coursesRes = await fetch(`/api/courses?email=${encodeURIComponent(currentUserEmail)}`);
            const coursesDataAll = await coursesRes.json();
            if (coursesDataAll.success) {
                userCourses = coursesDataAll.courses;
            }

            // Fetch all assignments for stats calculation
            const assignmentsRes = await fetch(`/api/assignments?email=${encodeURIComponent(currentUserEmail)}`);
            const assignmentsDataAll = await assignmentsRes.json();
            if (assignmentsDataAll.success) {
                userAssignments = assignmentsDataAll.assignments || [];
            }
        } catch (err) {
            console.error("Failed to load dashboard data:", err);
        }

        // Filter current active semester courses
        const activeSemesterCourses = activeSemId ? userCourses.filter(c => c.semesterId === activeSemId) : userCourses;

        // Calculate GPA for the active semester
        let semesterGradePoints = 0;
        let semesterCredits = 0;
        activeSemesterCourses.forEach(c => {
            if (c.grade && gradePoints[c.grade] !== undefined) {
                const cred = parseInt(c.credits) || 3;
                semesterGradePoints += gradePoints[c.grade] * cred;
                semesterCredits += cred;
            }
        });
        const activeSemesterGpa = semesterCredits > 0 ? (semesterGradePoints / semesterCredits).toFixed(2) : "0.00";

        await updateUnifiedCgpa();
        const latestCourses = getLatestCourseAttempts(userCourses);
        const totalCreditsCompleted = latestCourses
            .filter(c => c.grade && c.grade !== 'F' && c.grade !== 'N')
            .reduce((sum, c) => sum + (parseInt(c.credits) || 0), 0);

        // Active courses count
        const activeCoursesCount = activeSemesterCourses.length;

        // Semester progress (can be attendance percentage or default 75%)
        const avgAttendance = activeSemesterCourses.length > 0
            ? Math.round(activeSemesterCourses.reduce((sum, c) => sum + (c.attendance || 0), 0) / activeSemesterCourses.length)
            : 0;

        // Update dashboard elements
        const gpaValEl = document.getElementById('overview-gpa-val');
        if (gpaValEl) gpaValEl.textContent = activeSemesterGpa;

        const gpaDescEl = document.getElementById('overview-gpa-desc');
        if (gpaDescEl) gpaDescEl.textContent = `${totalCreditsCompleted} credits completed`;

        const coursesValEl = document.getElementById('overview-courses-val');
        if (coursesValEl) coursesValEl.textContent = activeCoursesCount;

        const progressValEl = document.getElementById('overview-progress-val');
        if (progressValEl) progressValEl.textContent = activeSemesterCourses.length > 0 ? `${avgAttendance}%` : "0%";

        const progressDescEl = document.getElementById('overview-progress-desc');
        if (progressDescEl) progressDescEl.textContent = activeSemesterCourses.length > 0 ? "Average Attendance" : "No active courses";

        // 4. GPA Breakdown List displaying GPAs of semesters
        const gpaBreakdownListEl = document.getElementById('overview-gpa-breakdown-list');
        if (gpaBreakdownListEl) {
            gpaBreakdownListEl.innerHTML = '';
            
            const colorPool = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899", "#009688"];
            
            if (semesters.length === 0) {
                gpaBreakdownListEl.innerHTML = `
                    <div style="text-align: center; padding: 20px; color: #64748b; font-style: italic; font-size: 0.85rem;">
                        No academic semesters found.
                    </div>
                `;
            } else {
                const sortedSemesters = [...semesters].sort((a, b) => a.name.localeCompare(b.name));
                
                sortedSemesters.forEach((sem, i) => {
                    const semCourses = userCourses.filter(c => c.semesterId === sem.id);
                    let semGradePoints = 0;
                    let semCredits = 0;
                    
                    semCourses.forEach(c => {
                        const cred = parseInt(c.credits) || 3;
                        if (c.grade && gradePoints[c.grade] !== undefined) {
                            semGradePoints += gradePoints[c.grade] * cred;
                            semCredits += cred;
                        }
                    });

                    const gpaVal = semCredits > 0 ? (semGradePoints / semCredits).toFixed(2) : "0.00";
                    const gradePct = parseFloat(gpaVal) * 10; // e.g. 8.5 GPA becomes 85% width

                    const color = colorPool[i % colorPool.length];
                    const breakdownItem = document.createElement('div');
                    breakdownItem.className = 'gpa-breakdown-item';
                    breakdownItem.innerHTML = `
                        <div class="gpa-course-info" style="width: 150px; flex-shrink: 0; font-size: 0.82rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; display: flex; align-items: center; gap: 8px;">
                            <span class="gpa-course-dot" style="background-color: ${color}; width: 8px; height: 8px; border-radius: 50%; display: inline-block; flex-shrink: 0;"></span>
                            <span title="${escapeHTML(sem.name)}">${escapeHTML(sem.name)}</span>
                        </div>
                        <div class="gpa-progress-bar-container" style="flex: 1; height: 6px; background-color: #f1f5f9; border-radius: 3px; overflow: hidden;">
                            <div class="gpa-progress-bar-fill" style="width: ${gradePct}%; background-color: ${color}; height: 100%; border-radius: 3px; transition: width 0.8s ease;"></div>
                        </div>
                        <div class="gpa-grade" style="width: 45px; text-align: right; font-size: 0.88rem; font-weight: 700; color: #0f172a;">${gpaVal}</div>
                    `;
                    gpaBreakdownListEl.appendChild(breakdownItem);
                });
            }
        }

        // 5. Dynamic Upcoming Assignments
        const upcomingListEl = document.getElementById('dashboard-upcoming-list');
        const assignmentsCountEl = document.getElementById('overview-assignments-count');
        if (upcomingListEl) {
            upcomingListEl.innerHTML = '';
            
            const now = new Date();
            now.setHours(0,0,0,0);
            
            // Filter future events
            let upcomingEvents = eventsList.filter(e => {
                const isMatch = activeFilters.has(e.category);
                const evDate = new Date(e.date + 'T23:59:59');
                return isMatch && evDate >= now;
            });
            
            // Sort by date, then time
            upcomingEvents.sort((a, b) => {
                let dateA = new Date(a.date + (a.time ? 'T' + a.time : ''));
                let dateB = new Date(b.date + (b.time ? 'T' + b.time : ''));
                return dateA - dateB;
            });

            // Keep top 6
            const limitEvents = upcomingEvents.slice(0, 6);
            
            // Calculate actual incomplete assignments count
            const activeAssignmentsCount = userAssignments.filter(a => a.status !== 'Submitted' && a.status !== 'Graded').length;
            if (assignmentsCountEl) {
                assignmentsCountEl.textContent = activeAssignmentsCount;
            }

            const assignmentsDescEl = document.getElementById('overview-assignments-desc');
            if (assignmentsDescEl) {
                const nowTime = new Date().getTime();
                const oneWeekFromNow = nowTime + 7 * 86400000;
                const dueThisWeekCount = userAssignments.filter(a => {
                    if (a.status === 'Submitted' || a.status === 'Graded') return false;
                    const dueTime = new Date(a.dueDate).getTime();
                    return dueTime >= nowTime && dueTime <= oneWeekFromNow;
                }).length;
                assignmentsDescEl.textContent = `${dueThisWeekCount} due this week`;
            }

            if (limitEvents.length === 0) {
                upcomingListEl.innerHTML = `
                    <div style="text-align: center; padding: 20px; color: #64748b; font-style: italic; font-size: 0.85rem;">
                        No upcoming assignments or events.
                    </div>
                `;
            } else {
                limitEvents.forEach(e => {
                    const item = document.createElement('div');
                    item.className = `upcoming-assignment-item ${e.completed ? 'completed' : ''}`;
                    
                    let displayDate = 'All Day';
                    if (e.date) {
                        const d = new Date(e.date);
                        displayDate = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                    }
                    
                    let categoryColor = '#3b82f6';
                    if (e.category === 'Personal') categoryColor = '#10b981';
                    if (e.category === 'Family') categoryColor = '#f59e0b';
                    if (e.category === 'Travel') categoryColor = '#ef4444';
                    if (e.category === 'Birthdays') categoryColor = '#ec4899';
                    if (e.category === 'Holidays in US') categoryColor = '#009688';

                    item.innerHTML = `
                        <div class="upcoming-assignment-left">
                            <div class="upcoming-assignment-checkbox">
                                <i data-lucide="check" style="width: 12px; height: 12px; stroke-width: 3px;"></i>
                            </div>
                            <div class="upcoming-assignment-info">
                                <div class="upcoming-assignment-title">${escapeHTML(e.text)}</div>
                                <div class="upcoming-assignment-meta">
                                    <span class="meta-dot" style="background-color: ${categoryColor};"></span>
                                    <span>${e.category}</span>
                                    ${e.time ? `<span>• ${e.time}</span>` : ''}
                                </div>
                            </div>
                        </div>
                        <div class="upcoming-assignment-date">${displayDate}</div>
                    `;

                    // Click description listener
                    const infoArea = item.querySelector('.upcoming-assignment-info');
                    if (infoArea) {
                        infoArea.style.cursor = 'pointer';
                        infoArea.addEventListener('click', () => showEventDetailModal(e));
                    }

                    // Add check toggle listener
                    const chk = item.querySelector('.upcoming-assignment-checkbox');
                    chk.addEventListener('click', async (evt) => {
                        evt.stopPropagation();
                        const newCompleted = !e.completed;
                        try {
                            let res = await fetch(`/api/reminders/${e.id}`, {
                                method: 'PATCH',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ completed: newCompleted })
                            });
                            
                            // If the reminder doesn't exist in DB (first time toggling a hardcoded academic event)
                            if (res.status === 404) {
                                res = await fetch('/api/reminders', {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({
                                        id: e.id,
                                        email: currentUserEmail,
                                        text: e.text,
                                        date: e.date,
                                        category: e.category,
                                        time: e.time || '',
                                        allDay: e.allDay === true,
                                        completed: newCompleted
                                    })
                                });
                            }

                            const data = await res.json();
                            if (data.success) {
                                e.completed = newCompleted;
                                showToast(newCompleted ? 'Task completed!' : 'Task active.', 'success');
                                await fetchEvents();
                                renderOverviewDashboard();
                                updateView();
                            } else {
                                showToast(data.message, 'error');
                            }
                        } catch (err) {
                            console.error(err);
                            showToast('Failed to update task status.', 'error');
                        }
                    });

                    upcomingListEl.appendChild(item);
                });
                if (window.lucide) {
                    lucide.createIcons();
                }
            }
        }
    }

    async function initializeDashboard(email) {
        currentUserEmail = email;
        if (userEmailDisplay) userEmailDisplay.textContent = email;

        // Generate and display nickname from email ID
        let nickname = "Student";
        if (email) {
            let localPart = email.split('@')[0];
            nickname = localPart.split(/[\._-]/).map(word => 
                word.charAt(0).toUpperCase() + word.slice(1)
            ).join(' ');
        }
        const nicknameDisplay = document.getElementById('user-nickname-display');
        if (nicknameDisplay) nicknameDisplay.textContent = nickname;
        const vynoraProfileSpan = document.getElementById('vynora-profile-name');
        if (vynoraProfileSpan) vynoraProfileSpan.textContent = nickname;

        // Hide landing page components for full page dashboard
        const visualPanel = document.querySelector('.visual-panel');
        const header = document.querySelector('.gnosis-header');
        if (visualPanel) visualPanel.style.display = 'none';
        if (header) header.style.display = 'none';

        if (loginCardWrapper) loginCardWrapper.style.display = 'none';
        if (loginPanel) {
            loginPanel.style.flex = '1';
            loginPanel.style.width = '100vw';
            loginPanel.style.height = '100vh';
            loginPanel.style.maxWidth = 'none';
            loginPanel.style.padding = '0';
        }
        if (dashboardWrapper) dashboardWrapper.style.display = 'block';
        if (chatbotContainer) chatbotContainer.classList.remove('hidden-view');

        // Init values
        activeDate = new Date();
        miniCalActiveMonth = new Date();
        activeView = 'month';
        searchQuery = '';
        
        await fetchEvents();
        switchSidebarTab('dashboard');
        initExamsListeners();
        if (typeof initializeUserPlaylist === 'function') {
            initializeUserPlaylist(email);
        }
        if (window.lucide) {
            lucide.createIcons();
        }
    }

    // Double Sidebar Navigation Tab Switchers
    const btnNavDashboard = document.getElementById('btn-nav-dashboard');
    const btnNavAcademic = document.getElementById('btn-nav-academic');
    const btnNavResources = document.getElementById('btn-nav-resources');
    const btnNavCampus = document.getElementById('btn-nav-campus');
    const btnNavSupport = document.getElementById('btn-nav-support');

    const secondaryStudiesSidebar = document.getElementById('secondary-studies-sidebar');
    
    // Sub-menus
    const submenuAcademic = document.getElementById('submenu-academic');
    const submenuResources = document.getElementById('submenu-resources');
    const submenuCampus = document.getElementById('submenu-campus');
    const submenuSupport = document.getElementById('submenu-support');

    const dashboardOverviewPane = document.getElementById('dashboard-overview-pane');
    const dashboardPlanarPane = document.getElementById('dashboard-planar-pane');
    const dashboardPlaceholderPane = document.getElementById('dashboard-placeholder-pane');
    const studiesPlannerTools = document.getElementById('studies-planner-tools');
    const btnPrimaryLogout = document.getElementById('btn-primary-logout');

    const placeholderTitle = document.getElementById('placeholder-pane-title');
    const placeholderIcon = document.getElementById('placeholder-pane-icon');
    const placeholderDesc = document.getElementById('placeholder-pane-desc');

    const subViewDescs = {
        courses: "Access your enrolled modules, curriculum syllabi, study material links, and course progress tracker.",
        grades: "View your current semester marks, GPA calculator, historical grade breakdowns, and transcript requests.",
        assignments: "Submit assignments, track project deadlines, review instructions, and view instructor feedback.",
        exams: "Stay updated on midterm schedules, final exam timetables, seating arrangements, and permit downloads.",
        attendance: "Track your subject-wise attendance percentage, lecture registers, and leave requests.",
        timetable: "Check your weekly lecture schedules, batch timings, and class venue updates.",
        syllabus: "Download complete course syllabi, module weightage sheets, and reference lists.",
        transcripts: "Request official digital transcripts, view final term results sheets, and print grade cards.",
        library: "Access digital text books, borrow history logs, research journals database, and digital library portal.",
        notes: "Download study notes uploaded by faculty members and lecture summaries compiled by classmates.",
        papers: "Access past years question papers bank and sample solution papers for exam preparation.",
        lectures: "Stream recorded video lectures, revision streams, and supplementary tutorial clips.",
        submissions: "Upload semester project report drafts, terminal projects, and track submission statuses.",
        fees: "Review pending tuition fee invoices, hostel charges, download receipts, and pay online.",
        hostel: "Manage hostel room allocations, mess preferences, shuttle schedules, and campus gate passes.",
        events: "Stay informed about college festivals, guest lectures, holiday notices, and campus news.",
        clubs: "Explore student club activities, registration portals, event calendars, and community forums.",
        placements: "Register for placement drives, explore internships listings, upload CVs, and track job offers.",
        messages: "Chat with batch mates, join subject discussion channels, and mail faculty members.",
        faculty: "Look up details of professors, department directories, consulting hours, and cabin offices.",
        grievances: "Raise portal support requests, submit feedback, or request academic counseling support.",
        settings: "Configure your user profile, update password, adjust notification preferences, and manage security."
    };

    function switchSidebarTab(tabName) {
        activeTab = tabName;
        
        // Reset primary nav buttons active state
        [btnNavDashboard, btnNavAcademic, btnNavResources, btnNavCampus, btnNavSupport].forEach(btn => {
            if (btn) btn.classList.remove('active');
        });

        // Hide all submenus
        [submenuAcademic, submenuResources, submenuCampus, submenuSupport].forEach(menu => {
            if (menu) menu.style.display = 'none';
        });

        if (tabName === 'dashboard') {
            previousViewInfo = { type: 'dashboard', secondaryView: null, element: null };
            if (btnNavDashboard) btnNavDashboard.classList.add('active');
            if (secondaryStudiesSidebar) secondaryStudiesSidebar.style.display = 'none';
            
            hideAllSubPanes();
            if (dashboardOverviewPane) dashboardOverviewPane.classList.remove('hidden-view');
            
            renderOverviewDashboard();
        } else {
            // Activate the corresponding primary button
            if (tabName === 'academic' && btnNavAcademic) btnNavAcademic.classList.add('active');
            if (tabName === 'resources' && btnNavResources) btnNavResources.classList.add('active');
            if (tabName === 'campus' && btnNavCampus) btnNavCampus.classList.add('active');
            if (tabName === 'support' && btnNavSupport) btnNavSupport.classList.add('active');

            // Show secondary sidebar and matching submenu
            if (secondaryStudiesSidebar) secondaryStudiesSidebar.style.display = 'flex';
            
            let targetSubmenu = null;
            if (tabName === 'academic') targetSubmenu = submenuAcademic;
            if (tabName === 'resources') targetSubmenu = submenuResources;
            if (tabName === 'campus') targetSubmenu = submenuCampus;
            if (tabName === 'support') targetSubmenu = submenuSupport;

            if (targetSubmenu) {
                targetSubmenu.style.display = 'flex';
                
                // Programmatically trigger click on first subnav item by default
                const firstItem = targetSubmenu.querySelector('.secondary-nav-item');
                if (firstItem) {
                    firstItem.click();
                }
            }
        }
    }

    // Bind Primary Nav Click Listeners
    if (btnNavDashboard) btnNavDashboard.addEventListener('click', () => switchSidebarTab('dashboard'));
    if (btnNavAcademic) btnNavAcademic.addEventListener('click', () => switchSidebarTab('academic'));
    if (btnNavResources) btnNavResources.addEventListener('click', () => switchSidebarTab('resources'));
    if (btnNavCampus) btnNavCampus.addEventListener('click', () => switchSidebarTab('campus'));
    if (btnNavSupport) btnNavSupport.addEventListener('click', () => switchSidebarTab('support'));

    // Handle Secondary Nav Item Clicks
    document.querySelectorAll('.secondary-nav-item').forEach(item => {
        item.addEventListener('click', () => {
            // Clear active state on all secondary items
            document.querySelectorAll('.secondary-nav-item').forEach(el => el.classList.remove('active'));
            item.classList.add('active');

            const view = item.getAttribute('data-view');
            
            if (view !== 'browse-music') {
                previousViewInfo = { type: 'secondary', secondaryView: view, element: item };
            }
            
            hideAllSubPanes();

            if (view === 'planner') {
                if (studiesPlannerTools) studiesPlannerTools.style.display = 'flex';
                if (dashboardPlanarPane) dashboardPlanarPane.classList.remove('hidden-view');
                updateView();
                renderSidebarMiniCalendar();
            } else if (view === 'browse-music') {
                const musicBrowsePane = document.getElementById('dashboard-music-browse-pane');
                if (musicBrowsePane) {
                    musicBrowsePane.classList.remove('hidden-view');
                }
                if (typeof initVynoraCoverflow === 'function') {
                    initVynoraCoverflow();
                }
            } else if (view === 'courses') {
                const coursesPane = document.getElementById('dashboard-courses-pane');
                if (coursesPane) coursesPane.classList.remove('hidden-view');
                renderCoursesView();
            } else if (view === 'grades') {
                const gradesPane = document.getElementById('dashboard-grades-pane');
                if (gradesPane) gradesPane.classList.remove('hidden-view');
                renderGradesView();
            } else if (view === 'assignments') {
                const assignmentsPane = document.getElementById('dashboard-assignments-pane');
                if (assignmentsPane) assignmentsPane.classList.remove('hidden-view');
                renderAssignmentsView();
            } else if (view === 'timetable') {
                const coursesPane = document.getElementById('dashboard-courses-pane');
                if (coursesPane) coursesPane.classList.remove('hidden-view');
                const coursesNavItem = document.querySelector('.secondary-nav-item[data-view="courses"]');
                if (coursesNavItem) {
                    document.querySelectorAll('.secondary-nav-item').forEach(el => el.classList.remove('active'));
                    coursesNavItem.classList.add('active');
                }
                renderCoursesView().then(() => {
                    openTimetableModal();
                });
            } else if (view === 'exams') {
                const examsPane = document.getElementById('dashboard-exams-pane');
                if (examsPane) examsPane.classList.remove('hidden-view');
                renderExamsView();
            } else if (view === 'attendance') {
                const attendancePane = document.getElementById('dashboard-attendance-pane');
                if (attendancePane) attendancePane.classList.remove('hidden-view');
                renderAttendanceView();
            } else if (view === 'syllabus') {
                const syllabusPane = document.getElementById('dashboard-syllabus-pane');
                if (syllabusPane) syllabusPane.classList.remove('hidden-view');
                renderSyllabusView();
            } else if (view === 'transcripts') {
                const transcriptsPane = document.getElementById('dashboard-transcripts-pane');
                if (transcriptsPane) transcriptsPane.classList.remove('hidden-view');
                renderTranscriptsView();
            } else if (view === 'library') {
                const libraryPane = document.getElementById('dashboard-library-pane');
                if (libraryPane) libraryPane.classList.remove('hidden-view');
                renderLibraryView();
            } else if (view === 'notes') {
                const notesPane = document.getElementById('dashboard-notes-pane');
                if (notesPane) notesPane.classList.remove('hidden-view');
                renderNotesView();
            } else if (view === 'papers') {
                const papersPane = document.getElementById('dashboard-papers-pane');
                if (papersPane) papersPane.classList.remove('hidden-view');
                renderPapersView();
            } else if (view === 'lectures') {
                const lecturesPane = document.getElementById('dashboard-lectures-pane');
                if (lecturesPane) lecturesPane.classList.remove('hidden-view');
                renderLecturesView();
            } else if (view === 'submissions') {
                const submissionsPane = document.getElementById('dashboard-submissions-pane');
                if (submissionsPane) submissionsPane.classList.remove('hidden-view');
                initSubmissionsChatView();
            } else {
                if (dashboardPlaceholderPane) dashboardPlaceholderPane.classList.remove('hidden-view');
                if (placeholderTitle) placeholderTitle.textContent = item.querySelector('span').textContent;
                const iconTag = item.querySelector('i');
                if (placeholderIcon && iconTag) {
                    placeholderIcon.innerHTML = `<i class="${iconTag.className}"></i>`;
                }
                if (placeholderDesc) {
                    placeholderDesc.textContent = subViewDescs[view] || "Access and configure options for this module.";
                }
            }
        });
    });

    // Studies Accordion Collapse/Expand Logic
    const accordionToggle = document.getElementById('studies-accordion-toggle');
    const accordionContent = document.getElementById('studies-accordion-content');
    if (accordionToggle && accordionContent) {
        accordionToggle.addEventListener('click', () => {
            accordionToggle.classList.toggle('collapsed');
            accordionContent.classList.toggle('collapsed');
        });
    }

    // Unified Logout Handler
    function handleLogout() {
        const visualPanel = document.querySelector('.visual-panel');
        const header = document.querySelector('.gnosis-header');
        if (visualPanel) visualPanel.style.display = 'flex';
        if (header) header.style.display = 'block';

        if (dashboardWrapper) dashboardWrapper.style.display = 'none';
        if (loginCardWrapper) loginCardWrapper.style.display = 'block';
        if (loginPanel) {
            loginPanel.style.flex = '0.9';
            loginPanel.style.width = '';
            loginPanel.style.height = '';
            loginPanel.style.maxWidth = '';
            loginPanel.style.padding = '3rem';
        }
        
        // Hide and pause music player on sign out
        if (typeof pauseTrack === 'function') {
            pauseTrack();
        }
        const playerContainer = document.getElementById("global-music-player");
        if (playerContainer) {
            playerContainer.style.display = 'none';
        }

        if (chatbotContainer) chatbotContainer.classList.add('hidden-view');
        const chatbotWin = document.getElementById('chatbot-window');
        if (chatbotWin) chatbotWin.classList.add('hidden-view');

        hideOTPForm();
        showToast('Signed out successfully.', 'info');
    }

    if (dashboardLogoutBtn) {
        dashboardLogoutBtn.addEventListener('click', handleLogout);
    }
    if (btnPrimaryLogout) {
        btnPrimaryLogout.addEventListener('click', handleLogout);
    }

    // Fetch Events from API
    async function fetchEvents() {
        try {
            const res = await fetch(`/api/reminders?email=${encodeURIComponent(currentUserEmail)}`);
            const data = await res.json();
            if (data.success) {
                const dbReminders = data.reminders || [];
                const dbReminderIds = new Set(dbReminders.map(r => r.id));
                const filteredAcademic = ACADEMIC_CALENDAR_EVENTS.filter(ae => !dbReminderIds.has(ae.id));
                eventsList = [...dbReminders, ...filteredAcademic];
            }
        } catch (e) {
            console.error('Failed to fetch events:', e);
            eventsList = [...ACADEMIC_CALENDAR_EVENTS];
            showToast('Failed to load events.', 'error');
        }
    }

    // Render Mini Sidebar Month Navigator
    function renderSidebarMiniCalendar() {
        if (!miniCalGrid || !miniMonthYear) return;
        miniCalGrid.innerHTML = '';

        const year = miniCalActiveMonth.getFullYear();
        const month = miniCalActiveMonth.getMonth();

        const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        miniMonthYear.textContent = `${monthNames[month]} ${year}`;

        const firstDayIndex = new Date(year, month, 1).getDay();
        const totalDays = new Date(year, month + 1, 0).getDate();
        const prevTotalDays = new Date(year, month, 0).getDate();

        // Previous month padding cells
        for (let i = firstDayIndex; i > 0; i--) {
            const dayNum = prevTotalDays - i + 1;
            const span = document.createElement('span');
            span.className = 'mini-cal-day-cell other-month';
            span.textContent = dayNum;
            miniCalGrid.appendChild(span);
        }

        // Current month cells
        const today = new Date();
        for (let day = 1; day <= totalDays; day++) {
            const span = document.createElement('span');
            span.className = 'mini-cal-day-cell';
            span.textContent = day;

            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

            if (day === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
                span.classList.add('today-day');
            }

            if (day === activeDate.getDate() && month === activeDate.getMonth() && year === activeDate.getFullYear()) {
                span.classList.add('active-day');
            }

            // check if day has any events
            const hasEvents = eventsList.some(e => e.date === dateStr);
            if (hasEvents) {
                span.classList.add('has-events');
            }

            span.addEventListener('click', () => {
                activeDate = new Date(year, month, day);
                updateView();
                renderSidebarMiniCalendar();
            });

            miniCalGrid.appendChild(span);
        }

        // Next month padding cells
        const totalCellsSoFar = firstDayIndex + totalDays;
        const remainingCells = 42 - totalCellsSoFar;
        for (let i = 1; i <= remainingCells; i++) {
            const span = document.createElement('span');
            span.className = 'mini-cal-day-cell other-month';
            span.textContent = i;
            miniCalGrid.appendChild(span);
        }
    }

    // Update active view layout and title
    function updateView() {
        const year = activeDate.getFullYear();
        const month = activeDate.getMonth();
        const day = activeDate.getDate();

        // Hide all views first
        calendarMonthView.style.display = 'none';
        calendarWeekView.style.display = 'none';
        calendarDayView.style.display = 'none';

        // Remove active class from tab switchers
        [tabViewDay, tabViewWeek, tabViewMonth].forEach(tab => {
            if (tab) {
                tab.classList.remove('active-view');
                tab.style.background = '#ffffff';
                tab.style.color = '#5f6368';
            }
        });

        const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

        if (activeView === 'month') {
            calendarMonthView.style.display = 'block';
            if (tabViewMonth) {
                tabViewMonth.classList.add('active-view');
                tabViewMonth.style.background = '#e8f0fe';
                tabViewMonth.style.color = '#1a73e8';
            }
            calendarTitleLabel.textContent = `${monthNames[month]} ${year}`;
            renderMonthView();
        } else if (activeView === 'week') {
            calendarWeekView.style.display = 'flex';
            if (tabViewWeek) {
                tabViewWeek.classList.add('active-view');
                tabViewWeek.style.background = '#e8f0fe';
                tabViewWeek.style.color = '#1a73e8';
            }
            // Get week boundary labels
            const startOfWeek = new Date(activeDate);
            startOfWeek.setDate(day - activeDate.getDay());
            const endOfWeek = new Date(startOfWeek);
            endOfWeek.setDate(startOfWeek.getDate() + 6);
            
            if (startOfWeek.getMonth() === endOfWeek.getMonth()) {
                calendarTitleLabel.textContent = `${monthNames[startOfWeek.getMonth()]} ${startOfWeek.getFullYear()}`;
            } else {
                calendarTitleLabel.textContent = `${monthNames[startOfWeek.getMonth()]} - ${monthNames[endOfWeek.getMonth()]} ${endOfWeek.getFullYear()}`;
            }
            renderWeekView();
        } else if (activeView === 'day') {
            calendarDayView.style.display = 'flex';
            if (tabViewDay) {
                tabViewDay.classList.add('active-view');
                tabViewDay.style.background = '#e8f0fe';
                tabViewDay.style.color = '#1a73e8';
            }
            const options = { weekday: 'long', month: 'long', day: 'numeric' };
            calendarTitleLabel.textContent = activeDate.toLocaleDateString('en-US', options);
            renderDayView();
        }
    }

    // Filter events by selected category and search query
    function getFilteredEvents() {
        return eventsList.filter(e => {
            const matchesCategory = activeFilters.has(e.category);
            const matchesSearch = searchQuery === '' || 
                e.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
                e.category.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }

    // RENDER MONTH VIEW GRID
    function renderMonthView() {
        if (!monthGridContainer) return;
        monthGridContainer.innerHTML = '';

        const year = activeDate.getFullYear();
        const month = activeDate.getMonth();

        const firstDayIndex = new Date(year, month, 1).getDay();
        const totalDays = new Date(year, month + 1, 0).getDate();
        const prevTotalDays = new Date(year, month, 0).getDate();

        const filteredEvents = getFilteredEvents();

        // Render previous month padding days
        for (let i = firstDayIndex; i > 0; i--) {
            const dayNum = prevTotalDays - i + 1;
            const prevMonthDate = new Date(year, month - 1, dayNum);
            const cell = createMonthDayCell(prevMonthDate, true);
            monthGridContainer.appendChild(cell);
        }

        // Render current month days
        for (let day = 1; day <= totalDays; day++) {
            const currentMonthDate = new Date(year, month, day);
            const cell = createMonthDayCell(currentMonthDate, false);
            monthGridContainer.appendChild(cell);
        }

        // Render next month padding days
        const totalCellsSoFar = firstDayIndex + totalDays;
        const remainingCells = 42 - totalCellsSoFar;
        for (let i = 1; i <= remainingCells; i++) {
            const nextMonthDate = new Date(year, month + 1, i);
            const cell = createMonthDayCell(nextMonthDate, true);
            monthGridContainer.appendChild(cell);
        }
    }

    function createMonthDayCell(date, isOtherMonth) {
        const cell = document.createElement('div');
        cell.className = `month-grid-cell ${isOtherMonth ? 'other-month-cell' : ''}`;
        
        const today = new Date();
        const isToday = date.getDate() === today.getDate() && date.getMonth() === today.getMonth() && date.getFullYear() === today.getFullYear();
        const isSelected = date.getDate() === activeDate.getDate() && date.getMonth() === activeDate.getMonth() && date.getFullYear() === activeDate.getFullYear();

        if (isToday) cell.classList.add('today-cell');
        if (isSelected && !isOtherMonth) cell.classList.add('selected-day');

        const dayNumSpan = document.createElement('span');
        dayNumSpan.className = 'cell-day-num';
        dayNumSpan.textContent = date.getDate();
        cell.appendChild(dayNumSpan);

        const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
        cell.dataset.date = dateStr;

        // Render events inside this day
        const dayEvents = getFilteredEvents().filter(e => e.date === dateStr);
        // Sort events by time
        dayEvents.sort((a, b) => {
            if (a.allDay) return -1;
            if (b.allDay) return 1;
            return a.time.localeCompare(b.time);
        });

        const eventsContainer = document.createElement('div');
        eventsContainer.style.display = 'flex';
        eventsContainer.style.flexDirection = 'column';
        eventsContainer.style.gap = '2px';
        eventsContainer.style.width = '100%';
        eventsContainer.style.overflow = 'hidden';

        const maxVisible = 3;
        const visibleEvents = dayEvents.slice(0, maxVisible);

        visibleEvents.forEach(e => {
            const pill = document.createElement('div');
            pill.className = `calendar-event-pill event-category-${e.category.toLowerCase().replace(/\s+/g, '-')}`;
            pill.style.fontSize = '0.72rem';
            pill.style.padding = '2px 6px';
            pill.style.borderRadius = '3px';
            pill.style.whiteSpace = 'nowrap';
            pill.style.textOverflow = 'ellipsis';
            pill.style.overflow = 'hidden';
            pill.style.fontWeight = '500';
            pill.style.display = 'flex';
            pill.style.alignItems = 'center';
            pill.style.gap = '4px';
            pill.style.cursor = 'pointer';

            const timeText = e.allDay ? '' : `<span style="font-weight:700; font-size:0.68rem;">${e.time}</span> `;
            pill.innerHTML = `${timeText}<span>${escapeHTML(e.text)}</span>`;
            pill.title = `${e.allDay ? 'All Day' : e.time} - ${e.text} (${e.category})`;
            
            pill.addEventListener('click', (evt) => {
                evt.stopPropagation();
                showEventDetailModal(e);
            });
            
            eventsContainer.appendChild(pill);
        });

        if (dayEvents.length > maxVisible) {
            const moreLabel = document.createElement('div');
            moreLabel.style.fontSize = '0.68rem';
            moreLabel.style.color = '#70757a';
            moreLabel.style.fontWeight = '600';
            moreLabel.style.paddingLeft = '4px';
            moreLabel.textContent = `+ ${dayEvents.length - maxVisible} more`;
            eventsContainer.appendChild(moreLabel);
        }

        cell.appendChild(eventsContainer);

        // Click handler to select date and open event modal on double click
        cell.addEventListener('click', (e) => {
            activeDate = date;
            renderSidebarMiniCalendar();
            
            // Highlight active day
            document.querySelectorAll('.month-grid-cell').forEach(c => c.classList.remove('selected-day'));
            if (!isOtherMonth) cell.classList.add('selected-day');
        });

        cell.addEventListener('dblclick', () => {
            openEventModal(dateStr);
        });

        return cell;
    }

    // RENDER WEEK VIEW
    function renderWeekView() {
        if (!weekHeaderCols || !weekGridColumns || !weekHourLabels) return;
        weekHeaderCols.innerHTML = '';
        weekGridColumns.innerHTML = '';
        weekHourLabels.innerHTML = '';

        // Generate Hour Labels (1 AM to 11 PM)
        for (let hour = 1; hour <= 23; hour++) {
            const div = document.createElement('div');
            div.className = 'hour-label-row';
            div.style.fontSize = '0.72rem';
            div.style.color = '#70757a';
            const displayHour = hour > 12 ? hour - 12 : hour;
            const ampm = hour >= 12 ? 'PM' : 'AM';
            div.textContent = `${displayHour} ${ampm}`;
            weekHourLabels.appendChild(div);
        }

        // Get active week days
        const startOfWeek = new Date(activeDate);
        startOfWeek.setDate(activeDate.getDate() - activeDate.getDay());

        const dayNames = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
        const today = new Date();

        const filteredEvents = getFilteredEvents();

        // Render 7 column headers and grid columns
        for (let i = 0; i < 7; i++) {
            const currentDay = new Date(startOfWeek);
            currentDay.setDate(startOfWeek.getDate() + i);

            const isToday = currentDay.getDate() === today.getDate() && currentDay.getMonth() === today.getMonth() && currentDay.getFullYear() === today.getFullYear();
            const dateStr = `${currentDay.getFullYear()}-${String(currentDay.getMonth() + 1).padStart(2, '0')}-${String(currentDay.getDate()).padStart(2, '0')}`;

            // 1. Column Header
            const headerCell = document.createElement('div');
            headerCell.style.flex = '1';
            headerCell.style.display = 'flex';
            headerCell.style.flexDirection = 'column';
            headerCell.style.alignItems = 'center';
            headerCell.style.gap = '4px';

            const nameSpan = document.createElement('span');
            nameSpan.style.fontSize = '0.72rem';
            nameSpan.style.fontWeight = '600';
            nameSpan.style.color = isToday ? '#1a73e8' : '#70757a';
            nameSpan.textContent = dayNames[i];
            headerCell.appendChild(nameSpan);

            const numSpan = document.createElement('span');
            numSpan.style.fontSize = '1.2rem';
            numSpan.style.fontWeight = '500';
            numSpan.style.color = isToday ? '#ffffff' : '#3c4043';
            numSpan.textContent = currentDay.getDate();

            if (isToday) {
                numSpan.style.background = '#1a73e8';
                numSpan.style.borderRadius = '50%';
                numSpan.style.width = '30px';
                numSpan.style.height = '30px';
                numSpan.style.display = 'flex';
                numSpan.style.alignItems = 'center';
                numSpan.style.justifyContent = 'center';
                numSpan.style.fontWeight = '600';
            }
            headerCell.appendChild(numSpan);
            weekHeaderCols.appendChild(headerCell);

            // 2. Day Column Grid
            const dayColumn = document.createElement('div');
            dayColumn.className = 'week-day-column-grid';
            dayColumn.style.flex = '1';
            dayColumn.style.position = 'relative';
            dayColumn.style.borderRight = '1px solid #dadce0';
            dayColumn.style.height = '1440px'; // 24 hours * 60px
            dayColumn.dataset.date = dateStr;

            // Generate 24 hourly rows
            for (let hour = 0; hour < 24; hour++) {
                const hourRow = document.createElement('div');
                hourRow.className = 'hour-grid-row';
                hourRow.addEventListener('dblclick', () => {
                    const timeStr = `${String(hour).padStart(2, '0')}:00`;
                    openEventModal(dateStr, timeStr);
                });
                dayColumn.appendChild(hourRow);
            }

            // Map timed events for this day
            const dayEvents = filteredEvents.filter(e => e.date === dateStr && !e.allDay);
            dayEvents.forEach(event => {
                const card = createTimeEventCard(event);
                dayColumn.appendChild(card);
            });

            weekGridColumns.appendChild(dayColumn);
        }
    }

    // RENDER DAY VIEW
    function renderDayView() {
        if (!dayHourLabels || !dayEventsColumn || !dayAllDayRow) return;
        dayHourLabels.innerHTML = '';
        dayEventsColumn.innerHTML = '';
        dayAllDayRow.innerHTML = '';

        // All Day Row rendering
        const dateStr = `${activeDate.getFullYear()}-${String(activeDate.getMonth() + 1).padStart(2, '0')}-${String(activeDate.getDate()).padStart(2, '0')}`;
        const dayEvents = getFilteredEvents().filter(e => e.date === dateStr);
        const allDayEvents = dayEvents.filter(e => e.allDay);
        const timedEvents = dayEvents.filter(e => !e.allDay);

        if (allDayEvents.length === 0) {
            dayAllDayRow.innerHTML = `<span style="font-size: 0.85rem; color: #70757a; font-style: italic;">No all-day events</span>`;
        } else {
            allDayEvents.forEach(e => {
                const pill = document.createElement('div');
                pill.className = `calendar-event-pill event-category-${e.category.toLowerCase().replace(/\s+/g, '-')}`;
                pill.style.padding = '4px 10px';
                pill.style.borderRadius = '4px';
                pill.style.fontSize = '0.8rem';
                pill.style.fontWeight = '500';
                pill.style.cursor = 'pointer';
                pill.textContent = e.text;
                pill.addEventListener('click', (evt) => {
                    evt.stopPropagation();
                    showEventDetailModal(e);
                });
                dayAllDayRow.appendChild(pill);
            });
        }

        // Generate Hour Labels (1 AM to 11 PM)
        for (let hour = 1; hour <= 23; hour++) {
            const div = document.createElement('div');
            div.className = 'hour-label-row';
            div.style.fontSize = '0.72rem';
            div.style.color = '#70757a';
            const displayHour = hour > 12 ? hour - 12 : hour;
            const ampm = hour >= 12 ? 'PM' : 'AM';
            div.textContent = `${displayHour} ${ampm}`;
            dayHourLabels.appendChild(div);
        }

        // Create 24 hourly rows in the events column
        dayEventsColumn.style.height = '1440px';
        for (let hour = 0; hour < 24; hour++) {
            const hourRow = document.createElement('div');
            hourRow.className = 'hour-grid-row';
            hourRow.addEventListener('dblclick', () => {
                const timeStr = `${String(hour).padStart(2, '0')}:00`;
                openEventModal(dateStr, timeStr);
            });
            dayEventsColumn.appendChild(hourRow);
        }

        // Render timed events
        timedEvents.forEach(event => {
            const card = createTimeEventCard(event);
            dayEventsColumn.appendChild(card);
        });
    }

    // Helper to create absolutely positioned event block for Day/Week view grids
    function createTimeEventCard(event) {
        const card = document.createElement('div');
        card.className = `calendar-time-event-card event-category-${event.category.toLowerCase().replace(/\s+/g, '-')}`;
        
        // Calculate position
        const [startHour, startMin] = event.time.split(':').map(Number);
        const topPosition = (startHour * 60) + startMin;
        const cardHeight = event.duration || 60; // duration in minutes, 1px = 1min

        card.style.top = `${topPosition}px`;
        card.style.height = `${cardHeight}px`;
        card.style.left = '4px';
        card.style.width = 'calc(100% - 8px)';

        const timeSpan = document.createElement('span');
        timeSpan.style.fontSize = '0.68rem';
        timeSpan.style.fontWeight = '700';
        timeSpan.textContent = event.time;
        card.appendChild(timeSpan);

        const textSpan = document.createElement('span');
        textSpan.style.marginTop = '2px';
        textSpan.textContent = event.text;
        card.appendChild(textSpan);

        card.title = `${event.time} (${event.duration}m) - ${event.text}`;
        card.style.cursor = 'pointer';
        card.addEventListener('click', (evt) => {
            evt.stopPropagation();
            showEventDetailModal(event);
        });

        return card;
    }

    // MODAL DIALOG ACTIONS
    function openEventModal(dateStr = '', timeStr = '09:00') {
        if (!eventCreateModal) return;
        editingEventId = null;
        const modalTitle = document.getElementById('modal-title');
        if (modalTitle) modalTitle.textContent = 'Create Event';

        eventInputTitle.value = '';
        eventInputDate.value = dateStr || new Date().toISOString().split('T')[0];
        eventInputTime.value = timeStr;
        eventInputDuration.value = '60';
        eventInputAllday.checked = false;
        eventInputCategory.value = 'Personal';
        if (eventInputRemarks) eventInputRemarks.value = '';
        
        if (timeInputsContainer) timeInputsContainer.style.display = 'flex';
        
        eventCreateModal.style.display = 'flex';
        eventInputTitle.focus();
    }

    function closeEventModal() {
        if (eventCreateModal) eventCreateModal.style.display = 'none';
        editingEventId = null;
    }

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeEventModal);
    if (modalCancelBtn) modalCancelBtn.addEventListener('click', closeEventModal);

    // Toggle All-day checkbox hides time inputs
    if (eventInputAllday) {
        eventInputAllday.addEventListener('change', () => {
            if (eventInputAllday.checked) {
                timeInputsContainer.style.display = 'none';
            } else {
                timeInputsContainer.style.display = 'flex';
            }
        });
    }

    // Trigger "+ New Event" Button click
    if (btnNewEvent) {
        btnNewEvent.addEventListener('click', () => {
            const dateStr = `${activeDate.getFullYear()}-${String(activeDate.getMonth() + 1).padStart(2, '0')}-${String(activeDate.getDate()).padStart(2, '0')}`;
            openEventModal(dateStr);
        });
    }

    // Submit New/Edit Event Form
    if (newEventForm) {
        newEventForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const text = eventInputTitle.value.trim();
            const date = eventInputDate.value;
            const allDay = eventInputAllday.checked;
            const time = allDay ? '' : eventInputTime.value;
            const duration = allDay ? 1440 : parseInt(eventInputDuration.value);
            const category = eventInputCategory.value;
            const remarks = eventInputRemarks ? eventInputRemarks.value.trim() : '';

            if (!text) {
                showToast('Event title is required.', 'error');
                return;
            }

            if (editingEventId) {
                try {
                    const res = await fetch(`/api/reminders/${editingEventId}`, {
                        method: 'PATCH',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            text,
                            date,
                            category,
                            time,
                            duration,
                            allDay,
                            remarks
                        })
                    });
                    const data = await res.json();
                    if (data.success) {
                        showToast('Event updated successfully!', 'success');
                        
                        // Update in local eventsList
                        const idx = eventsList.findIndex(ev => ev.id === editingEventId);
                        if (idx !== -1) {
                            eventsList[idx] = data.reminder;
                        } else {
                            eventsList.push(data.reminder);
                        }
                        
                        closeEventModal();
                        
                        // Redraw
                        updateView();
                        renderSidebarMiniCalendar();
                    } else {
                        showToast(data.message, 'error');
                    }
                } catch (err) {
                    console.error(err);
                    showToast('Failed to update event.', 'error');
                }
            } else {
                try {
                    const res = await fetch('/api/reminders', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            email: currentUserEmail,
                            text,
                            date,
                            category,
                            time,
                            duration,
                            allDay,
                            remarks
                        })
                    });
                    const data = await res.json();
                    if (data.success) {
                        showToast('Event saved successfully!', 'success');
                        eventsList.push(data.reminder);
                        closeEventModal();
                        
                        // Redraw
                        updateView();
                        renderSidebarMiniCalendar();
                    } else {
                        showToast(data.message, 'error');
                    }
                } catch (err) {
                    console.error(err);
                    showToast('Failed to save event.', 'error');
                }
            }
        });
    }

    // Sidebar View Filter Checkbox change listeners
    calFilterCheckboxes.forEach(box => {
        box.addEventListener('change', () => {
            const cat = box.getAttribute('data-category');
            if (box.checked) {
                activeFilters.add(cat);
            } else {
                activeFilters.delete(cat);
            }
            updateView();
        });
    });

    // Main Header Search Listener
    if (calendarSearchInput) {
        calendarSearchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            updateView();
        });
    }

    // View Switching Tabs event bindings
    if (tabViewDay) {
        tabViewDay.addEventListener('click', () => {
            activeView = 'day';
            updateView();
        });
    }
    if (tabViewWeek) {
        tabViewWeek.addEventListener('click', () => {
            activeView = 'week';
            updateView();
        });
    }
    if (tabViewMonth) {
        tabViewMonth.addEventListener('click', () => {
            activeView = 'month';
            updateView();
        });
    }

    // Sidebar Mini Calendar Navigation
    if (miniPrevBtn) {
        miniPrevBtn.addEventListener('click', () => {
            miniCalActiveMonth.setMonth(miniCalActiveMonth.getMonth() - 1);
            renderSidebarMiniCalendar();
        });
    }
    if (miniNextBtn) {
        miniNextBtn.addEventListener('click', () => {
            miniCalActiveMonth.setMonth(miniCalActiveMonth.getMonth() + 1);
            renderSidebarMiniCalendar();
        });
    }

    // Main Calendar Header Navigation
    if (btnToday) {
        btnToday.addEventListener('click', () => {
            activeDate = new Date();
            miniCalActiveMonth = new Date();
            updateView();
            renderSidebarMiniCalendar();
        });
    }

    if (btnPrevDate) {
        btnPrevDate.addEventListener('click', () => {
            if (activeView === 'month') {
                activeDate.setMonth(activeDate.getMonth() - 1);
                miniCalActiveMonth.setMonth(miniCalActiveMonth.getMonth() - 1);
            } else if (activeView === 'week') {
                activeDate.setDate(activeDate.getDate() - 7);
            } else if (activeView === 'day') {
                activeDate.setDate(activeDate.getDate() - 1);
            }
            updateView();
            renderSidebarMiniCalendar();
        });
    }

    if (btnNextDate) {
        btnNextDate.addEventListener('click', () => {
            if (activeView === 'month') {
                activeDate.setMonth(activeDate.getMonth() + 1);
                miniCalActiveMonth.setMonth(miniCalActiveMonth.getMonth() + 1);
            } else if (activeView === 'week') {
                activeDate.setDate(activeDate.getDate() + 7);
            } else if (activeView === 'day') {
                activeDate.setDate(activeDate.getDate() + 1);
            }
            updateView();
            renderSidebarMiniCalendar();
        });
    }

    const cardHeaderTitle = document.querySelector('.card-header h2');
    const cardHeaderSubtitle = document.querySelector('.card-header .subtitle');
    const toggleSignupBtn = document.getElementById('toggle-signup-btn');
    const signupPromoContainer = document.getElementById('signup-promo-container');

    let isSignUpMode = false;

    function toggleAuthMode(toSignUp) {
        isSignUpMode = toSignUp;
        if (isSignUpMode) {
            if (cardHeaderTitle) cardHeaderTitle.textContent = 'Create account';
            if (cardHeaderSubtitle) cardHeaderSubtitle.textContent = 'Enter your details to register';
            if (submitBtn) submitBtn.querySelector('.btn-text').textContent = 'Register';
            if (signupPromoContainer) {
                signupPromoContainer.innerHTML = `Already have an account? <a href="#" id="toggle-signin-btn">Sign in</a>`;
                document.getElementById('toggle-signin-btn').addEventListener('click', (e) => {
                    e.preventDefault();
                    toggleAuthMode(false);
                });
            }
        } else {
            if (cardHeaderTitle) cardHeaderTitle.textContent = 'Welcome back';
            if (cardHeaderSubtitle) cardHeaderSubtitle.textContent = 'Enter your details to access your account';
            if (submitBtn) submitBtn.querySelector('.btn-text').textContent = 'Sign In';
            if (signupPromoContainer) {
                signupPromoContainer.innerHTML = `Don't have an account? <a href="#" id="toggle-signup-btn">Create account</a>`;
                document.getElementById('toggle-signup-btn').addEventListener('click', (e) => {
                    e.preventDefault();
                    toggleAuthMode(true);
                });
            }
        }
        if (formError) formError.style.display = 'none';
        emailInput.closest('.input-group').classList.remove('invalid');
        passwordInput.closest('.input-group').classList.remove('invalid');
    }

    if (toggleSignupBtn) {
        toggleSignupBtn.addEventListener('click', (e) => {
            e.preventDefault();
            toggleAuthMode(true);
        });
    }


    // Helper to validate email format
    const isValidEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    // Real-time input validation styling cleanup
    [emailInput, passwordInput, otpCodeInput, forgotEmailInput, resetCodeInput, resetNewPasswordInput].forEach(input => {
        input.addEventListener('input', () => {
            const group = input.closest('.input-group');
            if (group) group.classList.remove('invalid');
            if (formError) formError.style.display = 'none';
            if (otpError) otpError.style.display = 'none';
            if (forgotError) forgotError.style.display = 'none';
            if (resetError) resetError.style.display = 'none';
        });
    });

    function showOTPForm(email, message) {
        loginForm.style.display = 'none';
        if (dividerEl) dividerEl.style.display = 'none';
        if (socialEl) socialEl.style.display = 'none';
        if (signupPromoContainer) signupPromoContainer.style.display = 'none';

        otpSubtitle.innerHTML = `${message}<br>We've sent a 6-digit code to <strong>${email}</strong>`;
        otpForm.style.display = 'block';
        otpCodeInput.value = '';
        otpError.style.display = 'none';
        otpCodeInput.focus();
    }

    function hideOTPForm() {
        otpForm.style.display = 'none';
        loginForm.style.display = 'block';
        if (dividerEl) dividerEl.style.display = 'flex';
        if (socialEl) socialEl.style.display = 'flex';
        if (signupPromoContainer) signupPromoContainer.style.display = 'block';
        
        formError.style.display = 'none';
    }

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let hasError = false;
        
        // Reset state
        formError.style.display = 'none';
        emailInput.closest('.input-group').classList.remove('invalid');
        passwordInput.closest('.input-group').classList.remove('invalid');

        // Email check
        if (!isValidEmail(emailInput.value)) {
            emailInput.closest('.input-group').classList.add('invalid');
            hasError = true;
        }

        // Password check
        if (passwordInput.value.length < 6) {
            passwordInput.closest('.input-group').classList.add('invalid');
            hasError = true;
        }

        if (hasError) return;

        // Show Loading State
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
 
        // Call the Node.js Express backend API
        fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: emailInput.value,
                password: passwordInput.value,
                mode: isSignUpMode ? 'signup' : 'login'
            })
        })
        .then(response => response.json())
        .then(data => {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
 
            if (data.success) {
                if (data.requiresVerification) {
                    showOTPForm(emailInput.value, data.message);
                } else {
                    showToast(data.message, 'success');
                    showSuccessState(data.message);
                }
            } else {
                formError.textContent = data.message;
                formError.style.display = 'block';
            }
        })
        .catch(err => {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
            formError.textContent = 'Server is offline. Make sure the Node server is running on port 5001.';
            formError.style.display = 'block';
            console.error('Error:', err);
        });
    });

    // OTP Form Submission
    otpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        otpError.style.display = 'none';
        const code = otpCodeInput.value.trim();

        if (code.length !== 6 || !/^\d+$/.test(code)) {
            otpCodeInput.closest('.input-group').classList.add('invalid');
            return;
        }

        otpSubmitBtn.classList.add('loading');
        otpSubmitBtn.disabled = true;

        fetch('/api/verify-otp', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: emailInput.value,
                code: code
            })
        })
        .then(res => res.json())
        .then(data => {
            otpSubmitBtn.classList.remove('loading');
            otpSubmitBtn.disabled = false;

            if (data.success) {
                showToast(data.message, 'success');
                showSuccessState(data.message);
            } else {
                otpError.textContent = data.message;
                otpError.style.display = 'block';
            }
        })
        .catch(err => {
            otpSubmitBtn.classList.remove('loading');
            otpSubmitBtn.disabled = false;
            otpError.textContent = 'Connection error. Please try again.';
            otpError.style.display = 'block';
            console.error('Error:', err);
        });
    });

    // Resend OTP Code
    resendOtpBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        otpError.style.display = 'none';
        resendOtpBtn.style.pointerEvents = 'none';
        resendOtpBtn.style.opacity = '0.5';
        
        fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: emailInput.value,
                password: passwordInput.value
            })
        })
        .then(res => res.json())
        .then(data => {
            resendOtpBtn.style.pointerEvents = 'auto';
            resendOtpBtn.style.opacity = '1';
            
            if (data.success) {
                showToast('A new code has been sent to your email.', 'success');
            } else {
                otpError.textContent = data.message;
                otpError.style.display = 'block';
            }
        })
        .catch(err => {
            resendOtpBtn.style.pointerEvents = 'auto';
            resendOtpBtn.style.opacity = '1';
            otpError.textContent = 'Failed to resend code.';
            otpError.style.display = 'block';
        });
    });

    // Cancel / Back to Login
    cancelOtpBtn.addEventListener('click', (e) => {
        e.preventDefault();
        hideOTPForm();
    });

    // Forgot Password Flow Event Handlers
    function hideAllForms() {
        loginForm.style.display = 'none';
        otpForm.style.display = 'none';
        forgotPasswordForm.style.display = 'none';
        resetPasswordForm.style.display = 'none';
        if (dividerEl) dividerEl.style.display = 'none';
        if (socialEl) socialEl.style.display = 'none';
        if (signupPromoContainer) signupPromoContainer.style.display = 'none';
    }

    function showSignInForm() {
        hideAllForms();
        loginForm.style.display = 'block';
        if (dividerEl) dividerEl.style.display = 'flex';
        if (socialEl) socialEl.style.display = 'flex';
        if (signupPromoContainer) signupPromoContainer.style.display = 'block';
        toggleAuthMode(false);
    }

    if (forgotLink) {
        forgotLink.addEventListener('click', (e) => {
            e.preventDefault();
            hideAllForms();
            forgotPasswordForm.style.display = 'block';
            forgotEmailInput.value = '';
            forgotError.style.display = 'none';
            forgotEmailInput.focus();
        });
    }

    document.querySelectorAll('.back-to-login-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            showSignInForm();
        });
    });

    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', (e) => {
            e.preventDefault();
            forgotError.style.display = 'none';

            if (!isValidEmail(forgotEmailInput.value)) {
                forgotEmailInput.closest('.input-group').classList.add('invalid');
                return;
            }

            forgotSubmitBtn.classList.add('loading');
            forgotSubmitBtn.disabled = true;

            fetch('/api/forgot-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: forgotEmailInput.value })
            })
            .then(res => res.json())
            .then(data => {
                forgotSubmitBtn.classList.remove('loading');
                forgotSubmitBtn.disabled = false;

                if (data.success) {
                    showToast(data.message, 'success');
                    hideAllForms();
                    resetPasswordForm.style.display = 'block';
                    resetSubtitle.innerHTML = `${data.message}<br>Verification code sent to <strong>${forgotEmailInput.value}</strong>`;
                    resetCodeInput.value = '';
                    resetNewPasswordInput.value = '';
                    resetError.style.display = 'none';
                    resetCodeInput.focus();
                } else {
                    forgotError.textContent = data.message;
                    forgotError.style.display = 'block';
                }
            })
            .catch(err => {
                forgotSubmitBtn.classList.remove('loading');
                forgotSubmitBtn.disabled = false;
                forgotError.textContent = 'Server is offline. Please try again later.';
                forgotError.style.display = 'block';
            });
        });
    }

    if (resetPasswordForm) {
        resetPasswordForm.addEventListener('submit', (e) => {
            e.preventDefault();
            resetError.style.display = 'none';

            const code = resetCodeInput.value.trim();
            const newPassword = resetNewPasswordInput.value;
            let hasError = false;

            if (code.length !== 6 || !/^\d+$/.test(code)) {
                resetCodeInput.closest('.input-group').classList.add('invalid');
                hasError = true;
            }

            if (newPassword.length < 6) {
                resetNewPasswordInput.closest('.input-group').classList.add('invalid');
                hasError = true;
            }

            if (hasError) return;

            resetSubmitBtn.classList.add('loading');
            resetSubmitBtn.disabled = true;

            fetch('/api/reset-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: forgotEmailInput.value,
                    code: code,
                    newPassword: newPassword
                })
            })
            .then(res => res.json())
            .then(data => {
                resetSubmitBtn.classList.remove('loading');
                resetSubmitBtn.disabled = false;

                if (data.success) {
                    showToast(data.message, 'success');
                    showSignInForm();
                } else {
                    resetError.textContent = data.message;
                    resetError.style.display = 'block';
                }
            })
            .catch(err => {
                resetSubmitBtn.classList.remove('loading');
                resetSubmitBtn.disabled = false;
                resetError.textContent = 'Server connection failed.';
                resetError.style.display = 'block';
            });
        });
    }


    // ----------------------------------------------------
    // 3. Hello Cursive Word Animation (Mac screensaver style)
    // ----------------------------------------------------
    const helloData = [
        { word: 'hello', lang: 'English' },
        { word: 'hola', lang: 'Spanish' },
        { word: 'bonjour', lang: 'French' },
        { word: 'ciao', lang: 'Italian' },
        { word: 'hallo', lang: 'German' },
        { word: 'olá', lang: 'Portuguese' },
        { word: 'namaste', lang: 'Hindi' },
        { word: 'konnichiwa', lang: 'Japanese' },
        { word: 'aloha', lang: 'Hawaiian' },
        { word: 'ni hao', lang: 'Chinese' },
        { word: 'privet', lang: 'Russian' },
        { word: 'merhaba', lang: 'Turkish' },
        { word: 'annyeong', lang: 'Korean' },
        { word: 'xin chao', lang: 'Vietnamese' },
        { word: 'salut', lang: 'Romanian' },
        { word: 'szia', lang: 'Hungarian' },
        { word: 'czesc', lang: 'Polish' },
        { word: 'ahoj', lang: 'Czech' },
        { word: 'hei', lang: 'Finnish' },
        { word: 'hej', lang: 'Swedish' },
        { word: 'jambo', lang: 'Swahili' },
        { word: 'sawubona', lang: 'Zulu' },
        { word: 'salve', lang: 'Latin' },
        { word: 'shalom', lang: 'Hebrew' },
        { word: 'salam', lang: 'Arabic' },
        { word: 'kumusta', lang: 'Tagalog' },
        { word: 'kia ora', lang: 'Maori' },
        { word: 'hyalo', lang: 'Bengali' },
        { word: 'namaskara', lang: 'Kannada' },
        { word: 'vanakkam', lang: 'Tamil' },
        { word: 'sawatdee', lang: 'Thai' },
        { word: 'halo', lang: 'Indonesian' },
        { word: 'helo', lang: 'Welsh' },
        { word: 'halo', lang: 'Yiddish' },
        { word: 'sveiki', lang: 'Latvian' },
        { word: 'labas', lang: 'Lithuanian' },
        { word: 'hallo', lang: 'Dutch' },
        { word: 'hei', lang: 'Norwegian' },
        { word: 'hej', lang: 'Danish' },
        { word: 'dia dhuit', lang: 'Irish' },
        { word: 'halo', lang: 'Esperanto' },
        { word: 'bongu', lang: 'Maltese' },
        { word: 'malo e lelei', lang: 'Tongan' },
        { word: 'bula', fill: 'Fijian' },
        { word: 'talofa', lang: 'Samoan' },
        { word: 'sain baina uu', lang: 'Mongolian' },
        { word: 'chao', lang: 'Galician' },
        { word: 'kaixo', lang: 'Basque' },
        { word: 'sawubona', lang: 'Ndebele' },
        { word: 'hello', lang: 'Scots' }
    ];

    const fallbackHello = document.getElementById('fallback-hello');
    const helloText = document.getElementById('hello-text');
    const helloContainer = document.querySelector('.hello-container');
    
    let currentIndex = 0;
    let animationFrameId = null;
 
    // A color rotation sequence for the neon strokes to make them look vivid and bright
    const strokeColors = [
        '#3f39cc', // Deeper Neon Indigo
        '#6d28d9', // Deeper Neon Purple
        '#0891b2', // Rich Neon Cyan
        '#be185d', // Deeper Neon Pink
        '#1d4ed8', // Deeper Neon Blue
        '#047857', // Deeper Neon Green
        '#b45309', // Deeper Neon Amber
        '#be123c'  // Deeper Neon Red
    ];
 
    function updateHelloWord() {
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
        }
 
        const current = helloData[currentIndex];
        
        // Update elements
        fallbackHello.textContent = current.word;
        helloText.textContent = current.word;
        
        // Dynamically adjust font-size based on word length to prevent SVG clipping
        const baseFontSize = 145;
        const wordLength = current.word.length;
        let fontSize = baseFontSize;
        if (wordLength > 5) {
            fontSize = Math.min(baseFontSize, baseFontSize * (5.5 / wordLength));
        }
        helloText.setAttribute('font-size', fontSize);
        
        // Get color
        const currentColor = strokeColors[currentIndex % strokeColors.length];
        helloText.style.stroke = currentColor;
        helloText.style.filter = 'none';
        helloContainer.style.filter = `drop-shadow(0 4px 10px rgba(0, 0, 0, 0.06)) drop-shadow(0 2px 4px ${currentColor}22)`;
        
        // Reset clip-path position
        helloText.style.clipPath = 'inset(0 100% 0 0)';
        
        // Animate clip-path to reveal writing from left to right
        let startTime = null;
        const duration = 2800; // 2.8 seconds draw duration
        
        function draw(timestamp) {
            if (!startTime) startTime = timestamp;
            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Cubic easing for natural handwriting flow speed variations
            const easeProgress = progress < 0.5 
                ? 4 * progress * progress * progress 
                : 1 - Math.pow(-2 * progress + 2, 3) / 2;
                
            // Update clip-path inset to reveal text
            helloText.style.clipPath = `inset(0 ${100 - (easeProgress * 100)}% 0 0)`;
            
            if (progress < 1) {
                animationFrameId = requestAnimationFrame(draw);
            }
        }
        
        animationFrameId = requestAnimationFrame(draw);

        // Schedule next transition
        currentIndex = (currentIndex + 1) % helloData.length;
    }

    // Initialize animation cycle
    updateHelloWord();
    setInterval(updateHelloWord, 5000); // Transitions every 5 seconds

    // Fallback UI helper
    function showUnconfiguredButton() {
        const container = document.getElementById("google-signin-btn");
        if (container) {
            container.innerHTML = `
                <button class="social-btn" style="width:100%; height:44px; display:flex; align-items:center; justify-content:center; gap:10px; background:rgba(255,255,255,0.03); border:1px solid var(--glass-border); border-radius:12px; color:var(--text-primary); cursor:pointer; font-family:inherit; font-size:0.9rem; font-weight:500;" id="unconfigured-google-btn">
                    <svg viewBox="0 0 24 24" width="18" height="18" style="display: inline-block; vertical-align: middle;">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    <span>Google Login (Unconfigured)</span>
                </button>
            `;
            document.getElementById("unconfigured-google-btn").addEventListener("click", () => {
                showToast("Google Sign-In is not configured yet! Update GOOGLE_CLIENT_ID in your .env file.", "info");
            });
        }
    }

    // Fetch Google Client ID from backend config and initialize
    fetch('/api/config')
        .then(res => {
            if (!res.ok) throw new Error('Config route not found. Make sure backend is restarted.');
            return res.json();
        })
        .then(config => {
            const clientId = config.googleClientId;
            if (!clientId || clientId.includes('your-google-client-id-here')) {
                showUnconfiguredButton();
                return;
            }

            // Safe initialization helper (polls until Google SDK is loaded)
            function initGSI() {
                if (typeof google === 'undefined' || !google.accounts) {
                    setTimeout(initGSI, 100);
                    return;
                }
                
                try {
                    google.accounts.id.initialize({
                        client_id: clientId,
                        callback: handleCredentialResponse
                    });

                    google.accounts.id.renderButton(
                        document.getElementById("google-signin-btn"),
                        { 
                            theme: "outline", 
                            size: "large", 
                            width: 380, 
                            logo_alignment: "left",
                            shape: "rectangular"
                        }
                    );
                } catch (e) {
                    console.error('Error rendering GSI button:', e);
                    showUnconfiguredButton();
                }
            }
            initGSI();
        })
        .catch(err => {
            console.error('Failed to load Google Auth Config:', err);
            showUnconfiguredButton();
        });

    window.addEventListener('message', (event) => {
        if (event.data && event.data.type === 'GOOGLE_AUTH_SUCCESS') {
            window.googleUserEmail = event.data.email;
            showToast(`Signed in successfully as ${event.data.name}!`, 'success');
            showSuccessState(`Signed in successfully as ${event.data.name}!`);
        }
    });

    function handleCredentialResponse(response) {
        // Send Google ID Token to backend for verification and login/registration
        fetch('/api/google-login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ token: response.credential })
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                window.googleUserEmail = data.user.email;
                showToast(data.message || `Signed in successfully via Google!`, 'success');
                showSuccessState(data.message || `Signed in successfully via Google!`);
            } else {
                showToast(`Authentication failed: ${data.message}`, 'error');
            }
        })
        .catch(err => {
            console.error('Google verification request failed:', err);
            showToast('Error during Google authentication.', 'error');
        });
    }

    // ========================================================
    // GLOBAL VINYL MUSIC PLAYER CONTROLLER
    // ========================================================
    const userPlaylists = {
        "ram@gmail.com": [
            {
                title: "Lofi Coding Session",
                artist: "Code Beats",
                album: "Developer Mode",
                cover: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=300",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
            },
            {
                title: "Deep Focus Lofi",
                artist: "Lofi Beats",
                album: "Workspace Focus",
                cover: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=300",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
            }
        ],
        "maya@gmail.com": [
            {
                title: "Classical Study Focus",
                artist: "Mozart Ensemble",
                album: "Focus Classics",
                cover: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=300",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
            },
            {
                title: "Chopin Nocturnes",
                artist: "Classical Soloists",
                album: "Piano Moods",
                cover: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=300",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"
            }
        ],
        "default": [
            {
                title: "Summer Vibes",
                artist: "Ocean Waves",
                album: "Coastal Dreams",
                cover: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
            },
            {
                title: "Lo-Fi Study Focus",
                artist: "Chill Hop Collective",
                album: "Brain Waves",
                cover: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=300",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
            },
            {
                title: "Midnight Drive",
                artist: "Synth City",
                album: "Retro Neon",
                cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300",
                src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
            }
        ]
    };

    let tracksList = [...userPlaylists["default"]];
    let currentTrackIndex = 0;
    let isPlaying = false;

    // Selectors
    const playerContainer = document.getElementById("global-music-player");
    const audioEl = document.getElementById("music-audio");
    
    // Minimized elements
    const miniBar = document.getElementById("music-minimized-bar");
    const btnMiniPlay = document.getElementById("btn-mini-play");
    const btnMiniExpand = document.getElementById("btn-mini-expand");
    const btnMiniClose = document.getElementById("btn-mini-close");
    const miniTrackName = document.getElementById("mini-track-name");
    const miniTrackArtist = document.getElementById("mini-track-artist");

    // Expanded elements
    const expandedCard = document.getElementById("music-expanded-card");
    const btnMusicLibrary = document.getElementById("btn-music-library");
    const tonearm = document.getElementById("tonearm-stylus");
    const vinyl = document.getElementById("vinyl-record");
    const vinylCover = document.getElementById("vinyl-cover-img");
    
    const playerTrackName = document.getElementById("player-track-name");
    const playerTrackArtist = document.getElementById("player-track-artist");
    const playerTrackAlbum = document.getElementById("player-track-album");
    
    const timeCurrent = document.getElementById("progress-current-time");
    const timeTotal = document.getElementById("progress-total-time");
    const progressBar = document.getElementById("music-progress-bar");
    const progressHandle = document.getElementById("music-progress-handle");
    const progressContainer = document.getElementById("music-progress-bar-container");

    const btnPlayerPrev = document.getElementById("btn-player-prev");
    const btnPlayerPlay = document.getElementById("btn-player-play");
    const btnPlayerNext = document.getElementById("btn-player-next");
    const btnPlayerMinimize = document.getElementById("btn-player-minimize");
    const btnPlayerClose = document.getElementById("btn-player-close");

    // Playlist Library overlay
    const playlistOverlay = document.getElementById("playlist-overlay");
    const btnClosePlaylist = document.getElementById("btn-close-playlist");
    const playlistItemsList = document.getElementById("playlist-items-list");

    // Initialize playlist according to user
    window.initializeUserPlaylist = function(email) {
        if (playerContainer) {
            playerContainer.style.display = "block";
            const emailKey = email.toLowerCase();
            tracksList = userPlaylists[emailKey] || userPlaylists["default"];
            currentTrackIndex = 0;
            loadTrack(currentTrackIndex);
            pauseTrack();
        }
    };

    // Initialize player track
    function loadTrack(index) {
        const track = tracksList[index] || tracksList[0];
        if (!track) return;
        audioEl.src = track.src;
        audioEl.load();
        
        // Update labels
        miniTrackName.textContent = track.title;
        miniTrackArtist.textContent = ` - ${track.artist}`;
        playerTrackName.textContent = track.title;
        playerTrackArtist.textContent = track.artist;
        playerTrackAlbum.textContent = track.album;
        
        vinylCover.src = track.cover;
        
        // Reset progress
        progressBar.style.width = "0%";
        progressHandle.style.left = "0%";
        timeCurrent.textContent = "0:00";
        timeTotal.textContent = "0:00";
    }

    function playTrack() {
        audioEl.play().then(() => {
            isPlaying = true;
            playerContainer.classList.remove("paused");
            
            // Add animations
            tonearm.classList.add("playing");
            vinyl.classList.add("playing");
            
            // Update icons
            btnMiniPlay.innerHTML = `<i data-lucide="pause"></i>`;
            btnPlayerPlay.innerHTML = `<i data-lucide="pause"></i>`;
            if (window.lucide) lucide.createIcons();
            
            // Sync Vynora play button
            updateVynoraPlayButtonState();
        }).catch(err => {
            console.error("Audio playback error:", err);
        });
    }

    function pauseTrack() {
        audioEl.pause();
        isPlaying = false;
        playerContainer.classList.add("paused");
        
        // Stop animations
        tonearm.classList.remove("playing");
        vinyl.classList.remove("playing");
        
        // Update icons
        btnMiniPlay.innerHTML = `<i data-lucide="play"></i>`;
        btnPlayerPlay.innerHTML = `<i data-lucide="play"></i>`;
        if (window.lucide) lucide.createIcons();
        
        // Sync Vynora play button
        updateVynoraPlayButtonState();
    }

    function togglePlay() {
        if (isPlaying) {
            pauseTrack();
        } else {
            playTrack();
        }
    }

    // Dynamic coverflow playback bridge
    window.playVynoraTrack = function(track) {
        let index = tracksList.findIndex(t => t.title === track.title && t.artist === track.artist);
        if (index === -1) {
            tracksList.push({...track});
            index = tracksList.length - 1;
            if (typeof renderPlaylist === "function") {
                renderPlaylist();
            }
        }
        currentTrackIndex = index;
        loadTrack(currentTrackIndex);
        playTrack();
    };

    function updateVynoraPlayButtonState() {
        const btnPlay = document.getElementById("btn-vynora-play");
        if (!btnPlay) return;
        
        if (vynoraTracks.length === 0) return;
        const activeTrack = vynoraTracks[vynoraActiveIndex];
        if (activeTrack && isPlaying && audioEl.src && audioEl.src.includes(activeTrack.src || '')) {
            btnPlay.innerHTML = `<i data-lucide="pause" style="width: 20px; height: 20px;"></i>`;
        } else {
            btnPlay.innerHTML = `<i data-lucide="play" style="width: 20px; height: 20px;"></i>`;
        }
        if (window.lucide) lucide.createIcons();
    }

    function nextTrack() {
        currentTrackIndex = (currentTrackIndex + 1) % tracksList.length;
        loadTrack(currentTrackIndex);
        if (isPlaying) {
            playTrack();
        }
    }

    // Mini controls
    btnMiniPlay.addEventListener("click", (e) => {
        e.stopPropagation();
        togglePlay();
    });
    
    btnMiniExpand.addEventListener("click", (e) => {
        e.stopPropagation();
        miniBar.style.display = "none";
        expandedCard.style.display = "flex";
        playerContainer.classList.remove("minimized");
    });
    
    if (btnMiniClose) {
        btnMiniClose.addEventListener("click", (e) => {
            e.stopPropagation();
            playerContainer.style.display = "none";
            pauseTrack();
        });
    }

    // Expanded window controls
    btnPlayerMinimize.addEventListener("click", () => {
        expandedCard.style.display = "none";
        miniBar.style.display = "flex";
        playerContainer.classList.add("minimized");
        playlistOverlay.style.display = "none";
    });
    
    btnPlayerClose.addEventListener("click", () => {
        playerContainer.style.display = "none";
        pauseTrack();
    });

    // Control buttons
    btnPlayerPlay.addEventListener("click", togglePlay);
    btnPlayerNext.addEventListener("click", nextTrack);
    btnPlayerPrev.addEventListener("click", () => {
        currentTrackIndex = (currentTrackIndex - 1 + tracksList.length) % tracksList.length;
        loadTrack(currentTrackIndex);
        if (isPlaying) {
            playTrack();
        }
    });

    // Audio metadata & updates
    audioEl.addEventListener("loadedmetadata", () => {
        const duration = audioEl.duration;
        const minutes = Math.floor(duration / 60);
        const seconds = Math.floor(duration % 60);
        timeTotal.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    });

    audioEl.addEventListener("timeupdate", () => {
        if (audioEl.duration) {
            const pct = (audioEl.currentTime / audioEl.duration) * 100;
            progressBar.style.width = `${pct}%`;
            progressHandle.style.left = `${pct}%`;
            
            const minutes = Math.floor(audioEl.currentTime / 60);
            const seconds = Math.floor(audioEl.currentTime % 60);
            timeCurrent.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

            // Sync Vynora Progress Bar
            const vynoraFill = document.getElementById("vynora-progress-fill");
            if (vynoraFill) {
                vynoraFill.style.width = `${pct}%`;
            }
            
            const vynoraCurrent = document.getElementById("vynora-current-time");
            if (vynoraCurrent) {
                vynoraCurrent.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
            }
            
            const vynoraTotal = document.getElementById("vynora-total-time");
            if (vynoraTotal) {
                const remaining = audioEl.duration - audioEl.currentTime;
                const remainingMins = Math.floor(remaining / 60);
                const remainingSecs = Math.floor(remaining % 60);
                vynoraTotal.textContent = `-${remainingMins}:${remainingSecs < 10 ? '0' : ''}${remainingSecs}`;
            }
        }
    });

    audioEl.addEventListener("ended", nextTrack);

    // Progress Bar Seeking
    progressContainer.addEventListener("click", (e) => {
        const rect = progressContainer.getBoundingClientRect();
        const offsetX = e.clientX - rect.left;
        const pct = offsetX / rect.width;
        audioEl.currentTime = pct * audioEl.duration;
    });

    // Library playlist selector
    btnMusicLibrary.addEventListener("click", () => {
        playlistOverlay.style.display = "flex";
        renderPlaylist();
    });

    btnClosePlaylist.addEventListener("click", () => {
        playlistOverlay.style.display = "none";
    });

    function renderPlaylist() {
        playlistItemsList.innerHTML = "";
        tracksList.forEach((track, i) => {
            const item = document.createElement("button");
            item.className = `playlist-item ${i === currentTrackIndex ? 'active' : ''}`;
            item.innerHTML = `
                <img src="${track.cover}" class="playlist-item-art" alt="Cover">
                <div class="playlist-item-details">
                    <span class="playlist-item-title">${track.title}</span>
                    <span class="playlist-item-artist">${track.artist}</span>
                </div>
            `;
            item.addEventListener("click", () => {
                currentTrackIndex = i;
                loadTrack(currentTrackIndex);
                playlistOverlay.style.display = "none";
                playTrack();
            });
            playlistItemsList.appendChild(item);
        });
    }


    // ========================================================
    // SIREN BROWSE MUSIC INTEGRATION
    // ========================================================
    const btnBrowse = document.getElementById('btn-music-browse');
    
    function openSirenBrowse() {
        // Minimize Siren player
        const expandedCard = document.getElementById("music-expanded-card");
        const miniBar = document.getElementById("music-minimized-bar");
        const playerContainer = document.getElementById("global-music-player");
        const playlistOverlay = document.getElementById("playlist-overlay");
        
        if (expandedCard) expandedCard.style.display = "none";
        if (miniBar) miniBar.style.display = "flex";
        if (playerContainer) playerContainer.classList.add("minimized");
        if (playlistOverlay) playlistOverlay.style.display = "none";

        // Simulate click on sidebar item to open Vynora Coverflow
        const browseMusicBtn = document.querySelector('.secondary-nav-item[data-view="browse-music"]');
        if (browseMusicBtn) browseMusicBtn.click();
    }

    if (btnBrowse) {
        btnBrowse.addEventListener('click', openSirenBrowse);
    }

    // ========================================================
    // VYNORA COVER FLOW MUSIC BROWSER CONTROLLER
    // ========================================================
    let vynoraTracks = [];
    let vynoraBaseTracks = []; // Holds the unfiltered active category tracks
    let allVynoraSongs = [];
    let vynoraActiveIndex = 0;
    let isCoverflowInitialized = false;
    let currentVynoraCategory = 'trending'; // 'trending' or 'all'

    window.initVynoraCoverflow = async function() {
        const wrapper = document.getElementById("coverflow-wrapper");
        if (!wrapper) return;
        
        // Fetch all songs if not already loaded
        if (allVynoraSongs.length === 0) {
            try {
                const res = await fetch('/api/songs');
                const data = await res.json();
                if (data.success && data.songs && data.songs.length > 0) {
                    allVynoraSongs = data.songs;
                }
            } catch (e) {
                console.error("Failed to load all songs for Vynora:", e);
            }
        }

        // Fetch trending songs or set to all songs depending on category
        await loadCategoryTracks(currentVynoraCategory);
        
        // Render the coverflow cards
        renderCoverflowCards();
        
        // Dropdown toggler for category selector
        const catSelector = document.getElementById("vynora-category-selector");
        const catDropdown = document.getElementById("vynora-category-dropdown");
        if (catSelector && catDropdown) {
            // Remove previous listener by cloning
            const newSelector = catSelector.cloneNode(true);
            catSelector.parentNode.replaceChild(newSelector, catSelector);
            
            const newDropdown = document.getElementById("vynora-category-dropdown");
            
            newSelector.addEventListener("click", (e) => {
                e.stopPropagation();
                newDropdown.classList.toggle("hidden-view");
            });

            // Close dropdown when clicking outside
            document.addEventListener("click", () => {
                newDropdown.classList.add("hidden-view");
            });

            // Dropdown items selection
            newDropdown.querySelectorAll(".vynora-dropdown-item").forEach(item => {
                item.addEventListener("click", async (e) => {
                    e.stopPropagation();
                    const cat = item.dataset.cat;
                    currentVynoraCategory = cat;
                    
                    // Update dropdown items UI
                    newDropdown.querySelectorAll(".vynora-dropdown-item").forEach(el => el.classList.remove("active"));
                    item.classList.add("active");
                    
                    // Update label
                    document.getElementById("vynora-current-category").textContent = item.textContent;
                    newDropdown.classList.add("hidden-view");
                    
                    // Reset search input
                    const searchInput = document.getElementById("vynora-search-input");
                    if (searchInput) searchInput.value = "";
                    const clearBtn = document.getElementById("vynora-search-clear");
                    if (clearBtn) clearBtn.classList.add("hidden-view");
                    
                    await loadCategoryTracks(cat);
                    renderCoverflowCards();
                });
            });
        }

        // Search Bar listeners
        const searchInput = document.getElementById("vynora-search-input");
        const clearBtn = document.getElementById("vynora-search-clear");
        if (searchInput) {
            searchInput.addEventListener("input", () => {
                const query = searchInput.value.trim().toLowerCase();
                
                if (clearBtn) {
                    if (query) {
                        clearBtn.classList.remove("hidden-view");
                    } else {
                        clearBtn.classList.add("hidden-view");
                    }
                }
                
                filterCoverflowTracks(query);
            });
        }
        
        if (clearBtn) {
            clearBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                if (searchInput) searchInput.value = "";
                clearBtn.classList.add("hidden-view");
                filterCoverflowTracks("");
            });
        }
        
        // Add listener to Heart button
        const addBtn = document.getElementById("btn-vynora-add-library");
        if (addBtn) {
            const newAddBtn = addBtn.cloneNode(true);
            addBtn.parentNode.replaceChild(newAddBtn, addBtn);
            
            newAddBtn.addEventListener("click", () => {
                if (vynoraTracks.length === 0) return;
                const activeTrack = vynoraTracks[vynoraActiveIndex];
                const alreadyExists = tracksList.some(t => t.title === activeTrack.title && t.artist === activeTrack.artist);
                if (!alreadyExists) {
                    tracksList.push({...activeTrack});
                    newAddBtn.classList.add("liked");
                    if (typeof showToast === "function") {
                        showToast(`"${activeTrack.title}" added to your library!`, "success");
                    }
                    if (typeof renderPlaylist === "function") {
                        renderPlaylist();
                    }
                } else {
                    if (typeof showToast === "function") {
                        showToast(`"${activeTrack.title}" is already in your library.`, "info");
                    }
                }
            });
        }

        // Add listener to Play/Pause button
        const playBtn = document.getElementById("btn-vynora-play");
        if (playBtn) {
            const newPlayBtn = playBtn.cloneNode(true);
            playBtn.parentNode.replaceChild(newPlayBtn, playBtn);
            newPlayBtn.addEventListener("click", () => {
                if (vynoraTracks.length === 0) return;
                const activeTrack = vynoraTracks[vynoraActiveIndex];
                
                if (audioEl.src && audioEl.src.includes(activeTrack.src || '')) {
                    togglePlay();
                } else {
                    // Record search to backend API
                    recordSongSearch(activeTrack);
                    window.playVynoraTrack(activeTrack);
                }
            });
        }

        // Add listener to Restore/Minimize Player button
        const restoreBtn = document.getElementById("btn-vynora-restore-player");
        if (restoreBtn) {
            const newRestoreBtn = restoreBtn.cloneNode(true);
            restoreBtn.parentNode.replaceChild(newRestoreBtn, restoreBtn);
            newRestoreBtn.addEventListener("click", () => {
                // Minimize Ligeia Player to Bottom-Right widget
                const playerContainer = document.getElementById("global-music-player");
                const expandedCard = document.getElementById("music-expanded-card");
                const miniBar = document.getElementById("music-minimized-bar");
                if (playerContainer) {
                    playerContainer.style.display = "block";
                    playerContainer.classList.add("minimized");
                }
                if (expandedCard) expandedCard.style.display = "none";
                if (miniBar) miniBar.style.display = "flex";

                // Return to the previous view seamlessly
                if (previousViewInfo && previousViewInfo.type === 'dashboard') {
                    switchSidebarTab('dashboard');
                } else if (previousViewInfo && previousViewInfo.type === 'secondary' && previousViewInfo.element) {
                    previousViewInfo.element.click();
                } else {
                    switchSidebarTab('dashboard');
                }
            });
        }

        // Progress bar click seeker
        const vynoraProgContainer = document.getElementById("vynora-progress-container");
        if (vynoraProgContainer) {
            const newProgContainer = vynoraProgContainer.cloneNode(true);
            vynoraProgContainer.parentNode.replaceChild(newProgContainer, vynoraProgContainer);
            newProgContainer.addEventListener("click", (e) => {
                if (!audioEl.duration) return;
                const rect = newProgContainer.getBoundingClientRect();
                const clickX = e.clientX - rect.left;
                const width = rect.width;
                const pct = clickX / width;
                audioEl.currentTime = pct * audioEl.duration;
            });
        }

        if (window.lucide) {
            lucide.createIcons();
        }
    };

    // Helper to load tracks for category
    async function loadCategoryTracks(category) {
        if (category === 'trending') {
            try {
                const res = await fetch('/api/songs/trending');
                const data = await res.json();
                if (data.success && data.songs && data.songs.length > 0) {
                    vynoraTracks = data.songs;
                } else {
                    vynoraTracks = allVynoraSongs.slice(0, 15);
                }
            } catch (e) {
                console.error("Failed to load trending songs:", e);
                vynoraTracks = allVynoraSongs.slice(0, 15);
            }
        } else {
            // Slice the thousands of tracks to prevent browser freeze
            vynoraTracks = allVynoraSongs.slice(0, 50);
        }
        vynoraBaseTracks = [...vynoraTracks];
        vynoraActiveIndex = Math.floor(vynoraTracks.length / 2);
    }

    // Helper to render cards in coverflow wrapper
    function renderCoverflowCards() {
        const wrapper = document.getElementById("coverflow-wrapper");
        if (!wrapper) return;
        wrapper.innerHTML = "";
        
        if (vynoraTracks.length === 0) {
            wrapper.innerHTML = `<div style="color: rgba(255,255,255,0.4); text-align: center; padding-top: 50px;">No songs found</div>`;
            return;
        }

        vynoraTracks.forEach((track, i) => {
            const card = document.createElement("div");
            card.className = "coverflow-card";
            card.innerHTML = `<img src="${track.cover}" alt="${track.title}" onerror="this.src='https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300';">`;
            card.addEventListener("click", () => {
                vynoraActiveIndex = i;
                updateCoverflow();
            });
            wrapper.appendChild(card);
        });
        updateCoverflow();
    }

    // Helper to filter tracks on search input
    function filterCoverflowTracks(query) {
        if (!query) {
            vynoraTracks = [...vynoraBaseTracks];
        } else {
            // Search the entire list, but slice to 50 items to keep rendering fast
            const filtered = allVynoraSongs.filter(track => 
                (track.title || '').toLowerCase().includes(query) ||
                (track.artist || '').toLowerCase().includes(query) ||
                (track.album || '').toLowerCase().includes(query)
            );
            vynoraTracks = filtered.slice(0, 50);
        }
        vynoraActiveIndex = Math.floor(vynoraTracks.length / 2);
        renderCoverflowCards();
    }

    // Helper to record search count in backend
    function recordSongSearch(track) {
        if (!track) return;
        fetch('/api/songs/search', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: track.title, artist: track.artist })
        }).catch(err => console.error("Failed to record song search:", err));
    }


    function updateCoverflow() {
        const cards = document.querySelectorAll(".coverflow-card");
        if (cards.length === 0 || vynoraTracks.length === 0) return;
        
        cards.forEach((card, i) => {
            card.className = "coverflow-card"; // Reset classes
            
            const diff = i - vynoraActiveIndex;
            if (diff === 0) {
                card.classList.add("active");
            } else if (diff === -1) {
                card.classList.add("left-1");
            } else if (diff === 1) {
                card.classList.add("right-1");
            } else if (diff === -2) {
                card.classList.add("left-2");
            } else if (diff === 2) {
                card.classList.add("right-2");
            } else if (diff < -2) {
                card.classList.add("left-3", "hidden-card");
            } else if (diff > 2) {
                card.classList.add("right-3", "hidden-card");
            }
        });

        // Update active song text labels
        const activeTrack = vynoraTracks[vynoraActiveIndex];
        if (activeTrack) {
            const titleEl = document.getElementById("vynora-active-title");
            const artistEl = document.getElementById("vynora-active-artist");
            if (titleEl) titleEl.textContent = activeTrack.title;
            if (artistEl) artistEl.textContent = `${activeTrack.artist} • from ${activeTrack.album || 'Unknown Album'}`;
            
            // Check if already liked to set red heart class
            const addBtn = document.getElementById("btn-vynora-add-library");
            if (addBtn) {
                const alreadyExists = tracksList.some(t => t.title === activeTrack.title && t.artist === activeTrack.artist);
                if (alreadyExists) {
                    addBtn.classList.add("liked");
                } else {
                    addBtn.classList.remove("liked");
                }
            }

            // Sync play button icon based on whether this song is currently playing
            updateVynoraPlayButtonState();
        }
    }

    // ========================================================
    // COURSES MODULE
    // ========================================================

    let coursesData = [];
    let semestersData = [];
    let activeSemesterId = null;
    let coursesFilter = 'all';
    let coursesSearchQuery = '';
    let pendingDeleteAction = null;

    const gradePoints = { 'S': 10, 'A': 9, 'B': 8, 'C': 7, 'D': 6, 'E': 5, 'F': 0, 'N': 0 };

    // VIT FFCS Slot-to-Day-and-Time mapping (theory slots)
    // Each slot maps to an array of { day, startTime, endTime }
    const SLOT_SCHEDULE_MAP = {
        // Theory period times for columns 1-6 (morning) and 7-12 (afternoon)
        // Morning: 08:00, 08:55, 09:50, 10:45, 11:40, 12:35
        // Afternoon: 14:00, 14:55, 15:50, 16:45, 17:40, 18:35
    };

    // Build the slot schedule map from the timetable HTML structure
    const THEORY_TIMES_MORNING = [
        { start: '08:00', end: '08:50' },
        { start: '08:55', end: '09:45' },
        { start: '09:50', end: '10:40' },
        { start: '10:45', end: '11:35' },
        { start: '11:40', end: '12:30' },
        { start: '12:35', end: '13:25' }
    ];
    const THEORY_TIMES_AFTERNOON = [
        { start: '14:00', end: '14:50' },
        { start: '14:55', end: '15:45' },
        { start: '15:50', end: '16:40' },
        { start: '16:45', end: '17:35' },
        { start: '17:40', end: '18:30' },
        { start: '18:35', end: '19:25' }
    ];

    // Map VIT day index (0=MON..5=SAT, 6=SUN) to JS day (0=SUN..6=SAT)
    const VIT_DAY_TO_JS = { 'MON': 1, 'TUE': 2, 'WED': 3, 'THU': 4, 'FRI': 5, 'SAT': 6, 'SUN': 0 };
    const JS_DAY_TO_VIT = { 0: 'SUN', 1: 'MON', 2: 'TUE', 3: 'WED', 4: 'THU', 5: 'FRI', 6: 'SAT' };

    // This maps each slot name to the day and column position in the FFCS timetable
    // MON Theory: A1 F1 D1 TB1 TG1 S11 | A2 F2 D2 TB2 TG2 S3
    // TUE Theory: B1 G1 E1 TC1 TAA1 S12 | B2 G2 E2 TC2 TAA2 S1
    // WED Theory: C1 A1 F1 TD1 TBB1 S13 | C2 A2 F2 TD2 TBB2 S4
    // THU Theory: D1 B1 G1 TE1 TCC1 S14 | D2 B2 G2 TE2 TCC2 S2
    // FRI Theory: E1 C1 TA1 TF1 TDD1 S15 | E2 C2 TA2 TF2 TDD2 S5
    // Lab slots (L1-L60+) occupy same time columns but on the lab row
    const TIMETABLE_LAYOUT = {
        'MON': { theory: ['A1','F1','D1','TB1','TG1','S11','A2','F2','D2','TB2','TG2','S3'], lab: ['L1','L2','L3','L4','L5','L6','L31','L32','L33','L34','L35','L36'] },
        'TUE': { theory: ['B1','G1','E1','TC1','TAA1','S12','B2','G2','E2','TC2','TAA2','S1'], lab: ['L7','L8','L9','L10','L11','L12','L37','L38','L39','L40','L41','L42'] },
        'WED': { theory: ['C1','A1','F1','TD1','TBB1','S13','C2','A2','F2','TD2','TBB2','S4'], lab: ['L13','L14','L15','L16','L17','L18','L43','L44','L45','L46','L47','L48'] },
        'THU': { theory: ['D1','B1','G1','TE1','TCC1','S14','D2','B2','G2','TE2','TCC2','S2'], lab: ['L19','L20','L21','L22','L23','L24','L49','L50','L51','L52','L53','L54'] },
        'FRI': { theory: ['E1','C1','TA1','TF1','TDD1','S15','E2','C2','TA2','TF2','TDD2','S5'], lab: ['L25','L26','L27','L28','L29','L30','L55','L56','L57','L58','L59','L60'] },
        'SAT': { theory: ['X11','X12','Y11','Y12','S8','S8','X21','Z21','Y21','W21','W22','Z22'], lab: ['L71','L72','L73','L74','L75','L76','L77','L78','L79','L80','L81','L82'] },
        'SUN': { theory: ['Y11','Y12','X11','X12','S10','S10','Y21','Z21','X21','W21','W22','Z22'], lab: ['L83','L84','L85','L86','L87','L88','L89','L90','L91','L92','L93','L94'] }
    };

    const ALL_TIMES = [...THEORY_TIMES_MORNING, ...THEORY_TIMES_AFTERNOON];

    // Build a lookup: given a slot name, return all { day (VIT), time } entries
    function getSlotScheduleEntries(slotName) {
        const upper = slotName.toUpperCase();
        const entries = [];
        for (const [day, layout] of Object.entries(TIMETABLE_LAYOUT)) {
            layout.theory.forEach((s, colIdx) => {
                if (s.toUpperCase() === upper) {
                    entries.push({ day, ...ALL_TIMES[colIdx], type: 'Theory' });
                }
            });
            layout.lab.forEach((s, colIdx) => {
                if (s.toUpperCase() === upper) {
                    entries.push({ day, ...ALL_TIMES[colIdx], type: 'Lab' });
                }
            });
        }
        return entries;
    }

    // --- API Helpers ---
    async function fetchSemesters() {
        if (!currentUserEmail) return;
        try {
            const res = await fetch(`/api/semesters?email=${encodeURIComponent(currentUserEmail)}`);
            const data = await res.json();
            if (data.success) semestersData = data.semesters;
        } catch (e) { console.error('Failed to fetch semesters:', e); }
    }

    async function fetchCourses(semesterId) {
        if (!currentUserEmail) return;
        try {
            const url = semesterId
                ? `/api/courses?email=${encodeURIComponent(currentUserEmail)}&semesterId=${semesterId}`
                : `/api/courses?email=${encodeURIComponent(currentUserEmail)}`;
            const res = await fetch(url);
            const data = await res.json();
            if (data.success) coursesData = data.courses;
        } catch (e) { console.error('Failed to fetch courses:', e); }
    }

    async function autoSeedSemester() {
        if (semestersData.length === 0) {
            try {
                const res = await fetch('/api/semesters', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        email: currentUserEmail,
                        name: 'Semester 1',
                        year: new Date().getFullYear() + '-' + (new Date().getFullYear() + 1).toString().slice(-2),
                        isCurrent: true
                    })
                });
                const data = await res.json();
                if (data.success) {
                    semestersData.push(data.semester);
                }
            } catch (e) { console.error('Failed to auto-seed semester:', e); }
        }
    }

    // --- Main Render ---
    async function renderCoursesView() {
        await fetchSemesters();
        await autoSeedSemester();

        // Find active semester
        const currentSem = semestersData.find(s => s.isCurrent) || semestersData[0];
        if (currentSem) {
            activeSemesterId = currentSem.id;
        }
        
        await fetchCourses(activeSemesterId);
        
        updateSemesterLabel();
        renderCourseStats();
        renderCourseCards();
        renderCoursesBottomSections();
        initCoursesListeners();

        if (window.lucide) lucide.createIcons();
    }

    function updateSemesterLabel() {
        const label = document.getElementById('courses-semester-label');
        const yearLabel = document.getElementById('courses-year-label');
        const currentSem = semestersData.find(s => s.id === activeSemesterId);
        if (label && currentSem) label.textContent = currentSem.name;
        if (yearLabel && currentSem) yearLabel.textContent = currentSem.year || '';
    }

    async function renderCourseStats() {
        const totalCredits = coursesData.reduce((sum, c) => sum + (c.credits || 0), 0);
        const avgAttendance = coursesData.length > 0
            ? Math.round(coursesData.reduce((sum, c) => sum + (c.attendance || 0), 0) / coursesData.length)
            : 0;
        const pendingTasks = coursesData.filter(c => c.status === 'Active' || c.status === 'Exam Soon').length;
        
        // Compute Cumulative GPA (CGPA) across ALL semesters using VIT formula:
        updateUnifiedCgpa();

        const el = (id, val) => { const e = document.getElementById(id); if (e) e.textContent = val; };
        el('stat-enrolled-credits', totalCredits);
        el('stat-avg-attendance', coursesData.length > 0 ? avgAttendance + '%' : '—');
        el('stat-pending-tasks', pendingTasks);
    }

    function renderCourseCards() {
        const grid = document.getElementById('courses-grid');
        const emptyState = document.getElementById('courses-empty-state');
        const bottomSections = document.getElementById('courses-bottom-sections');
        if (!grid) return;

        // Filter courses
        let filtered = [...coursesData];
        if (coursesFilter !== 'all') {
            filtered = filtered.filter(c => c.status === coursesFilter);
        }
        if (coursesSearchQuery) {
            const q = coursesSearchQuery.toLowerCase();
            filtered = filtered.filter(c =>
                (c.courseName || '').toLowerCase().includes(q) ||
                (c.courseCode || '').toLowerCase().includes(q) ||
                (c.instructor || '').toLowerCase().includes(q)
            );
        }

        if (filtered.length === 0 && coursesData.length === 0) {
            grid.innerHTML = '';
            if (emptyState) emptyState.classList.remove('hidden-view');
            if (bottomSections) bottomSections.style.display = 'none';
            return;
        }

        if (emptyState) emptyState.classList.add('hidden-view');
        if (bottomSections) bottomSections.style.display = '';

        if (filtered.length === 0) {
            grid.innerHTML = `<div style="padding:30px;text-align:center;color:#94a3b8;font-size:0.9rem;grid-column:1/-1;">No courses match your search or filter.</div>`;
            return;
        }

        grid.innerHTML = filtered.map(course => {
            const badgeClass = course.status === 'Active' ? 'active' : course.status === 'Exam Soon' ? 'exam-soon' : 'completed';
            const gradeDisplay = course.grade
                ? `<span class="course-card-grade">${course.grade}</span>`
                : `<span class="course-card-grade not-graded">—</span>`;
            const color = course.color || '#3b82f6';
            const iconName = course.icon || 'book-open';

            let bunkBadge = '';
            const attVal = course.attended || 0;
            const condVal = course.conducted || 0;
            if (condVal > 0) {
                const percentage = Math.round((attVal / condVal) * 100);
                if (percentage >= 75) {
                    const bunkable = Math.floor((attVal - 0.75 * condVal) / 0.75);
                    bunkBadge = `<span class="bunk-badge safe" style="font-size:0.75rem; background:rgba(16,185,129,0.15); color:#10b981; padding:2px 6px; border-radius:4px; font-weight:600;">+${bunkable} bunkable</span>`;
                } else {
                    const required = Math.ceil((0.75 * condVal - attVal) / 0.25);
                    bunkBadge = `<span class="bunk-badge alert" style="font-size:0.75rem; background:rgba(239,68,68,0.15); color:#ef4444; padding:2px 6px; border-radius:4px; font-weight:600;">need ${required} classes</span>`;
                }
            }

            return `
                <div class="course-card" style="--card-color:${color}" data-course-id="${course.id}">
                    <div class="course-card-actions">
                        <button class="course-card-action-btn edit" title="Edit" data-edit-id="${course.id}">
                            <i data-lucide="pencil" style="width:13px;height:13px;"></i>
                        </button>
                        <button class="course-card-action-btn delete" title="Delete" data-delete-id="${course.id}">
                            <i data-lucide="trash-2" style="width:13px;height:13px;"></i>
                        </button>
                    </div>
                    <div class="course-card-top">
                        <div class="course-card-icon" style="background:${color}15;color:${color};">
                            <i data-lucide="${iconName}"></i>
                        </div>
                        <span class="course-card-badge ${badgeClass}">${course.status}</span>
                    </div>
                    <div class="course-card-body">
                        <h4>${course.courseName}</h4>
                        <div style="display:flex; align-items:center; gap:6px; margin-top:4px;">
                            ${course.courseCode ? `<span class="course-card-code">${course.courseCode}</span>` : ''}
                            ${bunkBadge}
                        </div>
                    </div>
                    ${course.instructor ? `
                    <div class="course-card-instructor">
                        <i data-lucide="user" style="width:14px;height:14px;"></i>
                        ${course.instructor}
                    </div>` : ''}
                    <div class="course-card-progress">
                        <div class="course-card-progress-header">
                            <span class="course-card-progress-label">Progress</span>
                            <span class="course-card-progress-value">${course.progress || 0}%</span>
                        </div>
                        <div class="course-card-progress-bar">
                            <div class="course-card-progress-fill" style="width:${course.progress || 0}%;background:${color};"></div>
                        </div>
                    </div>
                    <div class="course-card-footer">
                        <span class="course-card-credits">${course.credits || 3} Credits</span>
                        ${gradeDisplay}
                    </div>
                </div>
            `;
        }).join('');

        if (window.lucide) lucide.createIcons();

        // Bind edit/delete buttons
        grid.querySelectorAll('.course-card-action-btn.edit').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                openEditCourseModal(btn.dataset.editId);
            });
        });
        grid.querySelectorAll('.course-card-action-btn.delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                openDeleteConfirm('course', btn.dataset.deleteId);
            });
        });
    }

    function renderCoursesBottomSections() {
        renderTodaysSchedule();
        renderRecentMaterials();
        renderCourseAnnouncements();
    }

    function renderTodaysSchedule() {
        const container = document.getElementById('courses-schedule-list');
        if (!container) return;

        const now = new Date();
        const todayVIT = JS_DAY_TO_VIT[now.getDay()];

        // Build today's schedule from actual course slot data
        const scheduleItems = [];

        coursesData.forEach(course => {
            if (!course.slots) return;
            const slots = course.slots.split(/[\s,;+]+/).map(s => s.trim().toUpperCase()).filter(Boolean);
            slots.forEach(slot => {
                const entries = getSlotScheduleEntries(slot);
                entries.forEach(entry => {
                    if (entry.day === todayVIT) {
                        scheduleItems.push({
                            courseName: course.courseName,
                            courseCode: course.courseCode || '',
                            startTime: entry.start,
                            endTime: entry.end,
                            type: entry.type,
                            room: course.room || entry.type === 'Lab' ? (course.room || 'Lab') : (course.room || ''),
                            color: course.color || '#3b82f6',
                            slot: slot
                        });
                    }
                });
            });
        });

        // Sort by start time
        scheduleItems.sort((a, b) => a.startTime.localeCompare(b.startTime));

        // Deduplicate by course + time (same course may appear from multiple slot entries)
        const seen = new Set();
        const unique = scheduleItems.filter(item => {
            const key = `${item.courseCode || item.courseName}_${item.startTime}`;
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
        });

        if (unique.length === 0) {
            container.innerHTML = '<div class="courses-schedule-empty">No classes scheduled today.</div>';
            return;
        }

        const items = unique.map(item => `
            <div class="courses-schedule-item">
                <span class="courses-schedule-time">${item.startTime}</span>
                <span class="courses-schedule-dot" style="background:${item.color}"></span>
                <span class="courses-schedule-name">${item.courseName}</span>
                <span class="courses-schedule-room">${item.room || item.slot}</span>
            </div>
        `).join('');
        container.innerHTML = items;
    }

    function renderRecentMaterials() {
        const container = document.getElementById('courses-materials-list');
        if (!container) return;

        if (coursesData.length === 0) {
            container.innerHTML = '<div class="courses-schedule-empty">No materials uploaded yet.</div>';
            return;
        }

        const materialTypes = [
            { ext: 'PDF', color: '#ef4444', bg: 'rgba(239,68,68,0.1)' },
            { ext: 'PPT', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
            { ext: 'DOC', color: '#3b82f6', bg: 'rgba(59,130,246,0.1)' },
            { ext: 'XLS', color: '#10b981', bg: 'rgba(16,185,129,0.1)' }
        ];
        const materialNames = ['Lecture Notes', 'Assignment Sheet', 'Lab Manual', 'Reference Guide', 'Tutorial Slides'];
        
        const items = coursesData.slice(0, 3).map((c, i) => {
            const mt = materialTypes[i % materialTypes.length];
            const mn = materialNames[i % materialNames.length];
            return `
                <div class="courses-material-item">
                    <div class="courses-material-icon" style="background:${mt.bg};color:${mt.color};">${mt.ext}</div>
                    <div class="courses-material-info">
                        <span class="courses-material-name">${mn} — ${c.courseCode || c.courseName}</span>
                        <span class="courses-material-meta">Uploaded recently</span>
                    </div>
                </div>
            `;
        }).join('');
        container.innerHTML = items;
    }

    function renderCourseAnnouncements() {
        const container = document.getElementById('courses-announcements-list');
        if (!container) return;

        const activeCourses = coursesData.filter(c => c.status === 'Active' || c.status === 'Exam Soon');
        if (activeCourses.length === 0) {
            container.innerHTML = '<div class="courses-schedule-empty">No announcements.</div>';
            return;
        }

        const announcements = [
            'Mid-semester exam schedule released',
            'Assignment deadline extended',
            'Guest lecture this Friday',
            'Lab session rescheduled'
        ];

        const items = activeCourses.slice(0, 3).map((c, i) => `
            <div class="courses-announcement-item">
                <span class="courses-announcement-title">${announcements[i % announcements.length]}</span>
                <span class="courses-announcement-meta">${c.courseName} · ${c.instructor || 'Faculty'}</span>
            </div>
        `).join('');
        container.innerHTML = items;
    }

    // --- Semester Dropdown ---
    function renderSemesterDropdown() {
        const list = document.getElementById('semester-dropdown-list');
        if (!list) return;

        list.innerHTML = semestersData.map(s => `
            <div class="semester-dropdown-item ${s.id === activeSemesterId ? 'active' : ''}" data-sem-id="${s.id}">
                <span>${s.name}${s.year ? ' · ' + s.year : ''}</span>
                ${semestersData.length > 1 ? `<button class="sem-delete-btn" data-sem-delete-id="${s.id}" title="Delete semester"><i data-lucide="trash-2" style="width:12px;height:12px;"></i></button>` : ''}
            </div>
        `).join('');

        if (window.lucide) lucide.createIcons();

        // Bind click to switch semester
        list.querySelectorAll('.semester-dropdown-item').forEach(item => {
            item.addEventListener('click', async (e) => {
                if (e.target.closest('.sem-delete-btn')) return;
                const semId = item.dataset.semId;
                activeSemesterId = semId;
                await fetchCourses(activeSemesterId);
                updateSemesterLabel();
                renderCourseStats();
                renderCourseCards();
                renderCoursesBottomSections();
                toggleSemesterDropdown(false);
            });
        });

        // Bind delete buttons
        list.querySelectorAll('.sem-delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                openDeleteConfirm('semester', btn.dataset.semDeleteId);
                toggleSemesterDropdown(false);
            });
        });
    }

    function toggleSemesterDropdown(show) {
        const dropdown = document.getElementById('courses-semester-dropdown');
        if (!dropdown) return;
        if (show === undefined) {
            dropdown.classList.toggle('hidden-view');
        } else if (show) {
            dropdown.classList.remove('hidden-view');
        } else {
            dropdown.classList.add('hidden-view');
        }
        if (!dropdown.classList.contains('hidden-view')) {
            renderSemesterDropdown();
        }
    }

    // --- Modals ---
    // --- Modals ---
    function openAddCourseModal() {
        const overlay = document.getElementById('course-modal-overlay');
        const title = document.getElementById('course-modal-title');
        const saveBtn = document.getElementById('course-modal-save');
        if (overlay) overlay.classList.remove('hidden-view');
        if (title) title.textContent = 'Add Course';
        if (saveBtn) saveBtn.textContent = 'Save Course';

        // Reset form
        document.getElementById('course-edit-id').value = '';
        document.getElementById('course-field-code').value = '';
        document.getElementById('course-field-name').value = '';
        document.getElementById('course-field-instructor').value = '';
        document.getElementById('course-field-credits').value = '3';
        document.getElementById('course-field-status').value = 'Active';
        document.getElementById('course-field-grade').value = '';
        document.getElementById('course-field-progress').value = '0';
        document.getElementById('course-field-attendance').value = '0';
        document.getElementById('course-field-attended').value = '0';
        document.getElementById('course-field-conducted').value = '0';
        document.getElementById('course-field-slots').value = '';
        document.getElementById('course-field-room').value = '';

        // Reset bunk info
        const bunkRow = document.getElementById('course-modal-bunk-info-row');
        const bunkInfo = document.getElementById('course-modal-bunk-info');
        if (bunkRow) bunkRow.classList.add('hidden-view');
        if (bunkInfo) bunkInfo.textContent = '';

        // Reset FFCS slots row
        const slotsRow = document.getElementById('course-modal-ffcs-slots-row');
        const slotsList = document.getElementById('course-modal-ffcs-slots-list');
        if (slotsRow) slotsRow.classList.add('hidden-view');
        if (slotsList) slotsList.innerHTML = '';
        
        const codeAuto = document.getElementById('course-code-autocomplete');
        const nameAuto = document.getElementById('course-name-autocomplete');
        if (codeAuto) codeAuto.classList.add('hidden-view');
        if (nameAuto) nameAuto.classList.add('hidden-view');

        // Reset color/icon pickers
        document.querySelectorAll('#courses-color-picker .color-swatch').forEach((s, i) => s.classList.toggle('active', i === 0));
        document.querySelectorAll('#courses-icon-picker .icon-pick').forEach((s, i) => s.classList.toggle('active', i === 0));

        if (window.lucide) lucide.createIcons();
    }

    function openEditCourseModal(courseId) {
        const course = coursesData.find(c => c.id === courseId);
        if (!course) return;

        const overlay = document.getElementById('course-modal-overlay');
        const title = document.getElementById('course-modal-title');
        const saveBtn = document.getElementById('course-modal-save');
        if (overlay) overlay.classList.remove('hidden-view');
        if (title) title.textContent = 'Edit Course';
        if (saveBtn) saveBtn.textContent = 'Update Course';

        document.getElementById('course-edit-id').value = course.id;
        document.getElementById('course-field-code').value = course.courseCode || '';
        document.getElementById('course-field-name').value = course.courseName || '';
        document.getElementById('course-field-instructor').value = course.instructor || '';
        document.getElementById('course-field-credits').value = course.credits || 3;
        document.getElementById('course-field-status').value = course.status || 'Active';
        document.getElementById('course-field-grade').value = course.grade || '';
        document.getElementById('course-field-progress').value = course.progress || 0;
        document.getElementById('course-field-attendance').value = course.attendance || 0;
        document.getElementById('course-field-attended').value = course.attended || 0;
        document.getElementById('course-field-conducted').value = course.conducted || 0;
        document.getElementById('course-field-slots').value = course.slots || '';
        document.getElementById('course-field-room').value = course.room || '';

        // Calculate bunk stats
        calculateAndDisplayBunkStats();

        // Reset and load FFCS slots if course code exists
        const slotsRow = document.getElementById('course-modal-ffcs-slots-row');
        const slotsList = document.getElementById('course-modal-ffcs-slots-list');
        if (slotsRow) slotsRow.classList.add('hidden-view');
        if (slotsList) slotsList.innerHTML = '';
        
        const codeAuto = document.getElementById('course-code-autocomplete');
        const nameAuto = document.getElementById('course-name-autocomplete');
        if (codeAuto) codeAuto.classList.add('hidden-view');
        if (nameAuto) nameAuto.classList.add('hidden-view');

        if (course.courseCode) {
            showAvailableSlotsForCode(course.courseCode);
        }

        // Set color picker
        document.querySelectorAll('#courses-color-picker .color-swatch').forEach(s => {
            s.classList.toggle('active', s.dataset.color === (course.color || '#3b82f6'));
        });
        // Set icon picker
        document.querySelectorAll('#courses-icon-picker .icon-pick').forEach(s => {
            s.classList.toggle('active', s.dataset.icon === (course.icon || 'book-open'));
        });

        if (window.lucide) lucide.createIcons();
    }

    function updateDefaultConductedClasses() {
        const slotsInput = document.getElementById('course-field-slots');
        const creditsInput = document.getElementById('course-field-credits');
        const conductedInput = document.getElementById('course-field-conducted');
        if (!slotsInput || !conductedInput) return;

        const slotsVal = slotsInput.value.trim();
        const creditsVal = parseFloat(creditsInput.value) || 3;
        
        let calculatedVal = 42; // default fallback
        
        if (slotsVal) {
            const slots = slotsVal.split(/[\s,;+]+/).map(s => s.trim().toUpperCase()).filter(Boolean);
            let totalWeeklyClasses = 0;
            
            const cells = document.querySelectorAll('#timetable-tbody td[data-slot]');
            slots.forEach(slot => {
                cells.forEach(cell => {
                    const rawSlot = cell.getAttribute('data-slot');
                    const cleanSlot = rawSlot.replace(/_\d+$/, '').toUpperCase();
                    if (cleanSlot === slot) {
                        totalWeeklyClasses++;
                    }
                });
            });
            
            if (totalWeeklyClasses > 0) {
                calculatedVal = totalWeeklyClasses * 14; // W * 14 weeks
            } else {
                if (creditsVal === 4) calculatedVal = 56;
                else if (creditsVal === 3) calculatedVal = 42;
                else if (creditsVal === 2) calculatedVal = 28;
                else if (creditsVal === 1) calculatedVal = 14;
            }
        } else {
            if (creditsVal === 4) calculatedVal = 56;
            else if (creditsVal === 3) calculatedVal = 42;
            else if (creditsVal === 2) calculatedVal = 28;
            else if (creditsVal === 1) calculatedVal = 14;
        }

        conductedInput.value = calculatedVal;
        calculateAndDisplayBunkStats();
    }

    function calculateAndDisplayBunkStats() {
        const attVal = parseInt(document.getElementById('course-field-attended').value) || 0;
        const condVal = parseInt(document.getElementById('course-field-conducted').value) || 0;
        const attInput = document.getElementById('course-field-attendance');
        const progInput = document.getElementById('course-field-progress');
        const bunkInfo = document.getElementById('course-modal-bunk-info');
        const bunkRow = document.getElementById('course-modal-bunk-info-row');

        if (condVal <= 0) {
            if (attInput) attInput.value = 0;
            if (progInput) progInput.value = 0;
            if (bunkRow) bunkRow.classList.add('hidden-view');
            return;
        }

        const percentage = Math.round((attVal / condVal) * 100);
        if (attInput) attInput.value = percentage;
        if (progInput) progInput.value = percentage;

        if (!bunkInfo || !bunkRow) return;

        if (percentage >= 75) {
            const bunkable = Math.floor((attVal - 0.75 * condVal) / 0.75);
            if (bunkable > 0) {
                bunkInfo.textContent = `🟢 Safe: You can bunk +${bunkable} class${bunkable > 1 ? 'es' : ''} consecutively before dropping below 75% attendance.`;
                bunkInfo.style.color = '#10b981';
            } else {
                bunkInfo.textContent = `⚠️ Critical: You cannot bunk any classes. If you bunk next class, you will fall below 75% attendance.`;
                bunkInfo.style.color = '#f59e0b';
            }
        } else {
            const required = Math.ceil((0.75 * condVal - attVal) / 0.25);
            bunkInfo.textContent = `🔴 Alert: Attendance is low! You must attend next ${required} class${required > 1 ? 'es' : ''} consecutively to reach 75% attendance.`;
            bunkInfo.style.color = '#ef4444';
        }
        bunkRow.classList.remove('hidden-view');
    }

    function showAvailableSlotsForCode(code) {
        if (!code) return;
        const cleanCode = code.trim().toUpperCase();
        loadFFCSDatabase().then(() => {
            const slots = ffcsDatabase.filter(row => row.CODE === cleanCode);
            const row = document.getElementById('course-modal-ffcs-slots-row');
            const list = document.getElementById('course-modal-ffcs-slots-list');
            
            if (slots.length === 0 || !list || !row) {
                if (row) row.classList.add('hidden-view');
                return;
            }

            list.innerHTML = slots.map((s, i) => `
                <div class="ffcs-slot-pill" data-idx="${i}">
                    <span class="slot-header">${s.SLOT}</span>
                    <span class="slot-faculty">${s.FACULTY || 'TBA'}</span>
                </div>
            `).join('');

            row.classList.remove('hidden-view');

            list.querySelectorAll('.ffcs-slot-pill').forEach(pill => {
                pill.addEventListener('click', () => {
                    list.querySelectorAll('.ffcs-slot-pill').forEach(p => p.classList.remove('selected'));
                    pill.classList.add('selected');
                    
                    const idx = parseInt(pill.dataset.idx);
                    const slotRow = slots[idx];

                    document.getElementById('course-field-slots').value = slotRow.SLOT;
                    document.getElementById('course-field-instructor').value = slotRow.FACULTY || '';
                    document.getElementById('course-field-room').value = slotRow.VENUE || '';
                    document.getElementById('course-field-credits').value = parseFloat(slotRow.CREDITS) || 3;
                    updateDefaultConductedClasses();

                    // Automatically pick color based on slot first letter
                    const colors = {
                        A: '#3b82f6', B: '#10b981', C: '#f59e0b', D: '#ef4444', 
                        E: '#8b5cf6', F: '#ec4899', G: '#06b6d4', L: '#84cc16'
                    };
                    const firstChar = slotRow.SLOT.charAt(0).toUpperCase();
                    const color = colors[firstChar] || '#3b82f6';
                    document.querySelectorAll('#courses-color-picker .color-swatch').forEach(sw => {
                        sw.classList.toggle('active', sw.dataset.color === color);
                    });

                    // Automatically pick icon based on code
                    let icon = 'book-open';
                    const uCode = cleanCode;
                    if (uCode.startsWith('CS') || uCode.startsWith('SWE') || uCode.startsWith('ITE')) icon = 'code-2';
                    else if (uCode.startsWith('MAT')) icon = 'calculator';
                    else if (uCode.startsWith('PHY') || uCode.startsWith('CHY') || uCode.startsWith('ECE') || uCode.startsWith('EEE')) icon = 'flask-conical';

                    document.querySelectorAll('#courses-icon-picker .icon-pick').forEach(pk => {
                        pk.classList.toggle('active', pk.dataset.icon === icon);
                    });

                    if (window.lucide) lucide.createIcons();
                });
            });
        });
    }

    function initManualCourseAutocomplete() {
        const codeInput = document.getElementById('course-field-code');
        const nameInput = document.getElementById('course-field-name');
        const codeContainer = document.getElementById('course-code-autocomplete');
        const nameContainer = document.getElementById('course-name-autocomplete');

        if (!codeInput || !nameInput) return;

        const handleInput = (input, container, fieldType) => {
            const q = input.value.trim().toLowerCase();
            if (!q) {
                container.innerHTML = '';
                container.classList.add('hidden-view');
                return;
            }

            loadFFCSDatabase().then(() => {
                const matches = uniqueCourses.filter(c => 
                    c.CODE.toLowerCase().includes(q) || 
                    c.TITLE.toLowerCase().includes(q)
                ).slice(0, 10);

                if (matches.length === 0) {
                    container.innerHTML = '<div style="padding:10px;color:#94a3b8;font-size:0.85rem;">No courses found.</div>';
                    container.classList.remove('hidden-view');
                    return;
                }

                container.innerHTML = matches.map(c => `
                    <div data-code="${c.CODE}" style="padding:10px 14px; cursor:pointer; border-bottom:1px solid #f1f5f9; font-size:0.85rem;">
                        <strong>${c.CODE}</strong> - ${c.TITLE}
                    </div>
                `).join('');
                container.classList.remove('hidden-view');

                container.querySelectorAll('div[data-code]').forEach(el => {
                    el.addEventListener('click', () => {
                        const code = el.dataset.code;
                        const course = uniqueCourses.find(c => c.CODE === code);
                        
                        codeInput.value = course.CODE;
                        nameInput.value = course.TITLE;
                        
                        codeContainer.classList.add('hidden-view');
                        nameContainer.classList.add('hidden-view');

                        // Show available slots/faculty
                        showAvailableSlotsForCode(course.CODE);
                    });
                });
            });
        };

        codeInput.addEventListener('input', () => handleInput(codeInput, codeContainer, 'code'));
        nameInput.addEventListener('input', () => handleInput(nameInput, nameContainer, 'name'));

        // Close autocompletes when clicking outside
        document.addEventListener('click', (e) => {
            if (!codeInput.contains(e.target) && !codeContainer.contains(e.target)) {
                codeContainer.classList.add('hidden-view');
            }
            if (!nameInput.contains(e.target) && !nameContainer.contains(e.target)) {
                nameContainer.classList.add('hidden-view');
            }
        });
    }

    function closeCourseModal() {
        const overlay = document.getElementById('course-modal-overlay');
        if (overlay) overlay.classList.add('hidden-view');
    }

    function openSemesterModal() {
        const overlay = document.getElementById('semester-modal-overlay');
        if (overlay) overlay.classList.remove('hidden-view');
        document.getElementById('semester-field-name').value = '';
        document.getElementById('semester-field-year').value = '';
        document.getElementById('semester-field-current').checked = true;
        if (window.lucide) lucide.createIcons();
    }

    function closeSemesterModal() {
        const overlay = document.getElementById('semester-modal-overlay');
        if (overlay) overlay.classList.add('hidden-view');
    }

    async function openTimetableModal() {
        const overlay = document.getElementById('timetable-modal-overlay');
        const semLabel = document.getElementById('timetable-active-sem');
        if (overlay) overlay.classList.remove('hidden-view');

        // Fetch courses to ensure they are fresh and loaded
        if (activeSemesterId) {
            await fetchCourses(activeSemesterId);
        }

        const debugInfo = {
            activeSemesterId,
            coursesData,
            cellsCount: 0,
            matches: []
        };

        // Set active semester name
        const currentSem = semestersData.find(s => s.id === activeSemesterId);
        if (semLabel && currentSem) {
            semLabel.textContent = currentSem.name + (currentSem.year ? ' · ' + currentSem.year : '');
        }

        // Reset all slot cells first
        const cells = document.querySelectorAll('#timetable-tbody td[data-slot]');
        debugInfo.cellsCount = cells.length;
        
        cells.forEach(cell => {
            const rawSlot = cell.getAttribute('data-slot');
            const cleanSlot = rawSlot.replace(/_\d+$/, ''); // e.g. S8_2 -> S8
            cell.innerHTML = `<span class="slot-name">${cleanSlot}</span>`;
            cell.className = ''; // Remove filled-slot and other classes
            cell.style.backgroundColor = '';
        });

        // Fill slots with courses
        coursesData.forEach(course => {
            if (!course.slots) return;
            // Split slots by comma, space, semicolon, or plus sign
            const slots = course.slots.split(/[\s,;+]+/).map(s => s.trim().toUpperCase()).filter(Boolean);
            slots.forEach(slot => {
                // Find all cells that match this slot (e.g. data-slot="A1" or data-slot="S8_2" for slot="S8")
                let matchCount = 0;
                cells.forEach(cell => {
                    const rawSlot = cell.getAttribute('data-slot');
                    const cleanSlot = rawSlot.replace(/_\d+$/, '').toUpperCase();
                    if (cleanSlot === slot) {
                        matchCount++;
                        cell.classList.add('filled-slot');
                        cell.style.backgroundColor = course.color || '#3b82f6';
                        cell.innerHTML = `
                            <span class="slot-name">${cleanSlot}</span>
                            <span class="filled-course-code">${course.courseCode || course.courseName}</span>
                            ${course.room ? `<span class="filled-course-room">${course.room}</span>` : ''}
                        `;
                    }
                });
                debugInfo.matches.push({ course: course.courseCode || course.courseName, slot, matchCount });
            });
        });

        fetch('/api/debug-log', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(debugInfo)
        }).catch(err => console.error('Failed to send debug log:', err));

        if (window.lucide) lucide.createIcons();
    }

    // --- FFCS Planner & Importer ---
    let ffcsDatabase = []; // Holds the raw rows from chennai_courses.json
    let uniqueCourses = []; // Unique course codes and titles
    let importSelectedCourse = null;
    let importSelectedSlot = null;
    let importParsedCourses = [];

    async function loadFFCSDatabase() {
        if (ffcsDatabase.length > 0) return;
        try {
            const res = await fetch('chennai_courses.json');
            ffcsDatabase = await res.json();
            
            // Build unique courses list
            const seen = new Set();
            uniqueCourses = [];
            ffcsDatabase.forEach(row => {
                const key = row.CODE;
                if (!seen.has(key)) {
                    seen.add(key);
                    uniqueCourses.push({
                        CODE: row.CODE,
                        TITLE: row.TITLE
                    });
                }
            });
        } catch (e) {
            console.error('Failed to load FFCS Chennai database:', e);
        }
    }

    function openImportSearchModal() {
        const overlay = document.getElementById('import-search-modal-overlay');
        if (overlay) overlay.classList.remove('hidden-view');
        
        loadFFCSDatabase();
        resetSearchTab();
        resetImportTab();
        
        if (window.lucide) lucide.createIcons();
    }

    function closeImportSearchModal() {
        const overlay = document.getElementById('import-search-modal-overlay');
        if (overlay) overlay.classList.add('hidden-view');
    }

    function resetSearchTab() {
        document.getElementById('import-course-search-input').value = '';
        document.getElementById('import-course-autocomplete').innerHTML = '';
        document.getElementById('import-course-autocomplete').classList.add('hidden-view');
        document.getElementById('import-selected-course-info').classList.add('hidden-view');
        document.getElementById('import-slots-section').classList.add('hidden-view');
        document.getElementById('import-slots-grid').innerHTML = '';
        document.getElementById('import-search-empty-state').classList.remove('hidden-view');
        document.getElementById('import-register-btn').disabled = true;
        importSelectedCourse = null;
        importSelectedSlot = null;
    }

    function resetImportTab() {
        document.getElementById('import-file-input').value = '';
        document.getElementById('import-text-paste').value = '';
        document.getElementById('import-preview-section').classList.add('hidden-view');
        document.getElementById('import-preview-tbody').innerHTML = '';
        document.getElementById('import-execute-btn').disabled = true;
        importParsedCourses = [];
    }

    // Filter courses for autocomplete
    function filterCoursesForAutocomplete() {
        const q = document.getElementById('import-course-search-input').value.trim().toLowerCase();
        const container = document.getElementById('import-course-autocomplete');
        if (!q) {
            container.innerHTML = '';
            container.classList.add('hidden-view');
            return;
        }

        const matches = uniqueCourses.filter(c => 
            c.CODE.toLowerCase().includes(q) || 
            c.TITLE.toLowerCase().includes(q)
        ).slice(0, 15);

        if (matches.length === 0) {
            container.innerHTML = '<div style="padding:10px;color:#94a3b8;font-size:0.85rem;">No courses found.</div>';
            container.classList.remove('hidden-view');
            return;
        }

        container.innerHTML = matches.map(c => `
            <div data-code="${c.CODE}">
                <strong>${c.CODE}</strong> - ${c.TITLE}
            </div>
        `).join('');
        container.classList.remove('hidden-view');

        // Bind clicks on autocomplete items
        container.querySelectorAll('div[data-code]').forEach(el => {
            el.addEventListener('click', () => {
                const code = el.dataset.code;
                const course = uniqueCourses.find(c => c.CODE === code);
                selectSearchCourse(course);
            });
        });
    }

    function selectSearchCourse(course) {
        importSelectedCourse = course;
        document.getElementById('import-course-search-input').value = `${course.CODE} - ${course.TITLE}`;
        document.getElementById('import-course-autocomplete').classList.add('hidden-view');

        // Render selected course info
        document.getElementById('import-course-info-title').textContent = course.TITLE;
        document.getElementById('import-course-info-code').textContent = course.CODE;
        document.getElementById('import-selected-course-info').classList.remove('hidden-view');
        document.getElementById('import-search-empty-state').classList.add('hidden-view');

        // Find slots
        const slots = ffcsDatabase.filter(row => row.CODE === course.CODE);
        const grid = document.getElementById('import-slots-grid');
        grid.innerHTML = slots.map((row, i) => `
            <div class="import-slot-card" data-idx="${i}">
                <div>
                    <h4>${row.SLOT}</h4>
                    <div class="faculty">${row.FACULTY || 'Unknown Faculty'}</div>
                </div>
                <div class="meta">
                    <span class="badge-type">${row.TYPE}</span>
                    <span>${row.VENUE || 'No Venue'} · ${row.CREDITS} Cr</span>
                </div>
            </div>
        `).join('');
        document.getElementById('import-slots-section').classList.remove('hidden-view');

        // Bind clicks to slot cards
        grid.querySelectorAll('.import-slot-card').forEach(card => {
            card.addEventListener('click', () => {
                grid.querySelectorAll('.import-slot-card').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                
                const idx = parseInt(card.dataset.idx);
                importSelectedSlot = slots[idx];
                document.getElementById('import-register-btn').disabled = false;
            });
        });
    }

    async function registerSelectedCourse() {
        if (!importSelectedCourse || !importSelectedSlot) return;
        
        // Pick a matching icon based on code
        const code = importSelectedCourse.CODE.toUpperCase();
        let icon = 'book-open';
        if (code.startsWith('CS') || code.startsWith('SWE') || code.startsWith('ITE')) icon = 'code-2';
        else if (code.startsWith('MAT')) icon = 'calculator';
        else if (code.startsWith('PHY') || code.startsWith('CHY') || code.startsWith('ECE') || code.startsWith('EEE')) icon = 'flask-conical';

        // Pick color based on slot first letter
        const colors = {
            A: '#3b82f6', B: '#10b981', C: '#f59e0b', D: '#ef4444', 
            E: '#8b5cf6', F: '#ec4899', G: '#06b6d4', L: '#84cc16'
        };
        const firstChar = importSelectedSlot.SLOT.charAt(0).toUpperCase();
        const color = colors[firstChar] || '#3b82f6';

        const payload = {
            email: currentUserEmail,
            semesterId: activeSemesterId,
            courseCode: importSelectedCourse.CODE,
            courseName: importSelectedCourse.TITLE,
            instructor: importSelectedSlot.FACULTY,
            credits: parseFloat(importSelectedSlot.CREDITS) || 3,
            status: 'Active',
            grade: '',
            progress: 0,
            attendance: 100,
            slots: importSelectedSlot.SLOT,
            room: importSelectedSlot.VENUE,
            color: color,
            icon: icon
        };

        try {
            const res = await fetch('/api/courses', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await res.json();
            if (data.success) {
                closeImportSearchModal();
                await fetchCourses(activeSemesterId);
                renderCourseStats();
                renderCourseCards();
                renderCoursesBottomSections();
            }
        } catch(e) {
            console.error('Failed to register course:', e);
        }
    }

    // --- Tab 2: VTOP Timetable file/text parsing ---
    function parseVTOPText(text) {
        const courses = [];
        const lines = text.split('\n');
        
        // Pattern: CSE1002, BSTS102P, etc.
        const courseCodeRegex = /\b([A-Z]{3,4}\d{3,4}[A-Z]?)\b/;
        
        lines.forEach(line => {
            const match = line.match(courseCodeRegex);
            if (!match) return;
            
            const code = match[1];
            // Split the line by tabs or multiple spaces
            const parts = line.split(/\t| {2,}/).map(p => p.trim()).filter(Boolean);
            if (parts.length < 3) return;

            let slotIndex = -1;
            const slotRegex = /\b([A-G][1-2](?:\+[A-G][1-2])?|L\d+(?:\+L\d+)*)\b/i;
            for(let i=0; i<parts.length; i++) {
                if (slotRegex.test(parts[i])) {
                    slotIndex = i;
                    break;
                }
            }

            if (slotIndex !== -1) {
                const slots = parts[slotIndex];
                const codePartIdx = parts.indexOf(code);
                
                let title = parts[codePartIdx + 1] || 'Unknown Course';
                let faculty = parts[slotIndex + 1] || 'Unknown Faculty';
                let venue = parts[slotIndex + 2] || 'TBA';
                let credits = 3;

                parts.forEach(p => {
                    const parsedNum = parseFloat(p);
                    if (!isNaN(parsedNum) && parsedNum > 0 && parsedNum < 10 && p !== code) {
                        credits = parsedNum;
                    }
                });

                title = title.replace(code, '').trim();

                courses.push({
                    CODE: code,
                    TITLE: title,
                    SLOT: slots,
                    FACULTY: faculty,
                    VENUE: venue,
                    CREDITS: credits
                });
            }
        });

        return courses;
    }

    function renderImportPreview(courses) {
        importParsedCourses = courses;
        const tbody = document.getElementById('import-preview-tbody');
        const countSpan = document.getElementById('import-preview-count');
        const executeBtn = document.getElementById('import-execute-btn');
        
        if (courses.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="padding:20px; text-align:center; color:#94a3b8;">No courses detected. Please check file format or copy-paste text again.</td></tr>';
            countSpan.textContent = '0 courses found';
            executeBtn.disabled = true;
            document.getElementById('import-preview-section').classList.remove('hidden-view');
            return;
        }

        countSpan.textContent = `${courses.length} course(s) detected`;
        tbody.innerHTML = courses.map((c, i) => `
            <tr>
                <td style="text-align:center;"><input type="checkbox" class="import-row-checkbox" data-idx="${i}" checked /></td>
                <td><strong>${c.CODE}</strong></td>
                <td>${c.TITLE}</td>
                <td><span style="background:#fef3c7; color:#d97706; padding:1px 6px; border-radius:4px; font-weight:600;">${c.SLOT}</span></td>
                <td>${c.FACULTY}</td>
                <td>${c.VENUE}</td>
            </tr>
        `).join('');

        executeBtn.disabled = false;
        document.getElementById('import-preview-section').classList.remove('hidden-view');

        // Select all click handler
        const selectAll = document.getElementById('import-preview-select-all');
        selectAll.checked = true;
        selectAll.onchange = () => {
            tbody.querySelectorAll('.import-row-checkbox').forEach(cb => cb.checked = selectAll.checked);
        };
    }

    async function executeSelectedImports() {
        const checkboxes = document.querySelectorAll('.import-row-checkbox:checked');
        if (checkboxes.length === 0) return;

        const executeBtn = document.getElementById('import-execute-btn');
        executeBtn.disabled = true;
        executeBtn.textContent = 'Importing...';

        const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'];
        const icons = ['book-open', 'code-2', 'flask-conical', 'calculator', 'pen-tool', 'cpu', 'globe'];

        let successCount = 0;
        for (let cb of checkboxes) {
            const idx = parseInt(cb.dataset.idx);
            const course = importParsedCourses[idx];
            const color = colors[idx % colors.length];
            const icon = icons[idx % icons.length];

            const payload = {
                email: currentUserEmail,
                semesterId: activeSemesterId,
                courseCode: course.CODE,
                courseName: course.TITLE,
                instructor: course.FACULTY || '',
                credits: parseFloat(course.CREDITS) || 3,
                status: 'Active',
                grade: '',
                progress: 0,
                attendance: 100,
                slots: course.SLOT,
                room: course.VENUE || '',
                color: color,
                icon: icon
            };

            try {
                const res = await fetch('/api/courses', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                const data = await res.json();
                if (data.success) {
                    successCount++;
                }
            } catch(e) {
                console.error('Failed to import course:', course.CODE, e);
            }
        }

        executeBtn.textContent = 'Import Selected Courses';
        closeImportSearchModal();
        await fetchCourses(activeSemesterId);
        renderCourseStats();
        renderCourseCards();
        renderCoursesBottomSections();
    }

    function closeTimetableModal() {
        const overlay = document.getElementById('timetable-modal-overlay');
        if (overlay) overlay.classList.add('hidden-view');
    }

    function openDeleteConfirm(type, id) {
        const overlay = document.getElementById('delete-confirm-overlay');
        const title = document.getElementById('delete-confirm-title');
        const text = document.getElementById('delete-confirm-text');
        if (!overlay) return;
        overlay.classList.remove('hidden-view');

        if (type === 'course') {
            const course = coursesData.find(c => c.id === id);
            if (title) title.textContent = 'Delete Course';
            if (text) text.textContent = `Are you sure you want to delete "${course ? course.courseName : 'this course'}"? This action cannot be undone.`;
            pendingDeleteAction = async () => {
                try {
                    await fetch(`/api/courses/${id}`, { method: 'DELETE' });
                    await fetchCourses(activeSemesterId);
                    renderCourseStats();
                    renderCourseCards();
                    renderCoursesBottomSections();
                } catch (e) { console.error('Delete course failed:', e); }
            };
        } else if (type === 'semester') {
            const sem = semestersData.find(s => s.id === id);
            if (title) title.textContent = 'Delete Semester';
            if (text) text.textContent = `Are you sure you want to delete "${sem ? sem.name : 'this semester'}" and all its courses? This action cannot be undone.`;
            pendingDeleteAction = async () => {
                try {
                    await fetch(`/api/semesters/${id}`, { method: 'DELETE' });
                    await fetchSemesters();
                    if (semestersData.length === 0) {
                        await autoSeedSemester();
                    }
                    const currentSem = semestersData.find(s => s.isCurrent) || semestersData[0];
                    activeSemesterId = currentSem ? currentSem.id : null;
                    await fetchCourses(activeSemesterId);
                    updateSemesterLabel();
                    renderCourseStats();
                    renderCourseCards();
                    renderCoursesBottomSections();
                } catch (e) { console.error('Delete semester failed:', e); }
            };
        } else if (type === 'event') {
            const eventItem = eventsList.find(ev => ev.id === id);
            if (title) title.textContent = 'Delete Event';
            if (text) text.textContent = `Are you sure you want to delete "${eventItem ? eventItem.text : 'this event'}"? This action cannot be undone.`;
            pendingDeleteAction = async () => {
                try {
                    const res = await fetch(`/api/reminders/${id}`, {
                        method: 'DELETE'
                    });
                    const data = await res.json();
                    if (data.success) {
                        showToast('Event deleted successfully!', 'success');
                        eventsList = eventsList.filter(ev => ev.id !== id);
                        updateView();
                        renderSidebarMiniCalendar();
                    } else {
                        showToast(data.message, 'error');
                    }
                } catch (e) {
                    console.error('Delete event failed:', e);
                    showToast('Failed to delete event.', 'error');
                }
            };
        }
        if (window.lucide) lucide.createIcons();
    }

    function closeDeleteConfirm() {
        const overlay = document.getElementById('delete-confirm-overlay');
        if (overlay) overlay.classList.add('hidden-view');
        pendingDeleteAction = null;
    }

    // --- Save Course (Add/Edit) ---
    async function saveCourse(e) {
        e.preventDefault();
        const editId = document.getElementById('course-edit-id').value;
        const selectedColor = document.querySelector('#courses-color-picker .color-swatch.active');
        const selectedIcon = document.querySelector('#courses-icon-picker .icon-pick.active');

        const coursePayload = {
            email: currentUserEmail,
            semesterId: activeSemesterId,
            courseCode: document.getElementById('course-field-code').value.trim(),
            courseName: document.getElementById('course-field-name').value.trim(),
            instructor: document.getElementById('course-field-instructor').value.trim(),
            credits: document.getElementById('course-field-credits').value,
            status: document.getElementById('course-field-status').value,
            grade: document.getElementById('course-field-grade').value,
            progress: document.getElementById('course-field-progress').value,
            attendance: document.getElementById('course-field-attendance').value,
            attended: parseInt(document.getElementById('course-field-attended').value) || 0,
            conducted: parseInt(document.getElementById('course-field-conducted').value) || 0,
            slots: document.getElementById('course-field-slots').value.trim(),
            room: document.getElementById('course-field-room').value.trim(),
            color: selectedColor ? selectedColor.dataset.color : '#3b82f6',
            icon: selectedIcon ? selectedIcon.dataset.icon : 'book-open'
        };

        if (!coursePayload.courseName) return;

        try {
            if (editId) {
                await fetch(`/api/courses/${editId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(coursePayload)
                });
            } else {
                await fetch('/api/courses', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(coursePayload)
                });
            }
            closeCourseModal();
            await fetchCourses(activeSemesterId);
            renderCourseStats();
            renderCourseCards();
            renderCoursesBottomSections();
        } catch (e) { console.error('Save course failed:', e); }
    }

    // --- Save Semester ---
    async function saveSemester(e) {
        e.preventDefault();
        const name = document.getElementById('semester-field-name').value.trim();
        const year = document.getElementById('semester-field-year').value.trim();
        const isCurrent = document.getElementById('semester-field-current').checked;

        if (!name) return;

        try {
            const res = await fetch('/api/semesters', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: currentUserEmail, name, year, isCurrent })
            });
            const data = await res.json();
            if (data.success) {
                closeSemesterModal();
                await fetchSemesters();
                if (isCurrent && data.semester) {
                    activeSemesterId = data.semester.id;
                }
                await fetchCourses(activeSemesterId);
                updateSemesterLabel();
                renderCourseStats();
                renderCourseCards();
                renderCoursesBottomSections();
            }
        } catch (e) { console.error('Save semester failed:', e); }
    }

    // --- Init Listeners (called once per render) ---
    let coursesListenersInitialized = false;

    function initCoursesListeners() {
        if (coursesListenersInitialized) return;
        coursesListenersInitialized = true;

        initManualCourseAutocomplete();

        // Semester dropdown toggle
        const semBtn = document.getElementById('courses-semester-btn');
        if (semBtn) {
            semBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleSemesterDropdown();
            });
        }

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            const dropdown = document.getElementById('courses-semester-dropdown');
            const selector = document.getElementById('courses-semester-selector');
            if (dropdown && selector && !selector.contains(e.target)) {
                dropdown.classList.add('hidden-view');
            }
        });

        // Add semester button in dropdown
        const semAddBtn = document.getElementById('semester-add-btn');
        if (semAddBtn) {
            semAddBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleSemesterDropdown(false);
                openSemesterModal();
            });
        }

        // Add course buttons
        const addBtn = document.getElementById('courses-add-btn');
        const emptyAddBtn = document.getElementById('courses-empty-add-btn');
        if (addBtn) addBtn.addEventListener('click', openAddCourseModal);
        if (emptyAddBtn) emptyAddBtn.addEventListener('click', openAddCourseModal);

        // Course modal close/cancel
        const modalClose = document.getElementById('course-modal-close');
        const modalCancel = document.getElementById('course-modal-cancel');
        if (modalClose) modalClose.addEventListener('click', closeCourseModal);
        if (modalCancel) modalCancel.addEventListener('click', closeCourseModal);

        // Course modal overlay click to close
        const courseOverlay = document.getElementById('course-modal-overlay');
        if (courseOverlay) {
            courseOverlay.addEventListener('click', (e) => {
                if (e.target === courseOverlay) closeCourseModal();
            });
        }

        // Course form submit
        const courseForm = document.getElementById('course-modal-form');
        if (courseForm) courseForm.addEventListener('submit', saveCourse);

        // Attendance inputs real-time calculation
        const attendedInput = document.getElementById('course-field-attended');
        const conductedInput = document.getElementById('course-field-conducted');
        if (attendedInput && conductedInput) {
            attendedInput.addEventListener('input', calculateAndDisplayBunkStats);
            conductedInput.addEventListener('input', calculateAndDisplayBunkStats);
        }

        const slotsInput = document.getElementById('course-field-slots');
        const creditsInput = document.getElementById('course-field-credits');
        if (slotsInput && creditsInput) {
            slotsInput.addEventListener('input', updateDefaultConductedClasses);
            creditsInput.addEventListener('input', updateDefaultConductedClasses);
        }

        // Semester modal close/cancel
        const semModalClose = document.getElementById('semester-modal-close');
        const semModalCancel = document.getElementById('semester-modal-cancel');
        if (semModalClose) semModalClose.addEventListener('click', closeSemesterModal);
        if (semModalCancel) semModalCancel.addEventListener('click', closeSemesterModal);

        // Semester modal overlay click to close
        const semOverlay = document.getElementById('semester-modal-overlay');
        if (semOverlay) {
            semOverlay.addEventListener('click', (e) => {
                if (e.target === semOverlay) closeSemesterModal();
            });
        }

        // Semester form submit
        const semForm = document.getElementById('semester-modal-form');
        if (semForm) semForm.addEventListener('submit', saveSemester);

        // Delete confirm actions
        const delClose = document.getElementById('delete-confirm-close');
        const delCancel = document.getElementById('delete-confirm-cancel');
        const delYes = document.getElementById('delete-confirm-yes');
        if (delClose) delClose.addEventListener('click', closeDeleteConfirm);
        if (delCancel) delCancel.addEventListener('click', closeDeleteConfirm);
        if (delYes) {
            delYes.addEventListener('click', async () => {
                if (pendingDeleteAction) {
                    await pendingDeleteAction();
                }
                closeDeleteConfirm();
            });
        }

        // Delete confirm overlay click to close
        const delOverlay = document.getElementById('delete-confirm-overlay');
        if (delOverlay) {
            delOverlay.addEventListener('click', (e) => {
                if (e.target === delOverlay) closeDeleteConfirm();
            });
        }

        // Color picker
        document.querySelectorAll('#courses-color-picker .color-swatch').forEach(swatch => {
            swatch.addEventListener('click', () => {
                document.querySelectorAll('#courses-color-picker .color-swatch').forEach(s => s.classList.remove('active'));
                swatch.classList.add('active');
            });
        });

        // Icon picker
        document.querySelectorAll('#courses-icon-picker .icon-pick').forEach(pick => {
            pick.addEventListener('click', () => {
                document.querySelectorAll('#courses-icon-picker .icon-pick').forEach(p => p.classList.remove('active'));
                pick.classList.add('active');
            });
        });

        // Search input
        const searchInput = document.getElementById('courses-search-input');
        if (searchInput) {
            searchInput.addEventListener('input', () => {
                coursesSearchQuery = searchInput.value.trim();
                renderCourseCards();
            });
        }

        // Filter chips
        document.querySelectorAll('#courses-filter-chips .courses-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                document.querySelectorAll('#courses-filter-chips .courses-chip').forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                coursesFilter = chip.dataset.filter;
                renderCourseCards();
            });
        });

        // Export button (download courses as JSON)
        const exportBtn = document.getElementById('courses-export-btn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                const dataStr = JSON.stringify(coursesData, null, 2);
                const blob = new Blob([dataStr], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `courses_export_${activeSemesterId || 'all'}.json`;
                a.click();
                URL.revokeObjectURL(url);
            });
        }

        // Timetable button trigger on Courses page
        const timetableBtn = document.getElementById('courses-timetable-btn');
        if (timetableBtn) timetableBtn.addEventListener('click', openTimetableModal);

        // Timetable modal close/cancel
        const timetableClose = document.getElementById('timetable-modal-close');
        if (timetableClose) timetableClose.addEventListener('click', closeTimetableModal);

        // Click outside to close Timetable modal
        const timetableOverlay = document.getElementById('timetable-modal-overlay');
        if (timetableOverlay) {
            timetableOverlay.addEventListener('click', (e) => {
                if (e.target === timetableOverlay) closeTimetableModal();
            });
        }

        // --- Import & Search Modal Listeners ---
        const importBtn = document.getElementById('courses-import-btn');
        if (importBtn) importBtn.addEventListener('click', openImportSearchModal);

        const importClose = document.getElementById('import-search-modal-close');
        if (importClose) importClose.addEventListener('click', closeImportSearchModal);
        
        const importSearchCancel = document.getElementById('import-search-cancel');
        if (importSearchCancel) importSearchCancel.addEventListener('click', closeImportSearchModal);

        const importFileCancel = document.getElementById('import-file-cancel');
        if (importFileCancel) importFileCancel.addEventListener('click', closeImportSearchModal);

        const importOverlay = document.getElementById('import-search-modal-overlay');
        if (importOverlay) {
            importOverlay.addEventListener('click', (e) => {
                if (e.target === importOverlay) closeImportSearchModal();
            });
        }

        // Tab switches
        const btnTabSearch = document.getElementById('btn-tab-search');
        const btnTabFile = document.getElementById('btn-tab-file');
        const tabContentSearch = document.getElementById('tab-content-search');
        const tabContentFile = document.getElementById('tab-content-file');

        if (btnTabSearch && btnTabFile && tabContentSearch && tabContentFile) {
            btnTabSearch.addEventListener('click', () => {
                btnTabSearch.classList.add('active');
                btnTabFile.classList.remove('active');
                tabContentSearch.classList.remove('hidden-view');
                tabContentFile.classList.add('hidden-view');
            });

            btnTabFile.addEventListener('click', () => {
                btnTabFile.classList.add('active');
                btnTabSearch.classList.remove('active');
                tabContentFile.classList.remove('hidden-view');
                tabContentSearch.classList.add('hidden-view');
            });
        }

        // Autocomplete keyup
        const dbSearchInput = document.getElementById('import-course-search-input');
        if (dbSearchInput) {
            dbSearchInput.addEventListener('input', filterCoursesForAutocomplete);
            dbSearchInput.addEventListener('focus', filterCoursesForAutocomplete);
        }

        // Hide autocomplete when clicking outside
        document.addEventListener('click', (e) => {
            const container = document.getElementById('import-course-autocomplete');
            const input = document.getElementById('import-course-search-input');
            if (container && input && !container.contains(e.target) && e.target !== input) {
                container.classList.add('hidden-view');
            }
        });

        // Clear search button
        const clearSearchBtn = document.getElementById('import-clear-search-btn');
        if (clearSearchBtn) clearSearchBtn.addEventListener('click', resetSearchTab);

        // Register course button
        const registerBtn = document.getElementById('import-register-btn');
        if (registerBtn) registerBtn.addEventListener('click', registerSelectedCourse);

        // Execute imports button
        const executeBtn = document.getElementById('import-execute-btn');
        if (executeBtn) executeBtn.addEventListener('click', executeSelectedImports);

        // File drag & drop / input selection
        const dropzone = document.getElementById('import-dropzone');
        const fileInput = document.getElementById('import-file-input');

        if (dropzone && fileInput) {
            dropzone.addEventListener('click', () => fileInput.click());

            dropzone.addEventListener('dragover', (e) => {
                e.preventDefault();
                dropzone.classList.add('dragover');
            });

            dropzone.addEventListener('dragleave', () => {
                dropzone.classList.remove('dragover');
            });

            dropzone.addEventListener('drop', (e) => {
                e.preventDefault();
                dropzone.classList.remove('dragover');
                const file = e.dataTransfer.files[0];
                if (file) handleImportFile(file);
            });

            fileInput.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) handleImportFile(file);
            });
        }

        // Paste text parser trigger
        const parseTextBtn = document.getElementById('btn-parse-text');
        if (parseTextBtn) {
            parseTextBtn.addEventListener('click', () => {
                const text = document.getElementById('import-text-paste').value.trim();
                const courses = parseVTOPText(text);
                renderImportPreview(courses);
            });
        }

        // File parser implementation
        function handleImportFile(file) {
            const reader = new FileReader();
            if (file.name.endsWith('.pdf')) {
                reader.onload = async function() {
                    const typedarray = new Uint8Array(this.result);
                    try {
                        const pdf = await pdfjsLib.getDocument(typedarray).promise;
                        let fullText = '';
                        for (let i = 1; i <= pdf.numPages; i++) {
                            const page = await pdf.getPage(i);
                            const textContent = await page.getTextContent();
                            const textItems = textContent.items.map(item => item.str);
                            fullText += textItems.join(' ') + '\n';
                        }
                        const courses = parseVTOPText(fullText);
                        renderImportPreview(courses);
                    } catch(err) {
                        alert('Failed to parse PDF file. Please try pasting raw text instead.');
                    }
                };
                reader.readAsArrayBuffer(file);
            } else {
                reader.onload = function(e) {
                    const data = e.target.result;
                    const workbook = XLSX.read(data, { type: 'binary' });
                    const firstSheetName = workbook.SheetNames[0];
                    const worksheet = workbook.Sheets[firstSheetName];
                    const rows = XLSX.utils.sheet_to_json(worksheet);
                    
                    const courses = [];
                    rows.forEach(row => {
                        let code = row.CODE || row['Course Code'] || row['CODE'] || row['CourseCode'] || '';
                        let title = row.TITLE || row['Course Title'] || row['TITLE'] || row['CourseName'] || row['Course Title'] || '';
                        let slots = row.SLOT || row['Slot'] || row['SLOT'] || row['Slot Code'] || '';
                        let faculty = row.FACULTY || row['Instructor'] || row['Faculty'] || row['FACULTY'] || row['FACULTY NAME'] || '';
                        let venue = row.VENUE || row['Room'] || row['Venue'] || row['VENUE'] || row['ROOM'] || '';
                        let credits = row.CREDITS || row['Credits'] || row['CREDITS'] || 3;

                        if (code && slots) {
                            courses.push({
                                CODE: String(code).trim(),
                                TITLE: String(title).trim() || 'Imported Course',
                                SLOT: String(slots).trim(),
                                FACULTY: String(faculty).trim(),
                                VENUE: String(venue).trim(),
                                CREDITS: parseFloat(credits) || 3
                            });
                        }
                    });
                    renderImportPreview(courses);
                };
                reader.readAsBinaryString(file);
            }
        }
    }

    // ========================================================
    // GRADES/GPA AND ASSIGNMENTS LOGIC
    // ========================================================
    
    async function renderGradesView() {
        if (!currentUserEmail) return;

        // Fetch semesters
        await fetchSemesters();
        
        // Fetch all courses for the user
        let allCourses = [];
        try {
            const res = await fetch(`/api/courses?email=${encodeURIComponent(currentUserEmail)}`);
            const data = await res.json();
            if (data.success) {
                allCourses = data.courses;
            }
        } catch (e) {
            console.error('Failed to fetch all courses for grades:', e);
        }

        const container = document.getElementById('grades-semesters-container');
        if (!container) return;
        container.innerHTML = '';

        if (semestersData.length === 0) {
            container.innerHTML = '<div style="text-align:center; padding:40px; color:#64748b;">No academic semesters found. Please add courses first.</div>';
            document.getElementById('grades-cgpa-value').textContent = '—';
            return;
        }

        let overallGradePoints = 0;
        let overallCredits = 0;

        const sortedSemesters = [...semestersData].sort((a, b) => a.name.localeCompare(b.name));

        sortedSemesters.forEach(sem => {
            const semCourses = allCourses.filter(c => c.semesterId === sem.id);
            
            let semGradePoints = 0;
            let semCredits = 0;
            
            semCourses.forEach(c => {
                const cred = parseInt(c.credits) || 3;
                if (c.grade && gradePoints[c.grade] !== undefined) {
                    semGradePoints += gradePoints[c.grade] * cred;
                    semCredits += cred;
                }
            });

            const semGPA = semCredits > 0 ? (semGradePoints / semCredits).toFixed(2) : '—';

            const card = document.createElement('div');
            card.className = 'semester-grades-card';
            
            let tableRowsHTML = '';
            if (semCourses.length === 0) {
                tableRowsHTML = `<tr><td colspan="4" style="text-align: center; color: #94a3b8; padding: 20px;">No courses registered in this semester.</td></tr>`;
            } else {
                semCourses.forEach(c => {
                    const cred = parseInt(c.credits) || 3;
                    const optionsHTML = ['S', 'A', 'B', 'C', 'D', 'E', 'F', 'N']
                        .map(g => `<option value="${g}" ${c.grade === g ? 'selected' : ''}>${g} (${gradePoints[g]})</option>`)
                        .join('');
                    
                    tableRowsHTML += `
                        <tr data-course-id="${c.id}">
                            <td style="font-weight: 600; color: #1e293b;">${c.courseCode || '—'}</td>
                            <td>${c.courseName}</td>
                            <td style="font-weight: 500;">${cred}</td>
                            <td>
                                <select class="grade-select" data-course-id="${c.id}">
                                    <option value="" ${!c.grade ? 'selected' : ''}>Not Graded</option>
                                    ${optionsHTML}
                                </select>
                            </td>
                        </tr>
                    `;
                });
            }

            card.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #f1f5f9; padding-bottom: 12px; margin-bottom: 16px;">
                    <h3 style="font-size: 1.15rem; font-weight: 700; color: #1e293b; margin: 0;">${sem.name} <span style="font-size: 0.85rem; font-weight: 500; color: #64748b; margin-left: 8px;">(${sem.year || ''})</span></h3>
                    <div style="background: #f0fdf4; border: 1px solid #bbf7d0; color: #166534; font-weight: 700; padding: 6px 14px; border-radius: 20px; font-size: 0.88rem;">GPA: ${semGPA}</div>
                </div>
                <table class="grades-table">
                    <thead>
                        <tr>
                            <th style="width: 120px;">Code</th>
                            <th>Course Title</th>
                            <th style="width: 100px;">Credits</th>
                            <th style="width: 160px;">Grade</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${tableRowsHTML}
                    </tbody>
                </table>
            `;
            container.appendChild(card);
        });

        // Compute CGPA according to VIT rules (only counting latest attempt of each course)
        updateUnifiedCgpa();

        container.querySelectorAll('select.grade-select').forEach(select => {
            select.addEventListener('change', async (e) => {
                const courseId = e.target.getAttribute('data-course-id');
                const newGrade = e.target.value;
                try {
                    const res = await fetch(`/api/courses/${courseId}`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ grade: newGrade })
                    });
                    const data = await res.json();
                    if (data.success) {
                        renderGradesView();
                        if (typeof renderCourseStats === 'function') {
                            renderCourseStats();
                        }
                    } else {
                        alert('Failed to update grade.');
                    }
                } catch (err) {
                    console.error('Error updating grade:', err);
                }
            });
        });

        if (window.lucide) lucide.createIcons();
    }

    let assignmentsData = [];
    let assignmentsFilterStatus = 'all';
    let currentSelectedAssignment = null;

    async function fetchAssignments() {
        if (!currentUserEmail) return;
        try {
            const res = await fetch(`/api/assignments?email=${encodeURIComponent(currentUserEmail)}`);
            const data = await res.json();
            if (data.success) {
                assignmentsData = data.assignments;
            }
        } catch (e) {
            console.error('Failed to fetch assignments:', e);
        }
    }

    async function renderAssignmentsView() {
        if (!currentUserEmail) return;
        
        await fetchAssignments();
        
        const now = new Date();
        
        let pending = 0;
        let submitted = 0;
        let graded = 0;
        let overdue = 0;
        let dueThisWeek = 0;

        const oneWeekFromNow = new Date(now.getTime() + 7 * 86400000);

        // Filter to current semester courses for stats
        const currentSemCodes = coursesData.map(c => (c.courseCode || '').toUpperCase());
        const semAssignments = assignmentsData.filter(a => {
            if (currentSemCodes.length === 0) return true;
            const aCode = (a.courseCode || '').toUpperCase();
            return !aCode || currentSemCodes.includes(aCode);
        });

        semAssignments.forEach(a => {
            const due = new Date(a.dueDate);
            const isPast = due < now;

            let currentStatus = a.status || 'Pending';
            if (currentStatus === 'Pending' && isPast) {
                currentStatus = 'Overdue';
            }

            if (currentStatus === 'Pending') pending++;
            else if (currentStatus === 'Submitted') submitted++;
            else if (currentStatus === 'Graded') graded++;
            else if (currentStatus === 'Overdue') overdue++;

            if (currentStatus !== 'Submitted' && currentStatus !== 'Graded' && due >= now && due <= oneWeekFromNow) {
                dueThisWeek++;
            }
        });

        const el = (id, val) => { const e = document.getElementById(id); if (e) e.textContent = val; };
        el('stat-assignments-pending', pending);
        el('stat-assignments-submitted', submitted);
        el('stat-assignments-graded', graded);
        el('stat-assignments-overdue', overdue);
        
        const summaryText = document.getElementById('assignments-due-summary');
        if (summaryText) {
            summaryText.textContent = `${dueThisWeek} due this week`;
        }

        const container = document.getElementById('assignments-list-container');
        if (!container) return;
        container.innerHTML = '';

        // Filter to only current semester courses
        const currentSemCourses = coursesData.map(c => (c.courseCode || '').toUpperCase());
        let filtered = assignmentsData.filter(a => {
            // Only show assignments whose courseCode matches a course in the active semester
            if (currentSemCourses.length === 0) return true; // show all if no courses loaded
            const aCode = (a.courseCode || '').toUpperCase();
            return !aCode || currentSemCourses.includes(aCode);
        });

        if (assignmentsFilterStatus !== 'all') {
            filtered = filtered.filter(a => {
                const due = new Date(a.dueDate);
                const isPast = due < now;
                let currentStatus = a.status || 'Pending';
                if (currentStatus === 'Pending' && isPast) currentStatus = 'Overdue';
                return currentStatus === assignmentsFilterStatus;
            });
        }

        if (filtered.length === 0) {
            container.innerHTML = `<div style="text-align:center; padding:40px; color:#64748b;">No assignments found matching the filter.</div>`;
            return;
        }

        filtered.forEach(a => {
            const due = new Date(a.dueDate);
            const isPast = due < now;
            let currentStatus = a.status || 'Pending';
            if (currentStatus === 'Pending' && isPast) currentStatus = 'Overdue';

            let relativeBadgeText = '';
            let relativeBadgeClass = '';

            if (currentStatus === 'Submitted') {
                relativeBadgeText = 'Submitted';
                relativeBadgeClass = 'submitted';
            } else if (currentStatus === 'Graded') {
                relativeBadgeText = 'Graded';
                relativeBadgeClass = 'graded';
            } else if (currentStatus === 'Overdue') {
                relativeBadgeText = 'Overdue';
                relativeBadgeClass = 'overdue';
            } else {
                const diffTime = due.getTime() - now.getTime();
                const diffDays = Math.ceil(diffTime / 86400000);
                if (diffDays === 0 || due.toDateString() === now.toDateString()) {
                    relativeBadgeText = 'Due today';
                    relativeBadgeClass = 'due-tomorrow';
                } else if (diffDays === 1 || new Date(now.getTime() + 86400000).toDateString() === due.toDateString()) {
                    relativeBadgeText = 'Due tomorrow';
                    relativeBadgeClass = 'due-tomorrow';
                } else if (diffDays <= 3) {
                    relativeBadgeText = `Due in ${diffDays} days`;
                    relativeBadgeClass = 'due-days';
                } else {
                    relativeBadgeText = `Due in ${diffDays} days`;
                    relativeBadgeClass = 'due-normal';
                }
            }

            const options = { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: true };
            const formattedDate = due.toLocaleDateString('en-US', options).replace(',', '');

            const card = document.createElement('div');
            card.className = 'assignment-card';
            card.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                    <div>
                        <h3 style="font-size: 1.15rem; font-weight: 700; color: #0f172a; margin: 0; line-height: 1.3;">${a.title}</h3>
                        <p style="font-size: 0.88rem; color: #64748b; margin-top: 4px;">${a.courseCode ? a.courseCode + ' · ' : ''}${a.courseName || 'General'}</p>
                    </div>
                    <span class="assignment-badge ${relativeBadgeClass}">${relativeBadgeText}</span>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #f1f5f9; padding-top: 14px; margin-top: 4px;">
                    <div style="display: flex; align-items: center; gap: 8px; color: #64748b; font-size: 0.88rem;">
                        <i data-lucide="calendar" style="width: 15px; height: 15px;"></i>
                        <span>${formattedDate}</span>
                    </div>
                    <button class="courses-action-btn secondary btn-view-assignment-details" data-assignment-id="${a.id}" style="padding: 6px 12px; font-size: 0.8rem; border-radius: 8px; font-weight: 600;">
                        View details <i data-lucide="arrow-up-right" style="width: 12px; height: 12px; margin-left: 2px;"></i>
                    </button>
                </div>
            `;
            container.appendChild(card);
        });

        container.querySelectorAll('.btn-view-assignment-details').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-assignment-id');
                openAssignmentDetailsModal(id);
            });
        });

        if (window.lucide) lucide.createIcons();
    }

    function openAssignmentDetailsModal(id) {
        const a = assignmentsData.find(item => item.id === id);
        if (!a) return;
        currentSelectedAssignment = a;

        const overlay = document.getElementById('assignment-details-overlay');
        if (!overlay) return;

        const now = new Date();
        const due = new Date(a.dueDate);
        const isPast = due < now;
        let currentStatus = a.status || 'Pending';
        if (currentStatus === 'Pending' && isPast) currentStatus = 'Overdue';

        document.getElementById('detail-assignment-course-code').textContent = a.courseCode || 'General';
        
        const statusBadge = document.getElementById('detail-assignment-status');
        statusBadge.textContent = currentStatus;
        statusBadge.className = '';
        if (currentStatus === 'Pending') statusBadge.style.background = '#fef3c7';
        else if (currentStatus === 'Submitted') statusBadge.style.background = '#dbeafe';
        else if (currentStatus === 'Graded') statusBadge.style.background = '#f3e8ff';
        else if (currentStatus === 'Overdue') statusBadge.style.background = '#fee2e2';

        document.getElementById('detail-assignment-title').textContent = a.title;
        document.getElementById('detail-assignment-course-name').textContent = a.courseName || '';
        
        const options = { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true };
        document.getElementById('detail-assignment-due').textContent = due.toLocaleDateString('en-US', options);

        const dueBadge = document.getElementById('detail-assignment-due-badge');
        dueBadge.className = '';
        if (currentStatus === 'Submitted') {
            dueBadge.textContent = 'Submitted';
            dueBadge.style.background = '#eff6ff';
            dueBadge.style.color = '#1d4ed8';
        } else if (currentStatus === 'Graded') {
            dueBadge.textContent = 'Graded';
            dueBadge.style.background = '#f3e8ff';
            dueBadge.style.color = '#6b21a8';
        } else if (currentStatus === 'Overdue') {
            dueBadge.textContent = 'Overdue';
            dueBadge.style.background = '#fee2e2';
            dueBadge.style.color = '#b91c1c';
        } else {
            const diffTime = due.getTime() - now.getTime();
            const diffDays = Math.ceil(diffTime / 86400000);
            dueBadge.style.color = '';
            dueBadge.style.background = '';
            if (diffDays === 0 || due.toDateString() === now.toDateString()) {
                dueBadge.textContent = 'Due today';
                dueBadge.className = 'assignment-badge due-tomorrow';
            } else if (diffDays === 1 || new Date(now.getTime() + 86400000).toDateString() === due.toDateString()) {
                dueBadge.textContent = 'Due tomorrow';
                dueBadge.className = 'assignment-badge due-tomorrow';
            } else if (diffDays <= 3) {
                dueBadge.textContent = `Due in ${diffDays} days`;
                dueBadge.className = 'assignment-badge due-days';
            } else {
                dueBadge.textContent = `Due in ${diffDays} days`;
                dueBadge.className = 'assignment-badge due-normal';
            }
        }

        document.getElementById('detail-assignment-desc').textContent = a.details || 'No details provided.';

        const submitBtn = document.getElementById('detail-assignment-submit-toggle-btn');
        if (currentStatus === 'Submitted' || currentStatus === 'Graded') {
            submitBtn.innerHTML = '<i data-lucide="x-circle" style="width:15px;height:15px;"></i> Mark as Pending';
        } else {
            submitBtn.innerHTML = '<i data-lucide="check-circle" style="width:15px;height:15px;"></i> Mark as Submitted';
        }

        overlay.classList.remove('hidden-view');
        if (window.lucide) lucide.createIcons();
    }

    async function openAssignmentModal(id = null) {
        const select = document.getElementById('assignment-field-course');
        if (select) {
            select.innerHTML = '<option value="">Select a Course</option>';
            try {
                // Only show courses from the active (current) semester
                const url = activeSemesterId
                    ? `/api/courses?email=${encodeURIComponent(currentUserEmail)}&semesterId=${activeSemesterId}`
                    : `/api/courses?email=${encodeURIComponent(currentUserEmail)}`;
                const res = await fetch(url);
                const data = await res.json();
                if (data.success && data.courses.length > 0) {
                    data.courses.forEach(c => {
                        const opt = document.createElement('option');
                        opt.value = c.id;
                        opt.textContent = `${c.courseCode || ''} ${c.courseName}`.trim();
                        opt.setAttribute('data-code', c.courseCode || '');
                        opt.setAttribute('data-name', c.courseName || '');
                        select.appendChild(opt);
                    });
                }
            } catch (err) {
                console.error('Error loading courses for select:', err);
            }
        }

        const overlay = document.getElementById('assignment-modal-overlay');
        const modalTitle = document.getElementById('assignment-modal-title');
        const editIdInput = document.getElementById('assignment-edit-id');
        
        if (!overlay) return;

        if (id) {
            const a = assignmentsData.find(item => item.id === id);
            if (!a) return;
            modalTitle.textContent = 'Edit Assignment';
            editIdInput.value = a.id;
            
            document.getElementById('assignment-field-title').value = a.title;
            
            if (select) {
                const optionToSelect = Array.from(select.options).find(opt => opt.getAttribute('data-code') === a.courseCode && opt.getAttribute('data-name') === a.courseName);
                if (optionToSelect) select.value = optionToSelect.value;
            }

            if (a.dueDate) {
                const localStr = new Date(a.dueDate).toISOString().slice(0, 16);
                document.getElementById('assignment-field-duedate').value = localStr;
            } else {
                document.getElementById('assignment-field-duedate').value = '';
            }

            document.getElementById('assignment-field-status').value = a.status || 'Pending';
            document.getElementById('assignment-field-details').value = a.details || '';
        } else {
            modalTitle.textContent = 'New Assignment';
            editIdInput.value = '';
            document.getElementById('assignment-modal-form').reset();
            const tomorrow = new Date(Date.now() + 86400000);
            tomorrow.setHours(23, 59, 0, 0);
            document.getElementById('assignment-field-duedate').value = tomorrow.toISOString().slice(0, 16);
        }

        overlay.classList.remove('hidden-view');
        if (window.lucide) lucide.createIcons();
    }

    function initAssignmentsListeners() {
        document.querySelectorAll('.assignments-filter-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.assignments-filter-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                assignmentsFilterStatus = tab.getAttribute('data-status');
                renderAssignmentsView();
            });
        });

        document.querySelectorAll('.assignments-stat-card').forEach(card => {
            card.addEventListener('click', () => {
                const status = card.getAttribute('data-status-filter');
                assignmentsFilterStatus = status;
                
                document.querySelectorAll('.assignments-filter-tab').forEach(t => {
                    t.classList.remove('active');
                    if (t.getAttribute('data-status') === status) {
                        t.classList.add('active');
                    }
                });

                renderAssignmentsView();
            });
        });

        const newBtn = document.getElementById('assignments-new-btn');
        if (newBtn) {
            newBtn.addEventListener('click', () => {
                openAssignmentModal();
            });
        }

        const closeDetails = document.getElementById('assignment-details-close');
        if (closeDetails) {
            closeDetails.addEventListener('click', () => {
                document.getElementById('assignment-details-overlay').classList.add('hidden-view');
            });
        }

        const deleteBtn = document.getElementById('detail-assignment-delete-btn');
        if (deleteBtn) {
            deleteBtn.addEventListener('click', async () => {
                if (!currentSelectedAssignment) return;
                if (!confirm('Are you sure you want to delete this assignment?')) return;
                try {
                    const res = await fetch(`/api/assignments/${currentSelectedAssignment.id}`, { method: 'DELETE' });
                    const data = await res.json();
                    if (data.success) {
                        document.getElementById('assignment-details-overlay').classList.add('hidden-view');
                        renderAssignmentsView();
                    }
                } catch (e) {
                    console.error('Failed to delete assignment:', e);
                }
            });
        }

        const submitToggleBtn = document.getElementById('detail-assignment-submit-toggle-btn');
        if (submitToggleBtn) {
            submitToggleBtn.addEventListener('click', async () => {
                if (!currentSelectedAssignment) return;
                const isSub = currentSelectedAssignment.status === 'Submitted' || currentSelectedAssignment.status === 'Graded';
                const newStatus = isSub ? 'Pending' : 'Submitted';
                try {
                    const res = await fetch(`/api/assignments/${currentSelectedAssignment.id}`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ status: newStatus })
                    });
                    const data = await res.json();
                    if (data.success) {
                        document.getElementById('assignment-details-overlay').classList.add('hidden-view');
                        renderAssignmentsView();
                    }
                } catch (e) {
                    console.error('Failed to update status:', e);
                }
            });
        }

        const editBtn = document.getElementById('detail-assignment-edit-btn');
        if (editBtn) {
            editBtn.addEventListener('click', () => {
                if (!currentSelectedAssignment) return;
                document.getElementById('assignment-details-overlay').classList.add('hidden-view');
                openAssignmentModal(currentSelectedAssignment.id);
            });
        }

        const formClose = document.getElementById('assignment-modal-close');
        const formCancel = document.getElementById('assignment-modal-cancel');
        [formClose, formCancel].forEach(b => {
            if (b) {
                b.addEventListener('click', () => {
                    document.getElementById('assignment-modal-overlay').classList.add('hidden-view');
                });
            }
        });

        const form = document.getElementById('assignment-modal-form');
        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                const editId = document.getElementById('assignment-edit-id').value;
                const title = document.getElementById('assignment-field-title').value;
                const courseSelect = document.getElementById('assignment-field-course');
                const courseId = courseSelect.value;
                const selectedOption = courseSelect.options[courseSelect.selectedIndex];
                const courseCode = selectedOption.getAttribute('data-code') || '';
                const courseName = selectedOption.getAttribute('data-name') || '';
                const dueDate = document.getElementById('assignment-field-duedate').value;
                const status = document.getElementById('assignment-field-status').value;
                const details = document.getElementById('assignment-field-details').value;

                const payload = {
                    email: currentUserEmail,
                    title,
                    courseCode,
                    courseName,
                    dueDate: dueDate ? new Date(dueDate).toISOString() : '',
                    status,
                    details
                };

                try {
                    let res;
                    if (editId) {
                        res = await fetch(`/api/assignments/${editId}`, {
                            method: 'PUT',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(payload)
                        });
                    } else {
                        res = await fetch('/api/assignments', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(payload)
                        });
                    }
                    const data = await res.json();
                    if (data.success) {
                        document.getElementById('assignment-modal-overlay').classList.add('hidden-view');
                        renderAssignmentsView();
                    } else {
                        alert('Failed to save assignment.');
                    }
                } catch (err) {
                    console.error('Error saving assignment:', err);
                }
            });
        }
    }

    initAssignmentsListeners();

    function hideAllSubPanes() {
        submissionsActive = false;
        const panes = [
            'dashboard-overview-pane', 'dashboard-planar-pane', 'dashboard-placeholder-pane',
            'dashboard-music-browse-pane', 'dashboard-courses-pane', 'dashboard-grades-pane',
            'dashboard-assignments-pane', 'dashboard-exams-pane', 'dashboard-attendance-pane',
            'dashboard-syllabus-pane', 'dashboard-transcripts-pane', 'dashboard-library-pane',
            'dashboard-notes-pane', 'dashboard-papers-pane', 'dashboard-lectures-pane',
            'dashboard-submissions-pane'
        ];
        panes.forEach(p => {
            const el = document.getElementById(p);
            if (el) el.classList.add('hidden-view');
        });
        if (studiesPlannerTools) studiesPlannerTools.style.display = 'none';
    }

    // ========================================================
    // SYLLABUS PANEL LOGIC
    // ========================================================
    let selectedSyllabusCourseId = null;
    let syllabusListenersBound = false;

    async function renderSyllabusView() {
        await fetchSemesters();
        await autoSeedSemester();

        const currentSem = semestersData.find(s => s.isCurrent) || semestersData[0];
        if (currentSem) {
            activeSemesterId = currentSem.id;
        }

        await fetchCourses(activeSemesterId);
        renderSyllabusSidebar();
        
        // Pick first course if none selected
        if (!selectedSyllabusCourseId && coursesData.length > 0) {
            selectedSyllabusCourseId = coursesData[0].id;
        }
        
        const selectedCourse = coursesData.find(c => c.id === selectedSyllabusCourseId);
        renderSyllabusContent(selectedCourse);

        if (!syllabusListenersBound) {
            initSyllabusListeners();
            syllabusListenersBound = true;
        }

        if (window.lucide) lucide.createIcons();
    }

    function renderSyllabusSidebar() {
        const container = document.getElementById('syllabus-course-list');
        if (!container) return;

        if (coursesData.length === 0) {
            container.innerHTML = `<div style="font-size: 0.85rem; color: #64748b; text-align: center; padding: 20px;">No courses found. Add courses in the Courses tab first.</div>`;
            return;
        }

        container.innerHTML = coursesData.map(course => {
            const isActive = course.id === selectedSyllabusCourseId;
            const hasSyllabus = !!course.syllabus;
            return `
                <div class="syllabus-course-item" data-id="${course.id}" style="padding: 12px; border-radius: 12px; border: 1px solid ${isActive ? '#c084fc' : '#e2e8f0'}; background: ${isActive ? 'linear-gradient(135deg, #f3e8ff 0%, #ffffff 100%)' : '#ffffff'}; cursor: pointer; transition: all 0.2s; position: relative; display: flex; flex-direction: column; gap: 4px;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="font-size: 0.8rem; font-weight: 700; color: ${isActive ? '#7e22ce' : '#475569'}; text-transform: uppercase;">${course.courseCode || 'CODE'}</span>
                        ${hasSyllabus ? 
                            '<span style="display: flex; align-items: center; gap: 4px; font-size: 0.7rem; color: #16a34a; font-weight: 600;"><i data-lucide="check" style="width:12px;height:12px;"></i> Active</span>' : 
                            '<span style="display: flex; align-items: center; gap: 4px; font-size: 0.7rem; color: #ea580c; font-weight: 600;"><i data-lucide="alert-circle" style="width:12px;height:12px;"></i> Missing</span>'
                        }
                    </div>
                    <div style="font-size: 0.85rem; font-weight: 600; color: #0f172a; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${course.courseName || 'Course'}</div>
                    <div style="font-size: 0.75rem; color: #64748b;">${course.credits || 0} Credits • ${course.type || 'Theory'}</div>
                </div>
            `;
        }).join('');

        // Bind clicks
        container.querySelectorAll('.syllabus-course-item').forEach(item => {
            item.addEventListener('click', () => {
                selectedSyllabusCourseId = item.getAttribute('data-id');
                renderSyllabusSidebar();
                const course = coursesData.find(c => c.id === selectedSyllabusCourseId);
                renderSyllabusContent(course);
            });
        });

        if (window.lucide) lucide.createIcons();
    }

    function renderSyllabusContent(course) {
        const area = document.getElementById('syllabus-content-area');
        if (!area) return;

        if (!course) {
            area.innerHTML = `
                <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; text-align: center; color: #64748b; padding: 40px;">
                    <i data-lucide="book-open" style="width: 48px; height: 48px; stroke-width: 1.5px; color: #cbd5e1; margin-bottom: 16px;"></i>
                    <h3 style="font-size: 1.1rem; font-weight: 600; color: #334155;">No Course Selected</h3>
                    <p style="font-size: 0.9rem; max-width: 300px; margin-top: 8px;">Select a course from the sidebar to view or upload its syllabus.</p>
                </div>
            `;
            return;
        }

        if (!course.syllabus) {
            // Empty State
            area.innerHTML = `
                <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; text-align: center; padding: 40px;">
                    <div style="width: 64px; height: 64px; border-radius: 50%; background: #f3e8ff; display: flex; align-items: center; justify-content: center; color: #a855f7; margin-bottom: 20px;">
                        <i data-lucide="sparkles" style="width: 30px; height: 30px;"></i>
                    </div>
                    <h2 style="font-size: 1.4rem; font-weight: 700; color: #0f172a; margin-bottom: 8px;">Syllabus Not Found</h2>
                    <p style="font-size: 0.95rem; color: #64748b; max-width: 420px; line-height: 1.5; margin-bottom: 28px;">
                        Get details for <strong style="color: #334155;">${course.courseName} (${course.courseCode})</strong>. You can auto-fetch it from digital repositories or upload/paste one manually.
                    </p>
                    <div style="display: flex; gap: 16px; justify-content: center;">
                        <button class="courses-action-btn secondary" id="syllabus-btn-fetch" style="display: flex; align-items: center; gap: 8px; padding: 12px 24px;">
                            <i data-lucide="globe" style="width: 16px; height: 16px;"></i>
                            <span>Auto-Fetch from Internet</span>
                        </button>
                        <button class="courses-action-btn primary" id="syllabus-btn-upload" style="background: #8b5cf6; border-color: #7c3aed; display: flex; align-items: center; gap: 8px; padding: 12px 24px;">
                            <i data-lucide="upload" style="width: 16px; height: 16px;"></i>
                            <span>Upload Syllabus</span>
                        </button>
                    </div>
                </div>
            `;
            
            // Bind buttons
            document.getElementById('syllabus-btn-fetch').addEventListener('click', () => fetchSyllabusFromInternet(course));
            document.getElementById('syllabus-btn-upload').addEventListener('click', () => openSyllabusUploadModal(course));
        } else {
            // Render Syllabus Details
            const syllabus = course.syllabus;
            const modulesHtml = (syllabus.modules || []).map((m, idx) => `
                <div class="syllabus-module-accordion" style="border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; margin-bottom: 12px; background: #ffffff;">
                    <button class="accordion-toggle-btn" style="width: 100%; display: flex; justify-content: space-between; align-items: center; padding: 16px; background: #f8fafc; border: none; outline: none; cursor: pointer; text-align: left;" onclick="this.nextElementSibling.classList.toggle('hidden-view'); this.querySelector('.chevron-icon').classList.toggle('rotate-180');">
                        <span style="font-size: 0.95rem; font-weight: 600; color: #1e293b; display: flex; align-items: center; gap: 10px;">
                            <span style="background: #e9d5ff; color: #7e22ce; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 700;">M${m.number || (idx+1)}</span>
                            ${m.title || 'Untitled Module'}
                        </span>
                        <i data-lucide="chevron-down" class="chevron-icon" style="width: 18px; height: 18px; color: #64748b; transition: transform 0.2s;"></i>
                    </button>
                    <div class="accordion-content hidden-view" style="padding: 16px; border-top: 1px solid #e2e8f0;">
                        <ul style="margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 8px; color: #475569; font-size: 0.9rem; line-height: 1.5;">
                            ${(m.topics || []).map(t => `<li>${t}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            `).join('');

            const textbooksHtml = (syllabus.textbooks || []).map(tb => `
                <div style="display: flex; gap: 10px; align-items: flex-start; font-size: 0.88rem; color: #475569;">
                    <i data-lucide="book" style="width: 16px; height: 16px; color: #a855f7; flex-shrink: 0; margin-top: 2px;"></i>
                    <span>${tb}</span>
                </div>
            `).join('') || '<div style="font-size: 0.85rem; color: #94a3b8; font-style: italic;">No textbooks specified.</div>';

            const referencesHtml = (syllabus.references || []).map(ref => `
                <div style="display: flex; gap: 10px; align-items: flex-start; font-size: 0.88rem; color: #475569;">
                    <i data-lucide="bookmark" style="width: 16px; height: 16px; color: #a855f7; flex-shrink: 0; margin-top: 2px;"></i>
                    <span>${ref}</span>
                </div>
            `).join('') || '<div style="font-size: 0.85rem; color: #94a3b8; font-style: italic;">No references specified.</div>';

            area.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 1px solid #f1f5f9; padding-bottom: 16px; margin-bottom: 20px;">
                    <div>
                        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
                            <span style="font-size: 0.8rem; font-weight: 700; text-transform: uppercase; background: #f3e8ff; color: #7e22ce; padding: 4px 8px; border-radius: 6px;">${course.courseCode}</span>
                            <span style="font-size: 0.8rem; color: #64748b;">${course.credits} Credits</span>
                        </div>
                        <h2 style="font-size: 1.5rem; font-weight: 700; color: #0f172a; margin: 0;">${course.courseName}</h2>
                    </div>
                    <div style="display: flex; gap: 8px;">
                        <button class="courses-action-btn secondary" id="syllabus-btn-edit" style="display: flex; align-items: center; gap: 6px; padding: 8px 14px;">
                            <i data-lucide="edit" style="width: 14px; height: 14px;"></i>
                            <span>Edit/Update</span>
                        </button>
                        <button class="courses-action-btn secondary" id="syllabus-btn-refetch" style="display: flex; align-items: center; gap: 6px; padding: 8px 14px;" title="Refetch official copy">
                            <i data-lucide="refresh-cw" style="width: 14px; height: 14px;"></i>
                            <span>Refetch</span>
                        </button>
                    </div>
                </div>

                <!-- Main Grid Layout -->
                <div style="display: grid; grid-template-columns: 3fr 2fr; gap: 24px; flex: 1; min-height: 0;">
                    <!-- Left Column: Modules -->
                    <div style="overflow-y: auto; max-height: calc(100vh - 320px); padding-right: 8px;">
                        <h3 style="font-size: 1rem; font-weight: 600; color: #334155; margin-bottom: 14px; display: flex; align-items: center; gap: 8px;">
                            <i data-lucide="layers" style="width: 18px; height: 18px; color: #7e22ce;"></i>
                            Course Syllabus Outline
                        </h3>
                        ${modulesHtml}
                    </div>

                    <!-- Right Column: Materials -->
                    <div style="display: flex; flex-direction: column; gap: 20px; overflow-y: auto; max-height: calc(100vh - 320px);">
                        <!-- Textbooks Card -->
                        <div style="background: #faf5ff; border: 1px solid #f3e8ff; border-radius: 12px; padding: 18px;">
                            <h4 style="font-size: 0.9rem; font-weight: 700; color: #6b21a8; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
                                <i data-lucide="library" style="width: 16px; height: 16px;"></i>
                                Textbooks
                            </h4>
                            <div style="display: flex; flex-direction: column; gap: 10px;">
                                ${textbooksHtml}
                            </div>
                        </div>

                        <!-- Reference Materials Card -->
                        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px;">
                            <h4 style="font-size: 0.9rem; font-weight: 700; color: #475569; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
                                <i data-lucide="bookmark" style="width: 16px; height: 16px;"></i>
                                Reference Material
                            </h4>
                            <div style="display: flex; flex-direction: column; gap: 10px;">
                                ${referencesHtml}
                            </div>
                        </div>
                    </div>
                </div>
            `;

            // Bind edit/refetch
            document.getElementById('syllabus-btn-edit').addEventListener('click', () => openSyllabusUploadModal(course));
            document.getElementById('syllabus-btn-refetch').addEventListener('click', () => fetchSyllabusFromInternet(course));
        }

        if (window.lucide) lucide.createIcons();
    }

    async function fetchSyllabusFromInternet(course) {
        // Show loading state
        const area = document.getElementById('syllabus-content-area');
        if (area) {
            area.innerHTML = `
                <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; text-align: center; padding: 40px;">
                    <div style="width: 60px; height: 60px; border-radius: 50%; border: 3px solid #f3e8ff; border-top-color: #8b5cf6; animation: spin 1s linear infinite; margin-bottom: 20px;"></div>
                    <style>@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }</style>
                    <h3 style="font-size: 1.15rem; font-weight: 600; color: #334155;">Querying digital library...</h3>
                    <p style="font-size: 0.88rem; color: #64748b; margin-top: 6px;">Fetching official syllabus for ${course.courseCode}</p>
                </div>
            `;
        }

        try {
            const res = await fetch(`/api/fetch-syllabus?courseCode=${encodeURIComponent(course.courseCode)}&courseName=${encodeURIComponent(course.courseName)}`);
            const data = await res.json();
            if (data.success) {
                // Update course via PUT api
                const putRes = await fetch(`/api/courses/${course.id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ syllabus: data.syllabus })
                });
                const putData = await putRes.json();
                if (putData.success) {
                    // Refresh data and render
                    coursesData = coursesData.map(c => c.id === course.id ? putData.course : c);
                    renderSyllabusSidebar();
                    renderSyllabusContent(putData.course);
                    showNotification('Syllabus fetched and synced successfully!', 'success');
                } else {
                    showNotification('Failed to sync syllabus to course database.', 'error');
                    renderSyllabusContent(course);
                }
            } else {
                showNotification('Syllabus source offline. Try manual upload.', 'error');
                renderSyllabusContent(course);
            }
        } catch (e) {
            console.error('Fetch syllabus error:', e);
            showNotification('Error connecting to syllabus service.', 'error');
            renderSyllabusContent(course);
        }
    }

    function openSyllabusUploadModal(course) {
        const modal = document.getElementById('syllabus-modal-overlay');
        const title = document.getElementById('syllabus-modal-title');
        const subtitle = document.getElementById('syllabus-modal-subtitle');
        const textInput = document.getElementById('syllabus-text-input');

        if (!modal) return;

        title.textContent = course.syllabus ? 'Update Course Syllabus' : 'Upload Course Syllabus';
        subtitle.textContent = `Save syllabus content for ${course.courseName} (${course.courseCode})`;
        
        // Populate if existing
        if (course.syllabus) {
            const syllabus = course.syllabus;
            let textVal = '';
            
            // Format modules back to template/text
            (syllabus.modules || []).forEach(m => {
                textVal += `Module ${m.number}: ${m.title || ''}\n`;
                (m.topics || []).forEach(t => {
                    textVal += `- ${t}\n`;
                });
                textVal += '\n';
            });

            if ((syllabus.textbooks || []).length > 0) {
                textVal += `Textbooks:\n`;
                syllabus.textbooks.forEach(tb => textVal += `- ${tb}\n`);
                textVal += '\n';
            }

            if ((syllabus.references || []).length > 0) {
                textVal += `References:\n`;
                syllabus.references.forEach(ref => textVal += `- ${ref}\n`);
                textVal += '\n';
            }

            textInput.value = textVal.trim();
        } else {
            textInput.value = '';
        }

        modal.classList.remove('hidden-view');
    }

    function parseUploadedSyllabus(text) {
        const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
        const syllabus = {
            modules: [],
            textbooks: [],
            references: []
        };

        let currentSection = null; // 'module', 'textbooks', 'references'
        let currentModule = null;

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const upperLine = line.toUpperCase();

            // Detect section headers
            if (upperLine.startsWith('TEXTBOOK') || upperLine.includes('TEXT BOOK')) {
                currentSection = 'textbooks';
                continue;
            } else if (upperLine.startsWith('REFERENCE') || upperLine.includes('BIBLIOGRAPHY')) {
                currentSection = 'references';
                continue;
            }

            // Detect module headers
            const moduleMatch = line.match(/^(?:Module|Unit|Chapter)\s*(\d+)[:.-]?\s*(.*)$/i);
            if (moduleMatch) {
                currentSection = 'module';
                currentModule = {
                    number: parseInt(moduleMatch[1]) || (syllabus.modules.length + 1),
                    title: moduleMatch[2].trim() || `Module ${moduleMatch[1]} Details`,
                    topics: []
                };
                syllabus.modules.push(currentModule);
                continue;
            }

            // Process content lines based on current section
            if (currentSection === 'module' && currentModule) {
                const topic = line.replace(/^[-*•\s\d.]+\s*/, '');
                if (topic) currentModule.topics.push(topic);
            } else if (currentSection === 'textbooks') {
                const book = line.replace(/^[-*•\s\d.]+\s*/, '');
                if (book) syllabus.textbooks.push(book);
            } else if (currentSection === 'references') {
                const ref = line.replace(/^[-*•\s\d.]+\s*/, '');
                if (ref) syllabus.references.push(ref);
            } else {
                if (syllabus.modules.length === 0) {
                    currentModule = {
                        number: 1,
                        title: 'Course Introduction & Overview',
                        topics: []
                    };
                    syllabus.modules.push(currentModule);
                    currentSection = 'module';
                }
                const topic = line.replace(/^[-*•\s\d.]+\s*/, '');
                if (topic) currentModule.topics.push(topic);
            }
        }

        if (syllabus.modules.length === 0) {
            syllabus.modules.push({
                number: 1,
                title: 'Syllabus Overview',
                topics: [text]
            });
        }

        syllabus.modules = syllabus.modules.filter(m => m.topics.length > 0 || m.title);
        return syllabus;
    }

    function initSyllabusListeners() {
        const modal = document.getElementById('syllabus-modal-overlay');
        const closeBtn = document.getElementById('syllabus-modal-close');
        const cancelBtn = document.getElementById('syllabus-modal-cancel-btn');
        const saveBtn = document.getElementById('syllabus-modal-save-btn');
        const templateBtn = document.getElementById('syllabus-template-btn');
        const textInput = document.getElementById('syllabus-text-input');
        
        const dragDropZone = document.getElementById('syllabus-drag-drop');
        const fileInput = document.getElementById('syllabus-file-input');

        if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.add('hidden-view'));
        if (cancelBtn) cancelBtn.addEventListener('click', () => modal.classList.add('hidden-view'));

        if (templateBtn && textInput) {
            templateBtn.addEventListener('click', () => {
                textInput.value = `Module 1: Introduction & Foundations
- Course overview and objectives
- Fundamental principles and history
- Key terms and definitions

Module 2: Core Architecture & Components
- High-level system architecture
- Functional modules and workflows
- Configuration and interface parameters

Module 3: Operations & Methodologies
- Advanced design principles
- Troubleshooting and optimization
- Security and reliability aspects

Module 4: Practical Systems & Integration
- Practical implementations and layouts
- Verification and standard validations
- Industry applications and case studies

Module 5: Contemporary Issues
- Recent research and development
- Global standards and guidelines
- Future challenges and future scope

Textbooks:
- Author, "Title of Textbook", Edition, Publisher, Year.

References:
- Author, "Title of Reference Book", Edition, Publisher, Year.`;
            });
        }

        // Drag & Drop
        if (dragDropZone && fileInput) {
            dragDropZone.addEventListener('click', () => fileInput.click());
            
            dragDropZone.addEventListener('dragover', (e) => {
                e.preventDefault();
                dragDropZone.style.borderColor = '#8b5cf6';
                dragDropZone.style.background = '#f5f3ff';
            });

            dragDropZone.addEventListener('dragleave', () => {
                dragDropZone.style.borderColor = '#cbd5e1';
                dragDropZone.style.background = '#f8fafc';
            });

            dragDropZone.addEventListener('drop', (e) => {
                e.preventDefault();
                dragDropZone.style.borderColor = '#cbd5e1';
                dragDropZone.style.background = '#f8fafc';

                const file = e.dataTransfer.files[0];
                if (file) {
                    handleSyllabusFile(file);
                }
            });

            fileInput.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    handleSyllabusFile(file);
                }
            });
        }

        function handleSyllabusFile(file) {
            if (!file.name.endsWith('.txt') && !file.name.endsWith('.md')) {
                showNotification('Only .txt or .md files are supported.', 'error');
                return;
            }

            const reader = new FileReader();
            reader.onload = (e) => {
                textInput.value = e.target.result;
                showNotification(`Loaded content from ${file.name}`, 'success');
            };
            reader.readAsText(file);
        }

        // Save action
        if (saveBtn) {
            saveBtn.addEventListener('click', async () => {
                const text = textInput.value.trim();
                if (!text) {
                    showNotification('Please enter or upload syllabus content.', 'warning');
                    return;
                }

                const course = coursesData.find(c => c.id === selectedSyllabusCourseId);
                if (!course) {
                    showNotification('No active course selected.', 'error');
                    return;
                }

                // Parse content
                const parsed = parseUploadedSyllabus(text);
                parsed.code = course.courseCode;
                parsed.title = course.courseName;
                parsed.credits = course.credits;

                try {
                    const putRes = await fetch(`/api/courses/${course.id}`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ syllabus: parsed })
                    });
                    const putData = await putRes.json();
                    if (putData.success) {
                        coursesData = coursesData.map(c => c.id === course.id ? putData.course : c);
                        renderSyllabusSidebar();
                        renderSyllabusContent(putData.course);
                        modal.classList.add('hidden-view');
                        showNotification('Syllabus updated successfully.', 'success');
                    } else {
                        showNotification('Failed to save syllabus.', 'error');
                    }
                } catch (e) {
                    console.error('Save syllabus error:', e);
                    showNotification('Error saving syllabus to server.', 'error');
                }
            });
        }
    }

    // ========================================================
    // RESULTS / TRANSCRIPTS LOGIC
    // ========================================================
    let selectedEvalCourseId = null;
    let transcriptsListenersBound = false;

    const courseToughChallenges = {
        'BEEE308L': [
            {
                title: "Huffman Encoder Efficiency",
                desc: "For a source emitting 5 symbols with probabilities P = {0.4, 0.2, 0.15, 0.15, 0.10}, construct the binary Huffman code, calculate its average length, entropy, and Shannon efficiency."
            },
            {
                title: "QAM Demodulation Phase Offset",
                desc: "Derive the mathematical expression for the symbol error probability of 16-QAM in the presence of a phase synchronization error &phi; in the local carrier reference. Plot the degradation in SNR."
            },
            {
                title: "Linear Block Code Syndrome Decoding",
                desc: "A (7, 4) linear block code has a generator matrix G. Determine the parity check matrix H. For a received vector r = [1 0 1 1 1 0 0], calculate the syndrome and locate the error bit."
            }
        ],
        'BMAT102L': [
            {
                title: "Variation of Parameters",
                desc: "Solve the second-order non-homogeneous differential equation: y'' + 4y = csc(2x) using the method of variation of parameters. Show all integration constants."
            },
            {
                title: "Laplace Transform of Dirac Delta Periodic Train",
                desc: "Find the Laplace transform of a periodic train of Dirac delta functions spaced at interval T: f(t) = &Sigma; &delta;(t - nT) from n=0 to infinity. Show how this relates to filter designs."
            },
            {
                title: "Fourier Expansion with Gibbs Phenomenon",
                desc: "Determine the Fourier series expansion of a square wave with jump discontinuities. Derive the expression for the overshoot percentage (Gibbs Phenomenon) at x = 0."
            }
        ]
    };

    async function renderTranscriptsView() {
        if (!currentUserEmail) return;

        // Fetch semesters and courses
        await fetchSemesters();
        
        let allCourses = [];
        try {
            const res = await fetch(`/api/courses?email=${encodeURIComponent(currentUserEmail)}`);
            const data = await res.json();
            if (data.success) {
                allCourses = data.courses;
            }
        } catch (e) {
            console.error('Failed to fetch all courses for transcripts:', e);
        }

        // Calculate Overview Stats
        const latestCourses = getLatestCourseAttempts(allCourses);
        let cumulativeGradePoints = 0;
        let cumulativeCredits = 0;
        let passedCount = 0;

        // Grade frequencies for distribution
        const gradeCounts = { 'S': 0, 'A': 0, 'B': 0, 'C': 0, 'D': 0, 'E': 0, 'F': 0, 'N': 0 };
        let totalGraded = 0;

        latestCourses.forEach(c => {
            const cred = parseInt(c.credits) || 3;
            if (c.grade && gradePoints[c.grade] !== undefined) {
                cumulativeGradePoints += gradePoints[c.grade] * cred;
                cumulativeCredits += cred;
                gradeCounts[c.grade]++;
                totalGraded++;
                if (c.grade !== 'F' && c.grade !== 'N') {
                    passedCount++;
                }
            }
        });

        const cgpaVal = cumulativeCredits > 0 ? (cumulativeGradePoints / cumulativeCredits).toFixed(2) : "0.00";
        const displayCgpa = cumulativeCredits > 0 ? cgpaVal : "—";

        // Update top cards
        const elCgpa = document.getElementById('transcript-stat-cgpa');
        if (elCgpa) elCgpa.textContent = displayCgpa;
        const elCredits = document.getElementById('transcript-stat-credits');
        if (elCredits) elCredits.textContent = cumulativeCredits;
        const elPassed = document.getElementById('transcript-stat-passed');
        if (elPassed) elPassed.textContent = passedCount;

        // Render Grade Distribution Bar
        renderTranscriptGradeDistribution(gradeCounts, totalGraded);

        // Render Semester Cards
        renderTranscriptsGradeSheet(allCourses);

        // Populate course selector for marks evaluator (active semester only)
        populateEvalCourseSelect();

        // Bind listeners if not already bound
        if (!transcriptsListenersBound) {
            setupTranscriptsTabs();
            initTranscriptsListeners();
            transcriptsListenersBound = true;
        }

        // Trigger evaluator calculations
        calculateVITMarks();

        if (window.lucide) lucide.createIcons();
    }

    function renderTranscriptGradeDistribution(gradeCounts, totalGraded) {
        const bar = document.getElementById('transcript-grade-distribution');
        const labels = document.getElementById('transcript-grade-labels');
        if (!bar || !labels) return;

        bar.innerHTML = '';
        labels.innerHTML = '';

        if (totalGraded === 0) {
            bar.innerHTML = `<div style="flex: 1; text-align: center; font-size: 0.85rem; color: #64748b; line-height: 30px;">No graded courses yet</div>`;
            return;
        }

        const colors = {
            'S': '#a855f7',
            'A': '#3b82f6',
            'B': '#10b981',
            'C': '#eab308',
            'D': '#f97316',
            'E': '#ef4444',
            'F': '#64748b',
            'N': '#0f172a'
        };

        Object.keys(gradeCounts).forEach(g => {
            const count = gradeCounts[g];
            if (count > 0) {
                const pct = ((count / totalGraded) * 100).toFixed(1);
                
                // Add color bar block
                const block = document.createElement('div');
                block.style.width = `${pct}%`;
                block.style.height = '100%';
                block.style.background = colors[g] || '#cbd5e1';
                block.title = `${g} Grade: ${count} (${pct}%)`;
                bar.appendChild(block);

                // Add legend label
                const label = document.createElement('div');
                label.style.display = 'flex';
                label.style.alignItems = 'center';
                label.style.gap = '6px';
                label.style.fontSize = '0.85rem';
                label.style.color = '#475569';
                label.innerHTML = `
                    <span style="width: 10px; height: 10px; border-radius: 50%; background: ${colors[g]}; display: inline-block;"></span>
                    <strong>${g}:</strong> ${count} (${pct}%)
                `;
                labels.appendChild(label);
            }
        });
    }

    function renderTranscriptsGradeSheet(allCourses) {
        const container = document.getElementById('transcript-semesters-container');
        if (!container) return;

        container.innerHTML = '';

        if (semestersData.length === 0) {
            container.innerHTML = `<div style="text-align: center; color: #64748b; padding: 20px;">No registered semesters found.</div>`;
            return;
        }

        const sortedSems = [...semestersData].sort((a, b) => a.name.localeCompare(b.name));

        sortedSems.forEach(sem => {
            const semCourses = allCourses.filter(c => c.semesterId === sem.id);
            
            let semGradePoints = 0;
            let semCredits = 0;
            
            semCourses.forEach(c => {
                const cred = parseInt(c.credits) || 3;
                if (c.grade && gradePoints[c.grade] !== undefined) {
                    semGradePoints += gradePoints[c.grade] * cred;
                    semCredits += cred;
                }
            });

            const semGPA = semCredits > 0 ? (semGradePoints / semCredits).toFixed(2) : '0.00';

            const card = document.createElement('div');
            card.style.background = '#ffffff';
            card.style.border = '1px solid #e2e8f0';
            card.style.borderRadius = '16px';
            card.style.padding = '20px';
            card.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.05)';

            let rowsHTML = '';
            if (semCourses.length === 0) {
                rowsHTML = `<tr><td colspan="5" style="text-align: center; color: #94a3b8; padding: 16px;">No courses found in this semester.</td></tr>`;
            } else {
                semCourses.forEach(c => {
                    const cred = parseInt(c.credits) || 3;
                    const gradeVal = c.grade || 'Not Graded';
                    const points = c.grade ? gradePoints[c.grade] : '—';
                    const statusColor = (c.grade && c.grade !== 'F' && c.grade !== 'N') ? '#16a34a' : (c.grade ? '#ef4444' : '#64748b');
                    const statusText = (c.grade && c.grade !== 'F' && c.grade !== 'N') ? 'Pass' : (c.grade ? 'Fail' : 'Pending');

                    rowsHTML += `
                        <tr>
                            <td style="font-weight: 700; color: #475569; text-transform: uppercase; padding: 10px 0;">${c.courseCode || 'CODE'}</td>
                            <td style="color: #0f172a; font-weight: 500; padding: 10px 0;">${c.courseName}</td>
                            <td style="color: #334155; font-weight: 500; padding: 10px 0;">${cred}</td>
                            <td style="font-weight: 700; color: #3b82f6; padding: 10px 0;">${gradeVal}</td>
                            <td style="font-weight: 600; color: ${statusColor}; padding: 10px 0;">${statusText} (Pts: ${points})</td>
                        </tr>
                    `;
                });
            }

            card.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #f1f5f9; padding-bottom: 12px; margin-bottom: 16px;">
                    <div>
                        <h3 style="font-size: 1.1rem; font-weight: 700; color: #0f172a; margin: 0;">${sem.name}</h3>
                        <span style="font-size: 0.8rem; color: #64748b;">${sem.year || ''}</span>
                    </div>
                    <div style="background: #eff6ff; border: 1px solid #bfdbfe; color: #1e40af; font-weight: 700; padding: 6px 14px; border-radius: 20px; font-size: 0.85rem;">GPA: ${semGPA}</div>
                </div>
                <table class="grades-table" style="width: 100%; border-collapse: collapse; text-align: left;">
                    <thead>
                        <tr style="border-bottom: 1px solid #e2e8f0; color: #64748b; font-size: 0.8rem; text-transform: uppercase;">
                            <th style="padding: 10px 0; width: 120px;">Code</th>
                            <th style="padding: 10px 0;">Course Name</th>
                            <th style="padding: 10px 0; width: 80px;">Credits</th>
                            <th style="padding: 10px 0; width: 120px;">Grade</th>
                            <th style="padding: 10px 0; width: 140px;">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rowsHTML}
                    </tbody>
                </table>
            `;
            container.appendChild(card);
        });
    }

    function populateEvalCourseSelect() {
        const select = document.getElementById('eval-course-select');
        if (!select) return;

        const activeCourses = coursesData;

        if (activeCourses.length === 0) {
            select.innerHTML = `<option value="">No courses added in active semester</option>`;
            return;
        }

        const prevSelection = selectedEvalCourseId;
        
        select.innerHTML = activeCourses.map(c => `
            <option value="${c.id}" ${c.id === prevSelection ? 'selected' : ''}>
                ${c.courseCode ? c.courseCode + ' - ' : ''}${c.courseName}
            </option>
        `).join('');

        if (!selectedEvalCourseId || !activeCourses.find(c => c.id === selectedEvalCourseId)) {
            selectedEvalCourseId = activeCourses[0].id;
        }

        if (selectedEvalCourseId) {
            const course = activeCourses.find(c => c.id === selectedEvalCourseId);
            if (course && course.evalMarks) {
                const m = course.evalMarks;
                document.getElementById('eval-cat1').value = m.cat1 || '';
                document.getElementById('eval-cat2').value = m.cat2 || '';
                document.getElementById('eval-da1').value = m.da1 || '';
                document.getElementById('eval-da2').value = m.da2 || '';
                document.getElementById('eval-da3').value = m.da3 || '';
                document.getElementById('eval-fat').value = m.fat !== undefined ? m.fat : '';
            } else {
                document.getElementById('eval-cat1').value = '';
                document.getElementById('eval-cat2').value = '';
                document.getElementById('eval-da1').value = '';
                document.getElementById('eval-da2').value = '';
                document.getElementById('eval-da3').value = '';
                document.getElementById('eval-fat').value = '';
            }
        }
    }

    function setupTranscriptsTabs() {
        const tabSheet = document.getElementById('tab-transcript-sheet');
        const tabEval = document.getElementById('tab-transcript-eval');
        const tabAdvisor = document.getElementById('tab-transcript-advisor');

        const paneSheet = document.getElementById('pane-transcript-sheet');
        const paneEval = document.getElementById('pane-transcript-eval');
        const paneAdvisor = document.getElementById('pane-transcript-advisor');

        const tabs = [tabSheet, tabEval, tabAdvisor];
        const panes = [paneSheet, paneEval, paneAdvisor];

        tabs.forEach((tab, index) => {
            if (tab) {
                tab.addEventListener('click', () => {
                    tabs.forEach(t => t.classList.remove('active-tab'));
                    panes.forEach(p => p.classList.add('hidden-view'));

                    tab.classList.add('active-tab');
                    panes[index].classList.remove('hidden-view');
                });
            }
        });
    }

    function calculateVITMarks() {
        const courseId = selectedEvalCourseId;
        const course = coursesData.find(c => c.id === courseId);

        if (!course) return;

        // Read Inputs
        const cat1 = Math.max(0, Math.min(50, parseFloat(document.getElementById('eval-cat1').value) || 0));
        const cat2 = Math.max(0, Math.min(50, parseFloat(document.getElementById('eval-cat2').value) || 0));
        const da1 = Math.max(0, Math.min(10, parseFloat(document.getElementById('eval-da1').value) || 0));
        const da2 = Math.max(0, Math.min(10, parseFloat(document.getElementById('eval-da2').value) || 0));
        const da3 = Math.max(0, Math.min(10, parseFloat(document.getElementById('eval-da3').value) || 0));
        const fat = document.getElementById('eval-fat').value === '' ? null : Math.max(0, Math.min(100, parseFloat(document.getElementById('eval-fat').value)));

        // Scale Calculations
        const cat1Scaled = (cat1 / 50) * 15;
        const cat2Scaled = (cat2 / 50) * 15;
        const daScaled = da1 + da2 + da3; // Combined max 30
        const internals = cat1Scaled + cat2Scaled + daScaled;

        const fatScaled = fat !== null ? (fat / 100) * 40 : 0;
        const totalScore = internals + fatScaled;

        // Update DOM Labels
        document.getElementById('eval-cat1-scaled').textContent = `Weight: ${cat1Scaled.toFixed(2)}% / 15%`;
        document.getElementById('eval-cat2-scaled').textContent = `Weight: ${cat2Scaled.toFixed(2)}% / 15%`;
        document.getElementById('eval-da-scaled').textContent = `Weight: ${daScaled.toFixed(2)}% / 30%`;
        document.getElementById('eval-fat-scaled').textContent = `Weight: ${fatScaled.toFixed(2)}% / 40%`;

        document.getElementById('eval-out-score').textContent = totalScore.toFixed(1);
        document.getElementById('eval-out-internal').textContent = `${internals.toFixed(1)} / 60`;
        document.getElementById('eval-out-external').textContent = fat !== null ? `${fatScaled.toFixed(1)} / 40` : `— / 40`;

        // Compute Grade
        let grade = 'F';
        if (totalScore >= 90) grade = 'S';
        else if (totalScore >= 80) grade = 'A';
        else if (totalScore >= 70) grade = 'B';
        else if (totalScore >= 60) grade = 'C';
        else if (totalScore >= 50) grade = 'D';
        else if (totalScore >= 40) grade = 'E';

        document.getElementById('eval-out-grade').textContent = grade;

        // Compute FAT Target Scores needed for grades
        const targets = [
            { grade: 'S', score: 90 },
            { grade: 'A', score: 80 },
            { grade: 'B', score: 70 },
            { grade: 'C', score: 60 },
            { grade: 'D', score: 50 },
            { grade: 'E', score: 40 }
        ];

        const targetContainer = document.getElementById('eval-target-fat-needed');
        if (targetContainer) {
            targetContainer.innerHTML = targets.map(t => {
                const neededScaled = t.score - internals;
                const neededFat = (neededScaled / 40) * 100;
                
                let text = '';
                let color = '#475569';
                
                if (neededFat <= 0) {
                    text = `<span style="color: #16a34a; font-weight: 700;">Secured!</span> (Already achieved)`;
                } else if (neededFat > 100) {
                    text = `<span style="color: #ef4444; font-weight: 600;">Impossible</span> (Requires > 100)`;
                } else {
                    text = `Requires <strong>${neededFat.toFixed(1)} / 100</strong> in FAT`;
                }

                return `
                    <div style="display: flex; justify-content: space-between; font-size: 0.85rem; border-bottom: 1px solid #f1f5f9; padding-bottom: 6px;">
                        <strong style="color: #334155;">${t.grade} Grade (${t.score}):</strong>
                        <span style="color: ${color};">${text}</span>
                    </div>
                `;
            }).join('');
        }

        // Generate AI Advisory advice text
        const advisorBox = document.getElementById('advisor-advice-box');
        if (advisorBox) {
            let advice = `For course <strong>${course.courseName} (${course.courseCode})</strong>: <br/><br/>`;
            if (internals < 35) {
                const passFat = ((40 - internals) / 40) * 100;
                advice += `⚠️ Your internals are currently on the lower side at <strong>${internals.toFixed(1)}/60</strong>. You will need to secure at least <strong>${passFat.toFixed(1)}/100</strong> in the FAT exam to ensure a passing grade (E). Focus heavily on DA submissions and review previous semesters' question sheets immediately.`;
            } else if (internals >= 50) {
                const sFat = ((90 - internals) / 40) * 100;
                advice += `⭐ Excellent internals standing at <strong>${internals.toFixed(1)}/60</strong>! You only need a moderate FAT score of <strong>${sFat > 0 ? sFat.toFixed(1) : '0'}/100</strong> to land a top-tier <strong>S Grade</strong>. Maintain steady revision on complex topics and you will succeed.`;
            } else {
                const aFat = ((80 - internals) / 40) * 100;
                const sFat = ((90 - internals) / 40) * 100;
                advice += `💡 Solid internals standing of <strong>${internals.toFixed(1)}/60</strong>. Securing an <strong>A Grade</strong> is well within reach requiring <strong>${aFat.toFixed(1)}/100</strong> in FAT, while pushing for an <strong>S Grade</strong> requires <strong>${sFat.toFixed(1)}/100</strong>. Focus on solving mock question papers under timed conditions.`;
            }
            advisorBox.innerHTML = advice;
        }

        // Render Tough Challenges
        renderToughChallenges(course.courseCode);
    }

    function renderToughChallenges(code) {
        const container = document.getElementById('advisor-challenges-container');
        if (!container) return;

        const challenges = courseToughChallenges[code] || [
            {
                title: `Advanced Design Proof`,
                desc: `For course ${code}, derive the mathematical modeling optimization equations representing maximum performance under load variations. Provide system blueprints.`
            },
            {
                title: `Edge Case Failure Scenarios`,
                desc: `Analyze the main architecture bottlenecks for ${code}. Formulate a formal verification checklist covering three potential concurrent failure cases.`
            }
        ];

        container.innerHTML = challenges.map(ch => `
            <div style="background: #faf5ff; border: 1px solid #f3e8ff; border-radius: 12px; padding: 14px; display: flex; flex-direction: column; gap: 6px;">
                <h4 style="font-size: 0.9rem; font-weight: 700; color: #7e22ce; margin: 0; display: flex; align-items: center; gap: 6px;">
                    <i data-lucide="help-circle" style="width: 15px; height: 15px;"></i>
                    ${ch.title}
                </h4>
                <p style="font-size: 0.85rem; color: #475569; line-height: 1.4; margin: 0; font-family: monospace; background: #ffffff; padding: 8px; border-radius: 6px; border: 1px solid #f3e8ff;">
                    ${ch.desc}
                </p>
            </div>
        `).join('');

        if (window.lucide) lucide.createIcons();
    }

    function initTranscriptsListeners() {
        const select = document.getElementById('eval-course-select');
        if (select) {
            select.addEventListener('change', (e) => {
                selectedEvalCourseId = e.target.value;
                
                const course = coursesData.find(c => c.id === selectedEvalCourseId);
                if (course && course.evalMarks) {
                    const m = course.evalMarks;
                    document.getElementById('eval-cat1').value = m.cat1 || '';
                    document.getElementById('eval-cat2').value = m.cat2 || '';
                    document.getElementById('eval-da1').value = m.da1 || '';
                    document.getElementById('eval-da2').value = m.da2 || '';
                    document.getElementById('eval-da3').value = m.da3 || '';
                    document.getElementById('eval-fat').value = m.fat !== undefined ? m.fat : '';
                } else {
                    document.getElementById('eval-cat1').value = '';
                    document.getElementById('eval-cat2').value = '';
                    document.getElementById('eval-da1').value = '';
                    document.getElementById('eval-da2').value = '';
                    document.getElementById('eval-da3').value = '';
                    document.getElementById('eval-fat').value = '';
                }
                
                calculateVITMarks();
            });
        }

        const inputs = ['eval-cat1', 'eval-cat2', 'eval-da1', 'eval-da2', 'eval-da3', 'eval-fat'];
        inputs.forEach(id => {
            const input = document.getElementById(id);
            if (input) {
                input.addEventListener('input', calculateVITMarks);
            }
        });

        const syncBtn = document.getElementById('eval-btn-sync');
        if (syncBtn) {
            syncBtn.addEventListener('click', async () => {
                const course = coursesData.find(c => c.id === selectedEvalCourseId);
                if (!course) return;

                const grade = document.getElementById('eval-out-grade').textContent;
                
                const evalMarks = {
                    cat1: parseFloat(document.getElementById('eval-cat1').value) || 0,
                    cat2: parseFloat(document.getElementById('eval-cat2').value) || 0,
                    da1: parseFloat(document.getElementById('eval-da1').value) || 0,
                    da2: parseFloat(document.getElementById('eval-da2').value) || 0,
                    da3: parseFloat(document.getElementById('eval-da3').value) || 0,
                    fat: document.getElementById('eval-fat').value === '' ? undefined : parseFloat(document.getElementById('eval-fat').value)
                };

                try {
                    const res = await fetch(`/api/courses/${course.id}`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ grade: grade, evalMarks: evalMarks })
                    });
                    const data = await res.json();
                    if (data.success) {
                        showNotification('Grade card successfully synced & updated!', 'success');
                        renderTranscriptsView();
                        if (typeof renderGradesView === 'function') renderGradesView();
                        if (typeof renderCourseStats === 'function') renderCourseStats();
                    } else {
                        showNotification('Failed to sync grade card.', 'error');
                    }
                } catch (e) {
                    console.error('Sync error:', e);
                    showNotification('Connection error during sync.', 'error');
                }
            });
        }

        const printBtn = document.getElementById('transcript-export-pdf-btn');
        if (printBtn) {
            printBtn.addEventListener('click', () => {
                window.print();
            });
        }
    }

    // ========================================================
    // LIBRARY / E-BOOKS LOGIC
    // ========================================================
    let libraryListenersBound = false;

    const libraryTextbooks = [
        {
            code: 'BEEE308L',
            courseName: 'Communication Systems',
            title: 'Communication Systems',
            author: 'Simon Haykin',
            edition: '5th Edition',
            subject: 'Communication Engineering',
            coverUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=120&auto=format&fit=crop&q=60',
            directUrl: 'https://archive.org/download/simon-haykin-communication-systems-5th-edition/Simon%20Haykin-Communication%20Systems-5th-Edition.pdf',
            desc: 'The definitive textbook for analog and digital communication principles, modulation, and signal analysis.'
        },
        {
            code: 'BEEE308L',
            courseName: 'Communication Systems',
            title: 'Modern Digital and Analog Communication Systems',
            author: 'B.P. Lathi & Zhi Ding',
            edition: '4th Edition',
            subject: 'Communication Engineering',
            coverUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=120&auto=format&fit=crop&q=60',
            directUrl: 'https://archive.org/download/modern-digital-and-analog-communication-systems-lathi/Modern%20Digital%20and%20Analog%20Communication%20Systems%20Lathi.pdf',
            desc: 'A comprehensive, modern introduction to communications engineering with clear math expositions.'
        },
        {
            code: 'BMAT102L',
            courseName: 'Differential Equations and Transforms',
            title: 'Advanced Engineering Mathematics',
            author: 'Erwin Kreyszig',
            edition: '10th Edition',
            subject: 'Mathematics',
            coverUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=120&auto=format&fit=crop&q=60',
            directUrl: 'https://archive.org/download/erwin-kreyszig-advanced-engineering-mathematics-10th-edition-wiley-2011/Erwin%20Kreyszig%20-%20Advanced%20Engineering%20Mathematics%20-%2010th%20Edition%20-%20Wiley%20%282011%29.pdf',
            desc: 'Fundamental mathematics textbook covering ordinary differential equations, Laplace transforms, and Fourier series.'
        },
        {
            code: 'BMAT102L',
            courseName: 'Differential Equations and Transforms',
            title: 'Higher Engineering Mathematics',
            author: 'B.S. Grewal',
            edition: '44th Edition',
            subject: 'Mathematics',
            coverUrl: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=120&auto=format&fit=crop&q=60',
            directUrl: 'https://archive.org/download/higher-engineering-mathematics-b.-s.-grewal/Higher%20Engineering%20Mathematics%20-%20B.%20S.%20Grewal.pdf',
            desc: 'Extensively used reference textbook for engineering mathematics, transforms, numerical techniques, and differential modeling.'
        },
        {
            code: 'GENERIC',
            courseName: 'Computer Science & Engineering',
            title: 'Introduction to Algorithms',
            author: 'Thomas H. Cormen, Charles E. Leiserson',
            edition: '3rd Edition',
            subject: 'Computer Science',
            coverUrl: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=120&auto=format&fit=crop&q=60',
            directUrl: 'https://archive.org/download/introduction-to-algorithms-3rd-edition-cormen/Introduction%20to%20Algorithms%203rd%20Edition%20Cormen.pdf',
            desc: 'An essential guide and comprehensive reference for algorithm design and data structures analysis.'
        },
        {
            code: 'GENERIC',
            courseName: 'Database Management Systems',
            title: 'Database System Concepts',
            author: 'Abraham Silberschatz, Henry F. Korth',
            edition: '6th Edition',
            subject: 'Computer Science',
            coverUrl: 'https://images.unsplash.com/photo-1544716278-3b5b58b53e8f?w=120&auto=format&fit=crop&q=60',
            directUrl: 'https://archive.org/download/database-system-concepts-6th-edition/Database%20System%20Concepts%206th%20Edition.pdf',
            desc: 'Clear coverage of database query design, relational normalization schemas, transactions, and indexing.'
        }
    ];

    async function renderLibraryView() {
        await fetchSemesters();
        await autoSeedSemester();

        const currentSem = semestersData.find(s => s.isCurrent) || semestersData[0];
        if (currentSem) {
            activeSemesterId = currentSem.id;
        }

        await fetchCourses(activeSemesterId);

        // Render Recommendations
        renderLibraryRecommendations();

        if (!libraryListenersBound) {
            initLibraryListeners();
            libraryListenersBound = true;
        }

        if (window.lucide) lucide.createIcons();
    }

    function renderLibraryRecommendations() {
        const container = document.getElementById('library-recommendations');
        if (!container) return;

        if (coursesData.length === 0) {
            container.innerHTML = `<div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; text-align: center; color: #64748b;">No registered courses found. Add courses to get tailored book recommendations.</div>`;
            return;
        }

        // Get textbooks matching active course codes
        const activeCodes = coursesData.map(c => (c.courseCode || '').trim().toUpperCase());
        const recommended = libraryTextbooks.filter(tb => activeCodes.includes(tb.code));

        const generics = libraryTextbooks.filter(tb => tb.code === 'GENERIC');
        const list = [...recommended, ...generics];

        container.innerHTML = list.map(tb => {
            const queryName = `${tb.title} ${tb.author}`;
            const libgenUrl = `https://libgen.li/index.php?req=${encodeURIComponent(queryName)}`;
            const archiveUrl = `https://archive.org/search.php?query=${encodeURIComponent(queryName)}`;

            return `
                <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 16px; display: flex; gap: 16px; align-items: flex-start; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);">
                    <img src="${tb.coverUrl}" alt="${tb.title} Cover" style="width: 80px; height: 110px; object-fit: cover; border-radius: 8px; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);" />
                    <div style="flex: 1; display: flex; flex-direction: column; gap: 4px;">
                        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;">
                            <span style="font-size: 0.72rem; font-weight: 700; color: #8b5cf6; text-transform: uppercase; background: #f5f3ff; padding: 2px 6px; border-radius: 4px;">${tb.code === 'GENERIC' ? tb.subject : tb.code}</span>
                            <span style="font-size: 0.72rem; color: #64748b; font-weight: 500;">${tb.edition}</span>
                        </div>
                        <h4 style="font-size: 0.95rem; font-weight: 700; color: #0f172a; margin: 2px 0 0 0; line-height: 1.3;">${tb.title}</h4>
                        <span style="font-size: 0.8rem; color: #475569; font-weight: 600;">By ${tb.author}</span>
                        <p style="font-size: 0.78rem; color: #64748b; margin: 4px 0 8px 0; line-height: 1.4;">${tb.desc}</p>
                        
                        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                            <a href="${tb.directUrl}" target="_blank" style="display: inline-flex; align-items: center; gap: 4px; font-size: 0.78rem; font-weight: 600; color: #ffffff; background: #16a34a; border-radius: 6px; padding: 6px 12px; text-decoration: none; transition: background 0.2s;">
                                <i data-lucide="download" style="width: 12px; height: 12px;"></i> Direct PDF
                            </a>
                            <a href="${libgenUrl}" target="_blank" style="display: inline-flex; align-items: center; gap: 4px; font-size: 0.78rem; font-weight: 600; color: #475569; background: #f1f5f9; border-radius: 6px; padding: 6px 12px; text-decoration: none; border: 1px solid #cbd5e1;">
                                <i data-lucide="external-link" style="width: 12px; height: 12px;"></i> Libgen Source
                            </a>
                            <a href="${archiveUrl}" target="_blank" style="display: inline-flex; align-items: center; gap: 4px; font-size: 0.78rem; font-weight: 600; color: #475569; background: #f1f5f9; border-radius: 6px; padding: 6px 12px; text-decoration: none; border: 1px solid #cbd5e1;">
                                <i data-lucide="external-link" style="width: 12px; height: 12px;"></i> Internet Archive
                            </a>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        if (window.lucide) lucide.createIcons();
    }

    function initLibraryListeners() {
        const searchBtn = document.getElementById('library-search-btn');
        const titleInput = document.getElementById('library-search-title');
        const subjectInput = document.getElementById('library-search-subject');
        const resultsContainer = document.getElementById('library-search-results');

        if (!searchBtn) return;

        searchBtn.addEventListener('click', () => {
            const titleQuery = (titleInput.value || '').trim();
            const subjectQuery = (subjectInput.value || '').trim();

            if (!titleQuery && !subjectQuery) {
                showNotification('Please enter a book title or subject query.', 'warning');
                return;
            }

            // Show loading state
            resultsContainer.innerHTML = `
                <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 40px; text-align: center; color: #64748b;">
                    <div style="width: 32px; height: 32px; border-radius: 50%; border: 3px solid #f3e8ff; border-top-color: #8b5cf6; animation: spin 1s linear infinite; margin-bottom: 12px; margin-inline: auto;"></div>
                    <style>@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }</style>
                    <p style="font-size: 0.9rem; font-weight: 500;">Searching digital registries...</p>
                </div>
            `;

            setTimeout(() => {
                let matches = libraryTextbooks.filter(tb => {
                    let matchesTitle = true;
                    let matchesSubject = true;
                    
                    if (titleQuery) {
                        matchesTitle = tb.title.toLowerCase().includes(titleQuery.toLowerCase()) || 
                                       tb.author.toLowerCase().includes(titleQuery.toLowerCase()) ||
                                       (tb.code && tb.code.toLowerCase().includes(titleQuery.toLowerCase()));
                    }
                    if (subjectQuery) {
                        matchesSubject = tb.subject.toLowerCase().includes(subjectQuery.toLowerCase()) || 
                                         (tb.courseName && tb.courseName.toLowerCase().includes(subjectQuery.toLowerCase()));
                    }
                    
                    return matchesTitle && matchesSubject;
                });

                const queryText = [titleQuery, subjectQuery].filter(Boolean).join(' ');
                const libgenSearchUrl = `https://libgen.li/index.php?req=${encodeURIComponent(queryText)}`;
                const archiveSearchUrl = `https://archive.org/search.php?query=${encodeURIComponent(queryText)}`;
                const googleBooksUrl = `https://books.google.com/books?q=${encodeURIComponent(queryText)}`;

                let resultsHtml = '';

                if (matches.length > 0) {
                    resultsHtml += matches.map(tb => {
                        const queryName = `${tb.title} ${tb.author}`;
                        const libgenUrl = `https://libgen.li/index.php?req=${encodeURIComponent(queryName)}`;
                        const archiveUrl = `https://archive.org/search.php?query=${encodeURIComponent(queryName)}`;

                        return `
                            <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 16px; display: flex; gap: 16px; align-items: flex-start; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);">
                                <img src="${tb.coverUrl}" alt="${tb.title} Cover" style="width: 70px; height: 95px; object-fit: cover; border-radius: 8px; border: 1px solid #e2e8f0;" />
                                <div style="flex: 1; display: flex; flex-direction: column; gap: 2px;">
                                    <div style="display: flex; justify-content: space-between; align-items: center;">
                                        <span style="font-size: 0.72rem; font-weight: 700; color: #3b82f6; text-transform: uppercase; background: #eff6ff; padding: 2px 6px; border-radius: 4px;">${tb.subject}</span>
                                        <span style="font-size: 0.72rem; color: #64748b;">Verified PDF</span>
                                    </div>
                                    <h4 style="font-size: 0.9rem; font-weight: 700; color: #0f172a; margin: 2px 0 0 0;">${tb.title}</h4>
                                    <span style="font-size: 0.78rem; color: #475569; font-weight: 600;">By ${tb.author}</span>
                                    
                                    <div style="display: flex; gap: 8px; margin-top: 8px;">
                                        <a href="${tb.directUrl}" target="_blank" style="display: inline-flex; align-items: center; gap: 4px; font-size: 0.75rem; font-weight: 600; color: #ffffff; background: #16a34a; border-radius: 6px; padding: 5px 10px; text-decoration: none;">
                                            <i data-lucide="download" style="width: 12px; height: 12px;"></i> Download PDF
                                        </a>
                                        <a href="${libgenUrl}" target="_blank" style="display: inline-flex; align-items: center; gap: 4px; font-size: 0.75rem; font-weight: 600; color: #475569; background: #f1f5f9; border-radius: 6px; padding: 5px 10px; text-decoration: none; border: 1px solid #cbd5e1;">
                                            <i data-lucide="external-link" style="width: 12px; height: 12px;"></i> Libgen
                                        </a>
                                    </div>
                                </div>
                            </div>
                        `;
                    }).join('');
                }

                resultsHtml += `
                    <div style="background: linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%); border: 1px solid #bfdbfe; border-radius: 16px; padding: 18px; display: flex; flex-direction: column; gap: 10px;">
                        <h4 style="font-size: 0.9rem; font-weight: 700; color: #1e3a8a; margin: 0; display: flex; align-items: center; gap: 6px;">
                            <i data-lucide="globe" style="width: 16px; height: 16px; color: #2563eb;"></i>
                            External Download Directories (Libgen & Archive)
                        </h4>
                        <p style="font-size: 0.8rem; color: #1e40af; line-height: 1.4; margin: 0;">
                            Could not find the exact PDF locally? Search our synced global student library registries using the query: <strong>"${queryText}"</strong>.
                        </p>
                        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                            <a href="${libgenSearchUrl}" target="_blank" style="display: inline-flex; align-items: center; gap: 6px; font-size: 0.8rem; font-weight: 600; color: #ffffff; background: #3b82f6; border-radius: 8px; padding: 8px 14px; text-decoration: none; box-shadow: 0 4px 6px rgba(59,130,246,0.15);">
                                <i data-lucide="search" style="width: 14px; height: 14px;"></i> Search Libgen Directory
                            </a>
                            <a href="${archiveSearchUrl}" target="_blank" style="display: inline-flex; align-items: center; gap: 6px; font-size: 0.8rem; font-weight: 600; color: #475569; background: #ffffff; border-radius: 8px; padding: 8px 14px; text-decoration: none; border: 1px solid #cbd5e1;">
                                <i data-lucide="library" style="width: 14px; height: 14px;"></i> Internet Archive Search
                            </a>
                            <a href="${googleBooksUrl}" target="_blank" style="display: inline-flex; align-items: center; gap: 6px; font-size: 0.8rem; font-weight: 600; color: #475569; background: #ffffff; border-radius: 8px; padding: 8px 14px; text-decoration: none; border: 1px solid #cbd5e1;">
                                <i data-lucide="book-open" style="width: 14px; height: 14px;"></i> Google Books
                            </a>
                        </div>
                    </div>
                `;

                resultsContainer.innerHTML = resultsHtml;
                if (window.lucide) lucide.createIcons();
            }, 600);
        });

        [titleInput, subjectInput].forEach(input => {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') searchBtn.click();
            });
        });
    }

    // ========================================================
    // PEER NOTES & MATERIALS VIEW LOGIC
    // ========================================================
    let notesListenersBound = false;
    let loadedNotesResources = [];
    let selectedFileBase64 = null;
    let selectedFileName = '';
    let selectedFileType = '';

    async function renderNotesView() {
        const titleQuery = (document.getElementById('notes-search-title')?.value || '').trim();
        const subjectQuery = (document.getElementById('notes-search-subject')?.value || '').trim();
        const typeQuery = document.getElementById('notes-filter-type')?.value || '';

        const container = document.getElementById('notes-feed-container');
        if (!container) return;

        // Show loading state
        container.innerHTML = `
            <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 40px; text-align: center; color: #64748b;">
                <div style="width: 32px; height: 32px; border-radius: 50%; border: 3px solid #f3e8ff; border-top-color: #8b5cf6; animation: spin 1s linear infinite; margin-bottom: 12px; margin-inline: auto;"></div>
                <p style="font-size: 0.9rem; font-weight: 500;">Loading shared materials...</p>
            </div>
        `;

        try {
            let url = '/api/shared-resources';
            const params = [];
            if (titleQuery) params.push(`keyword=${encodeURIComponent(titleQuery)}`);
            if (subjectQuery) params.push(`subject=${encodeURIComponent(subjectQuery)}`);
            if (params.length > 0) url += `?${params.join('&')}`;

            const response = await fetch(url);
            const data = await response.json();

            if (data.success) {
                let list = data.resources || [];
                // Apply type filtering client-side for extra validation
                if (typeQuery) {
                    list = list.filter(res => res.resourceType === typeQuery);
                }

                loadedNotesResources = list;

                if (list.length === 0) {
                    container.innerHTML = `
                        <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 40px; text-align: center; color: #64748b;">
                            <i data-lucide="sticky-note" style="width: 48px; height: 48px; stroke-width: 1.5px; color: #cbd5e1; margin-bottom: 12px; margin-inline: auto;"></i>
                            <p style="font-size: 0.95rem; font-weight: 500;">No shared materials found matching filter.</p>
                            <p style="font-size: 0.85rem; color: #94a3b8; margin-top: 4px;">Be the first to share study guides, links, or notes!</p>
                        </div>
                    `;
                } else {
                    container.innerHTML = list.map(res => {
                        let typeIcon = 'sticky-note';
                        let typeColor = '#8b5cf6';
                        if (res.resourceType === 'file') {
                            typeIcon = 'file-text';
                            typeColor = '#10b981';
                        } else if (res.resourceType === 'link') {
                            typeIcon = 'external-link';
                            typeColor = '#3b82f6';
                        }

                        return `
                            <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 20px; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); transition: transform 0.2s;">
                                <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                                    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                                        <span style="font-size: 0.72rem; font-weight: 700; color: ${typeColor}; text-transform: uppercase; background: ${typeColor}15; padding: 4px 8px; border-radius: 6px; display: inline-flex; align-items: center; gap: 4px;">
                                            <i data-lucide="${typeIcon}" style="width: 12px; height: 12px;"></i>
                                            ${res.resourceType}
                                        </span>
                                        <span style="font-size: 0.72rem; font-weight: 700; color: #4338ca; text-transform: uppercase; background: #e0e7ff; padding: 4px 8px; border-radius: 6px;">
                                            ${res.subject}
                                        </span>
                                    </div>
                                    <button class="notes-upvote-card-btn" data-id="${res.id}" style="display: flex; align-items: center; gap: 6px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 20px; padding: 4px 10px; font-size: 0.8rem; font-weight: 600; cursor: pointer; color: #475569; transition: background-color 0.2s;">
                                        <i data-lucide="thumbs-up" style="width: 14px; height: 14px; color: #10b981;"></i>
                                        <span>${res.upvotes}</span>
                                    </button>
                                </div>
                                <div>
                                    <h4 style="font-size: 1rem; font-weight: 700; color: #0f172a; margin: 0;">${res.title}</h4>
                                    <p style="font-size: 0.85rem; color: #64748b; margin: 4px 0 0 0; line-height: 1.4;">${res.description || 'No description provided.'}</p>
                                </div>
                                <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #f1f5f9; padding-top: 12px; margin-top: 4px;">
                                    <span style="font-size: 0.75rem; color: #94a3b8;">Shared by <strong>${res.sharedBy}</strong></span>
                                    <button class="notes-view-detail-btn" data-id="${res.id}" style="font-size: 0.8rem; font-weight: 600; color: #ffffff; background: #3b82f6; border: none; border-radius: 8px; padding: 6px 12px; cursor: pointer; display: flex; align-items: center; gap: 4px;">
                                        View Resource <i data-lucide="chevron-right" style="width: 14px; height: 14px;"></i>
                                    </button>
                                </div>
                            </div>
                        `;
                    }).join('');
                }
            } else {
                container.innerHTML = `<div style="color: #ef4444; text-align: center; padding: 20px;">Failed to load resources: ${data.message}</div>`;
            }
        } catch (e) {
            console.error('Error fetching shared resources:', e);
            container.innerHTML = `<div style="color: #ef4444; text-align: center; padding: 20px;">Error connecting to sharing service.</div>`;
        }

        if (window.lucide) lucide.createIcons();

        // Bind interactive events for card buttons
        bindCardActions();

        if (!notesListenersBound) {
            initNotesListeners();
            notesListenersBound = true;
        }
    }

    function bindCardActions() {
        // Upvote click
        document.querySelectorAll('.notes-upvote-card-btn').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                e.stopPropagation();
                const resId = btn.getAttribute('data-id');
                try {
                    const response = await fetch(`/api/shared-resources/${resId}/upvote`, { method: 'POST' });
                    const result = await response.json();
                    if (result.success) {
                        showNotification('Resource upvoted!', 'success');
                        renderNotesView();
                    } else {
                        showNotification(result.message || 'Failed to upvote.', 'error');
                    }
                } catch (err) {
                    console.error('Error upvoting:', err);
                }
            });
        });

        // Detail View click
        document.querySelectorAll('.notes-view-detail-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const resId = btn.getAttribute('data-id');
                const resource = loadedNotesResources.find(r => r.id === resId);
                if (resource) {
                    openResourceDetailModal(resource);
                }
            });
        });
    }

    function openResourceDetailModal(res) {
        const overlay = document.getElementById('resource-detail-modal-overlay');
        if (!overlay) return;

        document.getElementById('modal-resource-subject').textContent = res.subject;
        document.getElementById('modal-resource-title').textContent = res.title;
        document.getElementById('modal-resource-author').textContent = res.sharedBy;
        document.getElementById('modal-resource-date').textContent = new Date(res.createdAt).toLocaleDateString();
        document.getElementById('modal-resource-description').textContent = res.description || 'No description provided.';
        document.getElementById('modal-resource-upvotes-count').textContent = res.upvotes;

        const emailBtn = document.getElementById('modal-resource-email-btn');
        if (res.sharedByEmail) {
            emailBtn.href = `mailto:${res.sharedByEmail}`;
            emailBtn.style.display = 'flex';
        } else {
            emailBtn.style.display = 'none';
        }

        // Upvote button handler inside modal
        const upvoteBtn = document.getElementById('modal-resource-upvote-btn');
        upvoteBtn.onclick = async () => {
            try {
                const response = await fetch(`/api/shared-resources/${res.id}/upvote`, { method: 'POST' });
                const result = await response.json();
                if (result.success) {
                    showNotification('Resource upvoted!', 'success');
                    res.upvotes = result.upvotes;
                    document.getElementById('modal-resource-upvotes-count').textContent = result.upvotes;
                    renderNotesView();
                }
            } catch (err) {
                console.error(err);
            }
        };

        const bodyContainer = document.getElementById('modal-resource-body');
        const downloadBtn = document.getElementById('modal-resource-download-btn');

        // Render appropriate body based on resourceType
        if (res.resourceType === 'text') {
            bodyContainer.innerHTML = `<pre style="margin: 0; font-family: monospace; white-space: pre-wrap; font-size: 0.9rem; color: #f8fafc;">${escapeHtml(res.content)}</pre>`;
            downloadBtn.onclick = () => {
                downloadTextFile(res.title + '.txt', res.content);
            };
            downloadBtn.style.display = 'flex';
        } else if (res.resourceType === 'link') {
            bodyContainer.innerHTML = `
                <div style="text-align: center; padding: 30px; display: flex; flex-direction: column; align-items: center; justify-content: center;">
                    <i data-lucide="external-link" style="width: 48px; height: 48px; color: #3b82f6; margin-bottom: 12px;"></i>
                    <p style="font-size: 1rem; color: #cbd5e1; margin-bottom: 16px;">This resource is hosted externally at:</p>
                    <a href="${res.content}" target="_blank" style="color: #60a5fa; font-weight: 600; font-size: 1.1rem; word-break: break-all; text-decoration: underline;">${res.content}</a>
                </div>
            `;
            downloadBtn.onclick = () => {
                window.open(res.content, '_blank');
            };
            downloadBtn.style.display = 'flex';
        } else if (res.resourceType === 'file') {
            try {
                const fileData = JSON.parse(res.content);
                if (fileData.type && fileData.type.startsWith('image/')) {
                    bodyContainer.innerHTML = `
                        <div style="display: flex; flex-direction: column; align-items: center; gap: 12px;">
                            <img src="${fileData.data}" alt="${fileData.name}" style="max-width: 100%; max-height: 400px; border-radius: 8px; border: 1px solid #cbd5e1;" />
                            <span style="font-size: 0.8rem; color: #94a3b8;">${fileData.name} (${fileData.type})</span>
                        </div>
                    `;
                } else {
                    bodyContainer.innerHTML = `
                        <div style="text-align: center; padding: 30px; display: flex; flex-direction: column; align-items: center; justify-content: center;">
                            <i data-lucide="file-text" style="width: 48px; height: 48px; color: #10b981; margin-bottom: 12px;"></i>
                            <h4 style="font-size: 1.1rem; font-weight: 600; color: #ffffff; margin: 0 0 4px 0;">${fileData.name}</h4>
                            <p style="font-size: 0.85rem; color: #94a3b8; margin: 0 0 16px 0;">Document File (${fileData.type || 'Unknown Type'})</p>
                        </div>
                    `;
                }

                downloadBtn.onclick = () => {
                    downloadBase64File(fileData.name, fileData.data);
                };
                downloadBtn.style.display = 'flex';
            } catch (err) {
                bodyContainer.innerHTML = `<div style="color: #ef4444; padding: 20px; text-align: center;">Error parsing shared file payload.</div>`;
                downloadBtn.style.display = 'none';
            }
        }

        if (window.lucide) lucide.createIcons();

        overlay.classList.remove('hidden-view');
    }

    function escapeHtml(str) {
        return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
    }

    function downloadTextFile(filename, text) {
        const element = document.createElement('a');
        element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
        element.setAttribute('download', filename);
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    }

    function downloadBase64File(filename, dataUrl) {
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = filename;
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    function initNotesListeners() {
        const shareTypeSelect = document.getElementById('share-type');
        const textGroup = document.getElementById('share-content-text-group');
        const linkGroup = document.getElementById('share-content-link-group');
        const fileGroup = document.getElementById('share-content-file-group');

        // Toggle form input fields based on selected resource type
        shareTypeSelect?.addEventListener('change', (e) => {
            const val = e.target.value;
            if (val === 'text') {
                textGroup.style.display = 'flex';
                linkGroup.style.display = 'none';
                fileGroup.style.display = 'none';
            } else if (val === 'link') {
                textGroup.style.display = 'none';
                linkGroup.style.display = 'flex';
                fileGroup.style.display = 'none';
            } else if (val === 'file') {
                textGroup.style.display = 'none';
                linkGroup.style.display = 'none';
                fileGroup.style.display = 'flex';
            }
        });

        // File dropzone logic
        const dropzone = document.getElementById('notes-file-dropzone');
        const fileInput = document.getElementById('share-content-file');
        const selectedBadge = document.getElementById('notes-selected-file-badge');
        const selectedNameEl = document.getElementById('notes-selected-file-name');
        const clearFileBtn = document.getElementById('notes-clear-file');

        dropzone?.addEventListener('click', () => {
            fileInput?.click();
        });

        dropzone?.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropzone.style.borderColor = '#3b82f6';
            dropzone.style.background = '#eff6ff';
        });

        const resetDropzoneStyles = () => {
            if (dropzone) {
                dropzone.style.borderColor = '#cbd5e1';
                dropzone.style.background = '#f8fafc';
            }
        };

        dropzone?.addEventListener('dragleave', resetDropzoneStyles);
        dropzone?.addEventListener('drop', (e) => {
            e.preventDefault();
            resetDropzoneStyles();
            if (e.dataTransfer?.files?.length) {
                handleFileSelect(e.dataTransfer.files[0]);
            }
        });

        fileInput?.addEventListener('change', (e) => {
            if (e.target.files?.length) {
                handleFileSelect(e.target.files[0]);
            }
        });

        clearFileBtn?.addEventListener('click', (e) => {
            e.stopPropagation();
            selectedFileBase64 = null;
            selectedFileName = '';
            selectedFileType = '';
            if (fileInput) fileInput.value = '';
            if (selectedBadge) selectedBadge.style.display = 'none';
        });

        function handleFileSelect(file) {
            if (file.size > 2 * 1024 * 1024) {
                showNotification('File exceeds 2MB limit.', 'error');
                return;
            }
            const reader = new FileReader();
            reader.onload = (evt) => {
                selectedFileBase64 = evt.target.result;
                selectedFileName = file.name;
                selectedFileType = file.type;
                if (selectedNameEl) selectedNameEl.textContent = `${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
                if (selectedBadge) selectedBadge.style.display = 'flex';
            };
            reader.readAsDataURL(file);
        }

        // Search trigger
        const searchBtn = document.getElementById('notes-search-btn');
        searchBtn?.addEventListener('click', () => {
            renderNotesView();
        });

        const titleInput = document.getElementById('notes-search-title');
        const subjectInput = document.getElementById('notes-search-subject');
        const typeInput = document.getElementById('notes-filter-type');

        [titleInput, subjectInput].forEach(inp => {
            inp?.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') renderNotesView();
            });
        });
        typeInput?.addEventListener('change', () => {
            renderNotesView();
        });

        // Modal Close handlers
        const modalCloseBtn = document.getElementById('resource-detail-modal-close');
        const overlay = document.getElementById('resource-detail-modal-overlay');

        modalCloseBtn?.addEventListener('click', () => {
            overlay.classList.add('hidden-view');
        });

        overlay?.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.add('hidden-view');
            }
        });

        // Form Submit
        const form = document.getElementById('share-resource-form');
        form?.addEventListener('submit', async (e) => {
            e.preventDefault();

            const title = document.getElementById('share-title').value.trim();
            const subject = document.getElementById('share-subject').value.trim().toUpperCase();
            const resourceType = shareTypeSelect.value;
            const description = document.getElementById('share-description').value.trim();
            const sharedBy = document.getElementById('share-by').value.trim() || 'Anonymous';
            const sharedByEmail = document.getElementById('share-by-email').value.trim();

            let content = '';
            if (resourceType === 'text') {
                content = document.getElementById('share-content-text').value.trim();
                if (!content) {
                    showNotification('Please enter note content.', 'error');
                    return;
                }
            } else if (resourceType === 'link') {
                content = document.getElementById('share-content-link').value.trim();
                if (!content) {
                    showNotification('Please enter link URL.', 'error');
                    return;
                }
            } else if (resourceType === 'file') {
                if (!selectedFileBase64) {
                    showNotification('Please upload a file.', 'error');
                    return;
                }
                content = JSON.stringify({
                    name: selectedFileName,
                    type: selectedFileType,
                    data: selectedFileBase64
                });
            }

            try {
                const response = await fetch('/api/shared-resources', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        title,
                        description,
                        subject,
                        sharedBy,
                        sharedByEmail,
                        resourceType,
                        content
                    })
                });

                const result = await response.json();
                if (result.success) {
                    showNotification('Resource shared successfully!', 'success');
                    form.reset();
                    // Reset selected file variables
                    selectedFileBase64 = null;
                    selectedFileName = '';
                    selectedFileType = '';
                    if (selectedBadge) selectedBadge.style.display = 'none';
                    if (textGroup) textGroup.style.display = 'flex';
                    if (linkGroup) linkGroup.style.display = 'none';
                    if (fileGroup) fileGroup.style.display = 'none';

                    renderNotesView();
                } else {
                    showNotification(result.message || 'Failed to share resource.', 'error');
                }
            } catch (err) {
                console.error(err);
                showNotification('Error connecting to backend.', 'error');
            }
        });
    }

    // ========================================================
    // EXAMS / SCHEDULE VIEW LOGIC
    // ========================================================
    let examsCountdownInterval = null;

    async function renderExamsView() {
        if (examsCountdownInterval) clearInterval(examsCountdownInterval);
        await fetchEvents();

        // Fetch courses for the active semester to populate the subjectSuggestions datalist
        if (activeSemesterId) {
            await fetchCourses(activeSemesterId);
            const datalist = document.getElementById('exam-subject-suggestions');
            if (datalist) {
                datalist.innerHTML = '';
                coursesData.forEach(course => {
                    const option = document.createElement('option');
                    option.value = `${course.courseName} (${course.courseCode})`;
                    option.setAttribute('data-slot', course.slots || '');
                    datalist.appendChild(option);
                });
            }
        }

        const academicExams = [
            { name: "Continuous Assessment Test - I", date: "2026-08-08" },
            { name: "Continuous Assessment Test - II", date: "2026-09-25" },
            { name: "Final Assessment Test (FAT) for Laboratory Courses", date: "2026-10-26" },
            { name: "Final Assessment Test (FAT) for Theory Courses", date: "2026-11-12" }
        ];

        const customExams = eventsList.filter(e => 
            (e.category === 'Exams' || (e.text && e.text.toLowerCase().includes('exam'))) && 
            !e.completed
        ).map(e => ({
            name: e.text,
            date: e.date,
            isCustom: true,
            id: e.id,
            subject: e.subject || '',
            slot: e.slot || '',
            previousMarks: e.previousMarks || '',
            remarks: e.remarks || ''
        }));

        const allExams = [
            ...academicExams.map(ae => ({ ...ae, isCustom: false, slot: '' })),
            ...customExams
        ];

        const today = new Date();
        today.setHours(0,0,0,0);

        const futureExams = allExams.filter(e => {
            const d = new Date(e.date);
            d.setHours(0,0,0,0);
            return d >= today;
        }).sort((a, b) => new Date(a.date) - new Date(b.date));

        const nextExam = futureExams[0];

        const titleEl = document.getElementById('next-exam-title');
        const dateStrEl = document.getElementById('next-exam-date-str');
        const daysEl = document.getElementById('countdown-days');
        const hoursEl = document.getElementById('countdown-hours');

        if (nextExam) {
            if (titleEl) titleEl.textContent = nextExam.name;
            if (dateStrEl) {
                const formatted = new Date(nextExam.date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                });
                dateStrEl.textContent = `Commences on ${formatted}`;
            }

            const startCountdown = () => {
                const examTime = new Date(nextExam.date).getTime();
                const now = new Date().getTime();
                const diff = examTime - now;

                if (diff <= 0) {
                    if (daysEl) daysEl.textContent = '0';
                    if (hoursEl) hoursEl.textContent = '0';
                    return;
                }

                const days = Math.floor(diff / (1000 * 60 * 60 * 24));
                const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

                if (daysEl) daysEl.textContent = days;
                if (hoursEl) hoursEl.textContent = hours;
            };

            startCountdown();
            examsCountdownInterval = setInterval(startCountdown, 60000);
        } else {
            if (titleEl) titleEl.textContent = "No Upcoming Exams";
            if (dateStrEl) dateStrEl.textContent = "All scheduled exams are completed.";
            if (daysEl) daysEl.textContent = "--";
            if (hoursEl) hoursEl.textContent = "--";
        }

        const timelineContainer = document.getElementById('exams-timeline-container');
        if (timelineContainer) {
            timelineContainer.innerHTML = '';
            
            const timelineEvents = ACADEMIC_CALENDAR_EVENTS.filter(e => 
                e.text.toLowerCase().includes('assessment') || 
                e.text.toLowerCase().includes('fat') || 
                e.text.toLowerCase().includes('test') || 
                e.text.toLowerCase().includes('exam')
            );

            timelineEvents.forEach(e => {
                const eventDate = new Date(e.date);
                eventDate.setHours(0,0,0,0);
                
                let statusClass = 'upcoming';
                if (eventDate < today) statusClass = 'completed';
                else if (eventDate - today <= 7 * 24 * 60 * 60 * 1000) statusClass = 'critical';

                const formattedDate = new Date(e.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                });

                const item = document.createElement('div');
                item.className = 'timeline-item academic-timeline-clickable';
                item.style.paddingLeft = '20px';
                item.style.cursor = 'pointer';
                item.innerHTML = `
                    <span class="timeline-dot ${statusClass}"></span>
                    <div style="font-size: 0.95rem; font-weight: 600; color: #1e293b; transition: color 0.2s;">${escapeHTML(e.text)}</div>
                    <div style="font-size: 0.8rem; color: #64748b; margin-top: 2px;">${formattedDate}</div>
                `;
                
                // Add click listener to pre-populate custom exam scheduler modal
                item.addEventListener('click', () => {
                    const modalOverlay = document.getElementById('exams-modal-overlay');
                    if (modalOverlay) {
                        modalOverlay.classList.remove('hidden-view');
                        const titleField = document.getElementById('exam-field-title');
                        const dateField = document.getElementById('exam-field-date');
                        if (titleField) titleField.value = e.text;
                        if (dateField) dateField.value = e.date;
                    }
                });
                
                timelineContainer.appendChild(item);
            });
        }

        const customContainer = document.getElementById('custom-exams-container');
        if (customContainer) {
            customContainer.innerHTML = '';
            
            if (customExams.length === 0) {
                customContainer.innerHTML = `
                    <div style="text-align: center; padding: 30px; color: #94a3b8; font-style: italic; font-size: 0.85rem;">
                        No custom scheduled exams. Click "Schedule Exam" to add one.
                    </div>
                `;
            } else {
                customExams.forEach(e => {
                    const eventDate = new Date(e.date);
                    const formattedDate = eventDate.toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                    });

                    const item = document.createElement('div');
                    item.className = 'courses-schedule-item';
                    item.style.background = '#f8fafc';
                    item.style.border = '1px solid #e2e8f0';
                    item.style.padding = '12px 16px';
                    item.style.borderRadius = '12px';
                    item.style.display = 'flex';
                    item.style.justifyContent = 'space-between';
                    item.style.alignItems = 'center';
                    item.innerHTML = `
                        <div style="flex: 1; min-width: 0;">
                            <div style="font-size: 0.95rem; font-weight: 700; color: #0f172a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${escapeHTML(e.name)}</div>
                            <div style="font-size: 0.75rem; color: #64748b; margin-top: 6px; display: flex; flex-direction: column; gap: 4px;">
                                <div style="display: flex; align-items: center; gap: 6px;">
                                    <i data-lucide="calendar" style="width: 12px; height: 12px; color: #6366f1; flex-shrink: 0;"></i>
                                    <span>${formattedDate}</span>
                                </div>
                                ${e.subject ? `
                                <div style="display: flex; align-items: center; gap: 6px; font-weight: 500; color: #475569;">
                                    <i data-lucide="book-open" style="width: 12px; height: 12px; color: #10b981; flex-shrink: 0;"></i>
                                    <span>Subject: ${escapeHTML(e.subject)}</span>
                                </div>` : ''}
                                ${e.slot ? `
                                <div style="display: flex; align-items: center; gap: 6px; font-weight: 500; color: #8b5cf6;">
                                    <i data-lucide="hash" style="width: 12px; height: 12px; color: #8b5cf6; flex-shrink: 0;"></i>
                                    <span>Slot: ${escapeHTML(e.slot)}</span>
                                </div>` : ''}
                                ${e.previousMarks ? `
                                <div style="display: flex; align-items: center; gap: 6px; font-weight: 500; color: #475569;">
                                    <i data-lucide="award" style="width: 12px; height: 12px; color: #f59e0b; flex-shrink: 0;"></i>
                                    <span>Prev. Marks: ${escapeHTML(e.previousMarks)}</span>
                                </div>` : ''}
                                ${e.remarks ? `
                                <div style="display: flex; align-items: flex-start; gap: 6px; font-style: italic; color: #64748b; margin-top: 2px;">
                                    <i data-lucide="message-square" style="width: 12px; height: 12px; margin-top: 2px; color: #3b82f6; flex-shrink: 0;"></i>
                                    <span style="white-space: pre-wrap; word-break: break-word;">Remarks: ${escapeHTML(e.remarks)}</span>
                                </div>` : ''}
                            </div>
                        </div>
                        <button class="course-card-action-btn delete" data-id="${e.id}" style="position: relative; opacity: 1; top: 0; right: 0; border: none; background: transparent; cursor: pointer; color: #ef4444; margin-left: 12px; flex-shrink: 0; align-self: flex-start; margin-top: 2px;">
                            <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i>
                        </button>
                    `;

                    item.querySelector('.delete').addEventListener('click', async () => {
                        if (confirm('Delete this scheduled exam?')) {
                            try {
                                const res = await fetch(`/api/reminders/${e.id}`, { method: 'DELETE' });
                                const data = await res.json();
                                if (data.success) {
                                    showToast('Scheduled exam deleted.', 'success');
                                    renderExamsView();
                                } else {
                                    showToast(data.message, 'error');
                                }
                            } catch (err) {
                                console.error(err);
                                showToast('Failed to delete scheduled exam.', 'error');
                            }
                        }
                    });

                    customContainer.appendChild(item);
                });
                if (window.lucide) lucide.createIcons();
            }
        }
    }

    function initExamsListeners() {
        const btnSchedule = document.getElementById('btn-schedule-exam');
        const modalOverlay = document.getElementById('exams-modal-overlay');
        const modalClose = document.getElementById('exams-modal-close');
        const modalCancel = document.getElementById('exams-modal-cancel');
        const form = document.getElementById('exams-modal-form');

        if (btnSchedule) btnSchedule.addEventListener('click', () => {
            if (modalOverlay) modalOverlay.classList.remove('hidden-view');
        });

        const hideModal = () => {
            if (modalOverlay) modalOverlay.classList.add('hidden-view');
            if (form) form.reset();
        };

        if (modalClose) modalClose.addEventListener('click', hideModal);
        if (modalCancel) modalCancel.addEventListener('click', hideModal);

        const subjectInput = document.getElementById('exam-field-subject');
        const slotInput = document.getElementById('exam-field-slot');
        if (subjectInput && slotInput) {
            subjectInput.addEventListener('input', () => {
                const val = subjectInput.value;
                const datalist = document.getElementById('exam-subject-suggestions');
                if (datalist) {
                    const options = datalist.options;
                    for (let i = 0; i < options.length; i++) {
                        if (options[i].value === val) {
                            const courseSlot = options[i].getAttribute('data-slot');
                            if (courseSlot) {
                                slotInput.value = courseSlot;
                            }
                            break;
                        }
                    }
                }
            });
        }

        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                const title = document.getElementById('exam-field-title').value;
                const date = document.getElementById('exam-field-date').value;
                const time = document.getElementById('exam-field-time').value;
                const duration = document.getElementById('exam-field-duration').value;
                const subject = document.getElementById('exam-field-subject').value;
                const slot = document.getElementById('exam-field-slot').value;
                const previousMarks = document.getElementById('exam-field-prevmarks').value;
                const remarks = document.getElementById('exam-field-remarks').value;

                try {
                    const res = await fetch('/api/reminders', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            email: currentUserEmail,
                            text: title,
                            date,
                            time,
                            duration,
                            category: 'Exams',
                            allDay: false,
                            subject,
                            slot,
                            previousMarks,
                            remarks
                        })
                    });
                    const data = await res.json();
                    if (data.success) {
                        showToast('Exam scheduled successfully!', 'success');
                        hideModal();
                        renderExamsView();
                    } else {
                        showToast(data.message, 'error');
                    }
                } catch (err) {
                    console.error(err);
                    showToast('Failed to schedule exam.', 'error');
                }
            });
        }
    }

    async function renderAttendanceView() {
        await fetchSemesters();
        await autoSeedSemester();

        const semSelect = document.getElementById('attendance-semester-select');
        if (semSelect) {
            semSelect.innerHTML = '';
            semestersData.forEach(sem => {
                const opt = document.createElement('option');
                opt.value = sem.id;
                opt.textContent = `${sem.name} (${sem.year || ''})`;
                if (sem.isCurrent) opt.selected = true;
                semSelect.appendChild(opt);
            });

            semSelect.onchange = async (e) => {
                await renderAttendanceCards(e.target.value);
            };
        }

        const currentSem = semestersData.find(s => s.isCurrent) || semestersData[0];
        if (currentSem) {
            await renderAttendanceCards(currentSem.id);
        }
    }

    async function renderAttendanceCards(semesterId) {
        const res = await fetch(`/api/courses?email=${encodeURIComponent(currentUserEmail)}&semesterId=${semesterId}`);
        const data = await res.json();
        
        const container = document.getElementById('attendance-courses-list');
        const overallRing = document.getElementById('attendance-overall-ring');
        const overallPctEl = document.getElementById('attendance-overall-pct');
        const overallStatusEl = document.getElementById('attendance-overall-status');
        const totalCreditsEl = document.getElementById('attendance-total-credits-val');

        if (!container) return;
        container.innerHTML = '';

        if (!data.success || !data.courses || data.courses.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; padding: 40px; color: #94a3b8; font-style: italic; font-size: 0.95rem; background:#ffffff; border-radius:16px; border:1px solid #e2e8f0; grid-column: 1/-1;">
                    No courses enrolled in this semester.
                </div>
            `;
            if (overallRing) overallRing.style.strokeDasharray = '0, 100';
            if (overallPctEl) overallPctEl.textContent = '0%';
            if (overallStatusEl) overallStatusEl.textContent = 'No courses registered';
            if (totalCreditsEl) totalCreditsEl.textContent = '0';
            return;
        }

        const courses = data.courses;
        
        let totalCredits = 0;
        let weightedAttendanceSum = 0;
        let validCoursesCount = 0;

        courses.forEach(c => {
            totalCredits += parseInt(c.credits) || 3;
            weightedAttendanceSum += c.attendance || 0;
            validCoursesCount++;
        });

        const avgAttendance = validCoursesCount > 0 ? Math.round(weightedAttendanceSum / validCoursesCount) : 0;
        
        if (overallPctEl) overallPctEl.textContent = `${avgAttendance}%`;
        if (overallRing) {
            overallRing.style.strokeDasharray = `${avgAttendance}, 100`;
            overallRing.style.stroke = avgAttendance >= 75 ? '#10b981' : '#ef4444';
        }
        if (totalCreditsEl) totalCreditsEl.textContent = totalCredits;
        if (overallStatusEl) {
            if (avgAttendance >= 75) {
                overallStatusEl.innerHTML = `🟢 Safe! Your average attendance is <strong style="color:#ffffff;">${avgAttendance}%</strong> (above the 75% required threshold).`;
            } else {
                overallStatusEl.innerHTML = `🔴 Warning! Your average attendance is <strong style="color:#ffffff;">${avgAttendance}%</strong>. You must attend more classes.`;
            }
        }

        courses.forEach(course => {
            const att = course.attendance || 0;
            const conducted = parseInt(course.conducted) || 0;
            const attended = parseInt(course.attended) || 0;
            const slots = course.slots || 'N/A';
            const code = course.courseCode || 'N/A';
            const logs = course.attendanceLogs || [];

            let bunkText = '';
            let bunkColor = '#10b981';

            if (att >= 75) {
                let x = conducted > 0 ? Math.floor(attended / 0.75 - conducted) : 0;
                if (x < 0) x = 0;
                
                if (x > 0) {
                    bunkText = `🟢 Safe: You can bunk <strong>+${x}</strong> class${x > 1 ? 'es' : ''} consecutively before dropping below 75%.`;
                    bunkColor = '#10b981';
                } else {
                    bunkText = `⚠️ Critical: You cannot bunk any classes. If you bunk the next class, you will fall below 75%.`;
                    bunkColor = '#f59e0b';
                }
            } else {
                let y = Math.ceil(3 * conducted - 4 * attended);
                if (y < 0) y = 0;
                bunkText = `🔴 Alert: Attendance low! You must attend next <strong>${y}</strong> class${y > 1 ? 'es' : ''} consecutively to reach 75%.`;
                bunkColor = '#ef4444';
            }

            const card = document.createElement('div');
            card.className = 'attendance-card';
            card.innerHTML = `
                <div class="attendance-card-header">
                    <div>
                        <span style="font-size: 0.72rem; font-weight: 700; color: #64748b; text-transform: uppercase; background: #f1f5f9; padding: 4px 8px; border-radius: 4px; letter-spacing: 0.5px;">${code} - Slot ${slots}</span>
                        <h3 style="font-size: 1.15rem; font-weight: 700; color: #0f172a; margin: 8px 0 2px 0;">${escapeHTML(course.courseName)}</h3>
                        <p style="font-size: 0.82rem; color: #64748b; margin: 0;">Instructor: ${escapeHTML(course.instructor || 'N/A')}</p>
                    </div>
                    <div class="attendance-ring-container">
                        <svg width="60" height="60" viewBox="0 0 36 36" style="transform: rotate(-90deg);">
                            <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#f1f5f9" stroke-width="3.5" />
                            <path class="subject-ring-${course.id}" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="${att >= 75 ? '#10b981' : '#ef4444'}" stroke-width="3.5" stroke-dasharray="${att}, 100" stroke-linecap="round" style="transition: stroke-dasharray 0.5s ease;" />
                        </svg>
                        <div style="position: absolute; font-size: 0.95rem; font-weight: 700; color: #0f172a;">${att}%</div>
                    </div>
                </div>

                <div class="attendance-card-body">
                    <div style="font-size: 0.9rem; color: #475569; font-weight: 500;">
                        Total Conducted: <strong style="color:#0f172a;">${conducted}</strong> | Attended: <strong style="color:#0f172a;">${attended}</strong> | Bunked: <strong style="color:#ef4444;">${conducted - attended}</strong>
                    </div>
                    <div class="attendance-bunk-info" style="color: ${bunkColor};">${bunkText}</div>
                </div>

                <div class="attendance-log-section">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="font-size: 0.8rem; font-weight: 700; color: #475569; text-transform: uppercase; letter-spacing: 0.5px; display:flex; align-items:center; gap:6px;">
                            <i data-lucide="history" style="width: 14px; height: 14px;"></i>
                            <span>Register Log History</span>
                        </span>
                        <div style="display: flex; gap: 8px;">
                            <button class="courses-action-btn secondary log-present" style="padding: 4px 10px; font-size: 0.78rem; font-weight: 600; border-radius: 6px; display:flex; align-items:center; gap:4px; border:1px solid #10b981; color:#047857; background:#ecfdf5; cursor:pointer;">
                                <i data-lucide="check" style="width: 12px; height: 12px;"></i>
                                <span>Log Present</span>
                            </button>
                            <button class="courses-action-btn secondary log-absent" style="padding: 4px 10px; font-size: 0.78rem; font-weight: 600; border-radius: 6px; display:flex; align-items:center; gap:4px; border:1px solid #ef4444; color:#b91c1c; background:#fef2f2; cursor:pointer;">
                                <i data-lucide="x" style="width: 12px; height: 12px;"></i>
                                <span>Log Absent</span>
                            </button>
                        </div>
                    </div>
                    
                    <div class="attendance-log-list">
                        ${logs.length === 0 ? `
                            <div style="font-size: 0.8rem; color:#94a3b8; font-style:italic;">No logged classes. Click "Log Present" or "Log Absent" to record class dates.</div>
                        ` : logs.map((log, index) => {
                            const badgeClass = log.status === 'Present' ? 'present' : 'absent';
                            const statusIcon = log.status === 'Present' ? 'check' : 'x';
                            const dateStr = new Date(log.date).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric'
                            });
                            return `
                                <div class="attendance-log-badge ${badgeClass}">
                                    <i data-lucide="${statusIcon}" style="width: 10px; height: 10px; stroke-width: 3px;"></i>
                                    <span>${dateStr}: ${log.status}</span>
                                    <button class="attendance-log-remove-btn" data-index="${index}">
                                        <i data-lucide="minus-circle" style="width: 12px; height: 12px;"></i>
                                    </button>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;

            const logPresentBtn = card.querySelector('.log-present');
            const logAbsentBtn = card.querySelector('.log-absent');

            const todayStr = new Date().toLocaleDateString('en-CA'); // Get local date in YYYY-MM-DD
            const alreadyLogged = logs.some(log => {
                const logDate = new Date(log.date).toLocaleDateString('en-CA');
                return logDate === todayStr;
            });

            if (alreadyLogged) {
                [logPresentBtn, logAbsentBtn].forEach(btn => {
                    if (btn) {
                        btn.style.opacity = '0.5';
                        btn.style.cursor = 'not-allowed';
                        btn.title = 'Attendance already logged for today';
                    }
                });
            }

            const addLog = async (status) => {
                if (alreadyLogged) {
                    showToast('Attendance already logged for today.', 'warning');
                    return;
                }
                const newLog = {
                    date: todayStr,
                    status
                };
                
                const updatedLogs = [...logs, newLog];
                const newAttended = status === 'Present' ? attended + 1 : attended;
                const newConducted = conducted + 1;

                try {
                    const res = await fetch(`/api/courses/${course.id}`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            attended: newAttended,
                            conducted: newConducted,
                            attendanceLogs: updatedLogs
                        })
                    });
                    const resData = await res.json();
                    if (resData.success) {
                        showToast(`Logged class as ${status}.`, 'success');
                        await renderAttendanceCards(semesterId);
                    } else {
                        showToast(resData.message, 'error');
                    }
                } catch (err) {
                    console.error(err);
                }
            };

            logPresentBtn.onclick = () => {
                if (alreadyLogged) {
                    showToast('Attendance already logged for today.', 'warning');
                    return;
                }
                addLog('Present');
            };
            logAbsentBtn.onclick = () => {
                if (alreadyLogged) {
                    showToast('Attendance already logged for today.', 'warning');
                    return;
                }
                addLog('Absent');
            };

            card.querySelectorAll('.attendance-log-remove-btn').forEach(btn => {
                btn.onclick = async (e) => {
                    const logIdx = parseInt(btn.getAttribute('data-index'));
                    const removedLog = logs[logIdx];
                    const updatedLogs = logs.filter((_, idx) => idx !== logIdx);

                    const newAttended = removedLog.status === 'Present' ? Math.max(0, attended - 1) : attended;
                    const newConducted = Math.max(0, conducted - 1);

                    try {
                        const res = await fetch(`/api/courses/${course.id}`, {
                            method: 'PUT',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                attended: newAttended,
                                conducted: newConducted,
                                attendanceLogs: updatedLogs
                            })
                        });
                        const resData = await res.json();
                        if (resData.success) {
                            showToast('Log entry removed.', 'info');
                            await renderAttendanceCards(semesterId);
                        } else {
                            showToast(resData.message, 'error');
                        }
                    } catch (err) {
                        console.error(err);
                    }
                };
            });

            container.appendChild(card);
        });

        if (window.lucide) lucide.createIcons();
    }

    async function updateUnifiedCgpa() {
        if (!currentUserEmail) return;
        try {
            const res = await fetch(`/api/courses?email=${encodeURIComponent(currentUserEmail)}`);
            const data = await res.json();
            if (data.success) {
                const latestCourses = getLatestCourseAttempts(data.courses);
                let cumulativeGradePoints = 0;
                let cumulativeCredits = 0;
                latestCourses.forEach(c => {
                    if (c.grade && gradePoints[c.grade] !== undefined) {
                        const cred = parseInt(c.credits) || 3;
                        cumulativeGradePoints += gradePoints[c.grade] * cred;
                        cumulativeCredits += cred;
                    }
                });
                const cgpaVal = cumulativeCredits > 0 ? (cumulativeGradePoints / cumulativeCredits).toFixed(2) : "0.00";
                const displayVal = cumulativeCredits > 0 ? cgpaVal : "—";
                
                const el1 = document.getElementById('overview-cumulative-gpa-val');
                if (el1) el1.textContent = displayVal;
                const el2 = document.getElementById('stat-cumulative-gpa');
                if (el2) el2.textContent = displayVal;
                const el3 = document.getElementById('grades-cgpa-value');
                if (el3) el3.textContent = displayVal;
            }
        } catch (e) {
            console.error('Failed to update unified CGPA:', e);
        }
    }

    function showEventDetailModal(e) {
        currentDetailEvent = e;
        const modal = document.getElementById('event-detail-modal-overlay');
        const badge = document.getElementById('event-detail-badge');
        const title = document.getElementById('event-detail-title');
        const time = document.getElementById('event-detail-time');
        const desc = document.getElementById('event-detail-desc');
        
        if (!modal) return;
        
        if (badge) {
            badge.textContent = e.category || 'Event';
            if (e.category === 'Personal') {
                badge.style.background = '#d1fae5';
                badge.style.color = '#065f46';
            } else if (e.category === 'Exams') {
                badge.style.background = '#fee2e2';
                badge.style.color = '#991b1b';
            } else {
                badge.style.background = '#e0e7ff';
                badge.style.color = '#3730a3';
            }
        }
        
        if (title) title.textContent = e.text || 'Unnamed Event';
        
        if (time) {
            const formatted = new Date(e.date).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            time.innerHTML = `<i data-lucide="calendar" style="width: 14px; height: 14px;"></i> <span>${formatted} ${e.time ? 'at ' + e.time : ''}</span>`;
        }
        
        if (desc) {
            desc.textContent = e.remarks || e.details || e.description || `This is a scheduled ${e.category || 'academic'} calendar event for ${e.text || 'this course'}.`;
        }
        
        const subjectRow = document.getElementById('event-detail-subject-row');
        const subjectVal = document.getElementById('event-detail-subject');
        const marksRow = document.getElementById('event-detail-marks-row');
        const marksVal = document.getElementById('event-detail-marks');

        if (subjectRow && subjectVal) {
            if (e.subject) {
                subjectVal.textContent = e.subject;
                subjectRow.style.display = 'flex';
            } else {
                subjectRow.style.display = 'none';
            }
        }

        if (marksRow && marksVal) {
            if (e.previousMarks) {
                marksVal.textContent = e.previousMarks;
                marksRow.style.display = 'flex';
            } else {
                marksRow.style.display = 'none';
            }
        }
        
        modal.classList.remove('hidden-view');
        if (window.lucide) lucide.createIcons();
    }

    function showAllEventsModal() {
        const modal = document.getElementById('all-events-modal-overlay');
        const container = document.getElementById('all-events-list-container');
        if (!modal || !container) return;
        
        container.innerHTML = '';
        
        const sorted = [...eventsList].sort((a, b) => new Date(b.date) - new Date(a.date));
        
        if (sorted.length === 0) {
            container.innerHTML = `<div style="text-align: center; padding: 20px; color: #94a3b8;">No events found.</div>`;
        } else {
            const today = new Date();
            today.setHours(0,0,0,0);
            
            sorted.forEach(e => {
                const evDate = new Date(e.date);
                evDate.setHours(0,0,0,0);
                const isPast = evDate < today;
                
                let categoryColor = '#3b82f6';
                if (e.category === 'Personal') categoryColor = '#10b981';
                if (e.category === 'Family') categoryColor = '#f59e0b';
                if (e.category === 'Travel') categoryColor = '#ef4444';
                if (e.category === 'Birthdays') categoryColor = '#ec4899';
                
                const item = document.createElement('div');
                item.style.display = 'flex';
                item.style.justifyContent = 'space-between';
                item.style.alignItems = 'center';
                item.style.padding = '10px 14px';
                item.style.background = '#f8fafc';
                item.style.border = '1px solid #e2e8f0';
                item.style.borderRadius = '8px';
                item.style.opacity = isPast ? '0.7' : '1';
                item.style.cursor = 'pointer';
                
                const formattedDate = new Date(e.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                });
                
                item.innerHTML = `
                    <div>
                        <div style="font-size: 0.9rem; font-weight: 600; color: #0f172a; text-decoration: ${e.completed ? 'line-through' : 'none'};">${escapeHTML(e.text)}</div>
                        <div style="font-size: 0.72rem; color: #64748b; margin-top: 4px; display: flex; align-items: center; gap: 8px;">
                            <span class="meta-dot" style="background-color: ${categoryColor}; width: 6px; height: 6px; border-radius: 50%; display: inline-block;"></span>
                            <span>${e.category}</span>
                            <span>•</span>
                            <span>${formattedDate}</span>
                            ${isPast ? `<span style="color: #94a3b8; font-weight: 600;">(Past)</span>` : ''}
                        </div>
                    </div>
                    <i data-lucide="chevron-right" style="width: 16px; height: 16px; color: #94a3b8;"></i>
                `;
                
                item.onclick = () => {
                    showEventDetailModal(e);
                };
                
                container.appendChild(item);
            });
        }
        
        modal.classList.remove('hidden-view');
        if (window.lucide) lucide.createIcons();
    }

    // Modal listeners
    const allEventsClose = document.getElementById('all-events-modal-close');
    if (allEventsClose) {
        allEventsClose.addEventListener('click', () => {
            document.getElementById('all-events-modal-overlay').classList.add('hidden-view');
        });
    }
    
    const eventDetailClose = document.getElementById('event-detail-close');
    if (eventDetailClose) {
        eventDetailClose.addEventListener('click', () => {
            document.getElementById('event-detail-modal-overlay').classList.add('hidden-view');
        });
    }

    if (btnEditEvent) {
        btnEditEvent.addEventListener('click', () => {
            if (!currentDetailEvent) return;
            // Close detail modal
            document.getElementById('event-detail-modal-overlay').classList.add('hidden-view');

            // Open edit modal
            openEventModal(currentDetailEvent.date, currentDetailEvent.time);
            editingEventId = currentDetailEvent.id;

            // Pre-populate fields
            const modalTitle = document.getElementById('modal-title');
            if (modalTitle) modalTitle.textContent = 'Edit Event';

            eventInputTitle.value = currentDetailEvent.text || '';
            eventInputDate.value = currentDetailEvent.date || '';
            eventInputAllday.checked = currentDetailEvent.allDay === true;
            if (currentDetailEvent.allDay) {
                if (timeInputsContainer) timeInputsContainer.style.display = 'none';
            } else {
                if (timeInputsContainer) timeInputsContainer.style.display = 'flex';
                eventInputTime.value = currentDetailEvent.time || '09:00';
                eventInputDuration.value = currentDetailEvent.duration || '60';
            }
            eventInputCategory.value = currentDetailEvent.category || 'Personal';
            if (eventInputRemarks) {
                eventInputRemarks.value = currentDetailEvent.remarks || currentDetailEvent.details || currentDetailEvent.description || '';
            }
        });
    }

    if (btnDeleteEvent) {
        btnDeleteEvent.addEventListener('click', () => {
            if (!currentDetailEvent) return;
            // Close detail modal
            document.getElementById('event-detail-modal-overlay').classList.add('hidden-view');
            // Open custom delete confirmation dialog
            openDeleteConfirm('event', currentDetailEvent.id);
        });
    }
    
    const btnViewAll = document.getElementById('btn-view-all-events');
    if (btnViewAll) {
        btnViewAll.addEventListener('click', (e) => {
            e.preventDefault();
            showAllEventsModal();
        });
    }

    // ========================================================
    // PAST PAPERS VIEW (DYNAMIC PYQ ARCHIVES SEARCH)
    // ========================================================
    let papersListenersBound = false;
    function renderPapersView() {
        const searchBtn = document.getElementById('papers-search-btn');
        const searchInput = document.getElementById('papers-search-title');
        const filterSelect = document.getElementById('papers-filter-type');
        const container = document.getElementById('papers-feed-container');

        if (!container) return;

        const query = (searchInput?.value || '').trim();
        const type = filterSelect?.value || '';

        if (!query) {
            container.innerHTML = `
                <div style="grid-column: 1 / -1; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 50px; text-align: center; color: #64748b;">
                    <i data-lucide="search" style="width: 48px; height: 48px; stroke-width: 1.5px; color: #cbd5e1; margin-bottom: 12px; margin-inline: auto;"></i>
                    <p style="font-size: 1.05rem; font-weight: 600; color: #334155;">Search PYQs Archives</p>
                    <p style="font-size: 0.88rem; color: #64748b; margin-top: 4px; max-width: 450px; margin-inline: auto;">Enter a subject name or course code (e.g. BEEE308L, Calculus) above to query all linked student web directories and Telegram public pages.</p>
                </div>
            `;
            if (window.lucide) lucide.createIcons();
        } else {
            const searchQueryCombined = type ? `${query} ${type}` : query;
            const searchGoogleVHelp = `https://www.google.com/search?q=site:vhelpcc.com/pyqs+${encodeURIComponent(searchQueryCombined)}`;
            const searchGoogleVITHelper = `https://www.google.com/search?q=site:vithelper.in+${encodeURIComponent(searchQueryCombined)}`;
            const searchTele1 = `https://t.me/s/vitquestionpapersforall?q=${encodeURIComponent(searchQueryCombined)}`;
            const searchTele2 = `https://t.me/s/vit26questionpapers?q=${encodeURIComponent(searchQueryCombined)}`;
            const searchTele3 = `https://t.me/s/vitprevyearquespapers?q=${encodeURIComponent(searchQueryCombined)}`;

            container.innerHTML = `
                <!-- VHelp Search Card -->
                <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 20px; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); transition: transform 0.2s;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                        <span style="font-size: 0.72rem; font-weight: 700; color: #3b82f6; text-transform: uppercase; background: #eff6ff; padding: 4px 8px; border-radius: 6px;">
                            Web Archive
                        </span>
                        <i data-lucide="globe" style="width: 16px; height: 16px; color: #94a3b8;"></i>
                    </div>
                    <div>
                        <h4 style="font-size: 1.05rem; font-weight: 700; color: #0f172a; margin: 0; line-height: 1.4;">VHelp PYQs Directory</h4>
                        <p style="font-size: 0.82rem; color: #64748b; margin: 6px 0 0 0; line-height: 1.4;">Query VHelp's online platform directly for <strong>"${query}"</strong> exam papers.</p>
                    </div>
                    <div style="display: flex; justify-content: flex-end; border-top: 1px solid #f1f5f9; padding-top: 12px; margin-top: auto;">
                        <a href="${searchGoogleVHelp}" target="_blank" style="font-size: 0.8rem; font-weight: 600; color: #ffffff; background: #3b82f6; border-radius: 8px; padding: 8px 16px; text-decoration: none; display: inline-flex; align-items: center; gap: 6px;">
                            Search VHelp <i data-lucide="external-link" style="width: 14px; height: 14px;"></i>
                        </a>
                    </div>
                </div>

                <!-- VIT Helper Search Card -->
                <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 20px; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); transition: transform 0.2s;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                        <span style="font-size: 0.72rem; font-weight: 700; color: #3b82f6; text-transform: uppercase; background: #eff6ff; padding: 4px 8px; border-radius: 6px;">
                            Web Archive
                        </span>
                        <i data-lucide="globe" style="width: 16px; height: 16px; color: #94a3b8;"></i>
                    </div>
                    <div>
                        <h4 style="font-size: 1.05rem; font-weight: 700; color: #0f172a; margin: 0; line-height: 1.4;">VIT Helper Portal</h4>
                        <p style="font-size: 0.82rem; color: #64748b; margin: 6px 0 0 0; line-height: 1.4;">Query the VIT Helper resource base directly for <strong>"${query}"</strong> files.</p>
                    </div>
                    <div style="display: flex; justify-content: flex-end; border-top: 1px solid #f1f5f9; padding-top: 12px; margin-top: auto;">
                        <a href="${searchGoogleVITHelper}" target="_blank" style="font-size: 0.8rem; font-weight: 600; color: #ffffff; background: #3b82f6; border-radius: 8px; padding: 8px 16px; text-decoration: none; display: inline-flex; align-items: center; gap: 6px;">
                            Search VIT Helper <i data-lucide="external-link" style="width: 14px; height: 14px;"></i>
                        </a>
                    </div>
                </div>

                <!-- Telegram channel 1 Search Card -->
                <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 20px; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); transition: transform 0.2s;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                        <span style="font-size: 0.72rem; font-weight: 700; color: #0088cc; text-transform: uppercase; background: #e0f2fe; padding: 4px 8px; border-radius: 6px;">
                            Telegram Channel
                        </span>
                        <i data-lucide="send" style="width: 16px; height: 16px; color: #0088cc;"></i>
                    </div>
                    <div>
                        <h4 style="font-size: 1.05rem; font-weight: 700; color: #0f172a; margin: 0; line-height: 1.4;">VIT Papers For All</h4>
                        <p style="font-size: 0.82rem; color: #64748b; margin: 6px 0 0 0; line-height: 1.4;">Search matching posts and shared papers inside the "VIT Question Papers For All" channel.</p>
                    </div>
                    <div style="display: flex; justify-content: flex-end; border-top: 1px solid #f1f5f9; padding-top: 12px; margin-top: auto;">
                        <a href="${searchTele1}" target="_blank" style="font-size: 0.8rem; font-weight: 600; color: #ffffff; background: #0088cc; border-radius: 8px; padding: 8px 16px; text-decoration: none; display: inline-flex; align-items: center; gap: 6px;">
                            Search Channel <i data-lucide="external-link" style="width: 14px; height: 14px;"></i>
                        </a>
                    </div>
                </div>

                <!-- Telegram channel 2 Search Card -->
                <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 20px; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); transition: transform 0.2s;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                        <span style="font-size: 0.72rem; font-weight: 700; color: #0088cc; text-transform: uppercase; background: #e0f2fe; padding: 4px 8px; border-radius: 6px;">
                            Telegram Channel
                        </span>
                        <i data-lucide="send" style="width: 16px; height: 16px; color: #0088cc;"></i>
                    </div>
                    <div>
                        <h4 style="font-size: 1.05rem; font-weight: 700; color: #0f172a; margin: 0; line-height: 1.4;">VIT 2026 Question Papers</h4>
                        <p style="font-size: 0.82rem; color: #64748b; margin: 6px 0 0 0; line-height: 1.4;">Search matching files and community discussions in the "VIT 2026 Question Papers" channel.</p>
                    </div>
                    <div style="display: flex; justify-content: flex-end; border-top: 1px solid #f1f5f9; padding-top: 12px; margin-top: auto;">
                        <a href="${searchTele2}" target="_blank" style="font-size: 0.8rem; font-weight: 600; color: #ffffff; background: #0088cc; border-radius: 8px; padding: 8px 16px; text-decoration: none; display: inline-flex; align-items: center; gap: 6px;">
                            Search Channel <i data-lucide="external-link" style="width: 14px; height: 14px;"></i>
                        </a>
                    </div>
                </div>

                <!-- Telegram channel 3 Search Card -->
                <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 20px; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); transition: transform 0.2s;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                        <span style="font-size: 0.72rem; font-weight: 700; color: #0088cc; text-transform: uppercase; background: #e0f2fe; padding: 4px 8px; border-radius: 6px;">
                            Telegram Channel
                        </span>
                        <i data-lucide="send" style="width: 16px; height: 16px; color: #0088cc;"></i>
                    </div>
                    <div>
                        <h4 style="font-size: 1.05rem; font-weight: 700; color: #0f172a; margin: 0; line-height: 1.4;">VIT Prev Year Papers</h4>
                        <p style="font-size: 0.82rem; color: #64748b; margin: 6px 0 0 0; line-height: 1.4;">Search matching posts and files inside the "VIT Previous Year Question Papers" channel.</p>
                    </div>
                    <div style="display: flex; justify-content: flex-end; border-top: 1px solid #f1f5f9; padding-top: 12px; margin-top: auto;">
                        <a href="${searchTele3}" target="_blank" style="font-size: 0.8rem; font-weight: 600; color: #ffffff; background: #0088cc; border-radius: 8px; padding: 8px 16px; text-decoration: none; display: inline-flex; align-items: center; gap: 6px;">
                            Search Channel <i data-lucide="external-link" style="width: 14px; height: 14px;"></i>
                        </a>
                    </div>
                </div>
            `;
            if (window.lucide) lucide.createIcons();
        }

        if (!papersListenersBound) {
            if (searchBtn) {
                searchBtn.addEventListener('click', renderPapersView);
            }
            if (searchInput) {
                searchInput.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') renderPapersView();
                });
            }
            if (filterSelect) {
                filterSelect.addEventListener('change', renderPapersView);
            }
            papersListenersBound = true;
        }
    }

    // ========================================================
    // RECORDED LECTURES LOGIC & INDEXEDDB STORAGE
    // ========================================================
    let lecturesDB = null;
    function initLecturesDB() {
        return new Promise((resolve, reject) => {
            if (lecturesDB) return resolve(lecturesDB);
            const request = indexedDB.open('AresLecturesDB', 1);
            request.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains('videos')) {
                    db.createObjectStore('videos', { keyPath: 'id' });
                }
            };
            request.onsuccess = (e) => {
                lecturesDB = e.target.result;
                resolve(lecturesDB);
            };
            request.onerror = (e) => {
                reject(e.target.error);
            };
        });
    }

    async function storeVideoBlob(id, blob) {
        const db = await initLecturesDB();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction('videos', 'readwrite');
            const store = transaction.objectStore('videos');
            const request = store.put({ id, blob });
            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    }

    async function retrieveVideoBlob(id) {
        const db = await initLecturesDB();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction('videos', 'readonly');
            const store = transaction.objectStore('videos');
            const request = store.get(id);
            request.onsuccess = () => resolve(request.result ? request.result.blob : null);
            request.onerror = () => reject(request.error);
        });
    }

    async function deleteVideoBlob(id) {
        const db = await initLecturesDB();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction('videos', 'readwrite');
            const store = transaction.objectStore('videos');
            const request = store.delete(id);
            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    }

    let lecturesListenersBound = false;
    let selectedLectureFile = null;

    async function renderLecturesView() {
        const subjectSelect = document.getElementById('lecture-upload-subject');
        const libraryList = document.getElementById('lectures-library-list');
        const topicInput = document.getElementById('lectures-search-topic');

        if (!libraryList) return;

        // Populate enrolled courses in upload select dropdown
        if (subjectSelect) {
            subjectSelect.innerHTML = `<option value="General">General / Other</option>` + 
                coursesData.map(c => `
                    <option value="${c.courseCode || c.courseName}">${c.courseCode ? c.courseCode + ' - ' : ''}${c.courseName}</option>
                `).join('');
        }

        // Setup search link updates
        if (topicInput) {
            const ytBtn = document.getElementById('lectures-youtube-btn');
            const nptelBtn = document.getElementById('lectures-nptel-btn');
            const mitBtn = document.getElementById('lectures-mit-btn');

            const updateSearchLinks = () => {
                const q = encodeURIComponent(topicInput.value.trim());
                if (ytBtn) ytBtn.href = q ? `https://www.youtube.com/results?search_query=${q}` : 'https://www.youtube.com';
                if (nptelBtn) nptelBtn.href = q ? `https://www.google.com/search?q=site:nptel.ac.in+${q}` : 'https://nptel.ac.in';
                if (mitBtn) mitBtn.href = q ? `https://ocw.mit.edu/search/?q=${q}` : 'https://ocw.mit.edu';
            };

            topicInput.removeEventListener('input', updateSearchLinks);
            topicInput.addEventListener('input', updateSearchLinks);
            updateSearchLinks();
        }

        // Retrieve saved lectures from backend
        libraryList.innerHTML = `
            <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 40px; text-align: center; color: #64748b;">
                <div style="width: 32px; height: 32px; border-radius: 50%; border: 3px solid #f3e8ff; border-top-color: #8b5cf6; animation: spin 1s linear infinite; margin-bottom: 12px; margin-inline: auto;"></div>
                <p style="font-size: 0.9rem; font-weight: 500;">Loading video library...</p>
            </div>
        `;

        try {
            const email = currentUserEmail || 'local-user';
            const res = await fetch(`/api/lectures?email=${encodeURIComponent(email)}`);
            const data = await res.json();

            if (data.success && data.lectures && data.lectures.length > 0) {
                libraryList.innerHTML = data.lectures.map(lec => {
                    const uploadDate = new Date(lec.createdAt).toLocaleDateString();
                    return `
                        <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 16px; display: flex; align-items: center; justify-content: space-between; gap: 16px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);">
                            <div style="display: flex; align-items: center; gap: 12px;">
                                <div style="width: 44px; height: 44px; background: #f5f3ff; border-radius: 12px; display: flex; align-items: center; justify-content: center;">
                                    <i data-lucide="video" style="width: 22px; height: 22px; color: #8b5cf6;"></i>
                                </div>
                                <div>
                                    <h4 style="font-size: 0.95rem; font-weight: 700; color: #0f172a; margin: 0; line-height: 1.3;">${lec.name}</h4>
                                    <span style="font-size: 0.75rem; color: #64748b; font-weight: 500;">${lec.course} • ${lec.size} • ${uploadDate}</span>
                                </div>
                            </div>
                            <div style="display: flex; align-items: center; gap: 8px;">
                                <button class="play-lecture-btn courses-action-btn primary" data-id="${lec.id}" data-name="${lec.name}" style="background: #10b981; border-color: #059669; padding: 6px 12px; border-radius: 8px; font-size: 0.8rem; display: flex; align-items: center; gap: 4px; color: white;">
                                    <i data-lucide="play" style="width: 14px; height: 14px;"></i> Play
                                </button>
                                <button class="delete-lecture-btn courses-action-btn secondary" data-id="${lec.id}" style="color: #ef4444; border-color: #fca5a5; padding: 6px 10px; border-radius: 8px; font-size: 0.8rem;">
                                    <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i>
                                </button>
                            </div>
                        </div>
                    `;
                }).join('');

                // Bind Play and Delete handlers
                document.querySelectorAll('.play-lecture-btn').forEach(btn => {
                    btn.addEventListener('click', async () => {
                        const id = btn.getAttribute('data-id');
                        const name = btn.getAttribute('data-name');
                        try {
                            const blob = await retrieveVideoBlob(id);
                            if (blob) {
                                openVideoPlayerModal(name, blob);
                            } else {
                                showNotification('Video file not found in local browser storage. Please re-upload.', 'error');
                            }
                        } catch (err) {
                            console.error(err);
                            showNotification('Failed to read video file.', 'error');
                        }
                    });
                });

                document.querySelectorAll('.delete-lecture-btn').forEach(btn => {
                    btn.addEventListener('click', async () => {
                        const id = btn.getAttribute('data-id');
                        if (confirm('Are you sure you want to delete this recorded lecture?')) {
                            try {
                                await deleteVideoBlob(id);
                                await fetch(`/api/lectures/${id}`, { method: 'DELETE' });
                                showNotification('Recorded lecture deleted successfully!', 'success');
                                renderLecturesView();
                            } catch (err) {
                                console.error(err);
                                showNotification('Failed to delete lecture.', 'error');
                            }
                        }
                    });
                });
            } else {
                libraryList.innerHTML = `
                    <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 40px; text-align: center; color: #64748b;">
                        <i data-lucide="video" style="width: 48px; height: 48px; stroke-width: 1.5px; color: #cbd5e1; margin-bottom: 12px; margin-inline: auto;"></i>
                        <p style="font-size: 0.95rem; font-weight: 500;">No uploaded lectures in your library.</p>
                        <p style="font-size: 0.85rem; color: #94a3b8; margin-top: 4px;">Upload an .mp4 or .mkv lecture using the panel on the right.</p>
                    </div>
                `;
            }
        } catch (e) {
            console.error(e);
            libraryList.innerHTML = `<div style="color: #ef4444; text-align: center; padding: 20px;">Error connecting to lecture registry.</div>`;
        }

        if (window.lucide) lucide.createIcons();

        if (!lecturesListenersBound) {
            const dragDropZone = document.getElementById('lecture-drag-drop');
            const fileInput = document.getElementById('lecture-file-input');
            const titleInput = document.getElementById('lecture-upload-title');
            const uploadForm = document.getElementById('lecture-upload-form');
            const statusIndicator = document.getElementById('lecture-upload-status');

            if (dragDropZone && fileInput) {
                dragDropZone.addEventListener('click', () => fileInput.click());

                dragDropZone.addEventListener('dragover', (e) => {
                    e.preventDefault();
                    dragDropZone.style.borderColor = '#8b5cf6';
                    dragDropZone.style.background = '#f5f3ff';
                });

                ['dragleave', 'dragend'].forEach(evt => {
                    dragDropZone.addEventListener(evt, () => {
                        dragDropZone.style.borderColor = '#cbd5e1';
                        dragDropZone.style.background = '#f8fafc';
                    });
                });

                const handleSelectedFile = (file) => {
                    const ext = file.name.split('.').pop().toLowerCase();
                    if (ext !== 'mp4' && ext !== 'mkv') {
                        showNotification('Only .mp4 and .mkv video formats are supported!', 'error');
                        selectedLectureFile = null;
                        return;
                    }
                    selectedLectureFile = file;
                    if (titleInput) {
                        const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
                        titleInput.value = baseName;
                    }
                    dragDropZone.innerHTML = `
                        <i data-lucide="check-circle" style="width: 42px; height: 42px; color: #10b981; margin-bottom: 12px; margin-inline: auto;"></i>
                        <div style="font-size: 0.95rem; font-weight: 600; color: #10b981;">File selected: ${file.name}</div>
                        <div style="font-size: 0.78rem; color: #64748b; margin-top: 6px;">(${(file.size / (1024 * 1024)).toFixed(1)} MB)</div>
                    `;
                    if (window.lucide) lucide.createIcons();
                };

                fileInput.addEventListener('change', (e) => {
                    if (e.target.files && e.target.files[0]) {
                        handleSelectedFile(e.target.files[0]);
                    }
                });

                dragDropZone.addEventListener('drop', (e) => {
                    e.preventDefault();
                    dragDropZone.style.borderColor = '#cbd5e1';
                    dragDropZone.style.background = '#f8fafc';
                    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                        handleSelectedFile(e.dataTransfer.files[0]);
                    }
                });
            }

            if (uploadForm) {
                uploadForm.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    if (!selectedLectureFile) {
                        showNotification('Please drag and drop or select a video file first.', 'warning');
                        return;
                    }

                    const titleVal = titleInput.value.trim();
                    const subjectVal = subjectSelect.value;
                    const sizeText = (selectedLectureFile.size / (1024 * 1024)).toFixed(1) + ' MB';
                    const id = 'lec-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5);

                    if (statusIndicator) {
                        statusIndicator.style.display = 'block';
                        statusIndicator.style.color = '#8b5cf6';
                        statusIndicator.textContent = 'Storing video locally... Please do not close the browser.';
                    }

                    try {
                        // Store file blob in IndexedDB
                        await storeVideoBlob(id, selectedLectureFile);

                        // Save metadata to server
                        const email = currentUserEmail || 'local-user';
                        const res = await fetch('/api/lectures', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                id,
                                name: titleVal,
                                course: subjectVal,
                                size: sizeText,
                                email
                            })
                        });
                        const data = await res.json();

                        if (data.success) {
                            showNotification('Lecture saved & stored successfully!', 'success');
                            // Reset form & file select
                            selectedLectureFile = null;
                            titleInput.value = '';
                            if (dragDropZone) {
                                dragDropZone.innerHTML = `
                                    <i data-lucide="video" style="width: 42px; height: 42px; color: #8b5cf6; margin-bottom: 12px; margin-inline: auto;"></i>
                                    <div style="font-size: 0.95rem; font-weight: 600; color: #334155;">Drag & drop video file here</div>
                                    <div style="font-size: 0.78rem; color: #94a3b8; margin-top: 6px;">Supports .mp4 or .mkv files</div>
                                `;
                            }
                            if (statusIndicator) statusIndicator.style.display = 'none';
                            renderLecturesView();
                        } else {
                            showNotification('Failed to sync lecture metadata.', 'error');
                        }
                    } catch (err) {
                        console.error(err);
                        showNotification('Error storing video file.', 'error');
                    }
                });
            }

            // Bind video modal close
            const modalClose = document.getElementById('lecture-video-modal-close');
            const overlay = document.getElementById('lecture-video-modal-overlay');
            const videoPlayer = document.getElementById('lecture-video-player');

            if (modalClose && overlay) {
                const closeModal = () => {
                    overlay.classList.add('hidden-view');
                    if (videoPlayer) {
                        videoPlayer.pause();
                        if (videoPlayer.src) {
                            URL.revokeObjectURL(videoPlayer.src);
                            videoPlayer.removeAttribute('src');
                            videoPlayer.load();
                        }
                    }
                };
                modalClose.addEventListener('click', closeModal);
                overlay.addEventListener('click', (e) => {
                    if (e.target === overlay) closeModal();
                });
            }

            lecturesListenersBound = true;
        }
    }

    function openVideoPlayerModal(title, blob) {
        const overlay = document.getElementById('lecture-video-modal-overlay');
        const modalTitle = document.getElementById('lecture-video-modal-title');
        const videoPlayer = document.getElementById('lecture-video-player');

        if (!overlay || !videoPlayer) return;

        if (modalTitle) modalTitle.textContent = title;
        const objectUrl = URL.createObjectURL(blob);
        videoPlayer.src = objectUrl;

        overlay.classList.remove('hidden-view');
        videoPlayer.play().catch(e => console.log('Autoplay blocked:', e));
    }

    // Load first track by default
    loadTrack(currentTrackIndex);

    // ========================================================
    // ========================================================
    // E3N ASSISTANT CHATBOT — AI + VOICE INPUT
    // ========================================================
    const chatbotLauncher = document.getElementById('chatbot-launcher');
    const chatbotWindow = document.getElementById('chatbot-window');
    const chatbotClose = document.getElementById('chatbot-close');
    const chatbotMessages = document.getElementById('chatbot-messages');
    const chatbotForm = document.getElementById('chatbot-form');
    const chatbotInput = document.getElementById('chatbot-input');
    const chatbotSprite = document.getElementById('chatbot-sprite');
    const chatbotMicBtn = document.getElementById('chatbot-mic-btn');
    const chatbotAvatarRing = document.getElementById('chatbot-avatar-ring');
    const chatbotVoiceIndicator = document.getElementById('chatbot-voice-indicator');
    const chatbotStatusText = document.getElementById('chatbot-status-text');

    // Conversation history for context-aware AI responses
    let conversationHistory = [];
    let isRecording = false;
    let speechRecognition = null;

    // E3N greeting (English only — no multilingual cycling)
    const E3N_GREETING = '⚡ Hey there! I\'m E3N, your academic assistant. How can I help you today?';

    function setSpriteAnimation(animClass) {
        if (!chatbotAvatarRing) return;
        // Map the existing sprite states to E3N's 3D Sphere states
        chatbotAvatarRing.classList.remove('state-idle', 'state-processing', 'state-output');
        
        if (animClass === 'sprite-talk' || animClass === 'sprite-smile') {
            chatbotAvatarRing.classList.add('state-output'); // Purple/Black
        } else if (animClass === 'sprite-listen' || animClass === 'sprite-wave') {
            chatbotAvatarRing.classList.add('state-processing'); // Red/Black
        } else {
            chatbotAvatarRing.classList.add('state-idle'); // Grey/Black
        }
    }

    function appendMessage(text, sender) {
        if (!chatbotMessages) return;
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-bubble ${sender}`;
        msgDiv.textContent = text;
        chatbotMessages.appendChild(msgDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    // Typing indicator (bouncing dots)
    function showTypingIndicator() {
        if (!chatbotMessages) return null;
        const indicator = document.createElement('div');
        indicator.className = 'typing-indicator';
        indicator.innerHTML = '<div class="dot"></div><div class="dot"></div><div class="dot"></div>';
        chatbotMessages.appendChild(indicator);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        return indicator;
    }

    function removeTypingIndicator(indicator) {
        if (indicator && indicator.parentNode) {
            indicator.parentNode.removeChild(indicator);
        }
    }

    // Bot message with character-by-character typing effect
    function appendBotMessageWithTyping(text) {
        if (!chatbotMessages) return;
        const msgDiv = document.createElement('div');
        msgDiv.className = 'chat-bubble bot';
        chatbotMessages.appendChild(msgDiv);

        let charIdx = 0;
        setSpriteAnimation('sprite-talk');

        const typingTimer = setInterval(() => {
            msgDiv.textContent += text.charAt(charIdx);
            charIdx++;
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

            if (charIdx >= text.length) {
                clearInterval(typingTimer);
                setSpriteAnimation('sprite-idle');
            }
        }, 18);
    }

    // ---- GROK API CALL ----
    async function sendToGrok(userMessage) {
        const typingEl = showTypingIndicator();
        setSpriteAnimation('sprite-listen'); // Transition to Red/Black Processing state during thinking
        if (chatbotStatusText) chatbotStatusText.textContent = 'Thinking...';

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: userMessage,
                    conversationHistory: conversationHistory
                })
            });

            removeTypingIndicator(typingEl);

            if (!res.ok) {
                const errData = await res.json().catch(() => ({}));
                const errMsg = errData.error || `Server error (${res.status})`;
                appendMessage(`⚠️ ${errMsg}`, 'system');
                setSpriteAnimation('sprite-idle');
                if (chatbotStatusText) chatbotStatusText.textContent = 'Online';
                return;
            }

            const data = await res.json();
            const reply = data.reply || 'I could not generate a response.';

            // Track conversation
            conversationHistory.push({ role: 'user', content: userMessage });
            conversationHistory.push({ role: 'assistant', content: reply });

            // Keep history manageable
            if (conversationHistory.length > 20) {
                conversationHistory = conversationHistory.slice(-16);
            }

            appendBotMessageWithTyping(reply);
        } catch (err) {
            removeTypingIndicator(typingEl);
            console.error('Chat API error:', err);
            appendMessage('⚠️ Connection error. Please check your server.', 'system');
            setSpriteAnimation('sprite-idle');
        }

        if (chatbotStatusText) chatbotStatusText.textContent = 'Online';
    }

    // ---- VOICE INPUT (Web Speech API) ----
    function initSpeechRecognition() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            console.warn('SpeechRecognition API not supported in this browser.');
            if (chatbotMicBtn) chatbotMicBtn.style.display = 'none';
            return null;
        }

        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        // Don't set lang — let it auto-detect the user's language
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {
            isRecording = true;
            if (chatbotMicBtn) chatbotMicBtn.classList.add('recording');
            if (chatbotAvatarRing) chatbotAvatarRing.classList.add('listening');
            if (chatbotVoiceIndicator) chatbotVoiceIndicator.classList.remove('hidden-view');
            if (chatbotStatusText) chatbotStatusText.textContent = 'Listening...';
            setSpriteAnimation('sprite-listen');
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            if (transcript.trim()) {
                if (chatbotInput) chatbotInput.value = transcript;
                // Auto-send the transcribed text
                appendMessage(transcript, 'user');
                if (chatbotInput) chatbotInput.value = '';
                setTimeout(() => sendToGrok(transcript), 300);
            }
        };

        recognition.onerror = (event) => {
            console.warn('Speech recognition error:', event.error);
            if (event.error === 'no-speech') {
                appendMessage('🎙️ No speech detected. Try again.', 'system');
            } else if (event.error !== 'aborted') {
                appendMessage(`🎙️ Mic error: ${event.error}`, 'system');
            }
        };

        recognition.onend = () => {
            isRecording = false;
            if (chatbotMicBtn) chatbotMicBtn.classList.remove('recording');
            if (chatbotAvatarRing) chatbotAvatarRing.classList.remove('listening');
            if (chatbotVoiceIndicator) chatbotVoiceIndicator.classList.add('hidden-view');
            if (chatbotStatusText) chatbotStatusText.textContent = 'Online';
            setSpriteAnimation('sprite-idle');
        };

        return recognition;
    }

    // Mic button toggle (initializes speech recognition lazily on first click)
    if (chatbotMicBtn) {
        chatbotMicBtn.addEventListener('click', () => {
            if (!speechRecognition) {
                speechRecognition = initSpeechRecognition();
            }
            if (!speechRecognition) {
                appendMessage('🎙️ Voice input is not supported in your browser. Try Chrome or Edge.', 'system');
                return;
            }
            if (isRecording) {
                speechRecognition.stop();
            } else {
                try {
                    speechRecognition.start();
                } catch (e) {
                    console.warn('Speech already started:', e);
                }
            }
        });
    }

    // ---- TOGGLE CHAT PANEL ----
    if (chatbotLauncher && chatbotWindow) {
        chatbotLauncher.addEventListener('click', () => {
            const isHidden = chatbotWindow.classList.contains('hidden-view');
            if (isHidden) {
                chatbotWindow.classList.remove('hidden-view');
                const pulse = chatbotLauncher.querySelector('.chatbot-pulse');
                if (pulse) pulse.style.display = 'none';

                setSpriteAnimation('sprite-listen'); // Brief Red/Black pulse on open
                setTimeout(() => setSpriteAnimation('sprite-idle'), 1200);

                // Send initial greeting if empty
                if (chatbotMessages && chatbotMessages.children.length <= 1) {
                    appendBotMessageWithTyping(E3N_GREETING);
                }
            } else {
                chatbotWindow.classList.add('hidden-view');
            }
        });
    }

    if (chatbotClose && chatbotWindow) {
        chatbotClose.addEventListener('click', () => {
            chatbotWindow.classList.add('hidden-view');
            // Stop recording if active
            if (isRecording && speechRecognition) {
                speechRecognition.stop();
            }
        });
    }

    // ---- FORM SUBMISSION ----
    if (chatbotForm) {
        chatbotForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = chatbotInput.value.trim();
            if (!text) return;

            appendMessage(text, 'user');
            chatbotInput.value = '';

            setTimeout(() => sendToGrok(text), 300);
        });
    }

    // ---- SUGGESTION BUTTONS ----
    document.querySelectorAll('.chat-suggest-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const msg = btn.getAttribute('data-msg');
            if (!msg) return;
            appendMessage(msg, 'user');
            setTimeout(() => sendToGrok(msg), 300);
        });
    });

    // ---- EASTER EGG: TRIPLE CLICK ON GNOSIS LOGO ----
    const gnosisLogo = document.querySelector('.primary-sidebar-logo');
    const eggOverlay = document.getElementById('builder-easter-egg-overlay');
    const subtitleEl = document.getElementById('cutscene-subtitles');
    const canvas = document.getElementById('easter-egg-canvas');
    let ctx = null;

    let logoClicks = 0;
    let logoClickTimeout;
    let easterEggTimeline = [];
    let eggAnimationFrameId = null;
    let cutsceneActive = false;
    let cutsceneStartTime = 0;

    // Load assets
    const steveImg = new Image();
    let steveProcessedCanvas = null;

    const stevePickaxeImg = new Image();
    let stevePickaxeProcessedCanvas = null;

    const websiteImg = new Image();

    function processSpriteBackground(img, onComplete) {
        if (!img.width) return;
        const offCanvas = document.createElement('canvas');
        offCanvas.width = img.width;
        offCanvas.height = img.height;
        const offCtx = offCanvas.getContext('2d');
        offCtx.drawImage(img, 0, 0);

        const imgData = offCtx.getImageData(0, 0, offCanvas.width, offCanvas.height);
        const data = imgData.data;

        for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i+1];
            const b = data[i+2];

            // Match checkerboard grays precisely (including bright 244, 244, 244)
            const isGray = Math.abs(r - g) < 5 && Math.abs(g - b) < 5 && Math.abs(r - b) < 5;
            if (isGray && r > 100 && r < 250) {
                data[i+3] = 0; // Alpha = 0 (Transparent)
            }
        }
        offCtx.putImageData(imgData, 0, 0);
        onComplete(offCanvas);
    }

    steveImg.onload = () => processSpriteBackground(steveImg, (canvas) => steveProcessedCanvas = canvas);
    steveImg.src = 'steve_running_sprite.png';

    stevePickaxeImg.onload = () => processSpriteBackground(stevePickaxeImg, (canvas) => stevePickaxeProcessedCanvas = canvas);
    stevePickaxeImg.src = 'steve_pickaxe_spritesheet.png';

    websiteImg.src = 'website_screenshot.png';

    if (steveImg.complete) {
        processSteveSprite();
    }

    // Cutscene State
    let steve = {
        x: 100,
        y: 0,
        width: 72,
        height: 72,
        frame: 0,
        frameTimer: 0,
        speed: 3,
        dir: 1, // 1 = right, -1 = left
        panicMode: false,
        yOffset: 0
    };

    let spiders = [];
    let webs = [];
    let particles = [];
    let webBlocks = [];

    function initWebBlocks() {
        // Define coordinate ranges/bounding boxes on website_screenshot.png to reveal sequentially
        // The screenshot is 1024x620. Let's map sections of it to be rendered.
        // We will scale/render it centered in a 400x242 area (ratio matches 1024x620)
        webBlocks = [
            { name: 'Header', delay: 2000, sx: 0, sy: 0, sw: 1024, sh: 120, x: 0, y: 0, w: 400, h: 47, active: false, particlesSpawned: false },
            { name: 'AvatarRow', delay: 5000, sx: 0, sy: 120, sw: 1024, sh: 180, x: 0, y: 47, w: 400, h: 70, active: false, particlesSpawned: false },
            { name: 'BottomRow', delay: 9000, sx: 0, sy: 300, sw: 1024, sh: 320, x: 0, y: 117, w: 400, h: 125, active: false, particlesSpawned: false }
        ];
    }

    // Subtitles Sequence
    const subtitleSequence = [
        { start: 500, end: 5000, text: 'Steve: "Ha, I am tired from building the website."' }
    ];

    if (gnosisLogo && eggOverlay) {
        gnosisLogo.addEventListener('click', () => {
            logoClicks++;
            clearTimeout(logoClickTimeout);
            
            if (logoClicks === 3) {
                logoClicks = 0;
                triggerSpiderCaveEasterEgg();
            } else {
                logoClickTimeout = setTimeout(() => {
                    logoClicks = 0;
                }, 400);
            }
        });
    }

    // Initialize Spider webs procedurally
    function initWebs(width, height) {
        webs = [
            // Top-left cobweb
            { cx: 50, cy: 130, rads: [40, 70, 100, 130], lines: 6, angleStart: 0, angleEnd: Math.PI / 2 },
            // Top-right cobweb
            { cx: width - 50, cy: 130, rads: [40, 70, 100, 130], lines: 6, angleStart: Math.PI / 2, angleEnd: Math.PI },
            // Middle web spanning columns
            { cx: width / 3, cy: 120, rads: [30, 60, 90], lines: 5, angleStart: 0, angleEnd: Math.PI * 2 },
            { cx: (width * 2) / 3, cy: 150, rads: [40, 80], lines: 5, angleStart: 0, angleEnd: Math.PI * 2 }
        ];
    }

    // Initialize Spiders
    function initSpiders(width, height) {
        spiders = [
            // Ceiling crawling spiders
            { x: width * 0.15, y: 110, targetX: width * 0.15, targetY: 110, type: 'crawler', speed: 0.5, size: 24, legCycle: 0, dir: 1 },
            { x: width * 0.8, y: 130, targetX: width * 0.8, targetY: 130, type: 'crawler', speed: 0.4, size: 28, legCycle: 1.5, dir: -1 },
            
            // Dangling spiders (drop down later)
            { x: width * 0.35, y: -50, homeY: -50, dropY: height * 0.5, type: 'dangler', speed: 2, size: 32, legCycle: 0, state: 'idle' },
            { x: width * 0.65, y: -50, homeY: -50, dropY: height * 0.6, type: 'dangler', speed: 2.5, size: 30, legCycle: 2, state: 'idle' }
        ];
    }

    // Initialize Dust/Spores
    function initParticles(width, height) {
        particles = [];
        for (let i = 0; i < 40; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: Math.random() * 0.3 + 0.1,
                size: Math.random() * 3 + 1,
                color: Math.random() > 0.5 ? 'rgba(139, 92, 246, 0.4)' : 'rgba(16, 185, 129, 0.3)' // purple/green spores
            });
        }
    }

    function triggerSpiderCaveEasterEgg() {
        if (!canvas) return;
        cutsceneActive = true;
        cutsceneStartTime = Date.now();
        eggOverlay.classList.remove('hidden-egg');
        document.body.classList.remove('shake-screen');

        ctx = canvas.getContext('2d');
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Reset Steve
        steve.x = (canvas.width - steve.width) / 2;
        steve.speed = 3;
        steve.dir = 1;
        steve.panicMode = false;
        steve.yOffset = 0;

        // Populate elements
        initWebs(canvas.width, canvas.height);
        initSpiders(canvas.width, canvas.height);
        initParticles(canvas.width, canvas.height);
        initWebBlocks();

        // Start render loop
        if (eggAnimationFrameId) cancelAnimationFrame(eggAnimationFrameId);
        eggAnimationFrameId = requestAnimationFrame(updateCutscene);
    }

    function resizeCanvas() {
        if (!canvas || !cutsceneActive) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        // Re-anchor entities to floor
        steve.y = canvas.height - 80 - steve.height; // just above bottom letterbox
        if (!steve.panicMode) {
            steve.x = (canvas.width - steve.width) / 2;
        }
    }

    function updateCutscene() {
        if (!cutsceneActive || !ctx || !canvas) return;

        const elapsed = Date.now() - cutsceneStartTime;

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Update cinematic state triggers
        updateTimelineTriggers(elapsed);

        // Render webs
        drawWebs();

        // Render pixel website mockup
        drawWebsite(elapsed);

        // Render particles
        drawParticles();

        // Update & Render Spiders
        drawSpiders(elapsed);

        // Update & Render Steve
        drawSteve();

        // Update subtitle text
        updateSubtitles(elapsed);

        // Loop next frame
        eggAnimationFrameId = requestAnimationFrame(updateCutscene);
    }

    function updateTimelineTriggers(elapsed) {
        // At 14s, danglers start dropping
        if (elapsed >= 14000) {
            spiders.forEach(spider => {
                if (spider.type === 'dangler' && spider.state === 'idle') {
                    spider.state = 'dropping';
                }
            });
        }

        // At 18s, Steve panics, spiders twitch faster
        if (elapsed >= 18000) {
            if (!steve.panicMode) {
                steve.panicMode = true;
                steve.speed = 7;
            }
        }

        // At 27.5s, exit automatically
        if (elapsed >= 27500) {
            closeEasterEgg();
        }
    }

    function updateSubtitles(elapsed) {
        if (!subtitleEl) return;
        let activeSub = null;
        for (let sub of subtitleSequence) {
            if (elapsed >= sub.start && elapsed <= sub.end) {
                activeSub = sub;
                break;
            }
        }

        if (activeSub) {
            subtitleEl.innerText = activeSub.text;
            subtitleEl.classList.add('show');
        } else {
            subtitleEl.classList.remove('show');
        }
    }

    function drawWebs() {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
        ctx.lineWidth = 2;

        webs.forEach(web => {
            // Draw radial lines
            for (let i = 0; i < web.lines; i++) {
                const angle = web.angleStart + (i / (web.lines - 1)) * (web.angleEnd - web.angleStart);
                const maxRad = web.rads[web.rads.length - 1];
                ctx.beginPath();
                ctx.moveTo(web.cx, web.cy);
                ctx.lineTo(web.cx + Math.cos(angle) * maxRad, web.cy + Math.sin(angle) * maxRad);
                ctx.stroke();
            }

            // Draw concentric polygon rings
            web.rads.forEach(rad => {
                ctx.beginPath();
                for (let i = 0; i < web.lines; i++) {
                    const angle = web.angleStart + (i / (web.lines - 1)) * (web.angleEnd - web.angleStart);
                    const tx = web.cx + Math.cos(angle) * rad;
                    const ty = web.cy + Math.sin(angle) * rad;
                    if (i === 0) ctx.moveTo(tx, ty);
                    else ctx.lineTo(tx, ty);
                }
                ctx.stroke();
            });
        });
    }

    function drawParticles() {
        particles = particles.filter(p => {
            if (p.type === 'burst') {
                p.x += p.vx;
                p.y += p.vy;
                p.life -= p.decay;
                if (p.life <= 0) return false;
                ctx.save();
                ctx.fillStyle = p.color;
                ctx.globalAlpha = p.life;
                ctx.fillRect(Math.floor(p.x), Math.floor(p.y), Math.floor(p.size), Math.floor(p.size));
                ctx.restore();
            } else {
                p.x += p.vx;
                p.y += p.vy;

                // wrap around boundaries
                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y > canvas.height - 80) p.y = 80; // keep inside letterbox boundaries

                ctx.fillStyle = p.color;
                ctx.fillRect(Math.floor(p.x), Math.floor(p.y), Math.floor(p.size), Math.floor(p.size));
            }
            return true;
        });
    }

    function spawnWebBlockParticles(bx, by, bw, bh, color) {
        for (let i = 0; i < 35; i++) {
            let px = bx;
            let py = by;
            if (Math.random() > 0.5) {
                px = bx + Math.random() * bw;
                py = Math.random() > 0.5 ? by : by + bh;
            } else {
                px = Math.random() > 0.5 ? bx : bx + bw;
                py = by + Math.random() * bh;
            }

            particles.push({
                x: px,
                y: py,
                vx: (Math.random() - 0.5) * 4,
                vy: (Math.random() - 0.5) * 4,
                size: Math.random() * 4 + 2,
                color: color,
                life: 1.0,
                decay: Math.random() * 0.04 + 0.02,
                type: 'burst'
            });
        }
    }

    function drawWebsite(elapsed) {
        if (!canvas || !websiteImg.complete) return;
        const targetWidth = 400;
        const targetHeight = 242;
        const wx = Math.floor((canvas.width - targetWidth) / 2);
        const wy = Math.floor((canvas.height - targetHeight) / 2 - 40);

        // Draw active web blocks from website_screenshot.png
        webBlocks.forEach(block => {
            if (elapsed >= block.delay) {
                if (!block.active) {
                    block.active = true;
                    if (!block.particlesSpawned) {
                        block.particlesSpawned = true;
                        spawnWebBlockParticles(wx + block.x, wy + block.y, block.w, block.h, '#e2e8f0');
                    }
                }

                // Render specific cropped portion of website_screenshot.png
                ctx.save();
                ctx.imageSmoothingEnabled = false;
                ctx.drawImage(
                    websiteImg,
                    block.sx, block.sy, block.sw, block.sh,
                    wx + block.x, wy + block.y, block.w, block.h
                );
                ctx.restore();
            }
        });
    }

    function drawSpiders(elapsed) {
        spiders.forEach(spider => {
            spider.legCycle += steve.panicMode ? 0.25 : 0.08;

            if (spider.type === 'crawler') {
                // Crawler crawls slowly back and forth
                if (Math.abs(spider.x - spider.targetX) < 5) {
                    // Pick a new random target nearby
                    spider.targetX = spider.x + (Math.random() - 0.5) * 150;
                    spider.targetX = Math.max(100, Math.min(canvas.width - 100, spider.targetX));
                    spider.dir = spider.targetX > spider.x ? 1 : -1;
                }
                spider.x += spider.dir * spider.speed;
            } else if (spider.type === 'dangler') {
                // Dangling logic
                if (spider.state === 'dropping') {
                    spider.y += spider.speed;
                    if (spider.y >= spider.dropY) {
                        spider.y = spider.dropY;
                        spider.state = 'dangling';
                        // Wait/wiggle for 4 seconds, then retreat
                        setTimeout(() => {
                            if (spider.state === 'dangling') spider.state = 'retreating';
                        }, 4000);
                    }
                } else if (spider.state === 'retreating') {
                    spider.y -= spider.speed * 0.6;
                    if (spider.y <= spider.homeY) {
                        spider.y = spider.homeY;
                        spider.state = 'idle';
                    }
                }

                // Draw silk line
                if (spider.y > 0) {
                    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(spider.x, 80); // start at top letterbox boundary
                    ctx.lineTo(spider.x, spider.y);
                    ctx.stroke();
                }
            }

            // Draw pixelated spider
            ctx.save();
            ctx.translate(spider.x, spider.y);
            if (spider.dir === -1) {
                ctx.scale(-1, 1);
            }

            const scale = spider.size / 16; // base size is 16px

            // Thorax/Body (Dark gray blocky)
            ctx.fillStyle = '#1c1b21';
            ctx.fillRect(-6 * scale, -6 * scale, 12 * scale, 10 * scale);

            // Head (black blocky)
            ctx.fillStyle = '#111014';
            ctx.fillRect(4 * scale, -4 * scale, 6 * scale, 7 * scale);

            // Red Eyes
            ctx.fillStyle = '#ef4444';
            ctx.fillRect(8 * scale, -2 * scale, 2 * scale, 2 * scale);
            ctx.fillRect(6 * scale, 1 * scale, 2 * scale, 2 * scale);

            // Draw wiggling blocky legs
            ctx.strokeStyle = '#18171d';
            ctx.lineWidth = Math.max(2, 2 * scale);

            for (let i = 0; i < 4; i++) {
                // Left-side/back legs (relative to translate/scale)
                let angleOffset = Math.sin(spider.legCycle + i * 1.2) * 0.25;
                
                // Frontwards angled legs
                ctx.beginPath();
                ctx.moveTo(0, 0);
                let legX = -12 * scale;
                let legY = (-8 + i * 5) * scale + angleOffset * 20;
                ctx.lineTo(legX / 2, legY / 2);
                ctx.lineTo(legX, legY);
                ctx.stroke();

                // Opposite legs (since scaled/mirrored, we draw on opposite quadrant)
                ctx.beginPath();
                ctx.moveTo(0, 0);
                legX = 14 * scale;
                legY = (-8 + i * 5) * scale - angleOffset * 20;
                ctx.lineTo(legX / 2, legY / 2);
                ctx.lineTo(legX, legY);
                ctx.stroke();
            }

            ctx.restore();
        });
    }

    function drawSteve() {
        if (steve.panicMode) {
            // Panic mode: Steve runs and jumps
            steve.yOffset = Math.abs(Math.sin(Date.now() / 100) * 15);

            // Cycle running frames fast
            steve.frameTimer += 2.5;
            if (steve.frameTimer >= 10) {
                steve.frameTimer = 0;
                steve.frame = (steve.frame + 1) % 4;
            }

            // Steve moving path
            steve.x += steve.dir * steve.speed;

            // Bounce back from boundaries
            const minX = 80;
            const maxX = canvas.width - 80 - steve.width;
            if (steve.x < minX) {
                steve.x = minX;
                steve.dir = 1;
            } else if (steve.x > maxX) {
                steve.x = maxX;
                steve.dir = -1;
            }
        } else {
            // Building/swinging mode: Steve stands still at the center and swings his pickaxe
            steve.x = (canvas.width - steve.width) / 2;
            steve.yOffset = 0;

            // Cycle swinging frames (steve_pickaxe_spritesheet.png)
            steve.frameTimer += 1.5;
            if (steve.frameTimer >= 10) {
                steve.frameTimer = 0;
                steve.frame = (steve.frame + 1) % 4; // 4 frames of swinging
            }
        }

        ctx.save();
        ctx.translate(steve.x + steve.width / 2, steve.y - steve.yOffset + steve.height / 2);
        
        // Flip image context if walking left
        if (steve.dir === -1) {
            ctx.scale(-1, 1);
        }

        // Draw Steve from the appropriate sprite sheet
        const sourceWidth = 512;
        const sourceHeight = 512;
        const sx = (steve.frame % 2) * 512;
        const sy = Math.floor(steve.frame / 2) * 512;

        let imgToDraw;
        if (steve.panicMode) {
            imgToDraw = steveProcessedCanvas || steveImg;
        } else {
            imgToDraw = stevePickaxeProcessedCanvas || stevePickaxeImg;
        }

        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(
            imgToDraw,
            sx, sy,
            sourceWidth, sourceHeight,
            -steve.width / 2, -steve.height / 2,
            steve.width, steve.height
        );

        ctx.restore();
    }

    function closeEasterEgg() {
        cutsceneActive = false;
        if (eggAnimationFrameId) cancelAnimationFrame(eggAnimationFrameId);
        eggOverlay.classList.add('hidden-egg');
        document.body.classList.remove('shake-screen');
        window.removeEventListener('resize', resizeCanvas);
        if (subtitleEl) {
            subtitleEl.innerText = '';
            subtitleEl.classList.remove('show');
        }
    }

    if (eggOverlay) {
        // Clicking anywhere exits early
        eggOverlay.addEventListener('click', closeEasterEgg);
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !eggOverlay.classList.contains('hidden-egg')) {
            closeEasterEgg();
        }
    });

    if (window.lucide) {
        lucide.createIcons();
    }

    // ========================================================
    // PROJECTS / SUBMISSIONS (WHATSAPP CHAT & MEETINGS) LOGIC
    // ========================================================
    let syncedContacts = [];
    let chatGroups = [];
    let activeGroupId = null;
    let submissionsInitialized = false;
    let submissionsActive = false;

    const MOCK_CONTACTS = [
        { name: "Aditya Kumar", email: "aditya.kumar@vit.edu", avatar: "AK", role: "Classmate" },
        { name: "Rohan Verma", email: "rohan.verma@vit.edu", avatar: "RV", role: "Classmate" },
        { name: "Shruti Iyer", email: "shruti.iyer@vit.edu", avatar: "SI", role: "Classmate" },
        { name: "Dr. Suresh Ramasamy", email: "suresh.ramasamy@vit.edu", avatar: "SR", role: "Professor" },
        { name: "Prof. Priya Nair", email: "priya.nair@vit.edu", avatar: "PN", role: "Professor" },
        { name: "Meera Sen", email: "meera.sen@vit.edu", avatar: "MS", role: "Project Partner" }
    ];

    window.initSubmissionsChatView = async function() {
        submissionsActive = true;
        if (submissionsInitialized) {
            await loadChatData();
            renderChatGroups();
            return;
        }

        // Bind sidebar controls
        const btnSyncContacts = document.getElementById('btn-sync-contacts');
        const btnCreateChatGroup = document.getElementById('btn-create-chatgroup');
        const btnCloseGroupModal = document.getElementById('btn-close-group-modal');
        const btnCancelGroupModal = document.getElementById('btn-cancel-group-modal');
        const btnSubmitGroupModal = document.getElementById('btn-submit-group-modal');
        const groupModalOverlay = document.getElementById('chat-group-modal-overlay');
        const chatGroupSearch = document.getElementById('chat-group-search');

        // Bind active chat controls
        const btnChatScheduleMeeting = document.getElementById('btn-chat-schedule-meeting');
        const btnDeleteActiveGroup = document.getElementById('btn-delete-active-group');
        const btnChatSend = document.getElementById('btn-chat-send');
        const chatMessageInput = document.getElementById('chat-message-input');
        const chatMessageType = document.getElementById('chat-message-type');
        const chatMessagesContainer = document.getElementById('chat-messages-container');

        // Bind meeting modal controls
        const meetingModalOverlay = document.getElementById('chat-meeting-modal-overlay');
        const btnCloseMeetingModal = document.getElementById('btn-close-meeting-modal');
        const btnCancelMeetingModal = document.getElementById('btn-cancel-meeting-modal');
        const btnSubmitMeetingModal = document.getElementById('btn-submit-meeting-modal');

        // Load persisted data
        await loadChatData();
        renderChatGroups();
        renderContactsList();

        // Integrate/Sync Contacts
        if (btnSyncContacts) {
            btnSyncContacts.addEventListener('click', async () => {
                if ('contacts' in navigator && 'ContactsManager' in window) {
                    const props = ['name', 'email'];
                    try {
                        const contacts = await navigator.contacts.select(props, { multiple: true });
                        if (contacts && contacts.length > 0) {
                            syncedContacts = contacts.map(c => {
                                const nameVal = (c.name && c.name[0]) ? c.name[0] : 'Device Contact';
                                const emailVal = (c.email && c.email[0]) ? c.email[0] : 'No Email';
                                return {
                                    name: nameVal,
                                    email: emailVal,
                                    avatar: nameVal.substring(0, 2).toUpperCase(),
                                    role: 'Device Contact'
                                };
                            });
                            localStorage.setItem('gnosis_synced_contacts_' + currentUserEmail, JSON.stringify(syncedContacts));
                            renderContactsList();
                            showToast(`Successfully integrated ${syncedContacts.length} contacts from your device!`, "success");
                        } else {
                            showToast("No contacts selected from device.", "info");
                        }
                    } catch (err) {
                        console.error('Contact Picker API error:', err);
                        showContactPermissionModal();
                    }
                } else {
                    // Fallback to custom permission modal (since standard desktop browsers often don't support the API)
                    showContactPermissionModal();
                }
            });
        }

        function showContactPermissionModal() {
            let overlay = document.getElementById('contact-permission-overlay');
            if (!overlay) {
                overlay = document.createElement('div');
                overlay.id = 'contact-permission-overlay';
                overlay.style.position = 'fixed';
                overlay.style.inset = '0';
                overlay.style.background = 'rgba(0, 0, 0, 0.7)';
                overlay.style.backdropFilter = 'blur(8px)';
                overlay.style.display = 'flex';
                overlay.style.alignItems = 'center';
                overlay.style.justifyContent = 'center';
                overlay.style.zIndex = '13000';
                overlay.style.fontFamily = "'Outfit', sans-serif";
                document.body.appendChild(overlay);
            }

            overlay.innerHTML = `
                <div style="background: #1e1e2f; border: 1px solid rgba(255,255,255,0.1); border-radius: 16px; padding: 24px; width: 360px; text-align: center; box-shadow: 0 20px 40px rgba(0,0,0,0.5); animation: fadeIn 0.3s ease;">
                    <div style="width: 60px; height: 60px; border-radius: 50%; background: rgba(139, 92, 246, 0.15); display: flex; align-items: center; justify-content: center; margin: 0 auto 16px auto; color: #a78bfa;">
                        <i data-lucide="shield-alert" style="width: 32px; height: 32px;"></i>
                    </div>
                    <h3 style="margin: 0 0 8px 0; color: #ffffff; font-size: 1.15rem; font-weight: 700;">Access Contacts?</h3>
                    <p style="margin: 0 0 24px 0; color: #94a3b8; font-size: 0.85rem; line-height: 1.5;">Gnosis needs access to your contacts list to easily add classmates, professors, and project partners to your project groups.</p>
                    <div style="display: flex; gap: 12px; justify-content: center;">
                        <button id="btn-contacts-deny" style="flex: 1; padding: 10px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; color: #ffffff; cursor: pointer; font-weight: 600; font-size: 0.85rem; transition: background 0.2s;">Don't Allow</button>
                        <button id="btn-contacts-allow" style="flex: 1; padding: 10px; background: #8b5cf6; border: none; border-radius: 8px; color: #ffffff; cursor: pointer; font-weight: 600; font-size: 0.85rem; transition: background 0.2s;">Allow Access</button>
                    </div>
                </div>
            `;

            if (window.lucide) lucide.createIcons();

            document.getElementById('btn-contacts-deny').addEventListener('click', () => {
                overlay.style.display = 'none';
                showToast("Contacts access denied.", "error");
            });

            document.getElementById('btn-contacts-allow').addEventListener('click', () => {
                overlay.style.display = 'none';
                syncedContacts = [...MOCK_CONTACTS];
                localStorage.setItem('gnosis_synced_contacts_' + currentUserEmail, JSON.stringify(syncedContacts));
                renderContactsList();
                showToast("Contacts synced successfully!", "success");
            });

            overlay.style.display = 'flex';
        }

        // Open/Close Create Group Modal
        if (btnCreateChatGroup) {
            btnCreateChatGroup.addEventListener('click', () => {
                if (syncedContacts.length === 0) {
                    showToast("Please integrate contacts first!", "info");
                    return;
                }
                if (groupModalOverlay) groupModalOverlay.classList.remove('hidden-view');
                const groupNameInput = document.getElementById('new-group-name-input');
                if (groupNameInput) {
                    groupNameInput.value = '';
                    groupNameInput.focus();
                }
            });
        }

        const closeGroupModal = () => {
            if (groupModalOverlay) groupModalOverlay.classList.add('hidden-view');
        };
        if (btnCloseGroupModal) btnCloseGroupModal.addEventListener('click', closeGroupModal);
        if (btnCancelGroupModal) btnCancelGroupModal.addEventListener('click', closeGroupModal);

        // Submit Group Creation
        if (btnSubmitGroupModal) {
            btnSubmitGroupModal.addEventListener('click', async () => {
                const groupNameInput = document.getElementById('new-group-name-input');
                const name = groupNameInput ? groupNameInput.value.trim() : '';
                if (!name) {
                    showToast("Please enter a group name", "error");
                    return;
                }

                // Gather checked members
                const checked = [];
                document.querySelectorAll('.modal-contact-check:checked').forEach(chk => {
                    checked.push(chk.value);
                });

                if (checked.length === 0) {
                    showToast("Please select at least one member", "error");
                    return;
                }

                // Add Me to group members
                const members = ["Me", ...checked];

                try {
                    const res = await fetch('/api/chatgroups', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ name, members })
                    });
                    const data = await res.json();
                    if (data.success) {
                        chatGroups.push(data.group);
                        renderChatGroups();
                        selectChatGroup(data.group.id);
                        closeGroupModal();
                        showToast("Group created successfully!", "success");
                    } else {
                        showToast(data.message, 'error');
                    }
                } catch (e) {
                    console.error(e);
                    showToast("Failed to create group on server.", "error");
                }
            });
        }

        // Search Groups
        if (chatGroupSearch) {
            chatGroupSearch.addEventListener('input', (e) => {
                const q = e.target.value.toLowerCase();
                renderChatGroups(q);
            });
        }

        // Send Message
        const sendMessage = async () => {
            if (!activeGroupId) return;
            const text = chatMessageInput ? chatMessageInput.value.trim() : '';
            const type = chatMessageType ? chatMessageType.value : 'text';

            if (!text && type === 'text') return;

            let msgText = text;
            let fileData = null;

            if (type === 'file') {
                const fileName = text || "Project_Report_Final_Draft.pdf";
                msgText = `📄 Sent file: ${fileName}`;
                fileData = { name: fileName, size: "2.4 MB" };
            }

            const sender = currentUserEmail.split('@')[0]; // Use user email prefix as name in group

            try {
                const res = await fetch(`/api/chatgroups/${activeGroupId}/messages`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        sender: sender,
                        text: msgText,
                        type: type,
                        file: fileData
                    })
                });
                const data = await res.json();
                if (data.success) {
                    // Update locally
                    const idx = chatGroups.findIndex(g => g.id === activeGroupId);
                    if (idx !== -1) {
                        chatGroups[idx] = data.group;
                    }
                    renderChatGroups();
                    renderActiveGroupMessages();
                    if (chatMessageInput) chatMessageInput.value = '';
                } else {
                    showToast(data.message, 'error');
                }
            } catch (e) {
                console.error(e);
                showToast("Failed to send message.", "error");
            }
        };

        if (btnChatSend) btnChatSend.addEventListener('click', sendMessage);
        if (chatMessageInput) {
            chatMessageInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    sendMessage();
                }
            });
        }

        // Open Organize Meeting Modal
        if (btnChatScheduleMeeting) {
            btnChatScheduleMeeting.addEventListener('click', () => {
                if (!activeGroupId) return;
                if (meetingModalOverlay) meetingModalOverlay.classList.remove('hidden-view');
                const titleInput = document.getElementById('new-meeting-title');
                if (titleInput) {
                    titleInput.value = '';
                    titleInput.focus();
                }
                const dateInput = document.getElementById('new-meeting-date');
                if (dateInput) {
                    const today = new Date().toISOString().split('T')[0];
                    dateInput.value = today;
                }
                const timeInput = document.getElementById('new-meeting-time');
                if (timeInput) {
                    timeInput.value = "10:00";
                }
                const linkInput = document.getElementById('new-meeting-link');
                if (linkInput) {
                    // Default to user's video calling application running locally (port 5002) with dynamic room
                    linkInput.value = `http://localhost:5002/video-call?room=${activeGroupId}`;
                }
            });
        }

        const closeMeetingModal = () => {
            if (meetingModalOverlay) meetingModalOverlay.classList.add('hidden-view');
        };
        if (btnCloseMeetingModal) btnCloseMeetingModal.addEventListener('click', closeMeetingModal);
        if (btnCancelMeetingModal) btnCancelMeetingModal.addEventListener('click', closeMeetingModal);

        // Schedule Meeting Submit
        if (btnSubmitMeetingModal) {
            btnSubmitMeetingModal.addEventListener('click', async () => {
                const titleInput = document.getElementById('new-meeting-title');
                const dateInput = document.getElementById('new-meeting-date');
                const timeInput = document.getElementById('new-meeting-time');
                const linkInput = document.getElementById('new-meeting-link');

                const title = titleInput ? titleInput.value.trim() : '';
                const date = dateInput ? dateInput.value : '';
                const time = timeInput ? timeInput.value : '';
                const link = linkInput ? linkInput.value.trim() : `http://localhost:5002/video-call?room=${activeGroupId}`;

                if (!title || !date || !time) {
                    showToast("Please fill in meeting details", "error");
                    return;
                }

                const msgText = `📅 Scheduled meeting: ${title}`;
                const meetingData = {
                    title: title,
                    date: date,
                    time: time,
                    link: link,
                    addedToCalendar: false
                };

                const sender = currentUserEmail.split('@')[0];

                try {
                    const res = await fetch(`/api/chatgroups/${activeGroupId}/messages`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            sender: sender,
                            text: msgText,
                            type: 'meeting',
                            meeting: meetingData
                        })
                    });
                    const data = await res.json();
                    if (data.success) {
                        const idx = chatGroups.findIndex(g => g.id === activeGroupId);
                        if (idx !== -1) {
                            chatGroups[idx] = data.group;
                        }
                        renderChatGroups();
                        renderActiveGroupMessages();
                        closeMeetingModal();
                        showToast("Meeting scheduled!", "success");
                    } else {
                        showToast(data.message, 'error');
                    }
                } catch (e) {
                    console.error(e);
                    showToast("Failed to schedule meeting.", "error");
                }
            });
        }

        // Delete Active Group
        if (btnDeleteActiveGroup) {
            btnDeleteActiveGroup.addEventListener('click', async () => {
                if (!activeGroupId) return;
                if (confirm("Are you sure you want to delete this project chatgroup? All messages will be permanently lost.")) {
                    try {
                        const res = await fetch(`/api/chatgroups/${activeGroupId}`, {
                            method: 'DELETE'
                        });
                        const data = await res.json();
                        if (data.success) {
                            chatGroups = chatGroups.filter(g => g.id !== activeGroupId);
                            activeGroupId = null;
                            renderChatGroups();
                            
                            const welcomeScreen = document.getElementById('chat-welcome-screen');
                            if (welcomeScreen) welcomeScreen.style.zIndex = '5';
                            showToast("Group deleted successfully.", "info");
                        } else {
                            showToast(data.message, 'error');
                        }
                    } catch (e) {
                        console.error(e);
                        showToast("Failed to delete group on server.", "error");
                    }
                }
            });
        }

        submissionsInitialized = true;
    };

    async function loadChatData() {
        const storedContacts = localStorage.getItem('gnosis_synced_contacts_' + currentUserEmail);
        syncedContacts = storedContacts ? JSON.parse(storedContacts) : [];

        try {
            const res = await fetch('/api/chatgroups');
            const data = await res.json();
            if (data.success) {
                chatGroups = data.groups;
            }
        } catch (e) {
            console.error('Failed to load chatgroups from API:', e);
        }
    }

    function renderContactsList() {
        const container = document.getElementById('modal-contacts-checkboxes');
        if (!container) return;

        if (syncedContacts.length === 0) {
            container.innerHTML = `<div style="font-size:0.8rem; color:#64748b; text-align:center; padding:10px;">No integrated contacts yet. Click "Integrate Contacts" first.</div>`;
            return;
        }

        container.innerHTML = syncedContacts.map(c => `
            <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-size:0.85rem; padding:4px 0; color:#cbd5e1;">
                <input type="checkbox" class="modal-contact-check" value="${c.name}" style="accent-color:#8b5cf6;" />
                <span>${c.name} <small style="color:#64748b; font-size:0.75rem;">(${c.role})</small></span>
            </label>
        `).join('');
    }

    function renderChatGroups(query = '') {
        const container = document.getElementById('chat-groups-list');
        if (!container) return;

        // Filter groups where the current user is a member
        const userPrefix = currentUserEmail.split('@')[0];
        const filtered = chatGroups.filter(g => {
            const matchesQuery = g.name.toLowerCase().includes(query);
            const isMember = g.members.some(m => m.toLowerCase() === 'me' || m.toLowerCase() === userPrefix.toLowerCase() || m.toLowerCase() === currentUserEmail.toLowerCase());
            return matchesQuery && isMember;
        });

        if (filtered.length === 0) {
            container.innerHTML = `<div style="font-size:0.85rem; color:#64748b; text-align:center; padding:30px 10px;">No groups found. Create a group to start project discussions!</div>`;
            return;
        }

        container.innerHTML = filtered.map(g => {
            const isActive = g.id === activeGroupId ? 'active' : '';
            const initial = g.name.substring(0, 2).toUpperCase();
            return `
                <div class="chat-group-item ${isActive}" onclick="selectChatGroup('${g.id}')">
                    <div class="chat-group-avatar">${initial}</div>
                    <div class="chat-group-details">
                        <div class="chat-group-meta">
                            <h4 class="chat-group-name">${g.name}</h4>
                            <span class="chat-group-time">${g.lastTime || ''}</span>
                        </div>
                        <p class="chat-group-last-msg">${g.lastMessage || 'No messages'}</p>
                    </div>
                </div>
            `;
        }).join('');
    }

    window.selectChatGroup = function(groupId) {
        activeGroupId = groupId;
        
        // Update active class in sidebar items
        document.querySelectorAll('.chat-group-item').forEach(item => {
            item.classList.remove('active');
        });
        
        renderChatGroups();

        const activeGroup = chatGroups.find(g => g.id === activeGroupId);
        if (!activeGroup) return;

        // Hide welcome screen
        const welcomeScreen = document.getElementById('chat-welcome-screen');
        if (welcomeScreen) welcomeScreen.style.zIndex = '-1';

        // Update header
        const headerTitle = document.getElementById('active-chat-group-title');
        const headerSubtitle = document.getElementById('active-chat-group-subtitle');

        if (headerTitle) headerTitle.textContent = activeGroup.name;
        if (headerSubtitle) headerSubtitle.textContent = "Members: " + activeGroup.members.join(', ');

        renderActiveGroupMessages();

        if (window.lucide) lucide.createIcons();
    };

    function renderActiveGroupMessages() {
        const container = document.getElementById('chat-messages-container');
        if (!container) return;

        const activeGroup = chatGroups.find(g => g.id === activeGroupId);
        if (!activeGroup || !activeGroup.messages) {
            container.innerHTML = '';
            return;
        }

        const userPrefix = currentUserEmail.split('@')[0].toLowerCase();

        container.innerHTML = activeGroup.messages.map((m, idx) => {
            if (m.type === 'system') {
                return `<div class="chat-message-row system" style="align-self: center; margin-bottom: 8px;">
                    <div class="chat-msg-bubble system" style="background: transparent; color: #64748b; font-size: 0.72rem; font-style: italic; padding: 4px; border: none; box-shadow: none;">
                        ${m.text}
                    </div>
                </div>`;
            }

            const isSent = m.sender.toLowerCase() === 'me' || m.sender.toLowerCase() === userPrefix || m.sender.toLowerCase() === currentUserEmail.toLowerCase();
            const rowClass = isSent ? 'sent' : 'received';
            const senderSpan = isSent ? '' : `<span class="chat-msg-sender">${m.sender}</span>`;

            let innerContent = m.text;

            if (m.type === 'file') {
                innerContent = `
                    <div style="font-weight:600; margin-bottom:4px;">Shared a file</div>
                    <div class="chat-file-card">
                        <i data-lucide="file-text" style="width:24px; height:24px; color:#c4b5fd; flex-shrink:0;"></i>
                        <div style="min-width:0; flex:1;">
                            <div style="font-size:0.8rem; font-weight:600; color:#fff; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${m.file?.name || 'File.pdf'}</div>
                            <div style="font-size:0.7rem; color:#94a3b8;">${m.file?.size || 'Unknown size'}</div>
                        </div>
                    </div>
                `;
            } else if (m.type === 'meeting') {
                const meet = m.meeting || {};
                const isAdded = meet.addedToCalendar;
                const buttonHtml = isAdded 
                    ? `<button class="chat-meeting-btn added" disabled><i data-lucide="check" style="width:12px; height:12px;"></i> Added to Calendar</button>`
                    : `<button class="chat-meeting-btn" onclick="addChatMeetingToCalendar('${activeGroupId}', '${m.id}', event)"><i data-lucide="calendar-plus" style="width:12px; height:12px;"></i> Add to Calendar</button>`;

                innerContent = `
                    <div class="chat-meeting-card">
                        <h5 class="chat-meeting-title">📅 Meeting: ${meet.title}</h5>
                        <div class="chat-meeting-detail">
                            <i data-lucide="calendar" style="width:12px; height:12px; color:#a78bfa;"></i>
                            <span>Date: ${meet.date}</span>
                        </div>
                        <div class="chat-meeting-detail">
                            <i data-lucide="clock" style="width:12px; height:12px; color:#a78bfa;"></i>
                            <span>Time: ${meet.time}</span>
                        </div>
                        <div class="chat-meeting-detail">
                            <i data-lucide="video" style="width:12px; height:12px; color:#a78bfa;"></i>
                            <a href="${meet.link}" target="_blank" style="color:#c4b5fd; text-decoration:underline; font-size:0.75rem; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">Join Video Call</a>
                        </div>
                        ${buttonHtml}
                    </div>
                `;
            }

            return `
                <div class="chat-message-row ${rowClass}">
                    <div class="chat-msg-bubble">
                        ${senderSpan}
                        <div>${innerContent}</div>
                        <div class="chat-msg-meta">
                            <span>${m.time}</span>
                            ${isSent ? '<i data-lucide="check-check" style="width:12px; height:12px; color:#c4b5fd;"></i>' : ''}
                        </div>
                        <button class="chat-msg-delete-btn" onclick="deleteChatMessage('${activeGroup.id}', '${m.id}', event)" title="Delete message">
                            <i data-lucide="x" style="width:10px; height:10px;"></i>
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        // Scroll to bottom
        container.scrollTop = container.scrollHeight;

        if (window.lucide) lucide.createIcons();
    }

    window.deleteChatMessage = async function(groupId, msgId, event) {
        if (event) event.stopPropagation();

        try {
            const res = await fetch(`/api/chatgroups/${groupId}/messages/${msgId}`, {
                method: 'DELETE'
            });
            const data = await res.json();
            if (data.success) {
                const idx = chatGroups.findIndex(g => g.id === groupId);
                if (idx !== -1) {
                    chatGroups[idx] = data.group;
                }
                renderChatGroups();
                if (activeGroupId === groupId) {
                    renderActiveGroupMessages();
                }
                showToast("Message deleted.", "info");
            } else {
                showToast(data.message, 'error');
            }
        } catch (e) {
            console.error(e);
            showToast("Failed to delete message on server.", "error");
        }
    };

    window.addChatMeetingToCalendar = async function(groupId, msgId, event) {
        if (event) event.stopPropagation();

        const group = chatGroups.find(g => g.id === groupId);
        if (!group) return;

        const msg = group.messages.find(m => m.id === msgId);
        if (!msg || msg.type !== 'meeting' || !msg.meeting) return;

        const meet = msg.meeting;

        try {
            const res = await fetch('/api/reminders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: currentUserEmail,
                    text: `[Meeting] ${meet.title}`,
                    date: meet.date,
                    category: 'Academic Calendar',
                    time: meet.time,
                    duration: 60,
                    allDay: false,
                    remarks: `Link: ${meet.link} (Organized via Project Chatgroup "${group.name}")`
                })
            });

            const data = await res.json();
            if (data.success) {
                // Update message state on backend
                const updateRes = await fetch(`/api/chatgroups/${groupId}/messages/${msgId}`, {
                    method: 'DELETE'
                });
                
                meet.addedToCalendar = true;
                const reAddRes = await fetch(`/api/chatgroups/${groupId}/messages`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        sender: msg.sender,
                        text: msg.text,
                        type: 'meeting',
                        meeting: meet
                    })
                });

                const reAddData = await reAddRes.json();
                if (reAddData.success) {
                    const idx = chatGroups.findIndex(g => g.id === groupId);
                    if (idx !== -1) {
                        chatGroups[idx] = reAddData.group;
                    }
                    renderActiveGroupMessages();
                }

                // Refresh calendar lists
                if (typeof fetchEvents === 'function') {
                    await fetchEvents();
                }
                if (typeof updateView === 'function') {
                    updateView();
                }
                if (typeof renderSidebarMiniCalendar === 'function') {
                    renderSidebarMiniCalendar();
                }

                showToast("Meeting added to your study planner calendar!", "success");
            } else {
                showToast(data.message, 'error');
            }
        } catch (err) {
            console.error(err);
            showToast('Failed to add meeting to calendar.', 'error');
        }
    };

    // Poll groups/messages for real-user chat updates every 3 seconds
    setInterval(async () => {
        if (submissionsActive && activeTab === 'submissions') {
            await loadChatData();
            renderChatGroups();
            if (activeGroupId) {
                renderActiveGroupMessages();
            }
        }
    }, 3000);

    if (window.lucide) {
        lucide.createIcons();
    }
});
