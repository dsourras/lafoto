(() => {
  "use strict";

  const words = {
    "el": {
      "skip": "Μετάβαση στις φωτογραφίες",
      "wedding": "Γάμος",
      "christening": "Βάφτιση",
      "infoNav": "Πληροφορίες",
      "about": "Σχετικά",
      "navArticles": "Άρθρα",
      "contact": "Επικοινωνία",
      "menu": "Μενού",
      "navigation": "Πλοήγηση",
      "heroImageAlt": "Το ζευγάρι μπροστά σε έναν σκούρο γκρι τοίχο, φωτογραφία Lafoto",
      "heroTitle": "Φωτογραφία και κινηματογράφηση",
      "heroLocation": "Λάρισα, Ελλάδα",
      "quoteShort": "Πάρε προσφορά",
      "storyCollection": "Ιστορίες σε σελίδες",
      "portraitAlt": "Δημήτρης Σούρρας",
      "meet": "Ας γνωριστούμε",
      "phone": "Τηλέφωνο",
      "location": "Νικηφόρου Μανδηλαρά 1, 412 22 Λάρισα",
      "formName": "Ονοματεπώνυμο",
      "formEmail": "Email",
      "formMessage": "Μήνυμα",
      "formSend": "Αποστολή μηνύματος",
      "privacy": "Πολιτική απορρήτου",
      "socialNav": "Κοινωνικά δίκτυα",
      "legalNav": "Νομικές πληροφορίες",
      "terms": "Όροι χρήσης",
      "discoverNav": "Περισσότερα από τη Lafoto",
      "weddingPortraitPortfolio": "Πορτρέτα στο φως",
      "serviceCoverage": "Περιοχές κάλυψης",
      "serviceThessaloniki": "Κάλυψη στη Θεσσαλονίκη",
      "backTop": "Επιστροφή επάνω",
      "pageTitle": "Φωτογράφος στη Λάρισα για Γάμο & Βάφτιση | Lafoto",
      "description": "Φωτογράφος στη Λάρισα για γάμο και βάπτιση. Editorial και documentary φωτογράφιση και κινηματογράφηση από τη Lafoto, με κάλυψη σε όλη την Ελλάδα.",
      "closeMenu": "Κλείσιμο",
      "formInvalid": "Ελέγξτε το ονοματεπώνυμο, το email και το μήνυμά σας.",
      "formSending": "Αποστολή…",
      "formSent": "Το μήνυμά σας στάλθηκε. Ευχαριστούμε!",
      "formWait": "Περιμένετε λίγο και δοκιμάστε ξανά.",
      "formError": "Δεν επιβεβαιώθηκε η αποστολή. Δοκιμάστε ξανά ή γράψτε μας στο email παραπάνω.",
      "bioLead": "Το ενδιαφέρον μου για τη φωτογραφία ξεκινά πάντα από τους ανθρώπους.",
      "bioOne": "Η διαδρομή μου στη φωτογραφία ξεκίνησε γύρω στο 1995. Οι γάμοι και οι οικογενειακές ιστορίες που ακολούθησαν με έμαθαν να παρατηρώ πέρα από το προφανές: τις σχέσεις, τις χειρονομίες, τις μικρές μεταβολές μιας έκφρασης.",
      "bioTwo": "Οι σπουδές μου στον Ευρωπαϊκό Πολιτισμό με έφεραν κοντά στην ιστορία της τέχνης και σε μια βαθύτερη κατανόηση της εικόνας. Η σχέση φωτός και σκιάς, η σύνθεση και ο τρόπος με τον οποίο ένα έργο συνομιλεί με την εποχή του έγιναν μέρος της φωτογραφικής μου ματιάς.",
      "bioThree": "Στα πορτρέτα δουλεύω το φως και τη σύνθεση με editorial ματιά. Στην κάλυψη της ημέρας ακολουθώ τον φυσικό της ρυθμό και καταγράφω διακριτικά τις χειρονομίες και τις αντιδράσεις που λένε τη δική σας ιστορία."
    },
    "en": {
      "skip": "Skip to photographs",
      "wedding": "Wedding",
      "christening": "Christening",
      "infoNav": "Information",
      "about": "About",
      "navArticles": "Journal",
      "contact": "Contact",
      "menu": "Menu",
      "navigation": "Navigation",
      "heroImageAlt": "The couple against a dark grey backdrop, photographed by Lafoto",
      "heroTitle": "Photography & films",
      "heroLocation": "Larissa, Greece",
      "quoteShort": "Get a quote",
      "storyCollection": "Stories on the page",
      "portraitAlt": "Dimitris Sourras",
      "meet": "Let's meet",
      "phone": "Phone",
      "location": "1 Nikiforou Mandilara, 412 22 Larissa, Greece",
      "formName": "Full name",
      "formEmail": "Email",
      "formMessage": "Message",
      "formSend": "Send message",
      "privacy": "Privacy Policy",
      "socialNav": "Social media",
      "legalNav": "Legal information",
      "terms": "Terms & Conditions",
      "discoverNav": "More from Lafoto",
      "weddingPortraitPortfolio": "Portraits in natural light",
      "serviceCoverage": "Areas we cover (Greek)",
      "serviceThessaloniki": "Coverage in Thessaloniki (Greek)",
      "backTop": "Back to top",
      "pageTitle": "Wedding & Christening Photographer in Larissa | Lafoto",
      "description": "Editorial and documentary wedding and christening photography and films by Lafoto. Based in Larissa, we cover celebrations across Greece.",
      "closeMenu": "Close",
      "formInvalid": "Please check your name, email and message.",
      "formSending": "Sending…",
      "formSent": "Your message was sent. Thank you!",
      "formWait": "Please wait a moment and try again.",
      "formError": "Delivery could not be confirmed. Please try again or email us at the address above.",
      "bioLead": "My interest in photography always begins with people.",
      "bioOne": "My journey in photography began around 1995. The weddings and family stories that followed taught me to look beyond the obvious: at relationships, gestures and the subtle shifts in an expression.",
      "bioTwo": "My studies in European Culture brought me closer to art history and a deeper understanding of images. The relationship between light and shadow, composition, and the way a work of art speaks to its time have all become part of how I see as a photographer.",
      "bioThree": "I bring an editorial eye to portraiture, shaping light and composition with care. Throughout the day I follow its natural rhythm, documenting the gestures and reactions that make it yours."
    }
  };
  const ui = {
    menuToggle: document.getElementById("menuToggle"),
    menu: document.getElementById("mobileMenu")
  };

  function storedLanguage() {
    try {
      const saved = localStorage.getItem("lafoto-language");
      return Object.hasOwn(words, saved) ? saved : "el";
    } catch { return "el"; }
  }
  const state = { language: storedLanguage() };
  const text = key => words[state.language][key];

  function setLanguage(language, persist = true) {
    if (!Object.hasOwn(words, language)) return;
    state.language = language;
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach(node => {
      node.textContent = text(node.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(node => {
      node.setAttribute("aria-label", text(node.dataset.i18nAria));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(node => {
      node.alt = text(node.dataset.i18nAlt);
    });
    document.querySelectorAll("[data-language]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });
    document.title = text("pageTitle");
    document.querySelector('meta[name="description"]').content = text("description");
    document.querySelector('meta[property="og:title"]').content = text("pageTitle");
    document.querySelector('meta[property="og:description"]').content = text("description");
    document.querySelector('meta[property="og:image:alt"]').content = text("heroImageAlt");
    document.querySelector('meta[property="og:locale"]').content = language === "el" ? "el_GR" : "en_GB";
    document.querySelector('meta[property="og:locale:alternate"]').content = language === "el" ? "en_GB" : "el_GR";
    document.querySelector('meta[name="twitter:title"]').content = text("pageTitle");
    document.querySelector('meta[name="twitter:description"]').content = text("description");
    ui.menuToggle.textContent = text(ui.menu.hidden ? "menu" : "closeMenu");
    if (persist) {
      try { localStorage.setItem("lafoto-language", language); } catch { /* Browsing can continue without storage. */ }
    }
  }

  function setMenu(open) {
    ui.menu.hidden = !open;
    ui.menuToggle.setAttribute("aria-expanded", String(open));
    ui.menuToggle.textContent = text(open ? "closeMenu" : "menu");
  }

  document.querySelectorAll("[data-language]").forEach(button => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
  });
  ui.menuToggle.addEventListener("click", () => setMenu(ui.menu.hidden));
  ui.menu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !ui.menu.hidden) {
      setMenu(false);
      ui.menuToggle.focus();
    }
  });
  const desktop = matchMedia("(min-width: 761px)");
  desktop.addEventListener("change", event => {
    if (event.matches) setMenu(false);
  });

  const contactForm = document.getElementById("studioContactForm");
  if (contactForm) {
    const button = contactForm.querySelector('button[type="submit"]');
    const status = document.getElementById("studioContactStatus");
    let lastSubmission = null;
    const showStatus = key => {
      status.dataset.i18n = key;
      status.textContent = text(key);
    };

    contactForm.addEventListener("submit", async event => {
      event.preventDefault();
      if (button.disabled) return;
      const fields = new FormData(contactForm);
      const values = {
        name: String(fields.get("name") ?? "").trim(),
        email: String(fields.get("email") ?? "").trim(),
        message: String(fields.get("message") ?? "").trim(),
        website: String(fields.get("website") ?? "")
      };
      if (!values.name || !values.email || !values.message) {
        showStatus("formInvalid");
        return;
      }
      const signature = JSON.stringify(values);
      if (lastSubmission?.signature !== signature) {
        lastSubmission = { signature, id: crypto.randomUUID() };
      }

      button.disabled = true;
      showStatus("formSending");
      try {
        const response = await fetch(contactForm.action, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...values, id: lastSubmission.id }),
          signal: typeof AbortSignal.timeout === "function" ? AbortSignal.timeout(20000) : undefined
        });
        const result = await response.json();
        if (response.ok && result.status === "sent") {
          contactForm.reset();
          lastSubmission = null;
          showStatus("formSent");
        } else if (response.status === 400) {
          showStatus("formInvalid");
        } else if (response.status === 429) {
          showStatus("formWait");
        } else {
          showStatus("formError");
        }
      } catch {
        showStatus("formError");
      } finally {
        button.disabled = false;
      }
    });
  }

  document.getElementById("year").textContent = String(new Date().getFullYear());
  setLanguage(state.language, false);
})();
