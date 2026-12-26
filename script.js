// J.A.R.V.I.S. Intelligent Core & Particle Simulation for Harshith Reddy

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // J.A.R.V.I.S. FUTURISTIC BOOT LOADER
    // ==========================================================================
    const bootLoader = document.getElementById('boot-loader');
    const terminalBody = document.getElementById('boot-terminal-body');
    const progressBar = document.getElementById('boot-progress-bar');
    
    // Check if J.A.R.V.I.S has already booted in this browser session
    const hasBooted = sessionStorage.getItem('jarvis-booted') === 'true';
    
    const diagnostics = [
        { text: "Initializing J.A.R.V.I.S. Core Interface...", delay: 200, status: "info" },
        { text: "Establishing secure shell protocol... [ OK ]", delay: 150, status: "success" },
        { text: "Analyzing system environment resources... [ OK ]", delay: 200, status: "success" },
        { text: "Loading Artificial Intelligence agent schemas... [ OK ]", delay: 250, status: "success" },
        { text: "Mapping semantic memory vectors... [ OK ]", delay: 180, status: "success" },
        { text: "Connecting database node client: Harshith Reddy... [ OK ]", delay: 220, status: "success" },
        { text: "J.A.R.V.I.S. Operational diagnostics complete. [ READY ]", delay: 200, status: "success" }
    ];

    if (hasBooted && bootLoader) {
        // Skip boot sequence for return visits in the same session
        bootLoader.style.display = 'none';
        initializePageCore();
    } else if (bootLoader) {
        let currentStep = 0;
        let progress = 0;

        function runBootSequence() {
            if (currentStep < diagnostics.length) {
                const step = diagnostics[currentStep];
                
                // Add console line print
                const line = document.createElement('div');
                line.className = `diagnostic-line ${step.status === 'success' ? 'diagnostic-success' : ''}`;
                if (currentStep === 0) {
                    line.className += ' diagnostic-header';
                }
                line.innerHTML = `&gt; ${step.text}`;
                terminalBody.appendChild(line);
                terminalBody.scrollTop = terminalBody.scrollHeight;

                // Animate progress bar
                currentStep++;
                progress = Math.min((currentStep / diagnostics.length) * 100, 100);
                progressBar.style.width = `${progress}%`;

                setTimeout(runBootSequence, step.delay);
            } else {
                // Completed. Fade out and launch site
                setTimeout(() => {
                    bootLoader.classList.add('fade-out');
                    sessionStorage.setItem('jarvis-booted', 'true');
                    initializePageCore();
                    setTimeout(() => {
                        bootLoader.style.display = 'none';
                    }, 800);
                }, 400);
            }
        }

        // Delay starting sequence slightly
        setTimeout(runBootSequence, 400);
    } else {
        initializePageCore();
    }

    // ==========================================================================
    // INITIALIZE MAIN PAGE FEATURES
    // ==========================================================================
    function initializePageCore() {
        initTypewriter();
        initNeuralCanvas();
        initSpotlightTracker();
        initCard3DTilt();
        initGitHubGraph();
        initAvailabilityToggle();
    }

    // ==========================================================================
    // TYPEWRITER EFFECT
    // ==========================================================================
    function initTypewriter() {
        const typewriterElement = document.getElementById('typewriter-text');
        const prefixElement = document.getElementById('typewriter-prefix');
        const roles = [
            "Data Analyst",
            "AIML Student",
            "Machine Learning Enthusiast",
            "Python Developer",
            "Kaggle Competitor"
        ];
        
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingDelay = 100;
        let erasingDelay = 60;
        let nextWordDelay = 1800;

        function updatePrefix(word) {
            if (!prefixElement) return;
            const startsWithVowelSound = /^[AEIOU]/i.test(word);
            prefixElement.textContent = startsWithVowelSound ? 'I am an ' : 'I am a ';
        }

        function type() {
            if (!typewriterElement) return;
            
            const currentWord = roles[wordIndex];
            if (charIndex === 0 && !isDeleting) {
                updatePrefix(currentWord);
            }
            if (isDeleting) {
                typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typingDelay = erasingDelay;
            } else {
                typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typingDelay = 90;
            }

            if (!isDeleting && charIndex === currentWord.length) {
                typingDelay = nextWordDelay;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % roles.length;
                typingDelay = 500;
            }

            setTimeout(type, typingDelay);
        }

        updatePrefix(roles[0]);
        setTimeout(type, 800);
    }

    // ==========================================================================
    // NEURAL NETWORK CANVAS ANIMATION
    // ==========================================================================
    function initNeuralCanvas() {
        const canvas = document.getElementById('neural-canvas');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        let particles = [];
        let mouse = { x: null, y: null, radius: 140 };

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            createParticles();
        }

        class Particle {
            constructor(x, y) {
                this.x = x;
                this.y = y;
                this.vx = (Math.random() - 0.5) * 0.4;
                this.vy = (Math.random() - 0.5) * 0.4;
                this.radius = Math.random() * 2 + 1;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                // Bounce boundaries
                if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
                if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;

                // Mouse interaction
                if (mouse.x && mouse.y) {
                    const dx = this.x - mouse.x;
                    const dy = this.y - mouse.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < mouse.radius) {
                        const force = (mouse.radius - dist) / mouse.radius;
                        // Push slightly away
                        this.x += (dx / dist) * force * 1.2;
                        this.y += (dy / dist) * force * 1.2;
                    }
                }
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(6, 182, 212, 0.4)';
                ctx.fill();
            }
        }

        function createParticles() {
            particles = [];
            // Node density relative to size
            const count = Math.floor((canvas.width * canvas.height) / 11000);
            for (let i = 0; i < count; i++) {
                const x = Math.random() * canvas.width;
                const y = Math.random() * canvas.height;
                particles.push(new Particle(x, y));
            }
        }

        function drawConnections() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 110) {
                        const alpha = (110 - dist) / 110 * 0.16;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            drawConnections();
            requestAnimationFrame(animate);
        }

        // Track cursor coordinates
        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        window.addEventListener('mouseout', () => {
            mouse.x = null;
            mouse.y = null;
        });

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();
        animate();
    }

    // ==========================================================================
    // MOUSE RADIAL SPOTLIGHT EFFECT
    // ==========================================================================
    function initSpotlightTracker() {
        const spotlight = document.getElementById('mouse-spotlight');
        if (!spotlight) return;

        window.addEventListener('mousemove', (e) => {
            // Use client relative positions
            const x = e.clientX;
            const y = e.clientY;
            spotlight.style.setProperty('--mouse-x', `${x}px`);
            spotlight.style.setProperty('--mouse-y', `${y}px`);
        });
    }

    // ==========================================================================
    // 3D PROJECT CARD HOVER TILT EFFECT
    // ==========================================================================
    function initCard3DTilt() {
        const cards = document.querySelectorAll('.project-3d-card');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                // Calculate percentage relative to center
                const percentX = (x / rect.width) - 0.5;
                const percentY = (y / rect.height) - 0.5;
                
                // Max rotation degrees
                const rotateY = percentX * 16; 
                const rotateX = -percentY * 16;
                
                card.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
                
                // Position card interior reflection glow
                card.style.setProperty('--glow-x', `${(x / rect.width) * 100}%`);
                card.style.setProperty('--glow-y', `${(y / rect.height) * 100}%`);
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'rotateY(0deg) rotateX(0deg)';
                card.style.setProperty('--glow-x', '50%');
                card.style.setProperty('--glow-y', '50%');
            });
        });
    }

    // ==========================================================================
    // DYNAMIC MOCK GITHUB CONTRIBUTION GRAPH
    // ==========================================================================
    function initGitHubGraph() {
        const grid = document.getElementById('grid-contributions');
        if (!grid) return;

        grid.innerHTML = '';
        const totalBlocks = 120; // 5 rows x 24 columns layout responsive

        for (let i = 0; i < totalBlocks; i++) {
            const block = document.createElement('div');
            block.className = 'git-block';

            // Randomize density matrix
            const rand = Math.random();
            if (rand > 0.85) {
                block.className += ' level-4';
            } else if (rand > 0.72) {
                block.className += ' level-3';
            } else if (rand > 0.58) {
                block.className += ' level-2';
            } else if (rand > 0.40) {
                block.className += ' level-1';
            }

            grid.appendChild(block);
        }
    }

    // ==========================================================================
    // TOGGLE AVAILABILITY DETAILS BANNER
    // ==========================================================================
    function initAvailabilityToggle() {
        const triggers = [
            document.getElementById('availability-trigger'),
            document.getElementById('badge-pill-trigger')
        ];
        const section = document.getElementById('availability-section');

        triggers.forEach(trigger => {
            if (trigger && section) {
                trigger.addEventListener('click', () => {
                    section.classList.toggle('active');
                    if (section.classList.contains('active')) {
                        section.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                });
            }
        });
    }

    // ==========================================================================
    // NAVIGATION MENU
    // ==========================================================================
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileNavToggle && navMenu) {
        mobileNavToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileNavToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });

        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileNavToggle.querySelector('i').className = 'fa-solid fa-bars';
            });
        });
    }

    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ==========================================================================
    // MODALS HANDLING
    // ==========================================================================
    const modals = {
        contact: document.getElementById('modal-contact'),
        project: document.getElementById('modal-project')
    };

    function openModal(modalId) {
        const modal = modals[modalId];
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeModal(modal) {
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    document.querySelectorAll('.btn-contact-trigger').forEach(btn => {
        btn.addEventListener('click', () => openModal('contact'));
    });

    document.querySelectorAll('.btn-project-trigger').forEach(btn => {
        btn.addEventListener('click', () => openModal('project'));
    });

    // Meeting trigger removed

    document.querySelectorAll('.modal-close').forEach(closeBtn => {
        closeBtn.addEventListener('click', (e) => {
            closeModal(e.target.closest('.modal-overlay'));
        });
    });

    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            closeModal(e.target);
        }
    });

    // ==========================================================================
    // TOAST NOTIFICATIONS
    // ==========================================================================
    const toastContainer = document.getElementById('toast-container');

    function showToast(message, type = 'success') {
        if (!toastContainer) return;
        
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        let iconClass = 'fa-solid fa-circle-check';
        if (type === 'error') iconClass = 'fa-solid fa-circle-xmark';

        const iconWrap = document.createElement('div');
        iconWrap.className = 'toast-icon';
        const icon = document.createElement('i');
        icon.className = iconClass;
        iconWrap.appendChild(icon);

        const msgEl = document.createElement('div');
        msgEl.className = 'toast-message';
        msgEl.textContent = message;

        toast.appendChild(iconWrap);
        toast.appendChild(msgEl);

        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('toast-fadeout');
            toast.addEventListener('animationend', () => {
                toast.remove();
            });
        }, 3600);
    }

    // ==========================================================================
    // FORM SUBMISSIONS FORWARDER (FormSubmit)
    // ==========================================================================
    const forms = {
        contact: {
            element: document.getElementById('form-contact'),
            modal: modals.contact,
            successMsg: "Message sent successfully! I'll get back to you within 24 hours."
        },
        project: {
            element: document.getElementById('form-project'),
            modal: modals.project,
            successMsg: "MVP Spec planner initialized! Check your email for next steps."
        }
    };

    Object.keys(forms).forEach(key => {
        const formObj = forms[key];
        if (formObj.element) {
            formObj.element.addEventListener('submit', (e) => {
                e.preventDefault();
                const submitBtn = formObj.element.querySelector('button[type="submit"]');
                const originalBtnHTML = submitBtn.innerHTML;

                submitBtn.disabled = true;
                submitBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Sending...`;

                const formData = new FormData(formObj.element);
                const data = {};
                
                data["_subject"] = `[Portfolio Website] Form: ${key.toUpperCase()}`;
                data["_captcha"] = false;
                
                formData.forEach((value, k) => {
                    if (k === 'services') {
                        if (!data[k]) data[k] = [];
                        data[k].push(value);
                    } else {
                        data[k] = value;
                    }
                });

                if (data['services'] && Array.isArray(data['services'])) {
                    data['services'] = data['services'].join(', ');
                }

                // Send request via FormSubmit AJAX API
                fetch("https://formsubmit.co/ajax/harshithr977@gmail.com", {
                    method: "POST",
                    headers: { 
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(data)
                })
                .then(response => {
                    if (!response.ok) throw new Error('Submission failed');
                    return response.json();
                })
                .then(resData => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnHTML;

                    if (resData.success === "true" || resData.success === true) {
                        formObj.element.reset();
                        closeModal(formObj.modal);
                        showToast(formObj.successMsg, 'success');
                    } else {
                        showToast(resData.message || "Failed to deliver form. Please use the email link directly.", 'error');
                    }
                })
                .catch(err => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnHTML;
                    showToast("Failed to connect. Please email me directly.", 'error');
                });
            });
        }
    });
});
