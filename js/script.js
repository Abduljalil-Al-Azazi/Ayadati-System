document.addEventListener("DOMContentLoaded", function () {
    injectHeader();
    injectFooter();
    initHeaderScroll();
    initMobileMenu();
    initFadeUp();
    initScrollToTop();
    setupBookingForm();
    displayAppointments();
    setupClearAllButton();
    setupContactForm();
    setMinimumDate();
});

/* ══════════════════════════════════════
   REUSABLE COMPONENTS
   ══════════════════════════════════════ */

/**
 * Returns the current page filename to mark the active nav link
 */
function getCurrentPage() {
    const path = window.location.pathname;
    const page = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
    return page;
}

/**
 * Generates the shared header/navbar HTML
 */
function injectHeader() {
    const headerEl = document.getElementById('mainHeader');
    if (!headerEl) return;

    const currentPage = getCurrentPage();

    const navLinks = [
        { href: 'index.html', label: 'الرئيسية' },
        { href: 'services.html', label: 'الأقسام الطبية' },
        { href: 'doctors.html', label: 'طاقمنا الطبي' },
        { href: 'booking.html', label: 'بوابة الحجز' },
        { href: 'appointments.html', label: 'سجل المواعيد' },
        { href: 'contact.html', label: 'العناية بالمراجعين' }
    ];

    const navLinksHTML = navLinks.map(function (link) {
        const activeClass = currentPage === link.href ? ' class="active"' : '';
        return '<a href="' + link.href + '"' + activeClass + '>' + link.label + '</a>';
    }).join('\n            ');

    headerEl.innerHTML = '\
    <div class="container nav-container">\
        <a href="index.html" class="logo" aria-label="عيادتي - الصفحة الرئيسية">\
            <div class="logo-icon">\
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M2 12h20"/></svg>\
            </div>\
            عيادتي\
        </a>\
        <button class="menu-toggle" id="menuToggle" aria-label="فتح القائمة" aria-expanded="false">\
            <span></span><span></span><span></span>\
        </button>\
        <nav class="navbar" id="navbar" role="navigation" aria-label="التنقل الرئيسي">\
            ' + navLinksHTML + '\
        </nav>\
    </div>';
}

/**
 * Generates the shared footer HTML
 */
function injectFooter() {
    const footerEl = document.getElementById('mainFooter');
    if (!footerEl) return;

    footerEl.innerHTML = `
    <div class="container">
        <div class="footer-grid">
            <div class="footer-brand">
                <div class="logo">
                    <div class="logo-icon">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M12 2v20M2 12h20"/>
                        </svg>
                    </div>
                    عيادتي
                </div>
                <p>نظام حجز مواعيد طبية إلكتروني يوفر تجربة سلسة وسريعة لجميع المرضى.</p>
            </div>
            <div>
                <h4>روابط سريعة</h4>
                <div class="footer-links">
                    <a href="index.html">الرئيسية</a>
                    <a href="services.html">الأقسام الطبية</a>
                    <a href="doctors.html">طاقمنا الطبي</a>
                    <a href="booking.html">بوابة الحجز</a>
                </div>
            </div>
            <div>
                <h4>خدمة العملاء</h4>
                <div class="footer-links">
                    <a href="contact.html">العناية بالمراجعين</a>
                    <a href="tel:+966112345678">📞 966112345678</a>
                    <a href="mailto:info@ayadati.com.sa">✉ info@ayadati.com.sa</a>
                    <a href="#">📍 طريق الملك فهد، العليا، الرياض</a>
                </div>
            </div>
        </div>
        <div class="footer-bottom">
            <p>© 2026 عيادتي - تم تطوير هذا النظام كنموذج تطبيقي للحجوزات الطبية</p>
            <span>تصميم وتطوير بأعلى المعايير</span>
        </div>
    </div>`;
}

/* ══════════════════════════════════════
   SHARED UI BEHAVIORS
   ══════════════════════════════════════ */

/**
 * Header scroll effect — adds 'scrolled' class on scroll
 */
function initHeaderScroll() {
    var header = document.getElementById('mainHeader');
    if (!header) return;

    window.addEventListener('scroll', function () {
        header.classList.toggle('scrolled', window.scrollY > 50);
    });
}

