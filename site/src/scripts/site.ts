// Page behaviour shared by every route. Astro's ClientRouter swaps the body
// on navigation and fires astro:page-load; everything here is idempotent and
// tears itself down on astro:before-swap.

const INTRO_LEAVE_MS = 680;

let cleanupPage: (() => void) | null = null;
let introStarted = false;
let handledOnce = false;

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function finishIntro(intro: HTMLElement, onDone: () => void) {
  const done = () => {
    const hook = (window as unknown as { __aolIntroDone?: () => void })
      .__aolIntroDone;
    if (typeof hook === "function") {
      hook();
    } else {
      intro.hidden = true;
      intro.classList.remove("is-playing", "is-leaving");
      document.documentElement.classList.remove("intro-active");
    }
    onDone();
  };
  intro.classList.add("is-leaving");
  window.setTimeout(done, INTRO_LEAVE_MS);
}

function playIntro(onDone: () => void) {
  const intro = document.getElementById("intro");
  if (!intro || intro.hidden || introStarted) {
    onDone();
    return;
  }
  introStarted = true;

  let leaving = false;
  const skipButton = intro.querySelector<HTMLButtonElement>("[data-intro-skip]");

  const removeListeners = () => {
    window.removeEventListener("keydown", onKeyDown, true);
  };

  const finish = () => {
    if (leaving) return;
    leaving = true;
    removeListeners();
    finishIntro(intro, onDone);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      finish();
      return;
    }
    if (
      (event.key === "Enter" || event.key === " ") &&
      event.target !== skipButton
    ) {
      event.preventDefault();
      finish();
    }
  };

  window.addEventListener("keydown", onKeyDown, true);
  skipButton?.addEventListener("click", (event) => {
    event.stopPropagation();
    finish();
  });
  intro.addEventListener("click", finish);

  // Let the browser paint the cover before the animation begins.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => intro.classList.add("is-playing"));
  });

  // If a stylesheet or animation event never lands, close the cover anyway.
  const maxWait = prefersReducedMotion() ? 60 : 3400;
  window.setTimeout(finish, maxWait);
}

function initPage() {
  if (cleanupPage) {
    cleanupPage();
    cleanupPage = null;
  }

  const cleanups: Array<() => void> = [];

  // Sticky header hairline once the page scrolls.
  const header = document.getElementById("site-header");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", onScroll));
  }

  // Close the mobile menu as soon as a link inside it is used.
  document.querySelectorAll<HTMLDetailsElement>(".nav-mobile").forEach((details) => {
    const onLinkClick = () => {
      details.open = false;
    };
    details.addEventListener("click", (event) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("a")) onLinkClick();
    });
    const onToggle = () => {
      details.classList.toggle("is-open", details.open);
    };
    details.addEventListener("toggle", onToggle);
    cleanups.push(() => details.removeEventListener("toggle", onToggle));
  });

  // Scroll reveals: visible by default, softly lifted into place once in view.
  const revealItems = Array.from(
    document.querySelectorAll<HTMLElement>("[data-reveal]"),
  );

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.06 },
    );
    revealItems.forEach((item) => observer.observe(item));
    cleanups.push(() => observer.disconnect());
  }

  // Copy buttons rendered in static HTML (the Command component).
  const copyFallback = (text: string): boolean => {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch {
      return false;
    }
  };

  document
    .querySelectorAll<HTMLButtonElement>(".copy-btn[data-copy]")
    .forEach((button) => {
      const text = button.getAttribute("data-copy") || "";
      const labelEl = button.querySelector<HTMLElement>(".copy-btn__text");
      let timer: number | null = null;
      const onClick = async () => {
        let ok = false;
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            ok = true;
          }
        } catch {
          ok = false;
        }
        if (!ok) ok = copyFallback(text);
        if (!ok) return;
        button.classList.add("is-copied");
        if (labelEl) labelEl.textContent = "Copied";
        if (timer) window.clearTimeout(timer);
        timer = window.setTimeout(() => {
          button.classList.remove("is-copied");
          if (labelEl) labelEl.textContent = "Copy";
        }, 1900);
      };
      button.addEventListener("click", onClick);
      cleanups.push(() => {
        button.removeEventListener("click", onClick);
        if (timer) window.clearTimeout(timer);
      });
    });

  cleanupPage = () => {
    cleanups.forEach((fn) => fn());
  };
}

function onPageLoad() {
  handledOnce = true;
  initPage();
  const intro = document.getElementById("intro");
  if (intro && !intro.hidden && !introStarted) {
    playIntro(() => {});
  }
}

document.addEventListener("astro:page-load", onPageLoad);

document.addEventListener("astro:before-swap", () => {
  if (cleanupPage) {
    cleanupPage();
    cleanupPage = null;
  }
});

// Fallback in case astro:page-load has already fired before this module ran.
window.setTimeout(() => {
  if (!handledOnce) onPageLoad();
}, 250);
