// ============================================================
// LOAD HTML SECTIONS
// ============================================================

async function loadInto(slotId, url) {
  try {
    const res = await fetch(url);

    if (!res.ok) {
      console.error(`Failed to load ${url}`);
      return;
    }

    const html = await res.text();

    const slot = document.getElementById(slotId);

    if (slot) {
      slot.outerHTML = html;
    }

  } catch (error) {
    console.error(`Error loading ${url}:`, error);
  }
}


// ============================================================
// HERO TYPING ANIMATION
// ============================================================

function startTypingAnimation() {

  const nameElement =
    document.getElementById("typing-name");

  const titleElement =
    document.getElementById("typing-title");

  const descriptionElement =
    document.getElementById("typing-description");


  if (
    !nameElement ||
    !titleElement ||
    !descriptionElement
  ) {
    console.error("Hero typing elements not found.");
    return;
  }


  const name = "Siam Basher";

  const title =
    "Computer Vision · ML · Generative AI";

  const description =
    "Undergraduate at Khulna University of Engineering & Technology. Building intelligent systems for visual understanding and generative applications — turning research ideas into working code.";


  /* Start everything empty */

  nameElement.textContent = "";
  titleElement.textContent = "";
  descriptionElement.textContent = "";


  // ==========================================================
  // TYPE NAME
  // ==========================================================

  function typeName(index = 0) {

    if (index < name.length) {

      nameElement.textContent +=
        name.charAt(index);

      setTimeout(
        () => typeName(index + 1),
        150
      );

    } else {

      /*
       * Name finished.
       * Wait a little before starting the title.
       */

      setTimeout(
        () => typeTitle(0),
        500
      );

    }

  }


  // ==========================================================
  // TYPE TITLE
  // ==========================================================

// ==========================================================
// TYPE TITLE — FASTER
// ==========================================================

function typeTitle(index = 0) {

  if (index < title.length) {

    titleElement.textContent += title.charAt(index);

    setTimeout(
      () => typeTitle(index + 1),
      30
    );

  } else {

    setTimeout(
      () => typeDescription(0),
      250
    );

  }
}


// ==========================================================
// TYPE DESCRIPTION — MUCH FASTER
// ==========================================================

function typeDescription(index = 0) {

  if (index < description.length) {

    descriptionElement.textContent +=
      description.charAt(index);

    setTimeout(
      () => typeDescription(index + 1),
      5
    );

  }

}

  // ==========================================================
  // START
  // ==========================================================

  typeName(0);

}


// ============================================================
// INITIALIZE WEBSITE
// ============================================================

async function init() {

  // ----------------------------------------------------------
  // NAV + HERO + FOOTER
  // ----------------------------------------------------------

  await loadInto(
    "slot-nav-hero-footer",
    "nav-hero-footer.html"
  );


  // ----------------------------------------------------------
  // MOVE FOOTER TO END
  // ----------------------------------------------------------

  const footer =
    document.getElementById("site-footer");

  if (footer) {
    document.body.appendChild(footer);
  }


  // ----------------------------------------------------------
  // LOAD OTHER SECTIONS
  // ----------------------------------------------------------

  await Promise.all([

    loadInto(
      "slot-research",
      "research.html"
    ),

    loadInto(
      "slot-projects",
      "projects.html"
    ),

    loadInto(
      "slot-education",
      "education.html"
    ),

    loadInto(
      "slot-skills",
      "skills.html"
    ),

    loadInto(
      "slot-cv",
      "cv-section.html"
    ),

    loadInto(
      "slot-contact",
      "contact.html"
    )

  ]);


  // ----------------------------------------------------------
  // KEEP FOOTER LAST
  // ----------------------------------------------------------

  if (footer) {
    document.body.appendChild(footer);
  }


  // ----------------------------------------------------------
  // START HERO ANIMATION
  // ----------------------------------------------------------

  startTypingAnimation();

}


// ============================================================
// START WEBSITE
// ============================================================

init();