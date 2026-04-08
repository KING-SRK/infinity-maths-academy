const menuToggle = document.getElementById('mobile-menu');
const navList = document.getElementById('nav-list');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section'); // সব সেকশন সিলেক্ট করলাম

// ১. মোবাইল মেনু ওপেন/ক্লোজ এবং আইকন পরিবর্তন
menuToggle.addEventListener('click', () => {
    navList.classList.toggle('active');
    const icon = menuToggle.querySelector('i');
    
    if (navList.classList.contains('active')) {
        icon.classList.replace('fa-bars', 'fa-times');
    } else {
        icon.classList.replace('fa-times', 'fa-bars');
    }
});

// ২. মেনু ক্লিক করলে স্ক্রল হবে এবং মেনু বন্ধ হবে
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        
        if (targetId.startsWith('#')) {
            e.preventDefault();
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // মেনু বন্ধ করে দেওয়া (Responsive-এ ক্লিক করলে মেনু সরে যাবে)
                navList.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.replace('fa-times', 'fa-bars');

                // স্মুথ স্ক্রল
                window.scrollTo({
                    top: targetSection.offsetTop - 70, // হেডারের জন্য অফসেট
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ৩. স্ক্রল করার সময় অটোমেটিক "Active" ক্লাস পরিবর্তন (Active Color-এর জন্য)
window.addEventListener('scroll', () => {
    let current = "";
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});