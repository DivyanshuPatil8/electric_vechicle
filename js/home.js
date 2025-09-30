// ---------------- Mobile Menu ----------------
const mobileToggle = document.getElementById('mobileToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuClose = document.getElementById('mobileMenuClose');
const body = document.body;

function openMobileMenu() {
    mobileMenu.classList.add('active');
    body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    mobileMenu.classList.remove('active');
    body.style.overflow = '';
}

mobileToggle.addEventListener('click', e => {
    e.stopPropagation();
    mobileMenu.classList.contains('active') ? closeMobileMenu() : openMobileMenu();
});

mobileMenuClose.addEventListener('click', e => { e.stopPropagation(); closeMobileMenu(); });
mobileMenu.addEventListener('click', e => { if (e.target === mobileMenu) closeMobileMenu(); });
document.querySelector('.mobile-menu-content').addEventListener('click', e => e.stopPropagation());
document.querySelectorAll('.mobile-menu .nav-link, .mobile-menu .cta-btn').forEach(link => link.addEventListener('click', closeMobileMenu));

window.addEventListener('resize', () => { if (window.innerWidth > 768 && mobileMenu.classList.contains('active')) closeMobileMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && mobileMenu.classList.contains('active')) closeMobileMenu(); });

// -------------- Smooth Scrolling ----------------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});


// Fixed Pricing plan switcher
const pricingData = {
    daily: {
        basic: { price: '₹149', period: 'per day' },
        premium: { price: '₹299', period: 'per day' },
        enterprise: { price: '₹499', period: 'per day' }
    },
    weekly: {
        basic: { price: '₹999', period: 'per week' },
        premium: { price: '₹1,999', period: 'per week' },
        enterprise: { price: '₹2,999', period: 'per week' }
    },
    monthly: {
        basic: { price: '₹3,999', period: 'per month' },
        premium: { price: '₹7,999', period: 'per month' },
        enterprise: { price: '₹11,999', period: 'per month' }
    }
};

function switchPlan(planType) {
    // Update button states
    document.querySelectorAll('.toggle-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Update pricing
    const data = pricingData[planType];
    document.getElementById('basic-price').textContent = data.basic.price;
    document.getElementById('basic-period').textContent = data.basic.period;
    document.getElementById('premium-price').textContent = data.premium.price;
    document.getElementById('premium-period').textContent = data.premium.period;
    document.getElementById('enterprise-price').textContent = data.enterprise.price;
    document.getElementById('enterprise-period').textContent = data.enterprise.period;
}

// Cost calculation function
function updateCost() {
    const vehicleSelect = document.getElementById("vehicleType");
    const durationType = document.getElementById("rentalDuration").value;
    const durationAmount = parseInt(document.getElementById("durationAmount").value) || 1;
    const plan = document.getElementById("plan").value;

    if (!vehicleSelect.value || !durationType || !plan) {
        document.getElementById("costSummary").style.display = "none";
        return;
    }

    const selectedOption = vehicleSelect.options[vehicleSelect.selectedIndex];
    const vehicleName = selectedOption.text;
    const baseRate = parseInt(selectedOption.dataset[durationType]);
    const baseCost = baseRate * durationAmount;

    // Service fees based on plan
    let serviceFee = 0;
    if (plan === "standard") serviceFee = 200;
    if (plan === "premium") serviceFee = 500;

    const totalCost = baseCost + serviceFee;

    // Update summary display
    document.getElementById("costSummary").style.display = "block";
    document.getElementById("summaryVehicle").textContent = vehicleName;
    document.getElementById("summaryDuration").textContent = `${durationAmount} ${durationType}`;
    document.getElementById("summaryPlan").textContent = plan.charAt(0).toUpperCase() + plan.slice(1);
    document.getElementById("baseCost").textContent = `₹${baseCost.toLocaleString()}`;
    document.getElementById("serviceFee").textContent = `₹${serviceFee}`;
    document.getElementById("totalCost").textContent = `₹${totalCost.toLocaleString()}`;

    // Show money-saving tips
    showSavingTips(selectedOption.dataset, durationType, durationAmount, baseCost);
}

function showSavingTips(dataset, durationType, durationAmount, currentCost) {
    const savingTip = document.getElementById("savingTip");
    let tipHTML = "";

    if (durationType === "daily" && durationAmount >= 7) {
        const weeklyRate = parseInt(dataset.weekly);
        const weeklySavings = (durationAmount * parseInt(dataset.daily)) - weeklyRate;
        if (weeklySavings > 0) {
            tipHTML = `💡 Save ₹${weeklySavings.toLocaleString()} by choosing weekly rental instead of ${durationAmount} daily rentals!`;
        }
    }

    if (durationType === "daily" && durationAmount >= 30) {
        const monthlyRate = parseInt(dataset.monthly);
        const monthlySavings = (durationAmount * parseInt(dataset.daily)) - monthlyRate;
        if (monthlySavings > 0) {
            tipHTML = `💡 Save ₹${monthlySavings.toLocaleString()} by choosing monthly rental instead of ${durationAmount} daily rentals!`;
        }
    }

    if (durationType === "weekly" && durationAmount >= 4) {
        const monthlyRate = parseInt(dataset.monthly);
        const weeklyCost = parseInt(dataset.weekly) * durationAmount;
        const monthlySavings = weeklyCost - monthlyRate;
        if (monthlySavings > 0) {
            tipHTML = `💡 Save ₹${monthlySavings.toLocaleString()} by choosing monthly rental instead of ${durationAmount} weekly rentals!`;
        }
    }

    if (tipHTML) {
        savingTip.innerHTML = tipHTML;
        savingTip.style.display = "block";
    } else {
        savingTip.style.display = "none";
    }
}

// Connect pricing cards to booking form
document.querySelectorAll(".pricing-card .cta-btn").forEach(btn => {
    btn.addEventListener("click", function (e) {
        e.preventDefault();
        const planType = this.getAttribute('data-plan');
        document.getElementById("plan").value = planType;
        document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
        updateCost();
    });
});

// Attach event listeners for cost calculation
["vehicleType", "rentalDuration", "durationAmount", "plan"].forEach(id => {
    const element = document.getElementById(id);
    element.addEventListener("change", updateCost);
    element.addEventListener("input", updateCost);
});
// ------------- Booking Modal ----------------
const bookingModal = document.getElementById('bookingModal');
const successModal = document.getElementById('successModal');
const modalClose = document.getElementById('modalClose');
const cancelBooking = document.getElementById('cancelBooking');
const confirmBooking = document.getElementById('confirmBooking');
const successClose = document.getElementById('successClose');
const cashPayment = document.getElementById('cashPayment');
const onlinePayment = document.getElementById('onlinePayment');
const onlinePaymentForm = document.getElementById('onlinePaymentForm');

function openModal(modal) { modal.classList.add('active'); body.style.overflow = 'hidden'; }
function closeModal(modal) { modal.classList.remove('active'); body.style.overflow = ''; }

cashPayment.addEventListener('click', () => { cashPayment.classList.add('selected'); onlinePayment.classList.remove('selected'); onlinePaymentForm.classList.remove('active'); });
onlinePayment.addEventListener('click', () => { onlinePayment.classList.add('selected'); cashPayment.classList.remove('selected'); onlinePaymentForm.classList.add('active'); });

modalClose.addEventListener('click', () => closeModal(bookingModal));
cancelBooking.addEventListener('click', () => closeModal(bookingModal));
bookingModal.addEventListener('click', e => { if (e.target === bookingModal) closeModal(bookingModal); });
successModal.addEventListener('click', e => { if (e.target === successModal) closeModal(successModal); });

// ------------- Booking Form Submit ----------------
document.getElementById("bookingForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const formData = new FormData(this);
    const bookingData = Object.fromEntries(formData);
    const requiredFields = ['fullName', 'email', 'phone', 'vehicletype', 'rentalduration', 'duration_Quantity', 'pickupdate', 'pickuptime', 'pickuplocation', 'plan'];
    const missingFields = requiredFields.filter(f => !bookingData[f]);
    if (missingFields.length > 0) { alert('Please fill all: ' + missingFields.join(', ')); return; }

    updateCost();
    document.getElementById("modalCustomerName").textContent = bookingData.fullName;
    document.getElementById("modalVehicle").textContent = document.getElementById("summaryVehicle").textContent;
    document.getElementById("modalDuration").textContent = document.getElementById("summaryDuration").textContent;
    document.getElementById("modalPickup").textContent = `${bookingData.pickupdate} at ${bookingData.pickuptime}, ${bookingData.pickuplocation}`;
    document.getElementById("modalPlan").textContent = document.getElementById("summaryPlan").textContent;
    document.getElementById("modalTotalCost").textContent = document.getElementById("totalCost").textContent;

    cashPayment.classList.remove('selected'); onlinePayment.classList.remove('selected'); onlinePaymentForm.classList.remove('active');
    openModal(bookingModal);
});

