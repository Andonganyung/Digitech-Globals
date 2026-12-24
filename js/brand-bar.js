/* DigiTechGlobals shared brand header.
 * Injects the approved branding (logo, company name, tagline) as the first
 * element of <body> on standalone pages (auth, checkout, payment,
 * dashboards, error, coming-soon). Self-contained: scoped styles only,
 * no dependency on page stylesheets. Approved look matches the navbar
 * logo block (Poppins, white name, accent #F59E0B tagline).
 * Usage: <script src="js/brand-bar.js" data-root=""></script>
 *        (data-root: path prefix for root pages; "../" for nested pages)
 */
(function () {
    var root = (document.currentScript && document.currentScript.dataset.root) || "";
    var css = [
        ".dg-brand-bar{background:#0F172A;border-bottom:1px solid rgba(255,255,255,.08);padding:14px 0;font-family:'Poppins',Arial,sans-serif}",
        ".dg-brand-bar .dg-brand-inner{max-width:1200px;margin:0 auto;padding:0 24px;display:flex;align-items:center}",
        ".dg-brand-bar a.dg-brand{display:flex;align-items:center;gap:8px;text-decoration:none}",
        ".dg-brand-bar img{height:30px;width:auto;object-fit:contain;display:block}",
        ".dg-brand-bar .dg-brand-name{font-size:20px;font-weight:600;color:#fff;line-height:1}",
        ".dg-brand-bar .dg-brand-name strong{color:#F59E0B;font-weight:700}",
        ".dg-brand-bar .dg-brand-tagline{font-size:10px;font-weight:700;color:#F59E0B;letter-spacing:.4px;margin-top:2px;line-height:1}",
        "@media(max-width:768px){.dg-brand-bar .dg-brand-inner{padding:0 16px}.dg-brand-bar img{height:24px}.dg-brand-bar .dg-brand-name{font-size:17px}.dg-brand-bar .dg-brand-tagline{font-size:8px}}"
    ].join("");
    var style = document.createElement("style");
    style.textContent = css;
    var bar = document.createElement("div");
    bar.className = "dg-brand-bar";
    bar.innerHTML =
        '<div class="dg-brand-inner">' +
        '<a href="' + root + 'index.html" class="dg-brand" aria-label="DigiTechGlobals home">' +
        '<img src="' + root + 'images/dg-logo-128.png" alt="DigiTechGlobals logo">' +
        '<span class="dg-brand-text">' +
        '<span class="dg-brand-name">DigiTech<strong>Globals</strong></span>' +
        '<span class="dg-brand-tagline">Engineering the Future of IT</span>' +
        '</span></a></div>';
    function mount() {
        var insert = function () {
            document.body.insertBefore(bar, document.body.firstChild);
            document.body.insertBefore(style, bar);
        };
        if (document.body) {
            insert();
        } else {
            document.addEventListener("DOMContentLoaded", insert);
        }
    }
    mount();
})();

