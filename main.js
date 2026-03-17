document.addEventListener('DOMContentLoaded', () => {
    
    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Intersection Observer for Reveal Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Unobserve after animating once
            }
        });
    }, observerOptions);

    // Target elements to observe
    const elementsToAnimate = document.querySelectorAll('.fade-in, .fade-up');
    elementsToAnimate.forEach(el => observer.observe(el));


    // FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        const answerDiv = item.querySelector('.faq-answer');

        questionBtn.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all currently active ones (optional accordion style)
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = null;
            });

            // Toggle the clicked one
            if (!isActive) {
                item.classList.add('active');
                answerDiv.style.maxHeight = answerDiv.scrollHeight + "px";
            }
        });
    });

    // Countdown Timer Setup
    // Set for a target date (e.g., 14 days from now as placeholder for the hackathon date)
    const hackathonDate = new Date();
    hackathonDate.setDate(hackathonDate.getDate() + 14);
    hackathonDate.setHours(9, 0, 0, 0); // Hackathon starts at 9am

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = hackathonDate.getTime() - now;

        if (distance < 0) {
            document.getElementById("countdown").innerHTML = "<h3>Hacking has started!</h3>";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = String(days).padStart(2, '0');
        document.getElementById("hours").innerText = String(hours).padStart(2, '0');
        document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
        document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');
    }

    // Update countdown every second
    setInterval(updateCountdown, 1000);
    updateCountdown(); // Initial call to avoid waiting 1s

    // Idea Generator Logic
    const domains = ["Healthcare", "Finance", "Education", "E-commerce", "Agriculture", "Logistics", "Entertainment", "Real Estate", "Smart City", "Cybersecurity", "Blockchain"];
    const techs = ["AI/ML", "Web3", "IoT", "AR/VR", "Cloud Native", "Computer Vision", "NLP", "Robotics", "Big Data", "Edge Computing"];
    const problems = ["for Accessibility", "for Sustainability", "for Fraud Detection", "for Mental Health", "for Supply Chain", "for Remote Work", "for Personalized Learning", "for Carbon Offset", "for Disaster Relief", "for Predictive Maintenance"];

    const spinBtn = document.getElementById('spin-btn');
    const slot1 = document.getElementById('slot-domain');
    const slot2 = document.getElementById('slot-tech');
    const slot3 = document.getElementById('slot-problem');
    const resultText = document.getElementById('idea-result');

    if(spinBtn) {
        spinBtn.addEventListener('click', () => {
            spinBtn.disabled = true;
            resultText.classList.remove('visible');
            spinBtn.innerHTML = '<i class="ph-bold ph-spinner ph-spin"></i> Spinning...';
            
            let spins = 0;
            const maxSpins = 20;
            const spinInterval = setInterval(() => {
                slot1.innerText = domains[Math.floor(Math.random() * domains.length)];
                slot2.innerText = techs[Math.floor(Math.random() * techs.length)];
                slot3.innerText = problems[Math.floor(Math.random() * problems.length)];
                
                // Add tiny vertical bounce effect
                slot1.style.transform = `translateY(calc(-50% + ${Math.random() * 10 - 5}px))`;
                slot2.style.transform = `translateY(calc(-50% + ${Math.random() * 10 - 5}px))`;
                slot3.style.transform = `translateY(calc(-50% + ${Math.random() * 10 - 5}px))`;
                
                spins++;
                if(spins >= maxSpins) {
                    clearInterval(spinInterval);
                    
                    // Settle
                    const finalDomain = domains[Math.floor(Math.random() * domains.length)];
                    const finalTech = techs[Math.floor(Math.random() * techs.length)];
                    const finalProblem = problems[Math.floor(Math.random() * problems.length)];
                    
                    slot1.innerText = finalDomain;
                    slot2.innerText = finalTech;
                    slot3.innerText = finalProblem;
                    
                    slot1.style.transform = "translateY(-50%)";
                    slot2.style.transform = "translateY(-50%)";
                    slot3.style.transform = "translateY(-50%)";
                    
                    spinBtn.disabled = false;
                    spinBtn.innerHTML = '<i class="ph-bold ph-arrows-clockwise"></i> Spin Again';
                    
                    resultText.innerHTML = `Build a <strong>${finalTech}</strong> solution for <strong>${finalDomain}</strong> <strong>${finalProblem}</strong>.`;
                    resultText.classList.add('visible');
                }
            }, 50);
        });
    }

});
