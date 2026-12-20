// ========================================
// Portfolio JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', () => {

    // ========================================
    // Preloader
    // ========================================
    window.addEventListener('load', () => {
        const preloader = document.getElementById('preloader');
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 500);
    });

    // ========================================
    // Theme Toggle
    // ========================================
    const themeToggle = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;

    // Check for saved theme preference or default to 'dark'
    const currentTheme = localStorage.getItem('theme') || 'dark';
    htmlElement.setAttribute('data-theme', currentTheme);

    // Update icon based on current theme
    if (currentTheme === 'light') {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    themeToggle.addEventListener('click', () => {
        const theme = htmlElement.getAttribute('data-theme');
        const newTheme = theme === 'dark' ? 'light' : 'dark';

        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);

        // Update icon
        if (newTheme === 'light') {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    });

    // ========================================
    // Mobile Navigation Toggle
    // ========================================
    const burger = document.querySelector('.burger');
    const navLinks = document.querySelector('.nav-links');
    
    burger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        burger.classList.toggle('toggle');
    });
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
    
    // ========================================
    // Smooth Scroll for Navigation
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // ========================================
    // Navbar Background on Scroll
    // ========================================
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(15, 23, 42, 0.98)';
        } else {
            navbar.style.background = 'rgba(15, 23, 42, 0.95)';
        }
    });
    
    // ========================================
    // Video Player Functionality
    // ========================================
    const video = document.getElementById('mainVideo');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const stopBtn = document.getElementById('stopBtn');
    const volumeSlider = document.getElementById('volumeSlider');
    const playbackStatus = document.getElementById('playbackStatus');

    // Scene files array - plays sequentially
    const sceneFiles = ['scene 1.mp4', 'scene 2.mp4', 'scene 3.mp4', 'scene 4.mp4'];

    let currentSceneIndex = 0;

    // ========================================
    // Play/Pause Toggle
    // ========================================
    if (playPauseBtn) playPauseBtn.addEventListener('click', () => {
        if (video.paused) {
            video.play();
            playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        } else {
            video.pause();
            playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        }
    });

    // ========================================
    // Stop Button
    // ========================================
    if (stopBtn) stopBtn.addEventListener('click', () => {
        video.pause();
        video.currentTime = 0;
        currentSceneIndex = 0;
        loadScene(0);
        playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        playbackStatus.textContent = '';
    });

    // ========================================
    // Volume Control
    // ========================================
    if (volumeSlider) volumeSlider.addEventListener('input', (e) => {
        video.volume = e.target.value / 100;
    });

    // ========================================
    // Video Play/Pause Icon Update (only if showreel exists)
    // ========================================
    if (video) {
        video.addEventListener('play', () => {
            if (playPauseBtn) playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        });

        video.addEventListener('pause', () => {
            if (playPauseBtn) playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        });

        video.addEventListener('ended', () => {
            if (currentSceneIndex < sceneFiles.length - 1) {
                currentSceneIndex++;
                loadScene(currentSceneIndex);
                video.play();
            } else {
                if (playPauseBtn) playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
                if (playbackStatus) playbackStatus.textContent = '✓ Showreel completed!';
                setTimeout(() => {
                    if (playbackStatus) playbackStatus.textContent = '';
                }, 3000);
            }
        });
    }

    // ========================================
    // Load Scene Function
    // ========================================
    function loadScene(sceneIndex) {
        if (sceneIndex >= 0 && sceneIndex < sceneFiles.length) {
            video.src = sceneFiles[sceneIndex];
            video.load();
            currentSceneIndex = sceneIndex;
        }
    }

    // ========================================
    // Update Playback Status
    // ========================================
    video.addEventListener('timeupdate', () => {
        const currentTime = Math.floor(video.currentTime);
        const duration = Math.floor(video.duration) || 1;
        const progress = ((currentTime / duration) * 100).toFixed(0);
        playbackStatus.textContent = `${formatTime(currentTime)} / ${formatTime(duration)} (${progress}%)`;
    });

    // ========================================
    // Format Time Helper
    // ========================================
    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    // ========================================
    // Scroll Animation Observer
    // ========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.skill-category, .timeline-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // ========================================
    // Contact Form Handler
    // ========================================
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const btnText = contactForm.querySelector('.btn-text');
        const btnLoader = contactForm.querySelector('.btn-loader');
        const submitBtn = contactForm.querySelector('button[type="submit"]');

        // Show loading state
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline';
        submitBtn.disabled = true;

        // Send email using EmailJS
        // TODO: Replace 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' with actual values from https://www.emailjs.com/
        // Service ID: Get from EmailJS Dashboard → Email Services
        // Template ID: Get from EmailJS Dashboard → Email Templates
        emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', contactForm)
            .then(() => {
                // Success
                formMessage.innerHTML = '<p style="color: #10b981; margin-top: 15px;"><i class="fas fa-check-circle"></i> Message sent successfully! I will get back to you soon.</p>';
                contactForm.reset();
            }, (error) => {
                // Error
                formMessage.innerHTML = '<p style="color: #ef4444; margin-top: 15px;"><i class="fas fa-exclamation-circle"></i> Failed to send message. Please try again or email me directly.</p>';
                console.error('EmailJS Error:', error);
            })
            .finally(() => {
                // Reset button state
                btnText.style.display = 'inline';
                btnLoader.style.display = 'none';
                submitBtn.disabled = false;

                // Clear message after 5 seconds
                setTimeout(() => {
                    formMessage.innerHTML = '';
                }, 5000);
            });
    });

    // ========================================
    // Typing Effect for Hero (Optional Enhancement)
    // ========================================
    const heroTitle = document.querySelector('.hero-text h2');
    const roles = [
        'BS Computer Science | Web Developer',
        'Python Developer | AI Enthusiast',
        'Data Analytics | PowerBI Expert',
        'Agentic AI | Robotics Engineering'
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            heroTitle.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            heroTitle.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // Pause before typing new word
        }

        setTimeout(typeEffect, typingSpeed);
    }

    // Start typing effect after page load
    setTimeout(typeEffect, 2000);

    // ========================================
    // Active Navigation Link on Scroll
    // ========================================
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);

            if (!navLink) return;
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active-link');
            } else {
                navLink.classList.remove('active-link');
            }
        });
    });

    // Add active link styles
    const style = document.createElement('style');
    style.textContent = `
        .active-link {
            color: #3b82f6 !important;
        }
        .active-link::after {
            width: 100% !important;
        }
    `;
    document.head.appendChild(style);

    // ========================================
    // Stats Counter Animation
    // ========================================
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    function animateStats() {
        const duration = 700;
        const startTime = performance.now();
        function tick(now) {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'), 10) || 0;
                stat.textContent = Math.round(target * eased);
            });
            if (progress < 1) {
                requestAnimationFrame(tick);
            } else {
                statNumbers.forEach(stat => {
                    stat.textContent = stat.getAttribute('data-target');
                });
            }
        }
        requestAnimationFrame(tick);
    }

    // Trigger animation when stats section is visible
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !statsAnimated) {
                    animateStats();
                    statsAnimated = true;
                }
            });
        }, { threshold: 0.5 });

        statsObserver.observe(statsSection);
        const rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom >= 0 && !statsAnimated) {
            animateStats();
            statsAnimated = true;
        }
    }

    // ========================================
    // Scroll to Top Button
    // ========================================
    const scrollToTopBtn = document.getElementById('scrollToTop');

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ========================================
    // Skills Progress Bar Animation
    // ========================================
    const skillProgressBars = document.querySelectorAll('.skill-progress');
    let skillsAnimated = false;

    function animateSkills() {
        skillProgressBars.forEach(bar => {
            const progress = bar.getAttribute('data-progress');
            bar.style.width = progress + '%';
        });
    }

    // Trigger animation when skills section is visible
    const skillsSection = document.querySelector('.skills');
    if (skillsSection) {
        const skillsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !skillsAnimated) {
                    animateSkills();
                    skillsAnimated = true;
                }
            });
        }, { threshold: 0.3 });

        skillsObserver.observe(skillsSection);
    }

    // ========================================
    // Console Welcome Message
    // ========================================
    console.log('%c👋 Welcome to Sohaib Khattak\'s Portfolio!', 'font-size: 20px; font-weight: bold; color: #2563eb;');
    console.log('%c💼 BS Computer Science | Web Developer | AI Enthusiast', 'font-size: 14px; color: #64748b;');
    console.log('%c🔗 GitHub: https://github.com/Sohaib-Khattak', 'font-size: 12px; color: #94a3b8;');
    console.log('%c🔗 LinkedIn: https://www.linkedin.com/in/sohaib-khattak-b50497304/', 'font-size: 12px; color: #94a3b8;');
    
});