// ------------- Confirm Booking ----------------
confirmBooking.addEventListener('click', () => {
    const paymentSelected = cashPayment.classList.contains('selected') || onlinePayment.classList.contains('selected');
    if (!paymentSelected) { alert('Select a payment method'); return; }

    if (onlinePayment.classList.contains('selected')) {
        const inputs = onlinePaymentForm.querySelectorAll('input');
        if ([...inputs].some(input => !input.value.trim())) { alert('Fill all payment details'); return; }
    }

    document.getElementById('bookingId').textContent = 'EV2024-' + Math.floor(1000 + Math.random() * 9000);
    closeModal(bookingModal);
    openModal(successModal);
});

// ------------- Success Close ----------------
successClose.addEventListener('click', () => {
    document.getElementById("bookingForm").submit();  // Form submit happens here
    closeModal(successModal);
    document.getElementById("bookingForm").reset();
    document.getElementById("costSummary").style.display = "none";
    cashPayment.classList.remove('selected');
    onlinePayment.classList.remove('selected');
    onlinePaymentForm.classList.remove('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ------------- Other Features ----------------
document.getElementById('pickupDate').min = new Date().toISOString().split('T')[0];

window.addEventListener('scroll', () => {
    document.querySelector('header').style.background = window.scrollY > 100 ? 'rgba(226,232,240,0.98)' : 'rgba(226,232,240,0.95)';
});

document.querySelectorAll('.reveal').forEach(el => new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            obs.unobserve(entry.target);
        }
    });
}, { threshold: 0.15, rootMargin: '0px 0px -100px 0px' }).observe(el));

function animateCounter(el, target, d = 2000) {
    let c = 0, i = target / (d / 16);
    const t = setInterval(() => {
        c += i;
        if (c >= target) { c = target; clearInterval(t); }
        el.textContent = target >= 1e6 ? (c / 1e6).toFixed(1) + 'M+' : target >= 1e3 ? Math.floor(c / 1) + 'k+' : Math.floor(c) + '+';
    }, 16);
}
const statsSection = document.querySelector('.stats-section');
if (statsSection) {
    new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                [50000, 500, 25, 2000000].forEach((n, i) => animateCounter(document.querySelectorAll('.stat-number')[i], n));
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: .5 }).observe(statsSection);
}