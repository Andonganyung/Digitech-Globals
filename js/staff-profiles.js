/*
 * DigiTechGlobals centralized staff profile configuration.
 * Update staff records here; the Meet the Team page applies them automatically.
 * Optional fields left as empty strings stay hidden on the page.
 * Photos: place a WebP (400x500, 4:5) named <key>.webp in images/team/ and
 * it replaces the initials placeholder automatically.
 */
window.DG_STAFF = {
    "fedelis-andonganyung": {
        name: "Fedelis Andonganyung",
        title: "Founder & Chief Executive Officer (CEO)",
        department: "IT Systems Engineering",
        photo: "", // images/team/fedelis-andonganyung.webp when supplied
        email: "info@digitechglobals.com",
        emailVerified: true,
        phone: "+1 (240) 791-3784",
        phoneHref: "tel:+12407913784",
        extension: "",
        linkedin: "",
        office: "Maryland, United States"
    },
    "landric-a": {
        name: "Landric A.",
        title: "Head of Cybersecurity",
        department: "Cybersecurity",
        photo: "",
        email: "cybersecurity@digitechglobals.com", // tentative, not yet active
        emailVerified: false,
        phone: "+1 (240) 791-3784",
        phoneHref: "tel:+12407913784",
        extension: "",
        linkedin: "",
        office: "Maryland, United States"
    },
    "abilandou-elvis": {
        name: "Abilandou Elvis",
        title: "Senior Technical Engineer",
        department: "IT Infrastructure & Engineering",
        photo: "",
        email: "engineering@digitechglobals.com", // tentative, not yet active
        emailVerified: false,
        phone: "+1 (240) 791-3784",
        phoneHref: "tel:+12407913784",
        extension: "",
        linkedin: "",
        office: "Maryland, United States"
    },
    "delphine-anondou": {
        name: "Delphine Anondou",
        title: "Occupational Health and Safety Manager",
        department: "Occupational Health & Safety",
        photo: "delphine-anondou.webp",
        email: "safety@digitechglobals.com", // tentative, not yet active
        emailVerified: false,
        phone: "+1 (240) 791-3784",
        phoneHref: "tel:+12407913784",
        extension: "",
        linkedin: "",
        office: "Maryland, United States"
    },
    "gwendoline-andong": {
        name: "Gwendoline Andong",
        title: "Interim Human Resources Manager",
        department: "Human Resources",
        photo: "gwendoline-andong.webp",
        email: "hr@digitechglobals.com", // tentative, not yet active
        emailVerified: false,
        phone: "+1 (240) 791-3784",
        phoneHref: "tel:+12407913784",
        extension: "",
        linkedin: "",
        office: "Maryland, United States"
    },
    "constance-ebenguei-a": {
        name: "Constance Ebenguei A.",
        title: "Director of Occupational Health and Wellness",
        department: "Occupational Health & Wellness",
        photo: "constance-ebenguei.webp",
        email: "wellness@digitechglobals.com", // tentative, not yet active
        emailVerified: false,
        phone: "+1 (240) 791-3784",
        phoneHref: "tel:+12407913784",
        extension: "",
        linkedin: "",
        office: "Maryland, United States"
    },
    "loveta-azock-atah": {
        name: "Loveta Azock Atah",
        title: "Event Planning Officer",
        department: "Corporate Events",
        photo: "",
        email: "events@digitechglobals.com", // tentative, not yet active
        emailVerified: false,
        phone: "+1 (240) 791-3784",
        phoneHref: "tel:+12407913784",
        extension: "",
        linkedin: "",
        office: "Maryland, United States"
    }
};

// General corporate contact: unverified departmental mailboxes are not linked,
// so inquiries always reach a working address.
window.DG_GENERAL_EMAIL = "info@digitechglobals.com";

(function () {
    function ready(fn) {
        if (document.readyState !== "loading") { fn(); }
        else { document.addEventListener("DOMContentLoaded", fn); }
    }

    ready(function () {
        var staff = window.DG_STAFF || {};
        document.querySelectorAll(".team-card[data-staff]").forEach(function (card) {
            var key = card.getAttribute("data-staff");
            var s = staff[key];
            if (!s) { return; }

            // Photo: swap placeholder for <img> only if the file exists (onerror keeps placeholder).
            var placeholder = card.querySelector(".team-photo-placeholder");
            if (placeholder && s.photo) {
                var img = document.createElement("img");
                img.src = "images/team/" + s.photo;
                img.alt = "Photograph of " + s.name;
                img.loading = "lazy";
                img.decoding = "async";
                img.addEventListener("error", function () {
                    img.remove();
                    placeholder.style.display = "";
                });
                placeholder.parentNode.insertBefore(img, placeholder);
                placeholder.style.display = "none";
            }

            // Contact row: envelope and Contact button use the member's
            // departmental (tentative) work email per owner instruction.
            var content = card.querySelector(".team-card-content");
            if (!content) { return; }
            var mailTo = s.email || window.DG_GENERAL_EMAIL;
            // Remove the generic centered envelope (team-social) on member cards;
            // the contact row's departmental envelope replaces it.
            var social = card.querySelector(".team-social");
            if (social) { social.remove(); }
            var contact = document.createElement("div");
            contact.className = "team-contact";
            var html = '<a class="contact-icon" href="mailto:' + mailTo + '" aria-label="Email ' + s.name + '"><i class="fas fa-envelope"></i></a>' +
                       (s.phone ? '<a class="contact-icon" href="' + s.phoneHref + '" aria-label="Call ' + s.name + '"><i class="fas fa-phone"></i></a>' : '') +
                       (s.linkedin ? '<a class="contact-icon" href="' + s.linkedin + '" target="_blank" rel="noopener" aria-label="LinkedIn profile of ' + s.name + '"><i class="fab fa-linkedin"></i></a>' : '');
            if (s.extension) { html += '<span class="contact-ext">Ext. ' + s.extension + '</span>'; }
            if (s.office) { html += '<span class="contact-office">' + s.office + '</span>'; }
            html += '<a class="btn btn-sm contact-btn" href="mailto:' + mailTo + '"><i class="fas fa-comments"></i> Contact</a>';
            contact.innerHTML = html;
            content.appendChild(contact);
        });
    });
})();
