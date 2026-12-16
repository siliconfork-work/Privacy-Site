// Edit only this block before deploying.
const CONFIG = {
  companyName: "Uniconnect Tv Remote",
  appName: "UniConnect",
  contactEmail: "siliconfork@gmail.com",
  effectiveDate: "2026-12-15" // Format: YYYY-MM-DD
};

document.addEventListener("DOMContentLoaded", function () {
  // Replace every company name placeholder
  document.querySelectorAll("[data-company]").forEach(function (element) {
    element.textContent = CONFIG.companyName;
  });
  document.querySelectorAll("[data-app]").forEach(function (element) {
    element.textContent = CONFIG.appName;
  });
  document.title = "Privacy Policy | " + CONFIG.appName;

  // Contact email link
  const contactLink = document.getElementById("contact-link");
  contactLink.textContent = CONFIG.contactEmail;
  contactLink.href = "mailto:" + CONFIG.contactEmail;

  // Effective date in a readable format
  const date = new Date(CONFIG.effectiveDate);
  document.getElementById("effective-date").textContent = date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();

  buildTableOfContents();
});

// Build the sidebar table of contents from the h2 headings
function buildTableOfContents() {
  const toc = document.getElementById("toc");
  const toggle = document.getElementById("toc-toggle");
  const headings = document.querySelectorAll("#content h2");
  const links = [];

  headings.forEach(function (heading, index) {
    const id = "section-" + (index + 1);
    heading.id = id;

    const link = document.createElement("a");
    link.href = "#" + id;
    link.textContent = heading.textContent;
    link.addEventListener("click", function () {
      // Close the menu on small screens after choosing a section
      toc.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });

    toc.appendChild(link);
    links.push(link);
  });

  // Mobile toggle button
  toggle.addEventListener("click", function () {
    const isOpen = toc.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Highlight the section currently in view
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            links.forEach(function (link) {
              link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
            });
          }
        });
      },
      { rootMargin: "-90px 0px -70% 0px" }
    );
    headings.forEach(function (heading) {
      observer.observe(heading);
    });
  }
}