/**
 * Mobile hamburger menu toggle
 * - Toggles 'open' class on both navbar AND menuToggle (for X animation)
 * - Closes menu when clicking a nav link
 * - Closes menu when clicking outside
 */
function initMobileMenu() {
    var menuToggle = document.getElementById('menuToggle');
    var navbar = document.getElementById('navbar');
    if (!menuToggle || !navbar) return;

    function closeMenu() {
        navbar.classList.remove('open');
        menuToggle.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
    }

    function toggleMenu() {
        navbar.classList.toggle('open');
        menuToggle.classList.toggle('open');
        var isOpen = navbar.classList.contains('open');
        menuToggle.setAttribute('aria-expanded', isOpen);
    }

    menuToggle.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleMenu();
    });

    // Close menu when clicking a nav link
    navbar.addEventListener('click', function (e) {
        if (e.target.tagName === 'A') {
            closeMenu();
        }
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
        if (!navbar.contains(e.target) && !menuToggle.contains(e.target)) {
            closeMenu();
        }
    });
}

/**
 * Fade-up animation on scroll using IntersectionObserver
 * (Added Staggered Delay)
 */
function initFadeUp() {
    var fadeEls = document.querySelectorAll('.fade-up');
    if (fadeEls.length === 0) return;

    var observer = new IntersectionObserver(function (entries) {
        var visibleEntries = entries.filter(function(e) { return e.isIntersecting; });
        visibleEntries.forEach(function (entry, index) {
            setTimeout(function() {
                entry.target.classList.add('visible');
            }, index * 100);
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.15 });

    fadeEls.forEach(function (el) {
        observer.observe(el);
    });
}

/* ══════════════════════════════════════
   BOOKING FORM
   ══════════════════════════════════════ */

function setMinimumDate() {
    var dateInput = document.getElementById("date");

    if (dateInput) {
        var today = new Date();
        var year = today.getFullYear();
        var month = String(today.getMonth() + 1).padStart(2, "0");
        var day = String(today.getDate()).padStart(2, "0");
        dateInput.min = year + "-" + month + "-" + day;
    }
}

function setupBookingForm() {
    var bookingForm = document.getElementById("bookingForm");

    if (!bookingForm) return;

    var deptSelect = document.getElementById("department");
    var doctorSelect = document.getElementById("doctor");
    if (deptSelect && doctorSelect) {
        var doctorOptions = {
            "الطب العام": ["د. أحمد سالم - طبيب عام"],
            "طب الأسنان": ["د. خالد منصور - طب الأسنان"],
            "طب الأطفال": ["د. مريم علي - طب الأطفال"],
            "التحاليل الطبية": ["د. محمد فؤاد - تحاليل طبية"],
            "الاستشارات الطبية": ["د. سارة ناصر - استشارات طبية"],
            "متابعة الحالات": ["د. ندى حسن - متابعة الحالات"]
        };

        deptSelect.addEventListener("change", function() {
            var selectedDept = this.value;
            doctorSelect.innerHTML = '<option value="">اختر الطبيب</option>';
            var docsToRender = doctorOptions[selectedDept] || [
                "د. أحمد سالم - طبيب عام", "د. مريم علي - طب الأطفال", 
                "د. خالد منصور - طب الأسنان", "د. سارة ناصر - استشارات طبية", 
                "د. محمد فؤاد - تحاليل طبية", "د. ندى حسن - متابعة الحالات"
            ];
            
            docsToRender.forEach(function(doc) {
                var option = document.createElement("option");
                option.value = doc.split(" - ")[0];
                option.textContent = doc;
                doctorSelect.appendChild(option);
            });
        });
    }

    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();

        clearErrors();

        var fullName = document.getElementById("fullName").value.trim();
        var phone = document.getElementById("phone").value.trim();
        var email = document.getElementById("email").value.trim();
        var department = document.getElementById("department").value;
        var doctor = document.getElementById("doctor").value;
        var date = document.getElementById("date").value;
        var time = document.getElementById("time").value;
        var notes = document.getElementById("notes").value.trim();

        var isValid = true;

        if (fullName.length < 3) {
            showError("nameError", "يرجى إدخال الاسم الكامل بشكل صحيح.");
            isValid = false;
        }

        if (!/^[0-9]{7,15}$/.test(phone)) {
            showError("phoneError", "يرجى إدخال رقم هاتف صحيح من 7 إلى 15 رقمًا.");
            isValid = false;
        }

        if (!validateEmail(email)) {
            showError("emailError", "يرجى إدخال بريد إلكتروني صحيح.");
            isValid = false;
        }

        if (department === "") {
            showError("departmentError", "يرجى اختيار القسم الطبي.");
            isValid = false;
        }

        if (doctor === "") {
            showError("doctorError", "يرجى اختيار الطبيب.");
            isValid = false;
        }

        if (date === "") {
            showError("dateError", "يرجى اختيار تاريخ الموعد.");
            isValid = false;
        }

        if (time === "") {
            showError("timeError", "يرجى اختيار وقت الموعد.");
            isValid = false;
        }

        if (!isValid) return;

        var appointment = {
            id: Date.now(),
            fullName: fullName,
            phone: phone,
            email: email,
            department: department,
            doctor: doctor,
            date: date,
            time: time,
            notes: notes,
            createdAt: new Date().toLocaleString("ar")
        };

        var appointments = getAppointments();
        appointments.push(appointment);
        localStorage.setItem("appointments", JSON.stringify(appointments));

        showToast("تم إرسال طلب الحجز بنجاح، سيتم تحويلك لصفحة الحجوزات.", "success");

        bookingForm.reset();
        setMinimumDate();

        setTimeout(function () {
            window.location.href = "appointments.html";
        }, 2000);
    });
}