// ========================================
// Project & Certificate Category Filters
// ========================================
function setupFilterGroup(btnSelector, cardSelector) {
    const buttons = document.querySelectorAll(btnSelector);
    const cards = document.querySelectorAll(cardSelector);
    if (!buttons.length || !cards.length) return;

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            cards.forEach(card => {
                const cat = card.getAttribute('data-category');
                if (filter === 'all' || cat === filter) {
                    card.classList.remove('hidden-card'); card.style.opacity = '1'; card.style.transform = 'none';
                } else {
                    card.classList.add('hidden-card');
                }
            });
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    setupFilterGroup('#projectFilters .filter-btn', '#projectsGrid .project-card');
    setupFilterGroup('#certFilters .filter-btn', '#certificatesGrid .certificate-card');
});

// ========================================
// Working Contact Form (mailto composer) + Copy Email + Deep-Dive Modal
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // 1. Copy email button
    const copyBtn = document.getElementById('copyEmailBtn');
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            navigator.clipboard?.writeText('sohaibktk.9058@gmail.com');
            copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied';
            setTimeout(() => {
                copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy';
            }, 2000);
        });
    }

    // 2. Override broken EmailJS submit with instant prefilled email draft
    const cForm = document.getElementById('contactForm');
    if (cForm) {
        const cloned = cForm.cloneNode(true);
        cForm.parentNode.replaceChild(cloned, cForm);
        cloned.addEventListener('submit', (e) => {
            e.preventDefault();
            const fd = new FormData(cloned);
            const name = (fd.get('from_name') || '').toString().trim();
            const email = (fd.get('from_email') || '').toString().trim();
            const subj = (fd.get('subject') || 'Portfolio Inquiry').toString().trim();
            const msg = (fd.get('message') || '').toString().trim();
            const body = `Hi Sohaib,\n\n${msg}\n\n— ${name}\nReply to: ${email}`;
            const mailtoUrl = `mailto:sohaibktk.9058@gmail.com?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
            const msgBox = cloned.querySelector('#formMessage');
            if (msgBox) {
                msgBox.style.color = '#22D3EE';
                msgBox.style.display = 'block';
                msgBox.innerHTML = `✓ Opening your email client with your message prefilled — or <a href="https://wa.me/923259086590" target="_blank" rel="noopener" style="color:#34D399;text-decoration:underline;">chat on WhatsApp</a>.`;
            }
            window.location.href = mailtoUrl;
        });
    }

    // 3. Technical Deep-Dive Notes Modal
    const NOTES = {
        skills: {
            tag: 'AGENT ARCHITECTURE · 40 SKILLS',
            title: 'Why I Built 40 Zero-Friction Agent Skills Across 4 Separate MIT Repos',
            link: 'https://github.com/Sohaib-Khattak/youtube-automation-skills',
            body: `
                <p>Instead of dumping 40 prompts into a monolithic folder, each platform lives in its own focused MIT-licensed repository: <strong>YouTube (11 skills)</strong>, <strong>Instagram (13 skills)</strong>, <strong>TikTok (8 skills)</strong>, and <strong>Facebook Pages (8 skills)</strong>.</p>
                <ul>
                    <li><strong>Deterministic tools + LLM judgment:</strong> Pure Python 3 stdlib scripts handle hook scoring, caption truncation linting, dead-air edit decision lists, chapter validation, and retention curves before the LLM drafts copy.</li>
                    <li><strong>Draft-first safety:</strong> Every skill works in draft-only mode with zero API keys required. Publishing and external reads remain strictly opt-in behind human approval.</li>
                    <li><strong>Cross-agent compatibility:</strong> Packaged with both Claude Code and Codex manifests, versioned GitHub Releases, and full upstream MIT attribution.</li>
                </ul>
            `
        },
        'n8n-mcp': {
            tag: 'AUTOMATION & PROTOCOLS',
            title: 'Combining n8n Workflows with MCP Server Toolkits',
            link: 'https://github.com/Sohaib-Khattak/khattak-automation-hub',
            body: `
                <p>Modern automation gets dramatically stronger when deterministic workflow graphs (<strong>n8n</strong>) pair with standardized agent tool access (<strong>Model Context Protocol / MCP</strong>).</p>
                <ul>
                    <li><strong>n8n handles schedules, retries, webhooks &amp; routing:</strong> Reliable state transitions between APIs, messaging bots, and storage.</li>
                    <li><strong>MCP handles structured tool calls:</strong> My <code>mcp-server-toolkit</code> curates safe configurations for filesystem, web search, fetch, memory, time, and sequential thinking across Claude Code, Desktop, and Cursor.</li>
                    <li><strong>Human-in-the-loop by default:</strong> Read actions stay frictionless while external writes wait for explicit review.</li>
                </ul>
            `
        },
        unishield: {
            tag: 'FINAL YEAR RESEARCH · UNISHIELD',
            title: 'Benchmarking Multi-Modal Forgery Detection Without Random-Split Leakage',
            link: 'https://github.com/Sohaib-Khattak/UniShield-MultiAgent-Forgery-Detection-FYP',
            body: `
                <p>Most forgery-detection demos look artificially strong because random 80/20 splits leak identical video identities or generator artifacts across train and test sets.</p>
                <ul>
                    <li><strong>Identity-isolated validation:</strong> On DF40 (452,718 frames across 40,101 video IDs), we enforced <code>StratifiedGroupKFold</code> — reaching <strong>99.19% ± 1.75%</strong> ACC and <strong>99.98%</strong> Macro AUC at <strong>8.4ms / image</strong> on a T4 GPU.</li>
                    <li><strong>Four-track protocol audit:</strong> Audited our CASIA 2.0, DocTamper (18k pages, <strong>98.68%</strong> ACC), and AIGCD setups directly against the CVPR Findings 2026 supplementary material — openly documenting domain shift on zero-shot CASIA 1.0+ (33.22% ACC) and queued FS→FR / RTM / unseen-generator re-runs.</li>
                    <li><strong>Honesty beats inflated numbers:</strong> Full 10-fold notebooks, PDF audit reports, and base paper comparisons are published transparently in the repository.</li>
                </ul>
            `
        }
    };

    const modal = document.getElementById('noteModal');
    const closeBtn = document.getElementById('noteModalClose');
    const backdrop = document.getElementById('noteModalBackdrop');
    const mTag = document.getElementById('noteModalTag');
    const mTitle = document.getElementById('noteModalTitle');
    const mBody = document.getElementById('noteModalBody');
    const mLink = document.getElementById('noteModalLink');

    function closeModal() {
        if (!modal) return;
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
    }

    document.querySelectorAll('.note-open-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const data = NOTES[btn.getAttribute('data-note')];
            if (!data || !modal) return;
            mTag.textContent = data.tag;
            mTitle.textContent = data.title;
            mBody.innerHTML = data.body;
            mLink.href = data.link;
            modal.classList.add('open');
            modal.setAttribute('aria-hidden', 'false');
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) backdrop.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
});