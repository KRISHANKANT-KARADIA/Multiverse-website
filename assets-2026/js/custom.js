document.addEventListener('DOMContentLoaded', function() {
    const heroSlider = new Swiper('.mainHeroSlider', {
        loop: true,
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        speed: 1000,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        navigation: {
            nextEl: '.swiper-next',
            prevEl: '.swiper-prev',
        },
        pagination: {
            el: '.hero-pagination-fraction',
            type: 'fraction',
            formatFractionCurrent: function (number) {
                return number < 10 ? '0' + number : number;
            },
            formatFractionTotal: function (number) {
                return number < 10 ? '0' + number : number;
            },
            renderFraction: function (currentClass, totalClass) {
                return '<span class="' + currentClass + '"></span>' +
                       '/' +
                       '<span class="' + totalClass + '"></span>';
            }
        },
        watchSlidesProgress: true,
        preloadImages: true,
        updateOnImagesReady: true,
        observer: true,
        observeParents: true,
    });

    const awardsSlider = new Swiper('.awardsSlider', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        navigation: {
            nextEl: '.award-next',
            prevEl: '.award-prev',
        },
        breakpoints: {
            480: {
                slidesPerView: 2,
            },
            768: {
                slidesPerView: 3,
            },
            1024: {
                slidesPerView: 4,
            },
            1200: {
                slidesPerView: 5,
            },
        },
        observer: true,
        observeParents: true,
    });

    const caseStudiesSlider = new Swiper('.caseStudiesSlider', {
        slidesPerView: 'auto',
        spaceBetween: 40,
        loop: true,
        centeredSlides: false,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        breakpoints: {
            320: {
                slidesPerView: 1.1,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 1.2,
                spaceBetween: 30,
            },
            1200: {
                slidesPerView: 'auto',
                spaceBetween: 40,
            },
        },
        observer: true,
        observeParents: true,
    });

    // Case Studies GSAP Horizontal Scroll
    const sections = gsap.utils.toArray(".horizontal-section-51world");
    const wrapper = document.querySelector(".horizontal-scroll-wrapper-51world");

    if (wrapper && sections.length > 0) {
        // Section Header Animation
        gsap.from(".horizontal-scroll-container-51world .section-top-content", {
            y: 50,
            opacity: 0,
            duration: 1,
            scrollTrigger: {
                trigger: ".horizontal-scroll-container-51world",
                start: "top 80%",
            }
        });

        const mm = gsap.matchMedia();
        mm.add({
            isDesktop: "(min-width: 992px)",
            isMobile: "(max-width: 991px)"
        }, (context) => {
            let { isDesktop, isMobile } = context.conditions;

            if (isDesktop) {
                const wrapperWidth = wrapper.offsetWidth;
                let scrollTween = gsap.to(sections, {
                    xPercent: -100 * (sections.length - 1),
                    ease: "none",
                    scrollTrigger: {
                        trigger: wrapper,
                        pin: true,
                        start: "top 125px",
                        scrub: 1,
                        snap: 1 / (sections.length - 1),
                        end: () => `+=${wrapperWidth}`
                    }
                });

                // Animate each section's contents
                sections.forEach(section => {
                    // Number parallax
                    const num = section.querySelector('.study-number');
                    if (num) {
                        gsap.from(num, {
                            x: 100,
                            opacity: 0,
                            duration: 1.5,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: section,
                                containerAnimation: scrollTween,
                                start: "left center",
                                toggleActions: "play none none reverse"
                            }
                        });
                    }

                    // Title and text
                    const content = section.querySelector('.card-left-content h3, .card-left-content p');
                    if (content) {
                        gsap.from(content, {
                            y: 50,
                            opacity: 0,
                            stagger: 0.1,
                            duration: 1,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: section,
                                containerAnimation: scrollTween,
                                start: "left center",
                                toggleActions: "play none none reverse"
                            }
                        });
                    }

                    // Image zoom/parallax
                    const img = section.querySelector('.card-right-img img');
                    if (img) {
                        gsap.from(img, {
                            scale: 1.3,
                            duration: 1.5,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: section,
                                containerAnimation: scrollTween,
                                start: "left center",
                                toggleActions: "play none none reverse"
                            }
                        });
                    }
                });
            }

            if (isMobile) {
                sections.forEach(section => {
                    gsap.from(section, {
                        y: 50,
                        opacity: 0,
                        duration: 1,
                        scrollTrigger: {
                            trigger: section,
                            start: "top 80%",
                        }
                    });
                });
            }
        });
    }

    // Modern IT Services Tab Logic
    const servicesTabSection = document.querySelector('.services-tab-section');
    if (servicesTabSection) {
        const tabBtns = servicesTabSection.querySelectorAll('.tab-btn');
        const tabPanes = servicesTabSection.querySelectorAll('.tab-pane');

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const target = btn.getAttribute('data-target');

                // Remove active class from all buttons and panes
                tabBtns.forEach(b => b.classList.remove('active'));
                tabPanes.forEach(p => p.classList.remove('active'));

                // Add active class to current button and target pane
                btn.classList.add('active');
                const targetPane = document.getElementById(target);
                if(targetPane) targetPane.classList.add('active');
            });
        });
    }

    // AI Development Services Tab Logic
    const aiTabBtns = document.querySelectorAll('.ai-services-nav .nav-link');
    const aiTabPanes = document.querySelectorAll('.ai-tab-pane');

    aiTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');

            // Remove active class from all buttons and panes
            aiTabBtns.forEach(b => b.classList.remove('active'));
            aiTabPanes.forEach(p => p.classList.remove('active'));

            // Add active class to current button and target pane
            btn.classList.add('active');
            const targetPane = document.getElementById(target);
            if(targetPane) targetPane.classList.add('active');
        });
    });


    const industryExpertiseSlider = new Swiper('.industryExpertiseSlider', {
        initialSlide: 0,
        slidesPerView: 1,
        spaceBetween: 0,
        loop: true,
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        navigation: {
            nextEl: '.industry-next',
            prevEl: '.industry-prev',
        },
        on: {
            slideChange: function () {
                const activeIndex = this.realIndex;
                const tabs = document.querySelectorAll('.industry-tab');
                tabs.forEach(tab => tab.classList.remove('active'));
                const activeTab = document.querySelector(`.industry-tab[data-index="${activeIndex}"]`);
                if (activeTab) activeTab.classList.add('active');
            }
        },
        observer: true,
        observeParents: true,
    });

    // Industry Tab Click Logic
    const industryTabs = document.querySelectorAll('.industry-tab');
    industryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const index = parseInt(tab.getAttribute('data-index'));
            industryExpertiseSlider.slideToLoop(index);
        });
    });


    // Dedicated Teams Tab Logic
    const dedicatedTabBtns = document.querySelectorAll('.dedicated-tab-link');
    const dedicatedTabPanes = document.querySelectorAll('.dedicated-tab-pane');

    dedicatedTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');

            dedicatedTabBtns.forEach(b => b.classList.remove('active'));
            dedicatedTabPanes.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const targetPane = document.getElementById(target);
            if(targetPane) targetPane.classList.add('active');
        });
    });

    // Tech Capabilities Bootstrap Tabs Logic
    const techCapabilitiesSection = document.querySelector('.tech_capabilities');
    if (techCapabilitiesSection) {
        const techTabLinks = techCapabilitiesSection.querySelectorAll('[data-toggle="tab"]');
        const techTabPanes = techCapabilitiesSection.querySelectorAll('.tab-pane');

        techTabLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);

                // Remove active from all tech tabs
                techTabLinks.forEach(l => l.classList.remove('active'));
                techTabPanes.forEach(p => {
                    p.classList.remove('show', 'active');
                });

                // Add active to clicked tab
                link.classList.add('active');
                const targetPane = document.getElementById(targetId);
                if(targetPane) {
                    targetPane.classList.add('show', 'active');
                }
            });
        });
    }

    





     const videoTestimonialSlider = new Swiper('.videoTestimonialSlider', {
        slidesPerView: 1,
        spaceBetween: 16,
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        navigation: {
            nextEl: '.testimonial-next',
            prevEl: '.testimonial-prev',
        },
        breakpoints: {
            768: {
                slidesPerView: 1.2,
                spaceBetween: 16,
            },
            992: {
                slidesPerView: 1.5,
                spaceBetween: 20,
            },
            1200: {
                slidesPerView: 2.1,
                spaceBetween: 24,
            },
        },
        observer: true,
        observeParents: true,
    });

    // Video Facade Logic
    var videoFacades = document.querySelectorAll('.video-facade');
    videoFacades.forEach(function(facade) {
        facade.addEventListener('click', function() {
            // Stop Swiper Autoplay
            if(videoTestimonialSlider && videoTestimonialSlider.autoplay && videoTestimonialSlider.autoplay.running) {
                videoTestimonialSlider.autoplay.stop();
            }

            var url = this.getAttribute('data-src');
            if (url.indexOf('?') > -1) {
                url += '&autoplay=1';
            } else {
                url += '?autoplay=1';
            }
            var iframe = document.createElement('iframe');
            iframe.className = 'w-100 h-100 object-fit-cover rounded-4';
            iframe.src = url;
            iframe.title = 'YouTube video player';
            iframe.setAttribute('frameborder', '0');
            iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
            iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
            iframe.setAttribute('allowfullscreen', '');
            this.innerHTML = '';
            this.appendChild(iframe);
        });
    });



    // Process Tabs Logic
    const processTabBtns = document.querySelectorAll('.process-tab-link');
    const processTabPanes = document.querySelectorAll('.process-tab-pane');

    processTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');

            processTabBtns.forEach(b => b.classList.remove('active'));
            processTabPanes.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const targetPane = document.getElementById(target);
            if(targetPane) targetPane.classList.add('active');
        });
    });

    // FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            const icon = item.querySelector('.faq-toggle i');

            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    const otherBody = otherItem.querySelector('.faq-body');
                    otherBody.style.maxHeight = null;
                    // Reset icon
                    const otherIcon = otherItem.querySelector('.faq-toggle i');
                    otherIcon.classList.remove('ti-minus');
                    otherIcon.classList.add('ti-plus');
                }
            });

            // Toggle current item
            item.classList.toggle('active');
            const body = item.querySelector('.faq-body');
            
            if (item.classList.contains('active')) {
                body.style.maxHeight = body.scrollHeight + "px";
                icon.classList.remove('ti-plus');
                icon.classList.add('ti-minus');
            } else {
                body.style.maxHeight = null;
                icon.classList.remove('ti-minus');
                icon.classList.add('ti-plus');
            }
        });
    });
 

    // App Journey Logic
    const journeySection = document.querySelector('.app-journey-section');
    if (journeySection) {
        let currentStep = 0;
        const totalSteps = 6;
        const progressBar = journeySection.querySelectorAll('.step-line');
        const contentBody = journeySection.querySelector('.tab-body');
        const prevBtn = journeySection.querySelector('.journey-prev');
        const nextBtn = journeySection.querySelector('.journey-next');
        
        // Store the original Step 1 HTML to restore it later
        const step0Content = contentBody.innerHTML;

        // Data for other steps
        const stepsData = [
            null, // Step 0 is the original HTML
            {
                question: "What is your expected budget?",
                options: [
                    { label: "< $10k", icon: "ti ti-wallet" },
                    { label: "$10k - $50k", icon: "ti ti-cash" },
                    { label: "$50k+", icon: "ti ti-credit-card" }
                ]
            },
            {
                question: "When do you want to start?",
                options: [
                    { label: "Immediately", icon: "ti ti-rocket" },
                    { label: "1-3 Months", icon: "ti ti-calendar" },
                    { label: "3+ Months", icon: "ti ti-calendar-time" }
                ]
            },
            {
                question: "Do you have a design ready?",
                options: [
                    { label: "Yes", icon: "ti ti-check" },
                    { label: "No", icon: "ti ti-x" },
                    { label: "Partially", icon: "ti ti-adjustments" }
                ]
            },
            {
                question: "Target Platform?",
                options: [
                    { label: "Mobile", icon: "ti ti-device-mobile" },
                    { label: "Web", icon: "ti ti-browser" },
                    { label: "Both", icon: "ti ti-devices" }
                ]
            },
            {
                question: "Team Preference?",
                options: [
                    { label: "In-house", icon: "ti ti-building" },
                    { label: "Outsource", icon: "ti ti-world" },
                    { label: "Hybrid", icon: "ti ti-users" }
                ]
            }
        ];

        // Initial Setup
        updateButtons();
        setupOptionCards();

        // Navigation Handlers
        prevBtn.addEventListener('click', () => {
             if (currentStep > 0) {
                 currentStep--;
                 updateJourney();
             }
        });

        nextBtn.addEventListener('click', () => {
             if (currentStep < totalSteps - 1) {
                 currentStep++;
                 updateJourney();
             }
        });

        function updateJourney() {
            // Update Progress Bar
            progressBar.forEach((line, index) => {
                if (index <= currentStep) {
                    line.classList.add('active');
                } else {
                    line.classList.remove('active');
                }
            });

            // Update Content
            contentBody.style.opacity = 0;
            
            setTimeout(() => {
                if (currentStep === 0) {
                    contentBody.innerHTML = step0Content;
                } else {
                    renderGenericStep(stepsData[currentStep]);
                }
                
                setupOptionCards(); // Re-attach listeners to new cards
                contentBody.style.opacity = 1;
            }, 300); // Simple fade transition

            updateButtons();
        }

        function renderGenericStep(data) {
            if (!data) return;
            
            let optionsHtml = '';
            data.options.forEach(opt => {
                optionsHtml += `
                    <div class="col-md-4">
                        <div class="journey-option-card w-100">
                            <div class="card-inner h-100 d-flex flex-column align-items-center justify-content-center">
                                <div class="icon-box mb-3">
                                    <i class="${opt.icon}" style="font-size: 48px; color: #595959;"></i>
                                </div>
                                <span class="sub-title-2 d-block">${opt.label}</span>
                            </div>
                        </div>
                    </div>
                `;
            });

            contentBody.innerHTML = `
                <h3 class="h5-headline text-dark my-4 py-2">${data.question}</h3>
                <div class="row row-gap-4">
                    ${optionsHtml}
                </div>
            `;
        }

        function updateButtons() {
            // Handle Prev Button State
            if (currentStep === 0) {
                prevBtn.style.opacity = '0.5';
                prevBtn.style.pointerEvents = 'none';
            } else {
                prevBtn.style.opacity = '1';
                prevBtn.style.pointerEvents = 'auto';
            }
            
            // Handle Next Button Text
            if (currentStep === totalSteps - 1) {
                nextBtn.innerHTML = 'Finish'; 
            } else {
                nextBtn.innerHTML = `Next 
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" class="text-white" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17 7L7 17M17 7H8M17 7V16" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>`;
            }
        }

        function setupOptionCards() {
            const cards = contentBody.querySelectorAll('.journey-option-card');
            cards.forEach(card => {
                card.addEventListener('click', function() {
                    // Remove active from sibling cards
                    cards.forEach(c => c.classList.remove('active'));
                    // Add active to clicked card
                    this.classList.add('active');
                });
            });
        }
        
        // Add transition style to contentBody for smoothness
        contentBody.style.transition = 'opacity 0.3s ease';
    }
    

});

