const certificates = {

    hubspot: {
        title: "Digital Marketing Certification",
        issuer: "HubSpot Academy",
        date: "Issued August 2026",
        credential: "4f2dc3230c2a42ce89b6327a669331e7",
        skills: ["Digital Marketing", "Social Media Marketing"],
        description:
            "Completed HubSpot Academy's Digital Marketing Certification, covering SEO-friendly content creation, website optimization, social media strategy, video marketing, digital advertising and measurement of marketing performance.",
        link: "https://www.linkedin.com/in/khushirazdan/"
    },

    financial: {
        title: "Financial Analyst Course",
        issuer: "365 Careers · Udemy",
        date: "Issued August 2026",
        credential: "UC-2fce9c2f-ed41-4725-a09a-cbc7174d64c4",
        skills: ["Financial Analysis"],
        description:
            "Completed a structured financial analyst course focused on financial analysis and professional finance skills.",
        link: "https://ude.my/UC-2fce9c2f-ed41-4725-a09a-cbc7174d64c4"
    },

    datascience: {
        title: "Data Science & Analytics",
        issuer: "HP",
        date: "Issued March 2026",
        credential: "",
        skills: ["Data Science", "Data Analysis"],
        description:
            "Completed learning focused on data science and analytics concepts.",
        link: ""
    },

    critical: {
        title: "Critical Thinking in the AI Era",
        issuer: "HP",
        date: "Issued March 2026",
        credential: "5881c01e-be16-4551-95cf-80e6afa8ada2",
        skills: ["Critical Thinking"],
        description:
            "Completed learning focused on critical thinking in the context of an AI-driven environment.",
        link: ""
    },

    analytics: {
        title: "Data Analytics",
        issuer: "Tutedude",
        date: "Issued February 2026",
        credential: "TD-KHUS-DA-2315",
        skills: ["SQL", "Python", "Data Analytics"],
        description:
            "Completed a Data Analytics course covering practical analytical tools and techniques.",
        link: ""
    },

    mckinsey: {
        title: "McKinsey.org Forward Program",
        issuer: "McKinsey & Company",
        date: "Issued December 2025",
        credential: "",
        skills: ["Problem Solving", "Adaptability", "Leadership"],
        description:
            "Completed the McKinsey.org Forward learning program focused on problem-solving, adaptability and leadership.",
        link: "https://www.credly.com/badges/07d6e335-19d4-45cb-b5ac-ca1007057dfa/linked_in_profile"
    },

    aitools: {
        title: "AI Tools Workshop",
        issuer: "Be10x",
        date: "Issued December 2025",
        credential: "46",
        skills: ["Artificial Intelligence"],
        description:
            "Completed an AI Tools Workshop focused on practical applications of AI tools.",
        link: ""
    },

    green: {
        title: "Green Skills Passport",
        issuer: "EY × Microsoft",
        date: "Issued October 2025",
        credential: "",
        skills: ["Green Skills", "Sustainability"],
        description:
            "Completed the Green Skills Passport offered by EY and Microsoft.",
        link: ""
    },

    ai: {
        title: "AI Skills Passport",
        issuer: "EY × Microsoft",
        date: "Issued October 2025",
        credential: "",
        skills: ["Artificial Intelligence"],
        description:
            "Completed the AI Skills Passport offered by EY and Microsoft.",
        link: ""
    },

    nsdc: {
        title: "Junior Skills Championship",
        issuer: "National Skill Development Corporation",
        date: "National Level · January 2021",
        credential: "",
        skills: ["Creativity", "Precision", "Detailing"],
        description:
            "Represented school at the Junior Skills Championship in Painting & Decorating at the national level, demonstrating creativity, technical skill and attention to detail.",
        link: ""
    }

};


function openCertificate(id) {

    const cert = certificates[id];

    document.getElementById("certificateTitle").innerText =
        cert.title;

    document.getElementById("certificateIssuer").innerText =
        cert.issuer;

    document.getElementById("certificateDescription").innerText =
        cert.description;

    document.getElementById("certificateInfo").innerHTML = `

        <span>📅 ${cert.date}</span>

        ${
            cert.credential
            ? `<span>🆔 ${cert.credential}</span>`
            : ""
        }

        ${
            cert.skills.map(skill =>
                `<span>✦ ${skill}</span>`
            ).join("")
        }

    `;

    const link =
        document.getElementById("certificateLink");

    if(cert.link){

        link.href = cert.link;
        link.style.display = "inline-block";

    }else{

        link.style.display = "none";

    }

    document
        .getElementById("certificateModal")
        .classList.add("show");
}


function closeCertificate(){

    document
        .getElementById("certificateModal")
        .classList.remove("show");

}


document
    .getElementById("certificateModal")
    .addEventListener("click", function(event){

        if(event.target === this){
            closeCertificate();
        }

    });