/* ══════════════════════════════════════
   FORM UTILITIES
   ══════════════════════════════════════ */

/**
 * Sanitize string to prevent XSS when inserting into HTML
 */
function sanitizeHTML(str) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
}

function formatDateArabic(dateString) {
    if (!dateString) return "غير محدد";
    try {
        var date = new Date(dateString);
        return new Intl.DateTimeFormat('ar-EG', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        }).format(date);
    } catch(e) {
        return dateString;
    }
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(elementId, message) {
    var errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function clearErrors() {
    var errors = document.querySelectorAll(".error-message");
    errors.forEach(function (error) {
        error.textContent = "";
    });
}

/* ══════════════════════════════════════
   APPOINTMENTS
   ══════════════════════════════════════ */

function getAppointments() {
    return JSON.parse(localStorage.getItem("appointments")) || [];
}

function displayAppointments(skipSkeleton) {
    var container = document.getElementById("appointmentsContainer");

    if (!container) return;

    var appointments = getAppointments();

    if (appointments.length === 0) {
        container.innerHTML = '\
            <div class="empty-state">\
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="9" y1="15" x2="15" y2="15"></line></svg>\
                <h3>لا توجد حجوزات حاليًا</h3>\
                <p>قم بإضافة حجز جديد من صفحة حجز موعد.</p>\
            </div>';
        return;
    }

    function renderCards() {
        container.innerHTML = appointments.map(function (appointment) {
            var name = sanitizeHTML(appointment.fullName);
            var phone = sanitizeHTML(appointment.phone);
            var email = sanitizeHTML(appointment.email);
            var dept = sanitizeHTML(appointment.department);
            var doc = sanitizeHTML(appointment.doctor);
            var date = sanitizeHTML(formatDateArabic(appointment.date));
            var time = sanitizeHTML(appointment.time);
            var notes = sanitizeHTML(appointment.notes || "لا توجد ملاحظات");
            var created = sanitizeHTML(appointment.createdAt);

            return '\
                <div class="appointment-card fade-up visible">\
                    <h3>' + name + '</h3>\
                    <p><strong>رقم الهاتف:</strong> ' + phone + '</p>\
                    <p><strong>البريد الإلكتروني:</strong> ' + email + '</p>\
                    <p><strong>القسم:</strong> ' + dept + '</p>\
                    <p><strong>الطبيب:</strong> ' + doc + '</p>\
                    <p><strong>التاريخ:</strong> ' + date + '</p>\
                    <p><strong>الوقت:</strong> ' + time + '</p>\
                    <p><strong>الملاحظات:</strong> ' + notes + '</p>\
                    <p><strong>تاريخ التسجيل:</strong> ' + created + '</p>\
                    <button class="btn danger-btn small-btn" onclick="deleteAppointment(' + appointment.id + ')">حذف الحجز</button>\
                </div>';
        }).join("");
    }

    if (skipSkeleton) {
        renderCards();
    } else {
        var skeletonsHTML = Array(Math.min(appointments.length, 2)).fill('\
            <div class="skeleton-card">\
                <div class="skeleton-line title"></div>\
                <div class="skeleton-line medium"></div>\
                <div class="skeleton-line short"></div>\
                <div class="skeleton-line medium"></div>\
            </div>\
        ').join("");
        
        container.innerHTML = skeletonsHTML;
        
        setTimeout(renderCards, 800);
    }
}

function deleteAppointment(id) {
    showModal("تأكيد الحذف", "هل أنت متأكد أنك تريد حذف هذا الحجز؟ لا يمكن التراجع عن هذه الخطوة.", function() {
        var appointments = getAppointments();
        var updatedAppointments = appointments.filter(function (appointment) {
            return appointment.id !== id;
        });

        localStorage.setItem("appointments", JSON.stringify(updatedAppointments));
        displayAppointments(true);
        showToast("تم حذف الحجز بنجاح", "success");
    });
}

function setupClearAllButton() {
    var clearAllBtn = document.getElementById("clearAllBtn");

    if (!clearAllBtn) return;

    clearAllBtn.addEventListener("click", function () {
        showModal("حذف جميع الحجوزات", "هل أنت متأكد أنك تريد حذف جميع الحجوزات نهائياً؟", function() {
            localStorage.removeItem("appointments");
            displayAppointments(true);
            showToast("تم حذف جميع الحجوزات بنجاح", "success");
        });
    });
}

/* ══════════════════════════════════════
   CONTACT FORM
   ══════════════════════════════════════ */

function setupContactForm() {
    var contactForm = document.getElementById("contactForm");

    if (!contactForm) return;

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var contactName = document.getElementById("contactName").value.trim();
        var contactEmail = document.getElementById("contactEmail").value.trim();
        var contactMessage = document.getElementById("contactMessage").value.trim();
        var contactSuccess = document.getElementById("contactSuccess");

        if (contactName === "" || contactEmail === "" || contactMessage === "") {
            showToast("يرجى تعبئة جميع حقول الرسالة.", "error");
            return;
        }

        if (!validateEmail(contactEmail)) {
            showToast("يرجى إدخال بريد إلكتروني صحيح.", "error");
            return;
        }

        showToast("تم إرسال رسالتك بنجاح. شكرًا لتواصلك معنا.", "success");

        contactForm.reset();
    });
}

