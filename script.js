(() => {
  "use strict";

  const photographs = [
    ["agor_2290.JPG", 4752, 3168, "christening"],
    ["avr-1116.jpg", 4000, 2667, "wedding"],
    ["avr-1475.jpg", 4000, 2667, "wedding"],
    ["avr-4605.jpg", 4000, 6000, "wedding"],
    ["avr-4609.jpg", 4000, 6000, "wedding"],
    ["avr-4617.jpg", 6000, 4000, "wedding"],
    ["avr-4622.jpg", 6000, 4000, "wedding"],
    ["avr-4634.jpg", 4000, 6000, "wedding"],
    ["avr-4637.jpg", 4000, 6000, "wedding"],
    ["avr-4650.jpg", 4000, 6000, "wedding"],
    ["avr-4662.jpg", 4000, 6000, "wedding"],
    ["avr-4668.jpg", 4000, 6000, "wedding"],
    ["avr-4670.jpg", 4000, 6000, "wedding"],
    ["avr-4674.jpg", 4000, 6000, "wedding"],
    ["avr-4691.jpg", 4000, 6000, "wedding"],
    ["avr-4700.jpg", 6000, 4000, "wedding"],
    ["avr-4754.jpg", 6000, 4000, "wedding"],
    ["avr-4757.jpg", 6000, 4000, "wedding"],
    ["avr-4764.jpg", 4000, 6000, "wedding"],
    ["avr-4778.jpg", 6000, 4000, "wedding"],
    ["avr-4785.jpg", 4000, 6000, "wedding"],
    ["avr-4800.jpg", 6000, 4000, "wedding"],
    ["avr-4827.jpg", 4000, 6000, "wedding"],
    ["avr-4834.jpg", 4000, 6000, "wedding"],
    ["avr-4852.jpg", 4000, 6000, "wedding"],
    ["avr-4865.jpg", 6000, 4000, "wedding"],
    ["avr-4887.jpg", 6000, 4000, "wedding"],
    ["avr-4897.jpg", 6000, 4000, "wedding"],
    ["avr-4928.jpg", 6000, 4000, "wedding"],
    ["avr-4940.jpg", 6000, 4000, "wedding"],
    ["avr-4990.jpg", 6000, 4000, "wedding"],
    ["avr-5013.jpg", 6000, 4000, "wedding"],
    ["avr-5021.jpg", 4000, 6000, "wedding"],
    ["avr-5026.jpg", 4000, 6000, "wedding"],
    ["avr-5034.jpg", 6000, 4000, "wedding"],
    ["avr-5041.jpg", 6000, 4000, "wedding"],
    ["avr-5091.jpg", 6000, 4000, "wedding"],
    ["avr-5106.jpg", 4000, 6000, "wedding"],
    ["avr-5118.jpg", 6000, 4000, "wedding"],
    ["avr-5128.jpg", 6000, 4000, "wedding"],
    ["avr-5139.jpg", 6000, 4000, "wedding"],
    ["avr-5148.jpg", 6000, 4000, "wedding"],
    ["avr-5153.jpg", 6000, 4000, "wedding"],
    ["avr-5158.jpg", 6000, 4000, "wedding"],
    ["avr-5163.jpg", 6000, 4000, "wedding"],
    ["avr-5172.jpg", 6000, 4000, "wedding"],
    ["avr-5175.jpg", 6000, 4000, "wedding"],
    ["DSC00587.jpg", 6000, 4000, "wedding"],
    ["DSC00616.jpg", 4000, 6000, "wedding"],
    ["DSC00620.jpg", 4000, 6000, "wedding"],
    ["DSC00626.jpg", 6000, 4000, "wedding"],
    ["DSC00629.jpg", 6000, 4000, "wedding"],
    ["DSC00631.jpg", 6000, 4000, "wedding"],
    ["DSC01395.jpg", 2000, 1333, "christening"],
    ["DSC01453.jpg", 2000, 1333, "christening"],
    ["DSC01512.jpg", 2000, 1333, "christening"],
    ["DSC01625.jpg", 2000, 1333, "christening"],
    ["DSC01673.jpg", 2000, 1333, "christening"],
    ["DSC01780.jpg", 2000, 1333, "christening"],
    ["DSC01803.jpg", 2000, 1333, "christening"],
    ["DSC03380.jpg", 5478, 3652, "christening"],
    ["DSC03436.jpg", 6000, 4000, "christening"],
    ["DSC03539.jpg", 5123, 3415, "christening"],
    ["DSC03565.jpg", 3722, 2499, "wedding"],
    ["DSC03570.jpg", 5126, 3416, "christening"],
    ["DSC03666.jpg", 4739, 3159, "christening"],
    ["DSC03768.jpg", 5567, 3712, "christening"],
    ["DSC09142.jpg", 4000, 6000, "wedding"],
    ["DSC09149.jpg", 4000, 6000, "wedding"],
    ["DSC09242.jpg", 6000, 4000, "wedding"],
    ["DSC09266.jpg", 4000, 6000, "wedding"],
    ["DSC09286.jpg", 6000, 4000, "wedding"],
    ["DSC09306.jpg", 6000, 4000, "wedding"],
    ["DSC09310.jpg", 6000, 4000, "wedding"],
    ["DSC09319.jpg", 6000, 4000, "wedding"],
    ["DSC09352.jpg", 6000, 4000, "wedding"],
    ["DSC09365.jpg", 6000, 4000, "wedding"],
    ["DSC09368.jpg", 6000, 4000, "wedding"],
    ["DSC09402.jpg", 6000, 4000, "wedding"],
    ["DSC09407.jpg", 6000, 4000, "wedding"],
    ["DSC09412.jpg", 6000, 4000, "wedding"],
    ["DSC09421.jpg", 6000, 4000, "wedding"],
    ["DSC09426.jpg", 6000, 4000, "wedding"],
    ["DSC09437.jpg", 4000, 6000, "wedding"],
    ["DSC09453.jpg", 4000, 6000, "wedding"],
    ["DSC09459.jpg", 4000, 6000, "wedding"],
    ["gone-1452.jpg", 3888, 2592, "wedding"],
    ["gone-1806.jpg", 2592, 3888, "wedding"],
    ["il-1105.jpg", 1333, 2000, "wedding"],
    ["il-1204.jpg", 1333, 2000, "wedding"],
    ["il-1207.jpg", 2000, 1333, "wedding"],
    ["il-1250.jpg", 1333, 2000, "wedding"],
    ["il-1268.jpg", 1333, 2000, "wedding"],
    ["il-1279.jpg", 2000, 1333, "wedding"],
    ["il-1532.jpg", 1333, 2000, "wedding"],
    ["il-2540.jpg", 2000, 1333, "wedding"],
    ["il-2810.jpg", 1333, 2000, "wedding"],
    ["il-2872.jpg", 1333, 2000, "wedding"],
    ["il-4281.jpg", 2000, 1333, "wedding"],
    ["il-4660.jpg", 2000, 1333, "wedding"],
    ["il-4661.jpg", 1333, 2000, "wedding"],
    ["il-4688.jpg", 1333, 2000, "wedding"],
    ["il-4713.jpg", 1333, 2000, "wedding"],
    ["il-4749.jpg", 2000, 1333, "wedding"],
    ["il-4794.jpg", 1333, 2000, "wedding"],
    ["il-4799.jpg", 2000, 1333, "wedding"],
    ["il-4802.jpg", 2000, 1333, "wedding"],
    ["il-4807.jpg", 2000, 1333, "wedding"],
    ["il-4818.jpg", 2000, 1333, "wedding"],
    ["il-4939.jpg", 1333, 2000, "wedding"],
    ["il-4947.jpg", 1333, 2000, "wedding"],
    ["il-4956.jpg", 1333, 2000, "wedding"],
    ["il-4961.jpg", 1333, 2000, "wedding"],
    ["il-4972.jpg", 1333, 2000, "wedding"],
    ["il-4993.jpg", 2000, 1333, "wedding"],
    ["il-5002.jpg", 1333, 2000, "wedding"],
    ["il-5021.jpg", 2000, 1333, "wedding"],
    ["il-5044.jpg", 1333, 2000, "wedding"],
    ["il-5086.jpg", 1334, 2000, "wedding"],
    ["il-5291.jpg", 2000, 1333, "wedding"],
    ["il-5333.jpg", 2000, 1333, "wedding"],
    ["il-5355.jpg", 2000, 1333, "wedding"],
    ["il-5378.jpg", 1333, 2000, "wedding"],
    ["il-5397.jpg", 2000, 1333, "wedding"],
    ["il-5441.jpg", 2000, 1333, "wedding"],
    ["il-5453.jpg", 2000, 1333, "wedding"],
    ["il-5478.jpg", 2000, 1333, "wedding"],
    ["il-5497.jpg", 2000, 1333, "wedding"],
    ["il-5522.jpg", 1333, 2000, "wedding"],
    ["il-5559.jpg", 2000, 1333, "wedding"],
    ["il-5567.jpg", 2000, 1333, "wedding"],
    ["il-5590.jpg", 2000, 1333, "wedding"],
    ["il-5631_pp.jpg", 2000, 1333, "wedding"],
    ["IMG_0163.jpg", 2110, 1406, "wedding"],
    ["IMG_0180.jpg", 4216, 2802, "wedding"],
    ["mantz-3097.jpg", 2000, 1333, "wedding"],
    ["mantz-3140.jpg", 2000, 1333, "wedding"],
    ["mantz-3660.jpg", 2000, 1333, "wedding"],
    ["mantz-3672.jpg", 2000, 1333, "wedding"],
    ["mantz-3686.jpg", 1333, 2000, "wedding"],
    ["mantz-3702.jpg", 1333, 2000, "wedding"],
    ["mantz-3719.jpg", 2000, 1333, "wedding"],
    ["mantz-3724.jpg", 1333, 2000, "wedding"],
    ["mantz-3740.jpg", 1333, 2000, "wedding"],
    ["mantz-3744.jpg", 2000, 1333, "wedding"],
    ["mantz-3756.jpg", 1333, 2000, "wedding"],
    ["mantz-3772.jpg", 2000, 1333, "wedding"],
    ["mantz-3779.jpg", 2000, 1333, "wedding"],
    ["mantz-3797.jpg", 1333, 2000, "wedding"],
    ["mantz-3814.jpg", 1333, 2000, "wedding"],
    ["mantz-3820.jpg", 2000, 1333, "wedding"],
    ["mantz-3828.jpg", 1333, 2000, "wedding"],
    ["mantz-3839.jpg", 2000, 1333, "wedding"],
    ["mantz-3850.jpg", 2000, 1333, "wedding"],
    ["mantz-3855.jpg", 2000, 1333, "wedding"],
    ["mantz-3861.jpg", 2000, 1333, "wedding"],
    ["mantz-3872.jpg", 1333, 2000, "wedding"],
    ["mantz-3895.jpg", 1333, 2000, "wedding"],
    ["mantz-3921.jpg", 1333, 2000, "wedding"],
    ["mantz-3932.jpg", 2000, 1333, "wedding"],
    ["mantz-3939.jpg", 2000, 1333, "wedding"],
    ["mantz-3964.jpg", 1333, 2000, "wedding"],
    ["mantz-3979.jpg", 2000, 1333, "wedding"],
    ["mantz-3986.jpg", 1333, 2000, "wedding"],
    ["mantz-4015.jpg", 1333, 2000, "wedding"],
    ["mantz-4024.jpg", 2000, 1333, "wedding"],
    ["mantz-4054.jpg", 2000, 1333, "wedding"],
    ["mantz-4192.jpg", 2000, 1333, "wedding"],
    ["mantz-4195.jpg", 1333, 2000, "wedding"],
    ["mantz-4305.jpg", 2000, 1333, "wedding"],
    ["mantz-4308.jpg", 2000, 1333, "wedding"],
    ["mantz-4355.jpg", 2000, 1333, "wedding"],
    ["mantz-4417.jpg", 2000, 1333, "wedding"],
    ["mantz-4450.jpg", 2000, 1333, "wedding"],
    ["mantz-4494.jpg", 2000, 1333, "wedding"],
    ["mantz-4503.jpg", 2000, 1333, "wedding"],
    ["mantz-4521.jpg", 2000, 1333, "wedding"],
    ["sak-1236.jpg", 4000, 6000, "christening"],
    ["sak-1317.jpg", 6000, 4000, "christening"],
    ["sak-1356.jpg", 4000, 6000, "christening"],
    ["sak-1747.jpg", 4000, 6000, "christening"],
    ["ChatGPT Image 22 Σεπ 2026, 11_51_43 μ.μ..png", 1448, 1086, "wedding"],
    ["ChatGPT Image 25 Αυγ 2026, 11_15_33 μ.μ..png", 1448, 1086, "wedding"],
    ["ChatGPT Image 28 Αυγ 2026, 09_04_09 μ.μ..png", 1448, 1086, "wedding"],
    ["DJI_0106.jpg", 2250, 4000, "wedding"],
    ["DJI_0168.jpg", 4000, 2250, "wedding"],
    ["DSC01614 (2)_LIGHT_FACE-LOCKED.png", 2222, 1481, "wedding"],
    ["DSC02284 copy.jpg", 6000, 4000, "wedding"],
    ["err.png", 1254, 1254, "wedding"],
    ["fds.png", 1524, 1012, "wedding"],
    ["gfd_dramatic_light_lamp_on.png", 1536, 1024, "wedding"],
    ["Εικόνα ChatGPT 1 Νοε 2026, 09_49_24 μ.μ.png", 1536, 1024, "wedding"],
    ["Still0806_00001.png", 1024, 683, "wedding"],
    ["Still0806_00003.png", 3171, 2114, "wedding"],
    ["vol-3181.jpg", 6000, 4000, "wedding"],
    ["vol-3296.jpg", 6000, 4000, "wedding"],
    ["vol-3389.jpg", 6000, 4000, "wedding"],
    ["vol-3548.jpg", 4000, 6000, "wedding"],
    ["vol-3942.jpg", 6000, 4000, "wedding"],
    ["vol-4094.jpg", 6000, 4000, "wedding"],
    ["xris-2250.jpg", 6000, 4000, "christening"],
    ["xris-2283.jpg", 6000, 4000, "christening"],
    ["xris-2428.jpg", 6000, 4000, "christening"],
    ["xris-2460.jpg", 6000, 4000, "christening"],
    ["xris-2535.jpg", 6000, 4000, "christening"],
    ["DSC03776.jpg", 5901, 3934, "christening"],
    ["il-5702.jpg", 6000, 4000, "christening"],
    ["il-5735.jpg", 6000, 4000, "christening"],
    ["il-5737.jpg", 6000, 4000, "christening"],
    ["il-5859.jpg", 6000, 4000, "christening"],
    ["il-5997.jpg", 6000, 4000, "christening"],
    ["dal-3275-dark-gray-background-1536x1024.png", 1536, 1024, "wedding"],
  ].map(([file, width, height, category]) => ({ file, width, height, category }));

  const words = {
    el: {
      skip: "Μετάβαση στις φωτογραφίες", wedding: "Γάμος", christening: "Βάφτιση",
      about: "Σχετικά", contact: "Επικοινωνία", menu: "Μενού", closeMenu: "Κλείσιμο",
      infoNav: "Πληροφορίες", navigation: "Πλοήγηση", categoryLabel: "Κατηγορία φωτογραφιών",
      heroTitle: "Φωτογράφος στη Λάρισα",
      heroServices: "Φωτογράφιση και κινηματογράφηση γάμου και βάπτισης",
      serviceKicker: "Η δουλειά μας",
      serviceTitle: "Γάμοι και βαφτίσεις σε όλη την Ελλάδα",
      serviceIntro: "Στη Lafoto αναλαμβάνουμε τη φωτογράφιση και τη βιντεοσκόπηση της ημέρας σας, από τις προετοιμασίες του γάμου έως τη δεξίωση και από το μυστήριο της βάφτισης έως τα οικογενειακά πορτρέτα. Με έδρα τη Λάρισα, καλύπτουμε εκδηλώσεις στην ηπειρωτική Ελλάδα και στα νησιά.",
      serviceNav: "Υπηρεσίες και οδηγοί",
      serviceWedding: "Φωτογράφιση γάμου",
      albums: "Άλμπουμ", digitalAlbums: "Ψηφιακά άλμπουμ",
      weddingPortraitPortfolio: "Πορτρέτα γάμου σε εξωτερικό χώρο",
      serviceBaptism: "Φωτογράφιση βάφτισης",
      serviceCoverage: "Περιοχές κάλυψης",
      serviceGuide: "Άρθρα και οδηγοί",
      larisaTitle: "Γάμος και βάφτιση στη Λάρισα",
      larisaIntro: "Από το φωτογραφείο μας στη Μανδηλαρά 1 οργανώνουμε τη φωτογράφιση και τη βιντεοσκόπηση στη Λάρισα και στις γύρω περιοχές. Για να σας προτείνουμε κάλυψη, αρκεί να μας πείτε την ημερομηνία, πού θα γίνει το μυστήριο και αν θέλετε φωτογράφιση στις προετοιμασίες ή στη δεξίωση.",
      larisaMeet: "Μπορούμε να συναντηθούμε στο στούντιο για να δείτε δείγματα άλμπουμ και να συζητήσουμε το πρόγραμμα της ημέρας σας.",
      larisaDirections: "Οδηγίες για το στούντιο",
      larisaMaps: "Αξιολογήσεις στο Google",
      serviceThessaloniki: "Κάλυψη στη Θεσσαλονίκη",
      discover: "Οι ιστορίες σας",
      heroImageAlt: "Το ζευγάρι μπροστά σε έναν σκούρο γκρι τοίχο, φωτογραφία Lafoto",
      portraitAlt: "Πορτρέτο του φωτογράφου της Lafoto",
      shuffle: "Ανανέωση φωτογραφιών", more: "Περισσότερες φωτογραφίες",
      behind: "Πίσω από τον φακό",
      bioLead: "Το ενδιαφέρον μου για τη φωτογραφία ξεκινά πάντα από τους ανθρώπους.",
      bioOne: "Η διαδρομή μου στη φωτογραφία ξεκίνησε γύρω στο 1995. Οι γάμοι και οι οικογενειακές ιστορίες που ακολούθησαν με έμαθαν να παρατηρώ πέρα από το προφανές: τις σχέσεις, τις χειρονομίες, τις μικρές μεταβολές μιας έκφρασης.",
      bioTwo: "Οι σπουδές μου στον Ευρωπαϊκό Πολιτισμό με έφεραν κοντά στην ιστορία της τέχνης και σε μια βαθύτερη κατανόηση της εικόνας. Η σχέση φωτός και σκιάς, η σύνθεση και ο τρόπος με τον οποίο ένα έργο συνομιλεί με την εποχή του έγιναν μέρος της φωτογραφικής μου ματιάς.",
      bioThree: "Δουλεύω διακριτικά, παρατηρώντας τον ρυθμό της ημέρας και δίνοντας χώρο στις στιγμές να συμβούν. Αναζητώ εικόνες με αισθητική συνοχή, που να διατηρούν όχι μόνο την όψη μιας στιγμής, αλλά και το βίωμά της.",
      meet: "Ας γνωριστούμε", contactTitle: "Μια πρώτη\nσυνομιλία.",
      formTitle: "Στείλτε μας μήνυμα", formExternal: "Πάρε προσφορά",
      navArticles: "Άρθρα", socialNav: "Κοινωνικά δίκτυα", discoverNav: "Περισσότερα από τη Lafoto",
      formName: "Ονοματεπώνυμο", formEmail: "Email", formMessage: "Μήνυμα", formSend: "Αποστολή μηνύματος",
      formSending: "Αποστολή…", formSent: "Το μήνυμά σας στάλθηκε. Ευχαριστούμε!",
      formInvalid: "Ελέγξτε το ονοματεπώνυμο, το email και το μήνυμά σας.",
      formWait: "Περιμένετε λίγο και δοκιμάστε ξανά.",
      formError: "Δεν επιβεβαιώθηκε η αποστολή. Δοκιμάστε ξανά ή γράψτε μας στο email παραπάνω.",
      phone: "Τηλέφωνο", message: "Στείλτε ένα μήνυμα ↗", location: "Νικηφόρου Μανδηλαρά 1, 412 22 Λάρισα",
      terms: "Όροι χρήσης", privacy: "Πολιτική απορρήτου", legalNav: "Νομικές πληροφορίες",
      backTop: "Επιστροφή επάνω", viewer: "Προβολή φωτογραφίας", close: "Κλείσιμο",
      previous: "Προηγούμενη φωτογραφία", next: "Επόμενη φωτογραφία",
      lightboxHint: "Αριστερά / δεξιά για την επόμενη εικόνα",
      loading: "Φόρτωση φωτογραφίας…", loadError: "Η φωτογραφία δεν είναι διαθέσιμη αυτή τη στιγμή.",
      photo: "Φωτογραφία", open: "Προβολή", shown: "φωτογραφίες",
      pageTitle: "Φωτογράφος στη Λάρισα για Γάμο & Βάφτιση | Lafoto",
      description: "Φωτογράφος στη Λάρισα για γάμο και βάφτιση. Η Lafoto αναλαμβάνει φωτογράφιση και κινηματογράφηση σε όλη την Ελλάδα. Δείτε τη δουλειά μας και ζητήστε προσφορά."
    },
    en: {
      skip: "Skip to photographs", wedding: "Wedding", christening: "Christening",
      about: "About", contact: "Contact", menu: "Menu", closeMenu: "Close",
      infoNav: "Information", navigation: "Navigation", categoryLabel: "Photography category",
      heroTitle: "Photographer in Larissa",
      heroServices: "Wedding and christening photography & films",
      serviceKicker: "Our work",
      serviceTitle: "Weddings and christenings across Greece",
      serviceIntro: "Lafoto photographs and films your day, from wedding preparations to the reception and from the christening ceremony to family portraits. Based in Larissa, we work across mainland Greece and the islands.",
      serviceNav: "Services and guides",
      serviceWedding: "Wedding photography (Greek)",
      albums: "Albums", digitalAlbums: "Digital albums (Greek)",
      weddingPortraitPortfolio: "Outdoor wedding portraits (Greek)",
      serviceBaptism: "Christening photography (Greek)",
      serviceCoverage: "Areas we cover (Greek)",
      serviceGuide: "Articles and guides (Greek)",
      larisaTitle: "Weddings and christenings in Larissa",
      larisaIntro: "From our studio at 1 Mandilara Street, we plan photography and filming in Larissa and the surrounding area. To suggest coverage, we need your date, the ceremony location, and whether you would like us to cover preparations or the reception.",
      larisaMeet: "We can meet at the studio so you can see sample albums and talk through your plans for the day.",
      larisaDirections: "Directions to our studio",
      larisaMaps: "Reviews on Google",
      serviceThessaloniki: "Coverage in Thessaloniki (Greek)",
      discover: "Your stories",
      heroImageAlt: "A couple against a dark grey wall, photographed by Lafoto",
      portraitAlt: "Portrait of the photographer behind Lafoto",
      shuffle: "Refresh photographs", more: "More photographs", behind: "Behind the lens",
      bioLead: "My interest in photography always begins with people.",
      bioOne: "My journey in photography began around 1995. The weddings and family stories that followed taught me to look beyond the obvious: at relationships, gestures and the subtle shifts in an expression.",
      bioTwo: "My studies in European Culture brought me closer to art history and a deeper understanding of images. The relationship between light and shadow, composition, and the way a work of art speaks to its time have all become part of how I see as a photographer.",
      bioThree: "I work discreetly, observing the rhythm of the day and leaving room for moments to unfold. I look for a visual coherence that preserves not only how a moment looked, but how it was experienced.",
      meet: "Let's meet", contactTitle: "A first\nconversation.",
      formTitle: "Send us a message", formExternal: "Get a quote",
      navArticles: "Journal", socialNav: "Social media", discoverNav: "More from Lafoto",
      formName: "Full name", formEmail: "Email", formMessage: "Message", formSend: "Send message",
      formSending: "Sending…", formSent: "Your message was sent. Thank you!",
      formInvalid: "Please check your name, email and message.",
      formWait: "Please wait a moment and try again.",
      formError: "Delivery could not be confirmed. Please try again or email us at the address above.",
      phone: "Phone", message: "Send a message ↗", location: "1 Nikiforou Mandilara, 412 22 Larissa, Greece",
      terms: "Terms & Conditions", privacy: "Privacy Policy", legalNav: "Legal information",
      backTop: "Back to top", viewer: "Photograph viewer", close: "Close",
      previous: "Previous photograph", next: "Next photograph",
      lightboxHint: "Swipe or use the arrow keys to explore",
      loading: "Loading photograph…", loadError: "This photograph is currently unavailable.",
      photo: "Photograph", open: "View", shown: "photographs",
      pageTitle: "Wedding & Christening Photographer in Larissa | Lafoto",
      description: "Lafoto offers wedding and christening photography and videography. Based in Larissa, we cover celebrations across Greece."
    }
  };

  const ui = {
    grid: document.getElementById("portfolioGrid"),
    heading: document.getElementById("portfolioTitle"),
    status: document.getElementById("galleryStatus"),
    more: document.getElementById("loadMore"),
    shuffle: document.getElementById("reshuffleBtn"),
    menuToggle: document.getElementById("menuToggle"),
    menu: document.getElementById("mobileMenu"),
    viewer: document.getElementById("lightbox"),
    image: document.getElementById("lightboxImage"),
    message: document.getElementById("lightboxMessage"),
    stage: document.getElementById("lightboxStage"),
    counter: document.getElementById("lightboxCounter"),
    close: document.getElementById("lightboxClose"),
    previous: document.getElementById("lightboxPrev"),
    next: document.getElementById("lightboxNext")
  };

  function storedLanguage() {
    try {
      const saved = localStorage.getItem("lafoto-language");
      return Object.hasOwn(words, saved) ? saved : "el";
    } catch { return "el"; }
  }

  const state = {
    language: storedLanguage(),
    category: location.hash === "#christening" ? "christening" : "wedding",
    orders: new Map(),
    visible: 0,
    index: 0,
    imageRequest: 0,
    returnFocus: null,
    touch: null
  };
  const batchSize = 24;
  const imageCache = new Map();
  const text = key => words[state.language][key];
  const variant = (photo, size) => "images/" + encodeURIComponent(photo.file.replace(/\.[^.]+$/, "")) + "-" + size + ".webp";

  function shuffle(items) {
    const shuffled = [...items];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[swap]] = [shuffled[swap], shuffled[index]];
    }
    return shuffled;
  }

  function order() {
    if (!state.orders.has(state.category)) {
      state.orders.set(state.category, shuffle(photographs.filter(photo => photo.category === state.category)));
    }
    return state.orders.get(state.category);
  }

  function photoLabel(photo, index) {
    return text(photo.category) + " · " + text("photo") + " " + (index + 1);
  }

  function updateGalleryText() {
    ui.heading.textContent = text(state.category);
    ui.heading.dataset.i18n = state.category;
    document.querySelectorAll("[data-filter]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.filter === state.category));
    });
    document.querySelectorAll("[data-category]").forEach(link => {
      if (link.dataset.category === state.category) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    ui.grid.querySelectorAll(".gallery-item").forEach(card => {
      const index = Number(card.dataset.index);
      const photo = order()[index];
      card.setAttribute("aria-label", text("open") + " " + photoLabel(photo, index));
      card.querySelector("img").alt = photoLabel(photo, index);
    });
    ui.status.textContent = state.visible + " / " + order().length + " " + text("shown");
  }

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
    updateGalleryText();
    if (persist) {
      try { localStorage.setItem("lafoto-language", language); } catch { /* Browsing can continue without storage. */ }
    }
  }

  function appendPhotographs() {
    const list = order();
    const end = Math.min(state.visible + batchSize, list.length);
    const fragment = document.createDocumentFragment();
    for (let index = state.visible; index < end; index += 1) {
      const photo = list[index];
      const card = document.createElement("a");
      card.className = "gallery-item";
      card.href = variant(photo, 2400);
      card.dataset.index = String(index);
      const image = document.createElement("img");
      image.width = photo.width;
      image.height = photo.height;
      image.loading = index < 4 ? "eager" : "lazy";
      image.decoding = "async";
      image.sizes = "(min-width: 1800px) 18vw, (min-width: 1101px) 23vw, (min-width: 761px) 30vw, 45vw";
      image.srcset = variant(photo, 640) + " " + Math.min(photo.width, 640) + "w, " + variant(photo, 1280) + " " + Math.min(photo.width, 1280) + "w";
      image.src = variant(photo, 640);
      image.addEventListener("error", () => {
        image.removeAttribute("srcset");
        image.src = photo.file;
      }, { once: true });
      card.append(image);
      fragment.append(card);
    }
    ui.grid.append(fragment);
    state.visible = end;
    ui.more.hidden = end >= list.length;
    updateGalleryText();
  }

  function renderGallery() {
    state.visible = 0;
    ui.grid.replaceChildren();
    appendPhotographs();
  }

  function selectCategory(category) {
    if (!["wedding", "christening"].includes(category)) return;
    if (state.category !== category) {
      state.category = category;
      renderGallery();
    }
    updateGalleryText();
  }

  function loadImage(src) {
    if (imageCache.has(src)) return imageCache.get(src);
    const request = new Promise((resolve, reject) => {
      const image = new Image();
      image.decoding = "async";
      image.onload = () => resolve(src);
      image.onerror = reject;
      image.src = src;
    });
    imageCache.set(src, request);
    request.catch(() => imageCache.delete(src));
    if (imageCache.size > 6) imageCache.delete(imageCache.keys().next().value);
    return request;
  }

  async function showPhotograph(index) {
    const list = order();
    state.index = (index + list.length) % list.length;
    const photo = list[state.index];
    const requestId = ++state.imageRequest;
    ui.counter.textContent = (state.index + 1) + " / " + list.length;
    ui.image.alt = photoLabel(photo, state.index);
    ui.image.src = variant(photo, 640);
    ui.message.textContent = text("loading");
    const size = window.innerWidth < 700 ? 1280 : 2400;
    try {
      const src = await loadImage(variant(photo, size)).catch(() => loadImage(photo.file));
      if (requestId !== state.imageRequest || !ui.viewer.open) return;
      ui.image.src = src;
      ui.message.textContent = "";
      if (!navigator.connection?.saveData) {
        loadImage(variant(list[(state.index + 1) % list.length], size)).catch(() => {});
      }
    } catch {
      if (requestId === state.imageRequest) ui.message.textContent = text("loadError");
    }
  }

  function openViewer(index, card) {
    state.returnFocus = card;
    ui.viewer.showModal();
    document.body.classList.add("viewer-open");
    ui.close.focus({ preventScroll: true });
    showPhotograph(index);
  }

  function closeViewer() { ui.viewer.close(); }

  function setMenu(open) {
    ui.menu.hidden = !open;
    ui.menuToggle.setAttribute("aria-expanded", String(open));
    ui.menuToggle.textContent = text(open ? "closeMenu" : "menu");
  }

  ui.grid.addEventListener("click", event => {
    const card = event.target.closest(".gallery-item");
    if (!card || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openViewer(Number(card.dataset.index), card);
  });
  ui.more.addEventListener("click", appendPhotographs);
  ui.shuffle.addEventListener("click", () => {
    state.orders.set(state.category, shuffle(order()));
    renderGallery();
  });
  document.querySelectorAll("[data-filter]").forEach(button => {
    button.addEventListener("click", () => {
      selectCategory(button.dataset.filter);
      history.replaceState(null, "", "#" + state.category);
    });
  });
  document.querySelectorAll("[data-category]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      selectCategory(link.dataset.category);
      history.replaceState(null, "", "#" + state.category);
      document.getElementById("portfolio").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      setMenu(false);
    });
  });
  window.addEventListener("hashchange", () => {
    if (["#wedding", "#christening"].includes(location.hash)) {
      selectCategory(location.hash.slice(1));
      document.getElementById("portfolio").scrollIntoView();
    }
  });
  document.querySelectorAll("[data-language]").forEach(button => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
  });
  ui.menuToggle.addEventListener("click", () => setMenu(ui.menu.hidden));
  ui.menu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", event => {
    if (ui.viewer.open) {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        showPhotograph(state.index + (event.key === "ArrowRight" ? 1 : -1));
      }
    } else if (event.key === "Escape" && !ui.menu.hidden) {
      setMenu(false);
      ui.menuToggle.focus();
    }
  });
  ui.close.addEventListener("click", closeViewer);
  ui.previous.addEventListener("click", () => showPhotograph(state.index - 1));
  ui.next.addEventListener("click", () => showPhotograph(state.index + 1));
  ui.stage.addEventListener("click", event => {
    if (event.target === ui.stage) closeViewer();
  });
  ui.viewer.addEventListener("close", () => {
    state.imageRequest += 1;
    document.body.classList.remove("viewer-open");
    ui.image.removeAttribute("src");
    ui.message.textContent = "";
    state.returnFocus?.focus({ preventScroll: true });
  });
  ui.stage.addEventListener("pointerdown", event => {
    if (event.pointerType === "touch") state.touch = { x: event.clientX, y: event.clientY };
  });
  ui.stage.addEventListener("pointerup", event => {
    if (!state.touch) return;
    const dx = event.clientX - state.touch.x;
    const dy = event.clientY - state.touch.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) showPhotograph(state.index + (dx < 0 ? 1 : -1));
    state.touch = null;
  });
  ui.stage.addEventListener("pointercancel", () => { state.touch = null; });
  matchMedia("(min-width: 761px)").addEventListener("change", event => {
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
  renderGallery();
  setLanguage(state.language, false);
  if (["#wedding", "#christening"].includes(location.hash)) {
    requestAnimationFrame(() => document.getElementById("portfolio").scrollIntoView({ behavior: "instant" }));
  }
})();