const portfolioProjects = {

    career: {

        type: "PRODUCT / STRATEGY",

        title: "Career Development Platform",

           image: "careeros.png",

        description:
            "An interactive career workspace designed to bring opportunity discovery, application tracking, resume preparation, interview practice and AI-assisted guidance into one connected experience.",

        details: [

            {
                title: "THE IDEA",
                text: "Create one connected workspace where students can discover opportunities, manage applications and access career guidance."
            },

            {
                title: "OPPORTUNITY HUB",
                text: "Designed a space for discovering and organising relevant career and internship opportunities."
            },

            {
                title: "RESUME STUDIO",
                text: "Conceptualised resume analysis features including job-match, keyword coverage and ATS-readiness."
            },

            {
                title: "AI MENTOR",
                text: "Designed an AI-assisted mentor concept for contextual career guidance and support."
            },

            {
                title: "INTERVIEW PREP",
                text: "Included interview preparation and resources to support candidates through the application journey."
            },

            {
                title: "WHAT I LEARNED",
                text: "Translating a broad career problem into connected product features and a clear user journey."
            }

        ]

    },


    finance: {

        type: "FINTECH / PRODUCT",

        title: "Personal Finance Platform",

         image: "finance.png",

        description:
            "An India-focused interactive finance platform bringing savings, investing, financial planning, education and virtual practice into one digital workspace.",

        details: [

            {
                title: "THE IDEA",
                text: "Make personal finance easier to understand by bringing everyday money management and financial learning together."
            },

            {
                title: "MONEY MANAGEMENT",
                text: "Designed dashboards around spending analysis, savings and financial planning."
            },

            {
                title: "INVESTING",
                text: "Built interactive concepts including SIP calculation, investment tracking and market-oriented practice."
            },

            {
                title: "FINANCIAL GOALS",
                text: "Designed goal tracking so users can visualise progress toward financial milestones."
            },

            {
                title: "LEARNING",
                text: "Integrated financial-learning concepts so users can build knowledge alongside managing money."
            },

            {
                title: "WHAT I LEARNED",
                text: "Combining financial concepts, user experience and interactive functionality into one coherent product."
            }

        ]

    }

};


function openPortfolioProject(id) {

    const project = portfolioProjects[id];

    document.getElementById("portfolioProjectType").innerText =
        project.type;

    document.getElementById("portfolioProjectTitle").innerText =
        project.title;

    document.getElementById("portfolioProjectDescription").innerText =
        project.description;
document.getElementById("portfolioProjectImage").src =
    project.image;

document.getElementById("portfolioProjectImage").alt =
    project.title;

    const details =
        document.getElementById("portfolioProjectDetails");


    details.innerHTML = `

        <div class="project-details">

            ${project.details.map(item => `

                <div class="project-detail">

                    <strong>${item.title}</strong>

                    <p>${item.text}</p>

                </div>

            `).join("")}

        </div>

    `;


    document
        .getElementById("portfolioProjectModal")
        .classList.add("show");

}

    const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        themeToggle.innerHTML = "☀";

    } else {

        themeToggle.innerHTML = "☾";

    }

});
/* SCROLL REVEAL */

const revealElements =
    document.querySelectorAll(".section, .contact");

const revealOnScroll = () => {

    revealElements.forEach(element => {

        const position =
            element.getBoundingClientRect().top;

        const windowHeight =
            window.innerHeight;

        if (position < windowHeight - 100) {

            element.classList.add("visible");

        }

    });

};

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();
/* =====================================================
   PREMIUM CURSOR
   ===================================================== */

const cursorDot = document.createElement("div");
const cursorRing = document.createElement("div");

cursorDot.className = "cursor-dot";
cursorRing.className = "cursor-ring";

document.body.appendChild(cursorDot);
document.body.appendChild(cursorRing);


let mouseX = 0;
let mouseY = 0;

let ringX = 0;
let ringY = 0;


document.addEventListener("mousemove", function (event) {

    mouseX = event.clientX;
    mouseY = event.clientY;

    cursorDot.style.left = mouseX + "px";
    cursorDot.style.top = mouseY + "px";

});


function animateCursor() {

    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;

    cursorRing.style.left = ringX + "px";
    cursorRing.style.top = ringY + "px";

    requestAnimationFrame(animateCursor);

}

animateCursor();


/* INTERACTIVE ELEMENTS */

const interactiveElements = document.querySelectorAll(
    "a, button, .project-card, .work-card, .cert-card, .achievement-card"
);


interactiveElements.forEach(element => {

    element.addEventListener("mouseenter", function () {

        cursorDot.classList.add("cursor-hover");
        cursorRing.classList.add("cursor-hover");

    });


    element.addEventListener("mouseleave", function () {

        cursorDot.classList.remove("cursor-hover");
        cursorRing.classList.remove("cursor-hover");

    });

});


/* =====================================================
   MAGNETIC BUTTON EFFECT
   ===================================================== */

const magneticElements = document.querySelectorAll(
    ".hero-buttons a, .hero-buttons button"
);


magneticElements.forEach(element => {

    element.addEventListener("mousemove", function (event) {

        const rect = element.getBoundingClientRect();

        const x =
            event.clientX -
            (rect.left + rect.width / 2);

        const y =
            event.clientY -
            (rect.top + rect.height / 2);

        element.style.transform =
            `translate(${x * 0.12}px, ${y * 0.12}px)`;

    });


    element.addEventListener("mouseleave", function () {

        element.style.transform = "";

    });

});
function closePortfolioProject() {

    const modal =
        document.getElementById("portfolioProjectModal");

    modal.classList.remove("show");

    document.body.style.overflow = "";

}


const projectModal =
    document.getElementById("portfolioProjectModal");

const closeProjectButton =
    document.getElementById("closePortfolioProject");


closeProjectButton.addEventListener("click", function () {

    closePortfolioProject();

});

/* =====================================================
   LOADING SCREEN
   ===================================================== */

window.addEventListener("load", function () {

    setTimeout(function () {

        const loader =
            document.getElementById("loader");

        if (loader) {
            loader.classList.add("loaded");
        }

    }, 1600);

});
