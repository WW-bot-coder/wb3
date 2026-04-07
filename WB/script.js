document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Toggle
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Modal Logic & Content Data
    const modal = document.getElementById('info-modal');
    const modalContentContainer = document.querySelector('.modal-content');
    const closeBtn = document.querySelector('.modal-close');

    // Data Object
    const opportunityData = {
        // FELLOWSHIPS
        'ffwd': {
            title: "Fast Forward Accelerator",
            about: "The Fast Forward Accelerator is a three-month, intensive program designed specifically for early-stage tech nonprofit founders. Unlike traditional nonprofit fellowships or startup accelerators, this program sits at the intersection of technology and social impact. It supports organizations that are building tech-enabled solutions to address social challenges at scale.",
            eligibility: "<ul><li>Early-stage tech nonprofits</li><li>Founders building technology as a core part of their solution</li><li>Organizations addressing clear social impact goals</li><li>Teams with an MVP or early product traction</li></ul>",
            benefits: "<ul><li>$25,000+ in unrestricted grant funding</li><li>Structured 3-month curriculum</li><li>Mentorship from leaders in technology and social impact</li><li>Peer cohort community</li><li>Access to broader portfolio network</li></ul>",
            deadline: "Applications typically open in late July and close in early September.",
            link: "https://www.ffwd.org/accelerator"
        },
        'ngo_whisperer': {
            title: "The NGO Whisperer® Global Fellowship Programme",
            about: "The NGO Whisperer® Global Fellowship Programme is a seven-month accredited virtual leadership development programme designed for founders, executives, and senior leaders of NGOs and social enterprises worldwide especially those from low and middle-income countries.",
            eligibility: "Targets experienced leaders and founders of NGOs or social enterprises. Ideal applicants include those in leadership or decision-making roles with established organisational programmes.",
            benefits: "<ul><li>One-on-one tailored mentorship and leadership coaching</li><li>Online masterclasses on leadership</li><li>Access to The NGO Whisperer® Global Summit</li><li>Media exposure</li></ul>",
            deadline: "Track here.",
            link: "https://ngowhisperer.com/fellowship/"
        },
        'girl_child': {
            title: "Girl Child Long Walk Fellowship",
            about: "The Girl Child Long Walk Fellowship is a cohort-based leadership and learning experience for change agents working at the intersection of faith, gender equality, and social change. It provides space for deep reflection, intellectual inquiry into systemic norms, and strategic development of ideas that challenge patriarchal structures.",
            eligibility: "Geared toward faith-inspired social change leaders who are actively engaged in gender justice work and seeking reflective space and community support.",
            benefits: "<ul><li>In-depth discussions and reflection on faith and gender justice</li><li>Peer learning with a global cohort</li><li>Opportunities to refine strategic thinking</li></ul>",
            deadline: "Track here.",
            link: "https://girlchildlongwalk.org/fellowship/"
        },
        'vital_voices': {
            title: "Vital Voices Global Fellowship",
            about: "The Vital Voices Global Fellowship is a 10-month leadership acceleration programme for women leaders bridging social entrepreneurship and public leadership. It brings together changemakers from around the world to deepen leadership capacity, foster cross-sector collaboration, and expand their impact on global challenges.",
            eligibility: "<ul><li>Must identify as a woman</li><li>18 years or older</li><li>Proficiency in English</li><li>Strong commitment to advancing SDGs</li></ul>",
            benefits: "<ul><li>Comprehensive leadership training</li><li>Pillar-specific skill development</li><li>Global networking opportunities</li><li>Access to Vital Voices Community Hub</li></ul>",
            deadline: "Track here.",
            link: "https://www.vitalvoices.org/program/vital-voices-global-fellowship/"
        },
        'gratitude': {
            title: "Gratitude Network Fellowship",
            about: "The Gratitude Network Fellowship is a 13-month selective programme that accelerates the growth and impact of nonprofit leaders and their organisations serving children and youth. Modeled after executive leadership programmes, it combines coaching, strategy sessions, and community building.",
            eligibility: "Current nonprofit leaders with strategic decision-making authority. The organisation must be legally registered, meet budget criteria, and primarily serve children or youth.",
            benefits: "<ul><li>Executive coaching (12–24 hours)</li><li>Strategic curriculum & sessions</li><li>Peer learning circles</li><li>Lifelong alumni network</li><li>Curated grants and funding opportunities</li></ul>",
            deadline: "Part 1: 6 Feb 2026, Part 2: 20 Feb 2026.",
            link: "https://gratitude-network.org/fellowship/"
        },
        'acumen': {
            title: "India Acumen Fellowship",
            about: "The India Acumen Fellowship is a hybrid, six-month leadership programme that equips social innovators and impact leaders with advanced leadership skills, peer learning experiences, and immersive sessions.",
            eligibility: "<ul><li>18-45 years old</li><li>5+ years professional experience in social impact</li><li>Commitment to long-term systemic change</li><li>English proficiency</li></ul>",
            benefits: "<ul><li>Immersive leadership development</li><li>Network access to Acumen’s global Foundry community</li><li>Strategic partnerships</li><li>Covered programme-related costs during immersives</li></ul>",
            deadline: "Track here.",
            link: "https://fellowship.acumenacademy.org/india-acumen-fellowship"
        },
        'save_child': {
            title: "Save the Child Foundation Fellowship",
            about: "The Save the Child Foundation Fellowship is a 12-month immersive volunteer service programme in India. Fellows partner with development organisations to lead scalable projects in education, health, gender equality, and related fields.",
            eligibility: "Young professionals with interest/skills in community development, willing to commit to a year of service. Open across multiple disciplines.",
            benefits: "<ul><li>Hands-on experience in community engagement</li><li>Mentorship and professional network growth</li><li>Leadership skills development</li></ul>",
            deadline: "Runs annually with intake cycles.",
            link: "https://www.savethechild.org/fellowships"
        },

        // PRIV ORGS / OTHER FUNDERS
        'echidna': {
            title: "Echidna Giving",
            about: "Echidna Giving is a private philanthropic funder dedicated exclusively to advancing girls’ education in countries with limited resources. They seek to improve learning outcomes and address systemic barriers.",
            eligibility: "Grant opportunities are shaped around strategic priorities where they see potential for systemic change in girls’ education.",
            benefits: "<ul><li>Multi-year and flexible grant funding</li><li>Strategic support, networking, and access to resources</li><li>Collaborative approach</li></ul>",
            deadline: "Track here.",
            link: "https://echidnagiving.org/"
        },
        'lgt': {
            title: "LGT Venture Philanthropy",
            about: "LGT Venture Philanthropy partners with locally rooted organisations delivering scalable solutions in health, education, and environment. It provides long-term, strategic support to organisations to strengthen capabilities and influence systemic change.",
            eligibility: "NGOs or mission-driven entities with proven impact, strong governance, and alignment with LGT VP’s portfolios.",
            benefits: "<ul><li>Flexible, multi-year grant funding</li><li>Hands-on support and capacity building</li><li>Long-term partnerships</li></ul>",
            deadline: "Track here.",
            link: "https://www.lgtvp.com/en"
        },
        'edelgive': {
            title: "EdelGive Foundation",
            about: "EdelGive Foundation supports small to mid-sized NGOs driving systemic social change across areas such as education, women’s empowerment, and livelihoods. It acts as both a funding partner and philanthropic intermediary.",
            eligibility: "<ul><li>Legally registered and credible NGOs</li><li>Focus on high-impact, community-driven interventions</li><li>Demonstrate capacity for sustainable, measurable change</li></ul>",
            benefits: "<ul><li>Tailored grant funding</li><li>Capacity building support</li><li>Connections to partners</li></ul>",
            deadline: "Track here.",
            link: "https://www.edelgive.org/who-we-are/"
        },
        'british_asian': {
            title: "British Asian Trust",
            about: "The British Asian Trust focuses on tackling poverty, inequality, and hardship in South Asia. Its theory of change revolves around strengthening communities by addressing systemic barriers in education, child protection, and livelihoods.",
            eligibility: "Organisations seeking support can connect through targeted collaborations or proposals aligned with the Trust’s goals.",
            benefits: "<ul><li>Access to catalytic funding</li><li>Collaboration with private sector partners</li><li>Support structures for capacity building</li></ul>",
            deadline: "Track here.",
            link: "https://www.britishasiantrust.org/about/theory-of-change/"
        },
        'act': {
            title: "ACT Grants – ACT For Education",
            about: "ACT Grants provides early-stage, risk capital to innovations tackling complex social problems. ACT For Education focuses on affordable, accessible, and high-quality ed-tech solutions improving learning outcomes for India’s bottom three population quartiles.",
            eligibility: "Organisations and founders with scalable, evidence-based solutions in education (ed-tech, access models).",
            benefits: "<ul><li>Seed funding and early-stage capital</li><li>Strategic mentorship</li><li>Network access to industry experts/investors</li></ul>",
            deadline: "Track here.",
            link: "https://actgrants.in/apply-for-a-grant/?vertical=ACT%20For%20Education"
        },
        'spencer': {
            title: "Spencer Foundation",
            about: "The Spencer Foundation supports research that advances understanding of education and learning. It emphasises strategic, intellectually rigorous research contributing to improvements in education practices and policies.",
            eligibility: "Researchers, academic institutions, and organisations conducting education research matching Spencer’s mission.",
            benefits: "Research funding spanning project, faculty, and doctoral research awards.",
            deadline: "Track here.",
            link: "https://www.spencer.org/why-we-grant"
        },
        'solve': {
            title: "MIT Solve Challenges",
            about: "MIT Solve issues global challenges to source innovative solutions to pressing world problems. Solver teams propose solutions that address specific themed challenges each year.",
            eligibility: "Teams/organisations developing technology-driven or innovative solutions aligned with challenge themes.",
            benefits: "Funding, mentorship, network access, and collaboration opportunities.",
            deadline: "Track here.",
            link: "https://solve.mit.edu/challenges"
        },
        'audacious': {
            title: "The Audacious Project",
            about: "The Audacious Project selects and 'launches' a cohort of transformative solutions annually, leveraging philanthropic capital and public visibility.",
            eligibility: "Solutions must be highly ambitious, scalable, and transformative with a clear plan to address urgent global challenges.",
            benefits: "<ul><li>Catalytic multi-million dollar funding</li><li>Visibility through TED</li><li>Strategic support</li></ul>",
            deadline: "Track here.",
            link: "https://audaciousproject.org/apply"
        },
        'oak': {
            title: "Oak Foundation",
            about: "The Oak Foundation makes grants to not-for-profit organisations working to make the world safer, fairer, and more sustainable.",
            eligibility: "Registered non-profits with missions aligned to Oak’s areas. Demonstrated governance strength and strategy.",
            benefits: "<ul><li>Core support and project grants</li><li>Flexible funding</li></ul>",
            deadline: "Track here.",
            link: "https://oakfnd.org/grant-making/"
        },

        // CSR Programs
        'hcl': {
            title: "HCL Foundation",
            about: "The HCLTech Grant is a flagship initiative that recognises and supports NGOs creating a transformative impact in India. It focuses on strengthening civil society organisations working in key thematic areas.",
            eligibility: "<ul><li>Registered non-profit in India (3+ years experience)</li><li>Audited financial statements</li><li>Annual budget within specified range</li></ul>",
            benefits: "<ul><li>Substantial monetary grant</li><li>National-level recognition</li><li>Structured due diligence support</li></ul>",
            deadline: "Track here.",
            link: "https://www.hclfoundation.org/hcltech-grant/who-can-apply"
        },
        'wipro': {
            title: "Wipro Foundation",
            about: "Wipro Foundation’s Education initiatives focus on systemic improvement in school education in India, supporting long-term engagement to build capacities of educators and support systemic reform.",
            eligibility: "<ul><li>Civil society organisations in school education</li><li>Institutions in teacher education/research</li><li>Alignment with long-term systemic approach</li></ul>",
            benefits: "<ul><li>Long-term institutional support</li><li>Capacity strengthening</li><li>Engagement in practitioner networks</li></ul>",
            deadline: "Track here.",
            link: "https://www.wiprofoundation.org/our-initiatives/education/"
        },
        'reliance': {
            title: "Reliance Foundation",
            about: "Reliance Foundation’s Education focus area aims at improving access to quality education and enhancing learning outcomes across school education, higher education, and digital learning.",
            eligibility: "Partnerships with educational institutions and organisations working to enhance educational access and quality.",
            benefits: "<ul><li>Programme implementation support</li><li>Scholarships</li><li>Institutional collaborations</li><li>Infrastructure/digital support</li></ul>",
            deadline: "Track here.",
            link: "https://reliancefoundation.org/education"
        },
        'ongc': {
            title: "ONGC CSR",
            about: "ONGC’s CSR platform outlines the company’s commitment to social responsibility across sectors including education, healthcare, and skill development.",
            eligibility: "<ul><li>Registered trusts/societies/Section 8</li><li>Relevant experience</li><li>Compliance with CSR regulations</li></ul>",
            benefits: "<ul><li>CSR funding for approved projects</li><li>Support for initiatives aligned with priority areas</li></ul>",
            deadline: "Track here.",
            link: "https://ongccsr.co.in/"
        },
        'tech_mahindra': {
            title: "Tech Mahindra Foundation (ARISE+)",
            about: "ARISE+ is an initiative of the Tech Mahindra Foundation designed to make education inclusive, accessible, and empowering for children with disabilities.",
            eligibility: "<ul><li>Registered entity (NGO, trust, society)</li><li>Experience in disability inclusion/education</li><li>Capability to deliver aligned programmes</li></ul>",
            benefits: "<ul><li>Collaboration on social development initiatives</li><li>Shared programme design/execution</li><li>Access to resources/networks</li></ul>",
            deadline: "Track here.",
            link: "https://techmahindrafoundation.org/arise-plus/"
        }
    };

    const openModal = (id) => {
        const data = opportunityData[id];
        if (!data) return;

        const htmlContent = `
            <div class="modal-header">
                <h2>${data.title}</h2>
            </div>
            
            <div class="modal-section">
                <h4>About</h4>
                <p>${data.about}</p>
            </div>
            
            <div class="modal-section">
                <h4>Eligibility</h4>
                <div class="content-block">${data.eligibility}</div>
            </div>
            
            <div class="modal-section">
                <h4>Benefits</h4>
                <div class="content-block">${data.benefits}</div>
            </div>
            
            <div style="margin-top: 2rem; text-align: center;">
                 <div class="modal-section">
                    <h4>Deadline</h4>
                    <p style="margin-bottom: 1rem;">${data.deadline}</p>
                 </div>
                 <a href="${data.link}" target="_blank" class="btn btn-primary" style="min-width: 200px;">Apply / Visit Website</a>
            </div>
        `;

        modalContentContainer.innerHTML = '<span class="modal-close">&times;</span>' + htmlContent;

        const newCloseBtn = document.querySelector('.modal-close');
        if (newCloseBtn) {
            newCloseBtn.addEventListener('click', closeModal);
        }

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    // Global click listener
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.open-modal');
        if (btn) {
            const id = btn.getAttribute('data-id');
            openModal(id);
        }
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // Formspree AJAX Submission Handler
    const forms = document.querySelectorAll('form[action^="https://formspree.io/"]');
    forms.forEach(form => {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerText;
            
            submitBtn.innerText = 'Sending...';
            submitBtn.disabled = true;

            const formData = new FormData(form);

            try {
                const response = await fetch(form.action, {
                    method: form.method,
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                
                if (response.ok) {
                    form.reset();
                    submitBtn.innerText = 'Successfully Delivered!';
                    submitBtn.style.backgroundColor = '#28a745'; // Green success color
                    
                    // Reset button after 3 seconds
                    setTimeout(() => {
                        submitBtn.innerText = originalBtnText;
                        submitBtn.style.backgroundColor = '';
                        submitBtn.disabled = false;
                    }, 3000);
                } else {
                    submitBtn.innerText = 'Oops! Error submitting.';
                    submitBtn.style.backgroundColor = '#dc3545'; // Red error color
                    submitBtn.disabled = false;
                    
                    setTimeout(() => {
                        submitBtn.innerText = originalBtnText;
                        submitBtn.style.backgroundColor = '';
                    }, 3000);
                }
            } catch (error) {
                submitBtn.innerText = 'Oops! Network Error.';
                submitBtn.disabled = false;
                
                setTimeout(() => {
                    submitBtn.innerText = originalBtnText;
                }, 3000);
            }
        });
    });
});
