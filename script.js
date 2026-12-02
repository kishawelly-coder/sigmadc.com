/* =====================================================
   SIGMA DATA & COMPUTERS LTD
   COMPLETE WEBSITE JAVASCRIPT
   English & French | Slideshow | Navigation
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    // ================================================
    // 1. MOBILE NAVIGATION
    // ================================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("show");

            const isOpen = navLinks.classList.contains("show");


        });

        // Close menu after clicking a navigation link
        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("show");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.innerHTML = "☰";

            });

        });

    }


    // ================================================
    // 2. AUTOMATIC COPYRIGHT YEAR
    // ================================================

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // ================================================
    // 3. RIGHT-HAND IMAGE SLIDESHOW
    // ================================================

    const slides = document.querySelectorAll(
        ".dashboard-slideshow .slide"
    );

    if (slides.length > 1) {

        let currentSlide = 0;

        slides.forEach(function (slide, index) {
            slide.classList.toggle("active", index === 0);
        });

        setInterval(function () {

            slides[currentSlide].classList.remove("active");

            currentSlide = (currentSlide + 1) % slides.length;

            slides[currentSlide].classList.add("active");

        }, 5000);

    }


    // ================================================
    // 4. AUTOMATIC HERO BACKGROUND IMAGE SLIDESHOW
    // ================================================

    const hero = document.querySelector(".hero");

    const heroImages = [
        "images/sigma-worldwide.jpeg",
        "images/sigma-intro.jpeg",
        "images/microfinance.jpeg",
        "images/mobile-banking.jpeg",
        "images/loan-management.jpeg",
        "images/software-dashboard.jpeg"
    ];

    if (hero && heroImages.length > 1) {

        // Create two layers for smooth fading
        const backgroundOne = document.createElement("div");
        const backgroundTwo = document.createElement("div");

        backgroundOne.className = "hero-bg-layer visible";
        backgroundTwo.className = "hero-bg-layer";

        hero.prepend(backgroundTwo);
        hero.prepend(backgroundOne);

        let backgroundIndex = 0;
        let showingFirstLayer = true;

        backgroundOne.style.backgroundImage =
            `url("${heroImages[0]}")`;

        // Preload images to make transitions smoother
        heroImages.forEach(function (imagePath) {
            const image = new Image();
            image.src = imagePath;
        });

        setInterval(function () {

            backgroundIndex =
                (backgroundIndex + 1) % heroImages.length;

            const nextImage = heroImages[backgroundIndex];

            if (showingFirstLayer) {

                backgroundTwo.style.backgroundImage =
                    `url("${nextImage}")`;

                backgroundTwo.classList.add("visible");
                backgroundOne.classList.remove("visible");

            } else {

                backgroundOne.style.backgroundImage =
                    `url("${nextImage}")`;

                backgroundOne.classList.add("visible");
                backgroundTwo.classList.remove("visible");

            }

            showingFirstLayer = !showingFirstLayer;

        }, 5000);

    }


    // ================================================
    // 5. ENGLISH AND FRENCH TRANSLATIONS
    // ================================================

    const translations = {

        en: {

            // Navigation
            nav: [
                "Home",
                "About Us",
                "Services",
                "Solutions",
                "Downloads",
                "Contact",
                "Get in Touch"
            ],

            // Homepage
            eyebrow: "FINANCIAL TECHNOLOGY SOLUTIONS",

            heroTitle:
                'Smarter Financial Management. <span>Stronger Institutions.</span>',

            heroDescription:
                "Empowering SACCOs, Microfinance Institutions, Credit Unions and MDIs with reliable financial management software designed to simplify operations and support growth.",

            heroButtons: [
                "Explore Our Services →",
            ],

            heroNotes: [
                "Software Solutions",
                "Technical Support",
                "Professional Consultancy"
            ],



            // About
            aboutEyebrow: "ABOUT SIGMA DATA",

            aboutTitle:
                'Technology that transforms financial <span>management.</span>',

            aboutParagraphs: [
                "Sigma Data & Computers Ltd is a software development and consultancy company dedicated to providing financial management solutions for Microfinance Institutions, SACCOs, Credit Unions and MDIs.",

                "Our Finance Solutions software brings essential financial operations together through integrated modules designed to support efficient institutional management.",

                "Mobile banking with mobile app(Simplipa) and SMS banking for financial institutions.",

                "We assist with CRB-Credit Reference Bureau As per directive by Bank of Uganda",

                "Module Integration (ABI) with Green Financing"
            ],

            aboutLink: "Learn More About Our Services →",

            // Solutions
            solutionsTitle: "Complete Financial Management Services",

            solutionsDescription:
                "Powerful software modules designed to support the everyday operations of financial institutions.",

            solutionNames: [
                "Loan Management",
                "Fixed Deposits Management",
                "Mobile Transactions",
                "Accounting",
                "Savings and Shares",
                "Foreign Scalability",
                "Bank Placements Management"
            ],

            solutionDescriptions: [
                "Organise and manage institutional loan operations.",
                "Manage deposit products and customer records.",
                "Support mobile transaction operations.",
                "Manage financial records and accounting operations.",
                "Manage customer savings and account activities.",
                "Support multiple languages and growing institutions.",
                "Organise and manage bank placement records."
            ],

            expand: "View Details +",

            solutionDetails: [

                // Loan Management
                [
                    "Unlimited number of Loan Products with direct linkage to General Ledger.",
                    "Loan Application, Approval, Disbursements, Collateral, Guarantors, Write-off, Reschedule, Provisions, Interest Capitalization, Penalty Calculation, Commission, Insurance and Application Fees.",
                    "Repayment Frequencies: Daily, Weekly, Bi-weekly, Monthly, Once every 4 months, Quarterly, Semi-yearly, Yearly and user defined.",
                    "Interest Calculation: Flat Rate, Declining Balance, Discounted, Declining Balance Amortization and Compound Interest.",
                    "Individual and Group / Member Level lending.",
                    "Multi-Currency lending.",
                    "Savings/Shares Modules linked to Loan Products."
                ],

                // Fixed Deposits
                [
                    "Configurable unlimited number of Products e.g. Voluntary Savings, Compulsory Savings, Loan Guarantee Savings etc. with direct linkage to General Ledger.",
                    "Easy to use Teller/Cashier interface with quick mechanisms to access information."
                ],

                // Mobile Transactions
                [
                    "Interest Calculations Methods: Monthly Average Running Balance or Monthly Minimum Balance.",
                    "End of Period Processing: Ledger Fees, Interest Calculations, Minimum Balances, Transaction Fees and other user definable charges."
                ],

                // Accounting
                [
                    "The Chart of Accounts is complete, consistent, flexible and user-definable with five major categories: Assets, Liabilities, Equity, Income and Expenses.",
                    "Full support of General Journal and Journal entries (Income, Expenses and Cash Transfer from Reserve to Cashier and vice versa)."
                ],

                // Savings and Shares
                [
                    "Customizable Transactions Menus with the possibility to create your own Savings/Shares, Income, Expenses, Fees/Charges and General Journal Transactions Menus.",
                    "Examples include Compulsory Savings Deposit, Guarantee Savings, Withdrawal, Sale of Passbooks, Ledger Fees and Telephone Bills."
                ],

                // Foreign Scalability
                [
                    "User interface available in several languages including English, French, Spanish, Russian, Kiswahili, Luganda and other user-definable languages.",
                    "Unlimited Clients Databases with no significant delay in process response time.",
                    "Integrated scalable ODBC such as Microsoft SQL Server and Oracle, suitable for increased concurrent users or higher data volumes.",
                    "Excellent connectivity on LAN and WAN."
                ],

                // Bank Placements
                [
                    "Creation and management of Bank Placements with direct linkage to General Ledger.",
                    "Placement Types: Fixed Deposit, Call Deposit, Treasury Bills, etc.",
                    "Capture of Bank Name, Branch, Account Number, Placement Amount, Value Date, Maturity Date, Interest Rate and Tenure.",
                    "Automatic Interest Calculation (Simple / Compound) and accrual up to maturity.",
                    "Automatic Posting of Placement, Interest Accrual, Interest Income and Maturity / Withdrawal to General Ledger.",
                    "Rollover / Renewal of matured placements with new terms and rates.",
                    "Early Withdrawal / Liquidation with penalty calculation.",
                    "Placement Statement, Maturity Report and Interest Earned Reports."
                ]

            ],

            // Services
            servicesTitle: "More Than Just Software",

            servicesDescription:
                "We provide services that help financial institutions make the most of technology.",

            serviceNames: [
                "Software Consultancy",
                "Training & Support",
                "Custom Software Development"
            ],

            serviceDescriptions: [
                "Professional software consultancy and advisory services for financial institutions.",
                "Software training and technical support to help institutions use their systems effectively.",
                "Tailor-made software development to meet the specific needs of financial institutions."
            ],

            // Downloads
            downloadsTitle: "Downloads & Resources",

            downloadsDescription:
                "Access our Finance Solutions documentation and company brochures.",

            downloadNames: [
                "Finance Solutions Review",
                "Finance Solutions Brochure"
            ],

            downloadDescriptions: [
                "CGAP Review 2009 – Finance Solutions.",
                "Complete Finance Solutions brochure – 4 pages."
            ],

            downloadButtons: [
                "↓ Download PDF",
                "↓ Download Brochure"
            ],

            // Contact
            contactTitle: "Let's Connect With Sigma Data",

            contactDescription:
                "Have questions about our financial software? Contact our team for professional assistance, consultancy and software solutions.",

            contactCards: [
                "Our Office",
                "Call Us",
                "Email Us"
            ],

            contactDescriptions: [
                "Speak to our team directly.",
                "Send us your enquiries and requests."
            ],

            locationButton: "VIEW LOCATION",
            callButton: "CALL US",
            emailButton: "SEND US AN EMAIL",

            // Footer
            footerDescription:
                "Providing innovative financial management software solutions for SACCOs, MFIs, Credit Unions and MDIs.",

            footerGototopLinks: "Go to top Links",
            footerContact: "Contact Information",

            footerLinks: [
                "Home",
                "About Us",
                "Our Services",
                "Our Ss",
                "Downloads",
                "Contact Us"
            ],

            footerAddress:
                "Bukoto, Plot 2039, Moyo Close, Kampala, Uganda.",

            copyright:
                "Sigma Data & Computers Ltd. All Rights Reserved.",

            whoEyebrow: "WHO WE ARE",
            whoTitle: "Your Partner in Financial Technology",
            whoDescription: "Sigma Data & Computers Ltd is committed to providing dependable financial management information systems that help financial institutions improve efficiency, strengthen operations and serve their customers better.",
            visionTitle: "Our Vision",
            visionDescription: "To be a leading provider of Management Information Systems to MDIs, MFIs and SACCOs.",
            missionTitle: "Our Mission",
            missionDescription: "To provide reliable and innovative software solutions for MDIs, MFIs and SACCOs.",
            commitmentTitle: "Our Commitment",
            commitmentDescription: "To deliver consultancy, training, support and tailor-made software solutions that meet the needs of financial institutions.",


        },


        // ============================================
        // FRENCH TRANSLATIONS
        // ============================================

        fr: {

            // Navigation
            nav: [
                "Accueil",
                "À propos",
                "Services",
                "Solutions",
                "Téléchargements",
                "Contact",
                "Nous contacter"
            ],

            // Homepage
            eyebrow: "SOLUTIONS TECHNOLOGIQUES FINANCIÈRES",

            heroTitle:
                'Une gestion financière plus intelligente. <span>Des institutions plus fortes.</span>',

            heroDescription:
                "Nous accompagnons les SACCO, les institutions de microfinance, les coopératives de crédit et les MDI grâce à des logiciels fiables de gestion financière conçus pour simplifier les opérations et favoriser la croissance.",

            heroButtons: [
                "Découvrez nos services →",],

            heroNotes: [
                "Solutions logicielles",
                "Assistance technique",
                "Conseil professionnel"
            ],

            // About
            aboutEyebrow: "À PROPOS DE SIGMA DATA",

            aboutTitle:
                'La technologie qui transforme la <span>gestion financière.</span>',

            aboutParagraphs: [
                "Sigma Data & Computers Ltd est une société de développement de logiciels et de conseil spécialisée dans les solutions de gestion financière destinées aux institutions de microfinance, aux SACCO, aux coopératives de crédit et aux MDI.",

                "Notre logiciel Finance Solutions regroupe les principales opérations financières grâce à des modules intégrés conçus pour favoriser une gestion institutionnelle efficace.",

                "Services bancaires mobiles avec une application mobile (Simplipa) et services bancaires par SMS pour les institutions financières.",

                "Nous fournissons une assistance concernant le CRB (Bureau de Référence de Crédit), conformément aux directives de la Banque d'Ouganda.",

                "Intégration de modules (ABI) avec le financement vert."
            ],

            aboutLink: "En savoir plus sur nos services →",

            // Services
            servicesTitle: "Services complets de gestion financière",

            servicesDescription:
                "Des modules logiciels performants conçus pour accompagner les opérations quotidiennes des institutions financières.",

            serviceNames: [
                "Gestion des prêts",
                "Gestion des dépôts à terme",
                "Transactions mobiles",
                "Comptabilité",
                "Épargne et parts sociales",
                "Évolutivité internationale",
                "Gestion des placements bancaires"
            ],

            serviceDescriptions: [
                "Organiser et gérer les opérations de crédit des institutions.",
                "Gérer les produits de dépôt et les dossiers des clients.",
                "Faciliter les opérations de transactions mobiles.",
                "Gérer les dossiers financiers et les opérations comptables.",
                "Gérer l'épargne des clients et les activités des comptes.",
                "Prendre en charge plusieurs langues et accompagner la croissance des institutions.",
                "Organiser et gérer les dossiers de placements bancaires."
            ],

            expand: "Voir les détails +",

            servicesDetails: [

                // Loan Management
                [
                    "Nombre illimité de produits de crédit avec liaison directe au grand livre général.",
                    "Demande, approbation et décaissement des prêts, garanties, cautions, radiations, rééchelonnements, provisions, capitalisation des intérêts, calcul des pénalités, commissions, assurances et frais de dossier.",
                    "Fréquences de remboursement : quotidienne, hebdomadaire, bimensuelle, mensuelle, tous les quatre mois, trimestrielle, semestrielle, annuelle et fréquence définie par l'utilisateur.",
                    "Calcul des intérêts : taux fixe, solde dégressif, intérêts escomptés, amortissement à solde dégressif et intérêts composés.",
                    "Prêts individuels et prêts de groupe ou de membres.",
                    "Prêts multidevises.",
                    "Modules d'épargne et de parts sociales liés aux produits de crédit."
                ],

                // Fixed Deposits
                [
                    "Nombre illimité de produits configurables, par exemple épargne volontaire, épargne obligatoire et épargne de garantie de prêt, avec liaison directe au grand livre général.",
                    "Interface de guichetier ou de caissier facile à utiliser, avec un accès rapide aux informations."
                ],

                // Mobile Transactions
                [
                    "Méthodes de calcul des intérêts : solde moyen mensuel ou solde minimum mensuel.",
                    "Traitement de fin de période : frais de tenue de compte, calcul des intérêts, soldes minimums, frais de transaction et autres frais définis par l'utilisateur."
                ],

                // Accounting
                [
                    "Le plan comptable est complet, cohérent, flexible et configurable par l'utilisateur avec cinq grandes catégories : actifs, passifs, capitaux propres, produits et charges.",
                    "Prise en charge complète du journal général et des écritures comptables : revenus, dépenses et transferts de trésorerie entre la réserve et la caisse, dans les deux sens."
                ],

                // Savings and Shares
                [
                    "Menus de transactions personnalisables permettant de créer ses propres opérations d'épargne et de parts sociales, de revenus, de dépenses, de frais et de journal général.",
                    "Exemples : dépôt d'épargne obligatoire, épargne de garantie, retrait, vente de livrets, frais de tenue de compte et factures téléphoniques."
                ],

                // Foreign Scalability
                [
                    "Interface utilisateur disponible dans plusieurs langues, notamment l'anglais, le français, l'espagnol, le russe, le kiswahili, le luganda et d'autres langues configurables.",
                    "Bases de données clients illimitées sans ralentissement significatif du temps de réponse des traitements.",
                    "Connectivité ODBC évolutive et intégrée, notamment Microsoft SQL Server et Oracle, adaptée à l'augmentation du nombre d'utilisateurs simultanés et des volumes de données.",
                    "Excellente connectivité sur les réseaux LAN et WAN."
                ],

                // Bank Placements
                [
                    "Création et gestion des placements bancaires avec liaison directe au grand livre général.",
                    "Types de placements : dépôts à terme, dépôts à vue, bons du Trésor, etc.",
                    "Enregistrement du nom de la banque, de l'agence, du numéro de compte, du montant placé, de la date de valeur, de la date d'échéance, du taux d'intérêt et de la durée.",
                    "Calcul automatique des intérêts simples ou composés et comptabilisation des intérêts courus jusqu'à l'échéance.",
                    "Comptabilisation automatique du placement, des intérêts courus, des revenus d'intérêts et des opérations d'échéance ou de retrait dans le grand livre général.",
                    "Renouvellement des placements arrivés à échéance avec de nouvelles conditions et de nouveaux taux.",
                    "Retrait anticipé ou liquidation avec calcul des pénalités.",
                    "Relevés de placement, rapports d'échéance et rapports sur les intérêts perçus."
                ]

            ],

            // Solutions
            solutionsTitle: "Bien plus que des logiciels",

            solutionsDescription:
                "Nous proposons des solutions qui aident les institutions financières à tirer le meilleur parti de la technologie.",

            solutionNames: [
                "Conseil en logiciels",
                "Formation et assistance",
                "Développement de logiciels sur mesure"
            ],

            solutionDescriptions: [
                "Solutions professionnelles de conseil et d'orientation en logiciels pour les institutions financières.",
                "Formation aux logiciels et assistance technique pour aider les institutions à utiliser efficacement leurs systèmes.",
                "Développement de logiciels sur mesure pour répondre aux besoins spécifiques des institutions financières."
            ],

            // Downloads
            downloadsTitle: "Téléchargements et ressources",

            downloadsDescription:
                "Accédez à la documentation de Finance Solutions et aux brochures de notre entreprise.",

            downloadNames: [
                "Étude Finance Solutions",
                "Brochure Finance Solutions"
            ],

            downloadDescriptions: [
                "Étude CGAP 2009 – FinanceSolutions.",
                "Brochure complète Finance Solutions – 4 pages."
            ],

            downloadButtons: [
                "↓ Télécharger le PDF",
                "↓ Télécharger la brochure"
            ],

            // Contact
            contactTitle: "Restons en contact avec Sigma Data",

            contactDescription:
                "Vous avez des questions sur nos logiciels financiers ? Contactez notre équipe pour bénéficier d'une assistance professionnelle, de conseils et de solutions logicielles.",

            contactCards: [
                "Notre bureau",
                "Appelez-nous",
                "Écrivez-nous"
            ],

            contactDescriptions: [
                "Contactez directement notre équipe.",
                "Envoyez-nous vos questions et demandes."
            ],

            locationButton: "VOIR L'EMPLACEMENT",
            callButton: "APPELEZ-NOUS",
            emailButton: "ENVOYEZ-NOUS UN E-MAIL",

            // Footer
            footerDescription:
                "Des solutions innovantes de gestion financière pour les SACCO, les institutions de microfinance, les coopératives de crédit et les MDI.",

            footerGototopLinks: "Retour en haut",
            footerContact: "Informations de contact",

            footerLinks: [
                "Accueil",
                "À propos",
                "Nos solutions",
                "Nos services",
                "Téléchargements",
                "Contactez-nous"
            ],

            footerAddress:
                "Bukoto, parcelle 2039, Moyo Close, Kampala, Ouganda.",
            copyright:
                "Sigma Data & Computers Ltd. Tous droits réservés.",

            whoEyebrow: "QUI SOMMES-NOUS",
            whoTitle: "Votre partenaire en technologie financière",
            whoDescription: "Sigma Data & Computers Ltd s'engage à fournir des systèmes d'information de gestion financière fiables qui aident les institutions financières à améliorer leur efficacité, à renforcer leurs opérations et à mieux servir leurs clients.",
            visionTitle: "Notre vision",
            visionDescription: "Être un fournisseur de premier plan de systèmes d'information de gestion pour les MDI, les IMF et les SACCO.",
            missionTitle: "Notre mission",
            missionDescription: "Fournir des solutions logicielles fiables et innovantes aux MDI, aux IMF et aux SACCO.",
            commitmentTitle: "Notre engagement",
            commitmentDescription: "Fournir des services de conseil, de formation, d'assistance et des solutions logicielles personnalisées répondant aux besoins des institutions financières.",

        }

    };


    // ================================================
    // 6. TRANSLATION HELPER FUNCTIONS
    // ================================================

    function setText(selector, value) {

        const element = document.querySelector(selector);

        if (element) {
            element.textContent = value;
        }

    }

    function setHTML(selector, value) {
        const element = document.querySelector(selector);

        if (element) {
            element.textContent = value;
        }

    }

    function setHTML(selector, value) {

        const element = document.querySelector(selector);

        if (element) {
            element.innerHTML = value;
        }

    }

    function setListText(selector, values) {

        const elements = document.querySelectorAll(selector);

        elements.forEach(function (element, index) {

            if (values[index] !== undefined) {
                element.textContent = values[index];
            }
        });

    }


    // ================================================
    // 7. APPLY SELECTED LANGUAGE
    // ================================================

    function changeLanguage(language) {

        const t = translations[language];

        if (!t) return;

        document.documentElement.lang = language;


        // Navigation
        setListText("#navLinks > a:not(.nav-button)", t.nav.slice(0, 6));
        setText(".nav-button", t.nav[6]);


        // Homepage
        setText(".hero .eyebrow", t.eyebrow);
        setHTML(".hero h1", t.heroTitle);
        setText(".hero-text > p", t.heroDescription);

        setListText(".hero-buttons a", t.heroButtons);

        const heroNote = document.querySelector(".hero-note");

        if (heroNote) {

            heroNote.innerHTML = `
                <span>✓</span> ${t.heroNotes[0]}
                <span>✓</span> ${t.heroNotes[1]}
                <span>✓</span> ${t.heroNotes[2]}
            `;

        }

        // WHO WE ARE SECTION
        setText("#whoEyebrow", t.whoEyebrow);
        setText("#whoTitle", t.whoTitle);
        setText("#whoDescription", t.whoDescription);

        setText("#visionTitle", t.visionTitle);
        setText("#visionDescription", t.visionDescription);

        setText("#missionTitle", t.missionTitle);
        setText("#missionDescription", t.missionDescription);

        setText("#commitmentTitle", t.commitmentTitle);
        setText("#commitmentDescription", t.commitmentDescription);

        // About
        setText(".about .eyebrow", t.aboutEyebrow);
        setHTML(".about h2", t.aboutTitle);
        setListText(".about-text p", t.aboutParagraphs);
        setText(".about-text .text-link", t.aboutLink);
        // Solutions
        setText("#solutions .section-title h2", t.solutionsTitle);
        setText("#solutions .section-title p", t.solutionsDescription);

        const solutionCards = document.querySelectorAll(".solution-card");

        solutionCards.forEach(function (card, index) {

            if (!t.solutionNames[index]) return;

            const heading = card.querySelector("h3");
            const description = card.querySelector("summary p");
            const expand = card.querySelector(".expand-label");
            const details = card.querySelectorAll(".solution-details li");

            if (heading) {
                heading.textContent = t.solutionNames[index];
            }
            if (description) {
                description.textContent = t.solutionDescriptions[index];
            }

            if (expand) {
                expand.textContent = card.open
                    ? (language === "fr" ? "Voir les détails −" : "View Details −")
                    : t.expand;
            }

            details.forEach(function (item, detailIndex) {

                const translatedDetail =
                    t.solutionDetails[index][detailIndex];

                if (translatedDetail !== undefined) {
                    item.textContent = translatedDetail;
                }

            });

        });

        // Services
        setText("#services .section-title h2", t.servicesTitle);
        setText("#services .section-title p", t.servicesDescription);

        setListText(".service-card h3", t.serviceNames);
        setListText(".service-card p", t.serviceDescriptions);


        // Downloads
        setText("#downloads .section-title h2", t.downloadsTitle);
        setText("#downloads .section-title p", t.downloadsDescription);

        setListText(".download-card h3", t.downloadNames);
        setListText(".download-card p", t.downloadDescriptions);
        setListText(".download-btn", t.downloadButtons);


        // Contact
        setText("#contact .section-title h2", t.contactTitle);
        setText("#contact .section-title p", t.contactDescription);
        setListText(".contact-card h3", t.contactCards);
        setText("#contact .contact-card:nth-child(2) > p",
            t.contactDescriptions[0]);

        setText("#contact .contact-card:nth-child(3) > p",
            t.contactDescriptions[1]);
        setText(".contact-card:first-child .btn", t.locationButton);
        setText(".contact-card:nth-child(2) .btn", t.callButton);
        setText(".contact-card:nth-child(3) .btn", t.emailButton);


        // Footer
        setText(".footer-content > div:first-child p", t.footerDescription);
        setText(".footer-content > div:nth-child(2) h4", t.footerQuickLinks);
        setText(".footer-content > div:nth-child(3) h4", t.footerContact);

        setListText(".footer-content > div:nth-child(2) a", t.footerLinks);
        const footerAddress = document.querySelector(
            ".footer-content > div:nth-child(3) p"
        );

        if (footerAddress) {
            footerAddress.textContent = t.footerAddress;
        }

        const copyright = document.querySelector(".copyright");

        if (copyright) {

            const year = new Date().getFullYear();

            copyright.innerHTML =
                `© ${year} ${t.copyright}`;

        }


        // BUSINESS HIGHLIGHTS
        if (language === "fr") {

            setText(".highlights-heading span", "CE QUE NOUS FAISONS");
            setText(".highlights-heading h3", "Nos domaines d'activité");
            setText(".highlights-heading p",
                "Des solutions technologiques au service des institutions financières.");

            setText(".highlight-card:nth-of-type(1) h4", "Logiciels de gestion financière");
            setText(".highlight-card:nth-of-type(1) p",
                "Solutions intégrées de gestion pour les SACCOs, les institutions de microfinance et les MDI.");

            setText(".highlight-card:nth-of-type(2) h4", "Crédits, épargne et comptabilité");
            setText(".highlight-card:nth-of-type(2) p",
                "Gérez vos opérations financières avec des logiciels fiables.");

            setText(".highlight-card:nth-of-type(3) h4", "Banque numérique et mobile");
            setText(".highlight-card:nth-of-type(3) p",
                "Facilitez les services bancaires modernes grâce aux solutions mobiles et numériques.");

            setText(".highlight-card:nth-of-type(4) h4", "Formation et assistance technique");
            setText(".highlight-card:nth-of-type(4) p",
                "Conseils professionnels, consultance et assistance continue.");

        } else {

            setText(".highlights-heading span", "WHAT WE DO");
            setText(".highlights-heading h3", "Our Business Highlights");
            setText(".highlights-heading p",
                "Technology that empowers financial institutions.");

            setText(".highlight-card:nth-of-type(1) h4", "Financial Management Software");
            setText(".highlight-card:nth-of-type(1) p",
                "Integrated MIS solutions for SACCOs, MFIs and MDIs.");

            setText(".highlight-card:nth-of-type(2) h4", "Loans, Savings & Accounting");
            setText(".highlight-card:nth-of-type(2) p",
                "Manage financial operations with reliable software.");

            setText(".highlight-card:nth-of-type(3) h4", "Digital & Mobile Banking");
            setText(".highlight-card:nth-of-type(3) p",
                "Support modern banking through mobile and digital solutions.");

            setText(".highlight-card:nth-of-type(4) h4", "Training & Technical Support");
            setText(".highlight-card:nth-of-type(4) p",
                "Professional guidance, consultancy and ongoing support.");
        }


        // Active language button
        const englishBtn = document.getElementById("englishBtn");
        const frenchBtn = document.getElementById("frenchBtn");
        if (englishBtn && frenchBtn) {

            englishBtn.classList.toggle(
                "active-lang",
                language === "en"
            );

            frenchBtn.classList.toggle(
                "active-lang",
                language === "fr"
            );

        }

    }


    // ================================================
    // 8. LANGUAGE BUTTON EVENTS
    // ================================================

    const englishBtn = document.getElementById("englishBtn");
    const frenchBtn = document.getElementById("frenchBtn");

    if (englishBtn) {
        englishBtn.addEventListener("click", function () {
            localStorage.setItem("sigmaLanguage", "en");
            changeLanguage("en");
        });
    }

    if (frenchBtn) {
        frenchBtn.addEventListener("click", function () {
            localStorage.setItem("sigmaLanguage", "fr");
            changeLanguage("fr");
        });
    }


    console.log("Language buttons connected");

    // ================================================
    // 9. SOLUTION CARD EXPAND LABELS
    // ================================================

    document.querySelectorAll(".solution-card").forEach(function (card) {

        card.addEventListener("toggle", function () {

            const label = card.querySelector(".expand-label");
            if (!label) return;

            const frenchActive =
                document.documentElement.lang === "fr";

            if (card.open) {

                label.textContent = frenchActive
                    ? "Voir les détails −"
                    : "View Details −";

            } else {

                label.textContent = frenchActive
                    ? "Voir les détails +"
                    : "View Details +";

            }

        });

    });


    // ================================================ 
    // 10. ACTIVE NAVIGATION ON SCROLL
    // ================================================

    const sections = document.querySelectorAll(
        "section[id]"
    );

    const navigationItems = document.querySelectorAll(
        ".nav-links a[href^='#']:not(.nav-button)"
    );

    function updateActiveNavigation() {

        let currentSection = "home";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                currentSection = section.id;
            }

        });

        navigationItems.forEach(function (link) {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + currentSection
            );

        });

    }

    window.addEventListener("scroll", updateActiveNavigation);

    updateActiveNavigation();

    // ================================================
    // 10. WHAT WE DO AUTOMATIC SLIDER
    // ================================================

    const highlightsTrack = document.getElementById("highlightsTrack");

    if (highlightsTrack) {
        const highlightCards = highlightsTrack.querySelectorAll(".highlight-card");
        let currentHighlight = 0;

        if (highlightCards.length > 1) {
            setInterval(function () {
                currentHighlight++;

                if (currentHighlight >= highlightCards.length) {
                    currentHighlight = 0;
                }

                highlightsTrack.style.transform =
                    `translateX(-${currentHighlight * 100}%)`;

            }, 3000);
        }
    }

    // ================================================
    // 11. LOAD SAVED LANGUAGE
    // ================================================

    const savedLanguage = localStorage.getItem("sigmaLanguage") || "en";

    changeLanguage(savedLanguage);
});