/* ══════════════════════════════════════
   UI COMPONENTS (MODAL & TOAST)
   ══════════════════════════════════════ */

function showToast(message, type) {
    type = type || 'success';
    var toast = document.createElement('div');
    toast.className = 'toast-notification ' + type;
    
    var iconSvg = type === 'success' 
        ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>'
        : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>';
        
    toast.innerHTML = '<div class="toast-icon">' + iconSvg + '</div><span>' + message + '</span>';
    
    document.body.appendChild(toast);
    
    setTimeout(function() { toast.classList.add('show'); }, 10);
    
    setTimeout(function() {
        toast.classList.remove('show');
        setTimeout(function() { toast.remove(); }, 400);
    }, 3500);
}

function showModal(title, message, confirmCallback) {
    var overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    
    overlay.innerHTML = '\
        <div class="custom-modal">\
            <div class="modal-icon">\
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>\
            </div>\
            <h3>' + title + '</h3>\
            <p>' + message + '</p>\
            <div class="modal-actions">\
                <button class="btn outline-btn cancel-btn">إلغاء</button>\
                <button class="btn danger-btn confirm-btn">تأكيد الحذف</button>\
            </div>\
        </div>';
        
    document.body.appendChild(overlay);
    
    setTimeout(function() { overlay.classList.add('show'); }, 10);
    
    function closeModal() {
        overlay.classList.remove('show');
        setTimeout(function() { overlay.remove(); }, 300);
    }
    
    overlay.querySelector('.cancel-btn').addEventListener('click', closeModal);
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) closeModal();
    });
    
    overlay.querySelector('.confirm-btn').addEventListener('click', function() {
        confirmCallback();
        closeModal();
    });
}

function initScrollToTop() {
    var btn = document.createElement('div');
    btn.className = 'scroll-to-top';
    btn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>';
    document.body.appendChild(btn);

    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });

    btn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}