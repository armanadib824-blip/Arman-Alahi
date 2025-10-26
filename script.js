document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    // মেনু টোগল ফাংশনালিটি (মোবাইলের জন্য)
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // আইকন পরিবর্তন
            const icon = menuToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times'); // বন্ধ করার আইকন
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // যোগাযোগের ফর্ম জমা দেওয়া (Contact Form Submission)
    if (contactForm && formMessage) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // ফর্ম জমা দেওয়া বন্ধ করে
            
            // *এখানে আপনি আসল সার্ভার কোড লিখবেন, যা ইমেইল পাঠাবে*
            // আপাতত একটি সফল বার্তা দেখাচ্ছে:
            
            formMessage.style.display = 'block';
            contactForm.reset(); // ফর্মের ফিল্ডগুলো খালি করে
            
            // ৩ সেকেন্ড পর বার্তাটি লুকিয়ে ফেলা
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 3000);
        });
    }
});