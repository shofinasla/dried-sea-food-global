import { SupportedLanguage } from './translations';

export interface SubmenuItemCopy {
  label: string;
  desc: string;
  path: string;
}

export interface UiCopy {
  common: {
    home: string;
    products: string;
    about: string;
    articles: string;
    contactUs: string;
    requestQuote: string;
    requestSample: string;
    viewDetails: string;
    viewAllCatalog: string;
    viewAllProducts: string;
    eCatalog: string;
    backToHome: string;
    backToCatalog: string;
    loadingSupabase: string;
    close: string;
    resetFilters: string;
    whatsapp: string;
    readBtn: string;
    readArticle: string;
    visitPage: string;
    share: string;
    linkCopied: string;
    hotlineLabel: string;
    allProducts: string;
    allTopics: string;
  };
  navbar: {
    verifiedBuyers: string;
    selectLanguage: string;
    exportCommodities: string;
    qualityBadge: string;
    productsCatalog: string;
    aboutCompany: string;
    productSubmenu: SubmenuItemCopy[];
  };
  hero: {
    welcomeTo: string;
    stats: { value: string; label: string }[];
  };
  aboutIntro: {
    badge: string;
    title: string;
    desc: string;
    legalEntity: string;
    learnMore: string;
    marqueeBadge: string;
    marqueeTitle: string;
    viewFullProfile: string;
    marqueeFooterNote: string;
    marqueeFooterCta: string;
  };
  commodities: {
    topProduct: string;
    viewAllProducts: string;
    showingCount: (count: number, total: number) => string;
    showingSubtitle: string;
    noResults: string;
    originLabel: string;
    gradeLabel: string;
    moqLabel: string;
    supplyLabel: string;
    certLabel: string;
  };
  workflow: {
    badge: string;
    title: string;
    subtitle: string;
    stepLabel: string;
    docLabel: string;
    qcLabel: string;
    prevBtn: string;
    nextBtn: string;
  };
  shipping: {
    badge: string;
    title: string;
    subtitle: string;
    transitTime: string;
    globalReach: string;
    keyServiceLabel: string;
    doorToDoor: string;
    inquireCourier: string;
    oceanTitle: string;
    oceanDesc: string;
    oceanCta: string;
    dhlService: string;
    dhlTransit: string;
    dhlReach: string;
    dhlTagline: string;
    dhlFeatures: string[];
    fedexService: string;
    fedexTransit: string;
    fedexReach: string;
    fedexTagline: string;
    fedexFeatures: string[];
  };
  gallery: {
    badge: string;
    title: string;
    subtitle: string;
    emptyCategory: string;
    viewAllBtn: (count: number) => string;
    locationLabel: string;
    dateLabel: string;
  };
  testimonials: {
    verifiedBuyer: string;
    commodityPurchased: string;
    annualVolume: string;
    autoAdvance: string;
    bannerTitle: string;
    bannerDesc: string;
    bannerCta: string;
    destinations: { country: string; flag: string; ports: string; volume: string }[];
  };
  location: {
    badge: string;
    title: string;
    subtitle: string;
    liveGps: string;
    openMaps: string;
    hqBadge: string;
    postalCode: string;
    timeZone: string;
    addressLabel: string;
    hoursLabel: string;
    phoneLabel: string;
    emailLabel: string;
    verifiedTag: string;
  };
  blog: {
    badge: string;
    title: string;
    subtitle: string;
    latestArticle: string;
    moreArticles: string;
    selectedInsights: string;
    viewAllArticles: (count: number) => string;
    discussionTitle: (count: number) => string;
    noComments: string;
    writeComment: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    commentPlaceholder: string;
    sendBtn: string;
    sendingBtn: string;
    commentSaved: string;
  };
  contact: {
    badge: string;
    title: string;
    subtitle: string;
    cardTitle: string;
    cardDesc: string;
    hotlineLabel: string;
    emailLabel: string;
    slaLabel: string;
    securityTitle: string;
    securityDesc: string;
    fullName: string;
    emailField: string;
    phoneField: string;
    companyField: string;
    inquiryTypeLabel: string;
    inquiryOptions: { value: string; label: string }[];
    originLabel: string;
    destLabel: string;
    weightLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    antiSpam: string;
    wrongAnswer: string;
    btnSubmit: string;
    btnSubmitting: string;
    successTitle: string;
    successDesc: string;
    successContact: string;
    btnAnother: string;
  };
  footer: {
    standardTitle: string;
    standardSubtitle: string;
    rfqBtn: string;
    desc: string;
    deskLabel: string;
    emailLabel: string;
    socialLabel: string;
    productsTitle: string;
    operationsTitle: string;
    allProductsBtn: string;
    backToTop: string;
    rightsReserved: string;
    tlsVerified: string;
    officialRfq: string;
    adminPortal: string;
    productLinks: { label: string; path: string }[];
    operationLinks: { label: string; path: string; isHighlight?: boolean }[];
  };
  productsPage: {
    badge: string;
    title: string;
    subtitle: string;
    showingCount: (count: number) => string;
    testedNote: string;
    noMatchTitle: string;
    noMatchDesc: string;
    searchPlaceholder: string;
    gradeLabel: string;
    moqLabel: string;
    moistureLabel: string;
    originLabel: string;
    contactUsValue: string;
    oemBadge: string;
    oemTitle: string;
    oemDesc: string;
    inquireOem: string;
    downloadSpecs: string;
  };
  productDetail: {
    photoCount: (cur: number, total: number) => string;
    specSheetTitle: string;
    origin: string;
    grade: string;
    moisture: string;
    packaging: string;
    moq: string;
    supplyCapacity: string;
    shelfLife: string;
    characteristics: string;
    certifications: string;
    destinations: string;
    requestQuote: string;
    requestSample: string;
    directPrice: string;
    freightSupport: string;
    tabSpecs: string;
    tabPackaging: string;
    tabCompliance: string;
    tabFaq: string;
    relatedTitle: string;
    relatedSubtitle: string;
    viewSpecs: string;
    commercialName: string;
    localName: string;
    hsCodeLabel: string;
    additivesLabel: string;
    additivesValue: string;
    packagingTitle: string;
    retailTitle: string;
    retailPoints: string[];
    masterTitle: string;
    masterPoints: string[];
    incotermsPrefix: string;
    incotermsValue: string;
    complianceTitle: string;
    complianceDesc: string;
    complianceCards: { title: string; desc: string }[];
    faqTitle: string;
    faqs: (productName: string) => { q: string; a: string }[];
  };
  insightsPage: {
    breadcrumb: string;
    badge: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    noArticlesTitle: string;
    noArticlesDesc: string;
  };
  articleDetail: {
    breadcrumb: string;
    backToAll: string;
    tagsLabel: string;
    bannerTitle: string;
    bannerDesc: string;
    commentsTitle: (count: number) => string;
    commentSuccess: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    commentPlaceholder: string;
    postComment: string;
    posting: string;
  };
  quotePage: {
    breadcrumbSample: string;
    breadcrumbRfq: string;
    badge: string;
    titleSample: string;
    titleRfq: string;
    subtitle: string;
    formTitle: string;
    mandatoryNote: string;
    quoteBtn: string;
    sampleBtn: string;
    requiredError: string;
    sec1Title: string;
    fullName: string;
    companyName: string;
    businessEmail: string;
    phoneWhatsapp: string;
    destCountry: string;
    sec2Title: string;
    selectCommodity: string;
    consolidatedOption: string;
    customOption: string;
    estVolume: string;
    pkgPref: string;
    pkgOptions: string[];
    targetPort: string;
    targetSchedule: string;
    additionalSpecs: string;
    specsPlaceholder: string;
    tlsNote: string;
    submitBtn: string;
    submittingBtn: string;
    deskBadge: string;
    deskTitle: string;
    deskDesc: string;
    waBtn: string;
    deskHoursLabel: string;
    deskHoursVal: string;
    corpEmailLabel: string;
    respTimeLabel: string;
    respTimeVal: string;
    legalBadge: string;
    successTitle: string;
    successSummary: string;
    waDeskBtn: string;
    anotherBtn: string;
  };
  aboutPage: {
    breadcrumb: string;
    title: string;
    subtitle: string;
    tabs: { profile: string; services: string; leadership: string; certifications: string };
    sinceBadge: string;
    storyTitle: string;
    storyP1: string;
    storyP2: string;
    hubCaption: string;
    visionTitle: string;
    visionDesc: string;
    missionTitle: string;
    missionItems: string[];
    legalGridTitle: string;
    legalCards: { label: string; title: string; sub: string }[];
    learnSpecs: string;
    getQuote: string;
    nibSubtitle: string;
    pirtSubtitle: string;
    hsTableTitle: string;
    hsTableDesc: string;
    colCountry: string;
    colHs: string;
    colDesc: string;
    issuerPrefix: string;
    partnersBadge: string;
    partnersTitle: string;
    partnersDesc: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaQuote: string;
    ctaCatalog: string;
    modalFeatures: string;
    closeModal: string;
    inquireSpec: string;
  };
  exportPage: {
    breadcrumb: string;
    badge: string;
    title: string;
    subtitle: string;
    journeyTitle: string;
    journeySubtitle: string;
    timelineLabel: string;
    steps: { num: string; title: string; desc: string; duration: string }[];
    docsBadge: string;
    docsTitle: string;
    docsSubtitle: string;
    documents: { name: string; authority: string; desc: string }[];
    ctaTitle: string;
    ctaDesc: string;
    ctaQuote: string;
    ctaSample: string;
  };
  qualityPage: {
    breadcrumb: string;
    badge: string;
    title: string;
    subtitle: string;
    pillars: { title: string; desc: string }[];
    verifiedTitle: string;
    verifiedSubtitle: string;
    labCards: { title: string; desc: string }[];
    ctaTitle: string;
    ctaDesc: string;
    ctaSample: string;
    ctaQuote: string;
  };
  facilityPage: {
    breadcrumb: string;
    badge: string;
    title: string;
    subtitle: string;
    loading: string;
    emptyTitle: string;
    emptyDesc: string;
    monitoredBadge: string;
    areaPrefix: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaBtn: string;
  };
  marketsPage: {
    breadcrumb: string;
    badge: string;
    title: string;
    subtitle: string;
    corridorPrefix: string;
    portsLabel: string;
    topCommoditiesLabel: string;
    compliantLabel: string;
    inquireFreight: string;
    hubsTitle: string;
    hubsSubtitle: string;
    regions: { region: string; destinations: string[]; commodities: string; desc: string }[];
    departurePorts: { port: string; desc: string }[];
    ctaTitle: string;
    ctaDesc: string;
    ctaBtn: string;
  };
  partnersPage: {
    headerTitle: string;
    badge: string;
    title: string;
    desc: string;
    backBtn: string;
    connectTitle: string;
    connectDesc: string;
    connectBtn: string;
  };
  notFound: {
    statusBadge: string;
    heading: string;
    description: string;
    searchPlaceholder: string;
    resetBtn: string;
    backHome: string;
    exploreCommodities: string;
    contactDesk: string;
    recommendedTitle: string;
    availableSuffix: string;
    visitPage: string;
    assistTitle: string;
    assistDesc: (hotline: string, email: string) => string;
    destinations: { title: string; desc: string; badge: string }[];
  };
  modals: {
    sslTitle: string;
    sslSubtitle: string;
    issuer: string;
    encryption: string;
    cipher: string;
    validUntil: string;
    org: string;
    protectionsTitle: string;
    protections: string[];
    sslClose: string;
    catalogTitle: string;
    catalogBadge: string;
    catalogUpdated: string;
    catalogDownloadedTitle: string;
    catalogDownloadedDesc: string;
    openBrowser: string;
    downloadHeading: string;
    downloadFormat: string;
    previewPdf: string;
    preparingPdf: string;
    downloadCatalog: string;
    verifiedNotice: string;
    waStatus: string;
    waOfficial: string;
    waChatBtn: string;
    waEmailBtn: string;
  };
  seo: {
    homeTitle: string;
    homeDesc: string;
    productsTitle: string;
    productsDesc: string;
    exportTitle: string;
    qualityTitle: string;
    facilityTitle: string;
    aboutTitle: string;
    marketsTitle: string;
    insightsTitle: string;
    quoteTitle: string;
    sampleTitle: string;
    partnersTitle: string;
    notFoundTitle: string;
  };
}

const EN_COPY: UiCopy = {
  common: {
    home: 'Home',
    products: 'Products',
    about: 'About',
    articles: 'Articles',
    contactUs: 'Contact Us',
    requestQuote: 'Request Quote',
    requestSample: 'Request Sample',
    viewDetails: 'View Details',
    viewAllCatalog: 'View All Catalog',
    viewAllProducts: 'View All Products',
    eCatalog: 'E-Catalog',
    backToHome: 'Back to Home',
    backToCatalog: 'Back to Catalog',
    loadingSupabase: 'Loading data from Supabase...',
    close: 'Close',
    resetFilters: 'Reset Filters',
    whatsapp: 'WhatsApp',
    readBtn: 'Read',
    readArticle: 'Read Article',
    visitPage: 'Visit Page',
    share: 'Share',
    linkCopied: 'Link Copied!',
    hotlineLabel: 'Hotline',
    allProducts: 'All Products',
    allTopics: 'All Topics'
  },
  navbar: {
    verifiedBuyers: 'Verified Buyers Online',
    selectLanguage: 'Select Language / Bahasa',
    exportCommodities: 'Export Commodities',
    qualityBadge: 'HACCP Grade A',
    productsCatalog: 'Products Catalog',
    aboutCompany: 'About Company',
    productSubmenu: [
      { label: 'All Export Commodities', path: '/products', desc: 'Full B2B catalog & specifications' },
      { label: 'Super White Anchovy (Teri Nasi)', path: '/products/dried-anchovy', desc: 'Grade AAA, sun-dried, 0% formalin' },
      { label: 'Sun-Dried Squid (Cumi Sero)', path: '/products/dried-squid', desc: 'Whole dried calamari, moisture <14%' },
      { label: 'Dried Shrimp / Ebi Premium', path: '/products/dried-shrimp', desc: 'Clean, headless, natural sea-red' },
      { label: 'Salted Giant Catfish (Jambal Roti)', path: '/products/dried-fish', desc: 'Thick fillet, flaky texture, gourmet export' },
      { label: 'Premium Fish Maw (Gelembung Ikan)', path: '/products/fish-maw', desc: 'High collagen, vacuum packed' },
      { label: 'Dried Sea Cucumber (Teripang Pasir)', path: '/products/sea-cucumber', desc: 'Sandfish / teatfish, premium grade' }
    ]
  },
  hero: {
    welcomeTo: 'Welcome To',
    stats: [
      { value: '1,000+ Tons', label: 'Monthly Supply' },
      { value: 'SFDA Certified', label: 'Food Safety Approved' },
      { value: '25+ Species', label: 'Seafood Varieties' },
      { value: 'Est. 2015', label: 'Trusted Heritage' }
    ]
  },
  aboutIntro: {
    badge: 'CORPORATE INTRODUCTION',
    title: 'Dried Seafood Global — Operated by PT Samdura Bara Persada',
    desc: 'A dedicated Indonesian dried seafood export platform operated by PT Samdura Bara Persada, supplying international importers, wholesalers, and food manufacturers with standardized quality, controlled moisture, and official quarantine clearance.',
    legalEntity: 'Official Operating Entity: PT Samdura Bara Persada',
    learnMore: 'Learn More About Corporate Profile',
    marqueeBadge: 'GLOBAL ACCREDITATION & MARITIME ECOSYSTEM',
    marqueeTitle: 'Certified Compliance, Global Ports & Official Standards',
    viewFullProfile: 'View Full Corporate Profile',
    marqueeFooterNote: 'Official quarantine and independent COA laboratory certificates are issued for every outgoing export lot.',
    marqueeFooterCta: 'Explore Management & Corporate Services →'
  },
  commodities: {
    topProduct: 'Top Product',
    viewAllProducts: 'View All Export Commodities',
    showingCount: (count, total) => `Showing ${count} of ${total} featured export commodities`,
    showingSubtitle: 'Explore our full collection with technical specs, moisture limits, and export compliance documents.',
    noResults: 'No products matched your search.',
    originLabel: 'Origin:',
    gradeLabel: 'Grade:',
    moqLabel: 'MOQ:',
    supplyLabel: 'Supply:',
    certLabel: 'Quality Certifications:'
  },
  workflow: {
    badge: 'SOP & TRADE WORKFLOW',
    title: 'Structured Trade Process Adhering to Global Standards',
    subtitle: 'Guaranteeing commodity food safety, Indonesian BKIPM quarantine certifications, on-time container loading, and cold chain reporting from Indonesian origin ports to overseas destination warehouses.',
    stepLabel: 'PHASE',
    docLabel: 'Regulatory Documents & Manifest:',
    qcLabel: 'Quality Control Standards & Actions:',
    prevBtn: '← Previous Step',
    nextBtn: 'Next Step'
  },
  shipping: {
    badge: 'GLOBAL EXPEDITION & FREIGHT PARTNERS',
    title: 'International Freight & Courier Partners',
    subtitle: 'Fast, secure, and moisture-controlled international dispatch to over 140 countries via premier certified global freight carriers.',
    transitTime: 'Transit Time',
    globalReach: 'Global Reach',
    keyServiceLabel: 'Key Service & Security Capabilities:',
    doorToDoor: 'Door-to-Door / Port Delivery',
    inquireCourier: 'Inquire with Courier',
    oceanTitle: 'Ocean Freight Reefer Container Dispatch (FCL & LCL)',
    oceanDesc: '20ft & 40ft container shipments departing weekly via Port of Tanjung Priok (IDTPP) and Tanjung Emas (IDSRG).',
    oceanCta: 'FCL Container RFQ',
    dhlService: 'Priority Global Air Express',
    dhlTransit: '2 – 4 Business Days',
    dhlReach: '220+ Countries & Territories',
    dhlTagline: 'Fastest global express dispatch with temperature & humidity monitoring',
    dhlFeatures: [
      'Live Real-Time Satellite Flight Tracking',
      'On-Demand Delivery (ODD) & Signature Release',
      'Expedited Quarantine & Customs Clearance',
      'Specialized Thermal Insulation & Food-Grade Desiccant'
    ],
    fedexService: 'International Priority Freight',
    fedexTransit: '2 – 5 Business Days',
    fedexReach: '140+ Global Destinations',
    fedexTagline: 'High-value marine cargo logistics with SenseAware IoT surveillance',
    fedexFeatures: [
      'SenseAware IoT Multi-Sensor Environmental Monitoring',
      'Customs Pre-Clearance & Export Priority Lane',
      'Dedicated High-Value Marine Cargo Handling',
      'Money-Back Guarantee & Timed Delivery Commitment'
    ]
  },
  gallery: {
    badge: 'FIELD DOCUMENTATION & AUTHENTIC QUALITY',
    title: 'Facility & Export Shipment Gallery',
    subtitle: 'Authentic visual documentation of hygienic Solar Dome dryers, export sorting floors, dehumidified warehouses, and container stuffing operations.',
    emptyCategory: 'No facility documentation items available in this category yet.',
    viewAllBtn: (count) => `View All Processing Facilities & Export Documentation (${count} Photos)`,
    locationLabel: 'Location:',
    dateLabel: 'Date:'
  },
  testimonials: {
    verifiedBuyer: 'Verified Importer / Buyer',
    commodityPurchased: 'Commodity Purchased:',
    annualVolume: 'Contracted Volume:',
    autoAdvance: 'Auto-advances every 5 seconds',
    bannerTitle: 'Become an Official Importer or Buying Partner',
    bannerDesc: 'Consult cargo specifications, laboratory test samples, and L/C payment structures directly with our export division.',
    bannerCta: 'Contact Export Team',
    destinations: [
      { country: 'United States', flag: '🇺🇸', ports: 'Long Beach & New York', volume: '1,200+ TEUs/Yr' },
      { country: 'Germany & Europe', flag: '🇩🇪', ports: 'Hamburg & Rotterdam', volume: '950+ TEUs/Yr' },
      { country: 'United Arab Emirates', flag: '🇦🇪', ports: 'Jebel Ali Port (Dubai)', volume: '800+ TEUs/Yr' },
      { country: 'Japan & East Asia', flag: '🇯🇵', ports: 'Yokohama & Tokyo Port', volume: '650+ TEUs/Yr' },
      { country: 'Australia & NZ', flag: '🇦🇺', ports: 'Sydney & Melbourne', volume: '420+ TEUs/Yr' },
      { country: 'France & Switzerland', flag: '🇫🇷', ports: 'Le Havre & Marseille', volume: '380+ TEUs/Yr' }
    ]
  },
  location: {
    badge: 'HEADQUARTERS & DRYING HUB',
    title: 'Headquarters Location Map',
    subtitle: 'Visit our headquarters and standardized processing hub in Demak, Central Java, Indonesia.',
    liveGps: 'Live GPS Coordinates:',
    openMaps: 'Open in Google Maps',
    hqBadge: 'Global Headquarters',
    postalCode: 'Postal Code:',
    timeZone: 'Time Zone:',
    addressLabel: 'Full Office Address:',
    hoursLabel: 'Operating Hours:',
    phoneLabel: 'Office Phone:',
    emailLabel: 'Corporate Email:',
    verifiedTag: 'Verified KKP RI Processing & Fishery Quarantine Facility'
  },
  blog: {
    badge: 'MARKET INTELLIGENCE & TRADE GUIDES',
    title: 'Seafood Export Insights & Articles',
    subtitle: 'In-depth guides on Indonesian dried seafood grading, BKIPM quarantine compliance, solar dome processing, and international wholesale market trends.',
    latestArticle: 'LATEST FEATURED ARTICLE',
    moreArticles: 'MORE TRADE ARTICLES',
    selectedInsights: 'Selected Industry Insights',
    viewAllArticles: (count) => `View All Articles & Market Intelligence (${count} Articles)`,
    discussionTitle: (count) => `Buyer Discussion & Comments (${count})`,
    noComments: 'No comments yet. Be the first buyer to share your thoughts!',
    writeComment: 'Write a Comment:',
    namePlaceholder: 'Full Name / Company *',
    emailPlaceholder: 'Business Email *',
    commentPlaceholder: 'Write your message or comment...',
    sendBtn: 'Post',
    sendingBtn: 'Posting...',
    commentSaved: 'Comment saved successfully!'
  },
  contact: {
    badge: 'TLS 1.3 END-TO-END ENCRYPTED INQUIRY FORM',
    title: 'Request for Quotation (RFQ) & Consultation',
    subtitle: 'Receive official FOB/CIF freight and commodity price quotes for Indonesian dried seafood within 2 business hours from our trade desk.',
    cardTitle: 'Client Concierge & Trade RFQ Desk',
    cardDesc: 'Our trade desk coordinates laboratory COA testing, moisture verification, BKIPM sanitary quarantine clearances, and container/air cargo logistics worldwide.',
    hotlineLabel: '24/7 Trade Hotline:',
    emailLabel: 'Direct RFQ Inquiries:',
    slaLabel: 'SLA Guarantee: Official Response < 2 Hours',
    securityTitle: 'Non-Disclosure & High-Assurance SSL Encryption',
    securityDesc: 'All corporate information, shipment estimates, and manifest parameters are secured with banking-grade 256-Bit DigiCert EV SSL.',
    fullName: 'Full Name / Procurement Officer *',
    emailField: 'Corporate Email Address *',
    phoneField: 'Direct Phone / WhatsApp',
    companyField: 'Company or Organization Name',
    inquiryTypeLabel: 'Inquiry Category / Scope *',
    inquiryOptions: [
      { value: 'Permintaan Penawaran (RFQ)', label: 'Request for Quotation (RFQ) - Ocean / Air Freight' },
      { value: 'Kemitraan Strategis', label: 'Long-Term Supply Partnership & Contract Sourcing' },
      { value: 'Dukungan Logistik', label: 'Quality Inspection, Lab COA & Quarantine Assistance' },
      { value: 'Konsultasi Ekspor-Impor', label: 'Import Regulations & Customs Tariff Advisory' },
      { value: 'Lainnya', label: 'General Trade Inquiry' }
    ],
    originLabel: 'Departure Country / Port',
    destLabel: 'Destination Country / Port',
    weightLabel: 'Est. Weight (Kg / Ton / FCL)',
    messageLabel: 'Detailed Cargo Specifications & Quantity *',
    messagePlaceholder: 'Provide targeted fish species, grade, moisture tolerances, packaging preference, and incoterm...',
    antiSpam: 'Anti-Spam Verification:',
    wrongAnswer: 'Incorrect answer',
    btnSubmit: 'Submit Encrypted RFQ',
    btnSubmitting: 'Encrypting & Transmitting...',
    successTitle: 'Your RFQ Has Been Transmitted Successfully!',
    successDesc: 'Thank you for your business inquiry. Your official quotation tracking ID is:',
    successContact: 'A dedicated trade specialist will reach out to you via corporate email and phone within 2 hours.',
    btnAnother: 'Submit Another Inquiry'
  },
  footer: {
    standardTitle: 'International Food Safety & Export Standard',
    standardSubtitle: 'HACCP Grade A • BKIPM Quarantine Certified • 0% Formalin Verified',
    rfqBtn: 'Request Quote (RFQ)',
    desc: 'PT Samdura Bara Persada is a premier Indonesian marine export enterprise delivering Grade AAA sun-dried white anchovy, squid, shrimp, salted catfish, and fish maw directly from Indonesian coastal fishing hubs to international wholesale markets.',
    deskLabel: 'Export Desk:',
    emailLabel: 'Email RFQ:',
    socialLabel: 'Official Social Media:',
    productsTitle: 'Export Products',
    operationsTitle: 'Export & Operations',
    allProductsBtn: 'View All Products Catalog →',
    backToTop: 'Back to Top',
    rightsReserved: 'All Rights Reserved. Indonesian Seafood Marine Exporter.',
    tlsVerified: 'TLS 1.3 Verified',
    officialRfq: 'Official RFQ',
    adminPortal: 'Admin Portal',
    productLinks: [
      { label: 'Dried White Anchovy (Teri Nasi)', path: '/products/dried-anchovy' },
      { label: 'Sun-Dried Squid (Cumi Sero)', path: '/products/dried-squid' },
      { label: 'Dried Shrimp / Ebi Super', path: '/products/dried-shrimp' },
      { label: 'Salted Giant Catfish (Jambal)', path: '/products/dried-fish' },
      { label: 'Premium Fish Maw (Gelembung Ikan)', path: '/products/fish-maw' },
      { label: 'Dried Sea Cucumber (Teripang)', path: '/products/sea-cucumber' }
    ],
    operationLinks: [
      { label: 'Export Process (9 Steps)', path: '/export-process' },
      { label: 'Quality & Lab Standards', path: '/quality' },
      { label: 'Muara Baru & Drying Facilities', path: '/facility' },
      { label: 'Global Export Markets', path: '/markets' },
      { label: 'Industry Insights & Guides', path: '/insights' },
      { label: 'Contact Us (B2B)', path: '/request-quote', isHighlight: true },
      { label: 'Buyer Sample Request', path: '/buyer-inquiry' }
    ]
  },
  productsPage: {
    badge: 'Indonesian Marine Export Commodities',
    title: 'Certified Dried Seafood Products',
    subtitle: 'Direct export supply of Indonesian dried anchovy (teri nasi), sun-dried squid, dried shrimp, salted catfish, and premium fish maw processed with solar dome technology under strict HACCP standards.',
    showingCount: (count) => `Showing ${count} export-grade commodities`,
    testedNote: 'All lots tested 0% Formalin & compliant with BKIPM',
    noMatchTitle: 'No products match your search',
    noMatchDesc: 'Try adjusting your category filter or keyword search, or contact our export desk for custom sourcing.',
    searchPlaceholder: 'Search commodity, HS code, origin...',
    gradeLabel: 'Grade',
    moqLabel: 'MOQ',
    moistureLabel: 'Moisture',
    originLabel: 'Origin',
    contactUsValue: 'Contact us',
    oemBadge: 'International Wholesale Orders',
    oemTitle: 'Looking for Custom Packaging or Private Label (OEM)?',
    oemDesc: 'We supply vacuum pouches (100g to 5kg) and 10–20kg corrugated export master cartons with buyer-branded multi-language nutrition labeling compliant with US FDA, GCC, and ASEAN food standards.',
    inquireOem: 'Inquire Private Label',
    downloadSpecs: 'Download Full Specifications'
  },
  productDetail: {
    photoCount: (cur, total) => `Photo ${cur} of ${total}`,
    specSheetTitle: 'Export Quality Specification Sheet',
    origin: 'Origin Region',
    grade: 'Grade Standard',
    moisture: 'Moisture Content',
    packaging: 'Packaging Standard',
    moq: 'Minimum Order (MOQ)',
    supplyCapacity: 'Supply Capacity',
    shelfLife: 'Shelf Life',
    characteristics: 'Physical Characteristics',
    certifications: 'Available Certificates & Lab Permits',
    destinations: 'Key Export Destinations for this Commodity',
    requestQuote: 'Request Price Quotation (FOB / CIF / CFR)',
    requestSample: 'Request Sample',
    directPrice: 'Direct manufacturer pricing',
    freightSupport: 'International container freight support',
    tabSpecs: 'Full Specifications',
    tabPackaging: 'Packaging & Logistics',
    tabCompliance: 'Quality & Compliance',
    tabFaq: 'B2B FAQs',
    relatedTitle: 'Related Export Commodities',
    relatedSubtitle: 'Complementary dried seafood varieties available for consolidated container shipping.',
    viewSpecs: 'Specs',
    commercialName: 'Commercial Name',
    localName: 'Indonesian Local Name',
    hsCodeLabel: 'Harmonized System (HS) Code',
    additivesLabel: 'Chemical / Preservative Additives',
    additivesValue: '100% Free of Formalin, Borax, and Bleaching Agents',
    packagingTitle: 'Packaging Specifications & Container Loading',
    retailTitle: 'Primary Retail / Foodservice Options',
    retailPoints: [
      'Vacuum pouch: 100g, 250g, 500g, and 1,000g food-grade multilayer nylon',
      'Nitrogen-flushed retail pillow bags for extended shelf freshness',
      'Private label OEM packaging available upon buyer artwork approval',
      'Multi-language nutrition facts compliant with FDA / EU / GCC labeling'
    ],
    masterTitle: 'Master Outer Export Packaging',
    masterPoints: [
      '5-ply corrugated heavy-duty export carton (10 Kg or 20 Kg net)',
      'Desiccant silica gel packets included in every master carton',
      'Stretch-wrapped and strapped on heat-treated standard ISPM-15 wooden pallets',
      'Custom outer shipping marks, barcodes, and QR tracking codes'
    ],
    incotermsPrefix: 'Incoterms Supported:',
    incotermsValue: 'FOB Tanjung Priok (Jakarta), CIF, CFR, or Air Freight EXW',
    complianceTitle: 'Quarantine, Hygiene & Laboratory Verification',
    complianceDesc: 'Every production lot undergoes stringent multi-stage inspection starting from fresh fish landing at Muara Baru port, solar dome moisture reduction, manual optical sorting, to independent KAN-accredited lab testing.',
    complianceCards: [
      { title: 'BKIPM Quarantine', desc: 'Official Health Certificate issued for every export container lot.' },
      { title: 'HACCP Grade A', desc: 'Certified hazard analysis critical control points processing line.' },
      { title: '0% Formalin Lab Test', desc: 'Negative chemical test results with detailed COA report available.' }
    ],
    faqTitle: 'Frequently Asked Questions for Importers',
    faqs: (productName) => [
      {
        q: `What is the standard production and dispatch lead time for ${productName}?`,
        a: 'Standard export preparation takes 7 to 14 business days from Purchase Order & L/C confirmation for 20ft FCL shipments. Express air freight for priority commodities can be dispatched within 4 to 6 business days.'
      },
      {
        q: 'Can you customize the packaging with our private label (OEM)?',
        a: 'Yes. We provide full OEM packaging options ranging from 100g, 250g, 500g, 1kg retail vacuum pouches with your branding and multi-language nutrition panels, up to 10kg/20kg corrugated master export cartons.'
      },
      {
        q: 'What documentation is supplied with this export consignment?',
        a: 'Each shipment is accompanied by an official Health Certificate from BKIPM, Certificate of Origin (COO Form E / AK / D), Commercial Invoice, Packing List, Bill of Lading, and KAN-accredited Certificate of Analysis (COA).'
      },
      {
        q: 'What are your standard export payment terms?',
        a: 'We accept Irrevocable Letter of Credit (L/C at sight) from prime international banks and Telegraphic Transfer (T/T Wire Transfer: 30% advance, 70% against copy of shipping documents & Bill of Lading).'
      }
    ]
  },
  insightsPage: {
    breadcrumb: 'Insights & Market Intelligence',
    badge: 'Seafood Trade Knowledge',
    title: 'Export Insights & Buyer Guides',
    subtitle: 'Technical guides, import regulatory updates, size grading breakdowns, and solar dome processing analysis for international seafood procurement professionals.',
    searchPlaceholder: 'Search articles, guides...',
    noArticlesTitle: 'No articles found',
    noArticlesDesc: 'Try resetting your filter or search keywords.'
  },
  articleDetail: {
    breadcrumb: 'Insights',
    backToAll: 'Back to all insights',
    tagsLabel: 'Tags:',
    bannerTitle: 'Procuring Indonesian Dried Seafood?',
    bannerDesc: 'Get certified direct export supply from PT Samdura Bara Persada.',
    commentsTitle: (count) => `Comments (${count})`,
    commentSuccess: 'Thank you! Your comment has been saved.',
    namePlaceholder: 'Your Name *',
    emailPlaceholder: 'Your Email (Optional)',
    commentPlaceholder: 'Write your comment or question...',
    postComment: 'Post Comment',
    posting: 'Posting...'
  },
  quotePage: {
    breadcrumbSample: 'Sample Request',
    breadcrumbRfq: 'Request a Quote',
    badge: 'Direct Export Commercial Desk',
    titleSample: 'Request Quality Export Samples',
    titleRfq: 'Request an Official B2B Export Quotation (RFQ)',
    subtitle: 'Submit your commodity specifications, volume requirements, and destination port. Our export logistics team will prepare a formal Proforma Invoice (PI) and freight schedule within 24 business hours.',
    formTitle: 'Commercial Inquiry Form',
    mandatoryNote: 'Fields marked with an asterisk (*) are mandatory.',
    quoteBtn: 'Price Quote (RFQ)',
    sampleBtn: 'Request Sample',
    requiredError: 'Please complete all required fields (*).',
    sec1Title: '1. Contact & Corporate Information',
    fullName: 'Full Name *',
    companyName: 'Company / Importer Name *',
    businessEmail: 'Business Email *',
    phoneWhatsapp: 'WhatsApp / Phone Number *',
    destCountry: 'Destination Country *',
    sec2Title: '2. Product & Logistics Requirements',
    selectCommodity: 'Select Commodity *',
    consolidatedOption: 'Consolidated Mixed Container (Anchovy + Squid + Shrimp)',
    customOption: 'Custom Sourcing Inquiry / Other',
    estVolume: 'Estimated Required Volume *',
    pkgPref: 'Packaging Preference',
    pkgOptions: [
      '10 Kg Export Master Carton (Bulk)',
      '20 Kg Export Master Carton (Bulk)',
      'Retail Vacuum Pouch 250g / 500g',
      'Private Label OEM Packaging (Custom Branding)',
      'Priority Air Cargo Moisture-Proof Pack'
    ],
    targetPort: 'Target Port of Discharge',
    targetSchedule: 'Target Shipment Schedule',
    additionalSpecs: 'Additional Specifications / Quality Notes',
    specsPlaceholder: 'Describe target moisture percentage, size grading tolerance, L/C conditions, or special quarantine test requirements...',
    tlsNote: '256-bit TLS encrypted & strictly confidential trade inquiry.',
    submitBtn: 'Submit Quotation Request',
    submittingBtn: 'Transmitting Inquiry...',
    deskBadge: 'Direct Export Desk',
    deskTitle: 'Need Immediate Commercial Assistance?',
    deskDesc: 'Our bilingual trade officers assist wholesale buyers across multiple timezones. Connect directly via official WhatsApp.',
    waBtn: 'WhatsApp Export Desk (+62 889-8558-2838)',
    deskHoursLabel: 'Export Desk:',
    deskHoursVal: 'Mon - Sat (08:00 - 18:00 WIB / UTC+7)',
    corpEmailLabel: 'Corporate Email:',
    respTimeLabel: 'Response Time:',
    respTimeVal: '< 24 Business Hours',
    legalBadge: 'Verified Legal Entity',
    successTitle: 'Quotation Request Transmitted Successfully',
    successSummary: 'Submission Summary',
    waDeskBtn: 'Chat Instant WhatsApp Export Desk',
    anotherBtn: 'Submit Another Request'
  },
  aboutPage: {
    breadcrumb: 'Corporate Profile & Capabilities',
    title: 'Corporate Profile & Maritime Export Standards',
    subtitle: 'Operating under the trade brand Dried Seafood Global, PT Samdura Bara Persada connects pristine Indonesian artisanal fishing waters with demanding international wholesale, distribution, and food manufacturing markets.',
    tabs: {
      profile: 'Corporate Profile',
      services: 'Services & Capabilities',
      leadership: 'Executive Team',
      certifications: 'Accreditation & Compliance'
    },
    sinceBadge: 'Since 2012 • 14 Years of Maritime Archipelago Dedication',
    storyTitle: 'Bringing Indonesian Dried Seafood Excellence to Global Markets',
    storyP1: 'Founded in the coastal fishery heartland of Central Java, PT Samdura Bara Persada grew from deep respect for Indonesia’s marine biodiversity and commitment to traditional fishing communities.',
    storyP2: 'Today we operate enclosed Solar Dome dryers and sanitized warehouses across Demak (Central Java), Belawan, and Surabaya, serving importers in 28 countries across Asia, the Middle East, Europe, and North America.',
    hubCaption: 'Drying & Export Hub: Muara Baru & Belawan Terminal',
    visionTitle: 'Corporate Vision',
    visionDesc: 'To become Southeast Asia’s premier dried and cured seafood exporter recognized globally for chemical-free purity, HACCP Grade A hygiene, and fair maritime supply chains.',
    missionTitle: 'Strategic Mission',
    missionItems: [
      'Guarantee 100% chemical-free dried seafood with zero formalin or borax preservatives.',
      'Deploy eco-friendly enclosed Solar Dome Dryer technology for optimal nutrition and hygiene.',
      'Strengthen direct coastal fisherman partnerships for sustainable, equitable trade.'
    ],
    legalGridTitle: 'Legal Registration & Operational Infrastructure',
    legalCards: [
      { label: 'Legal Entity', title: 'PT Samdura Bara Persada', sub: 'Notarial Deed & Ministry of Law Decree' },
      { label: 'HQ & Processing Hub', title: 'Demak, Central Java', sub: 'Drying Center & Head Office' },
      { label: 'Export Loading Port', title: 'Tanjung Priok (IDTPP)', sub: 'FCL & LCL Reefer / Dry Freight' },
      { label: 'Quarantine Standard', title: 'BKIPM KKP Certified', sub: 'Official Health Certificate per Lot' }
    ],
    learnSpecs: 'View Specifications',
    getQuote: 'Request Quote',
    nibSubtitle: 'Official Export Business Identification Number (BKPM)',
    pirtSubtitle: 'Official Food Safety Distribution License',
    hsTableTitle: 'Export Legalities & HS Code Reference',
    hsTableDesc: 'International customs classification guide for Indonesian dried seafood commodities.',
    colCountry: 'Country / Region',
    colHs: 'Official HS Code',
    colDesc: 'Commodity Description',
    issuerPrefix: 'Issuer:',
    partnersBadge: 'Ecosystem & Commercial Alliances',
    partnersTitle: 'Strategic Partners & Export Ecosystem',
    partnersDesc: 'Trusted alliances across coastal sourcing, cold chain logistics, laboratory certification, and global distribution.',
    ctaTitle: 'Partner with a Verified Indonesian Seafood Exporter',
    ctaDesc: 'Receive official FOB/CIF rate quotations, Certificate of Analysis (COA), and laboratory evaluation sample batches.',
    ctaQuote: 'Request Corporate RFQ',
    ctaCatalog: 'Explore Commodities',
    modalFeatures: 'Key Specifications & Features:',
    closeModal: 'Close',
    inquireSpec: 'Request Quote for This Service'
  },
  exportPage: {
    breadcrumb: 'Export Process',
    badge: 'International Trade & Logistics Workflow',
    title: 'End-to-End B2B Export Process',
    subtitle: 'From raw catch landing at Muara Baru port to customs clearance and ocean vessel dispatch, discover our standardized 9-step export workflow designed for international wholesalers, distributors, and food processors.',
    journeyTitle: 'The 9-Step Export Journey',
    journeySubtitle: 'Structured for operational transparency, strict quality assurance, and timely international port delivery.',
    timelineLabel: 'Timeline:',
    steps: [
      { num: '01', title: 'Inquiry & Requirement Assessment', desc: 'Buyer submits RFQ indicating commodity type, estimated tonnage, packaging preference, and target discharge port.', duration: '1 - 2 Business Days' },
      { num: '02', title: 'Product & Specification Confirmation', desc: 'Our export desk verifies harvest seasonality, moisture grading, size sorting, and importing nation regulations.', duration: '1 Business Day' },
      { num: '03', title: 'Formal Commercial Quotation (FOB / CIF)', desc: 'We issue an official Proforma Invoice detailing price per kg/ton, freight, insurance, and agreed Incoterms.', duration: '24 Hours' },
      { num: '04', title: 'Pre-Shipment Sample Dispatch', desc: 'Representative batch samples are dispatched via DHL/FedEx for physical sensory and lab inspection.', duration: '3 - 5 Days Delivery' },
      { num: '05', title: 'Purchase Order & Payment Confirmation', desc: 'Buyer countersigns PI and opens Letter of Credit (L/C at sight) or Telegraphic Transfer (T/T advance).', duration: 'Contract Milestone' },
      { num: '06', title: 'Processing, Solar Dome Drying & Grading', desc: 'Raw fish is hygienically cleaned, solar dome dried, and hand-sorted under HACCP Grade A supervision.', duration: '7 - 10 Days' },
      { num: '07', title: 'Vacuum Sealing & Export Packaging', desc: 'Commodities are packed into retail vacuum bags or 5-ply corrugated master cartons with buyer shipping marks.', duration: '2 - 3 Days' },
      { num: '08', title: 'Container Stuffing & Port Dispatch', desc: 'Containers are loaded and transferred to Tanjung Priok Port (Jakarta) for customs export clearance (PEB).', duration: '1 - 2 Days' },
      { num: '09', title: 'Quarantine & Documentation Release', desc: 'BKIPM officers issue Health Certificates alongside full shipping documents (B/L, COO Form E, Invoice, Packing List).', duration: 'Sail Date Release' }
    ],
    docsBadge: 'Full Regulatory Compliance',
    docsTitle: 'Export Shipping Documentation Package',
    docsSubtitle: 'Every international container is supported by legitimate government and quarantine documents to ensure smooth customs entry worldwide.',
    documents: [
      { name: 'Health Certificate (Veterinary Clearance)', authority: 'BKIPM - Ministry of Marine Affairs & Fisheries (KKP)', desc: 'Mandatory government certificate verifying fitness for human consumption and absence of pathogens.' },
      { name: 'Certificate of Origin (COO / Form E / AK / D)', authority: 'Ministry of Trade RI / Chamber of Commerce', desc: 'Enables preferential zero or reduced import tariffs under ASEAN, ACFTA, and bilateral agreements.' },
      { name: 'Certificate of Analysis (COA)', authority: 'Accredited Independent Lab (KAN / ISO 17025)', desc: 'Verifies moisture %, salinity %, safe histamine levels, and 0% formalin/borax results.' },
      { name: 'Commercial Invoice & Detailed Packing List', authority: 'PT Samdura Bara Persada (Dried Seafood Global)', desc: 'Commercial trade documents detailing net/gross weights, HS codes, carton counts, and container seals.' },
      { name: 'Ocean Bill of Lading (B/L) or Air Waybill (AWB)', authority: 'International Carriers (Maersk, ONE, CMA CGM, DHL)', desc: 'Official freight title and transport receipt for cargo release at your destination port.' }
    ],
    ctaTitle: 'Ready to Initiate a Trial Consignment or Request a Quotation?',
    ctaDesc: 'Our multilingual export desk provides responsive trade quotations within 24 business hours.',
    ctaQuote: 'Request Formal Quotation (RFQ)',
    ctaSample: 'Order Quality Samples'
  },
  qualityPage: {
    breadcrumb: 'Quality & Standards',
    badge: 'International Food Safety Standards',
    title: 'Uncompromising Seafood Quality & Hygiene',
    subtitle: 'Discover how PT Samdura Bara Persada combines Indonesian artisanal drying heritage with modern enclosed solar dome drying, digital moisture verification, and zero-chemical lab testing.',
    pillars: [
      { title: '1. Strict Raw Material Selection', desc: 'We inspect daily coastal landings within minutes of boat arrivals. Only whole, crystal-fresh catch with clear eyes and firm flesh is accepted.' },
      { title: '2. Polycarbonate Solar Dome Drying', desc: 'Sealed solar dome dryers shield seafood 100% from coastal dust, insects, birds, and unexpected rainfall while ensuring uniform drying.' },
      { title: '3. Hand Sorting & Precision Grading', desc: 'Trained sorting teams inspect dried seafood across optical sorting lines, removing broken pieces or impurities for uniform Grade AAA.' },
      { title: '4. Laboratory & Chemical Testing', desc: 'Every lot is tested with digital moisture meters and independently verified for 0% Formalin, 0% Borax, and safe histamine levels.' },
      { title: '5. Food-Grade Vacuum Sealing', desc: 'Multilayer nylon barrier vacuum pouches prevent oxidation, preserve natural appearance, and extend shelf stability up to 12–24 months.' },
      { title: '6. Government Quarantine Inspection', desc: 'BKIPM inspectors conduct pre-shipment lot sampling and issue official Health Certificates for smooth destination customs clearance.' }
    ],
    verifiedTitle: 'Verified Testing & Certifications',
    verifiedSubtitle: 'Every shipment is backed by laboratory documentation meeting US, EU, Japan, GCC, and East Asian import regulations.',
    labCards: [
      { title: '0% Formalin & Borax Guarantee', desc: 'Rigorous laboratory test kits verify zero chemical additives or artificial preservatives.' },
      { title: 'Dust-Free Solar Dome Driers', desc: 'Enclosed thermal greenhouse drying prevents external environmental contamination.' },
      { title: 'Official BKIPM Clearance', desc: 'Government fish quarantine Health Certificates issued with every bill of lading.' }
    ],
    ctaTitle: 'Want to inspect laboratory test reports or order samples?',
    ctaDesc: 'Contact our quality assurance desk for complete specification certificates.',
    ctaSample: 'Order Quality Samples',
    ctaQuote: 'Request Quotation'
  },
  facilityPage: {
    breadcrumb: 'Processing Facility',
    badge: 'Muara Baru & Marunda Operations',
    title: 'Hygienic Processing Facilities',
    subtitle: 'Take an inside look at our integrated production facilities built to exceed HACCP Grade A standards and accommodate high-volume international export contracts.',
    loading: 'Loading facility documentation from Supabase...',
    emptyTitle: 'No published facility documentation yet',
    emptyDesc: 'Add or publish facility gallery items via the Admin Control Panel.',
    monitoredBadge: 'HACCP Monitored',
    areaPrefix: 'Area #',
    ctaTitle: 'Planning a Factory Audit or Site Visit?',
    ctaDesc: 'We welcome international buyers, trade attachés, and third-party inspectors (SGS, Bureau Veritas, Intertek) to audit our facilities.',
    ctaBtn: 'Schedule Facility Audit / Inquiry'
  },
  marketsPage: {
    breadcrumb: 'Global Markets',
    badge: 'Worldwide Shipping & Export Reach',
    title: 'Export Markets & International Ports',
    subtitle: 'Supplying international seafood importers, wholesalers, grocery distributors, and food processors across Asia, the Middle East, North America, and Europe.',
    corridorPrefix: 'Trade Corridor #',
    portsLabel: 'Regular Ports of Discharge',
    topCommoditiesLabel: 'Top Commodities',
    compliantLabel: 'Customs Compliant',
    inquireFreight: 'Inquire Freight Rates →',
    hubsTitle: 'Indonesian Departure Gateways',
    hubsSubtitle: 'Direct container departures from Indonesia’s major deep-sea terminals.',
    regions: [
      {
        region: 'East Asia & Greater China',
        destinations: ['Hong Kong (Sheung Wan)', 'Taiwan (Kaohsiung / Keelung)', 'Japan (Tokyo / Osaka)', 'South Korea (Busan / Incheon)', 'Guangdong (China)'],
        commodities: 'Super White Anchovy (Teri Nasi AAA), Sun-Dried Squid, Dried Shrimp (Ebi), Imperial Fish Maw, Sea Cucumber',
        desc: 'High demand for ultra-clean white anchovies and premium collagen-rich fish maw. Custom bilingual carton labels provided.'
      },
      {
        region: 'Southeast Asia (ASEAN)',
        destinations: ['Singapore (Jurong Port)', 'Malaysia (Port Klang / Penang)', 'Brunei Darussalam (Muara)', 'Thailand (Laem Chabang)'],
        commodities: 'Salted Catfish (Jambal Roti), Dried Spanish Mackerel, Dried Squid, Baby Cuttlefish',
        desc: 'Short transit times (2–4 days from Tanjung Priok). Supported by Form D / AK Certificate of Origin for 0% preferential customs tariff.'
      },
      {
        region: 'Middle East & GCC Countries',
        destinations: ['United Arab Emirates (Jebel Ali, Dubai)', 'Saudi Arabia (Jeddah Islamic Port)', 'Qatar (Hamad Port)', 'Oman (Sohar)'],
        commodities: 'Dried Anchovy, Sun-Dried Prawns, Salted Dried Fish',
        desc: '100% Halal BPJPH certified production lots. Arabic-English dual labeling compliant with GCC standardization organization (GSO) rules.'
      },
      {
        region: 'North America & Europe',
        destinations: ['United States (Los Angeles / New York)', 'Canada (Vancouver / Toronto)', 'Netherlands (Rotterdam)', 'Australia (Sydney / Melbourne)'],
        commodities: 'Retail-Packaged Dried Anchovy, Dried Salted Catfish, Dried Squid',
        desc: 'Servicing Asian supermarket chains and food wholesalers with US FDA and EU sanitary compliant retail vacuum packs.'
      }
    ],
    departurePorts: [
      { port: 'Port of Tanjung Priok (IDTPP) - Jakarta', desc: 'Our primary maritime gateway with daily feeder and direct liner sailings to Singapore, Hong Kong, Busan, and Shanghai.' },
      { port: 'Port of Belawan (IDBLW) - North Sumatra', desc: 'Strategic northern hub for high-volume Belawan super white anchovy and Malacca Strait catch.' },
      { port: 'Soekarno-Hatta Int’l Airport (CGK) Cargo', desc: 'Dedicated cold and express air cargo dispatch for high-value fish maw, dried sea cucumber, and priority sample couriers.' }
    ],
    ctaTitle: 'Looking to Import Indonesian Dried Seafood to Your Country?',
    ctaDesc: 'Submit your port of discharge for a detailed CIF ocean freight quotation.',
    ctaBtn: 'Get Port-to-Port Quotation'
  },
  partnersPage: {
    headerTitle: 'Strategic Partners',
    badge: 'Strategic Network',
    title: 'Strategic Export & Industry Partners',
    desc: 'Dried Seafood Global builds comprehensive collaborative networks to supply authentic Indonesian premium dried seafood commodities with high reliability, strict quarantine compliance, and optimal value.',
    backBtn: 'Back to Home',
    connectTitle: 'Explore Strategic Collaboration',
    connectDesc: 'We welcome qualified importers, logistics partners, and international wholesale distributors worldwide.',
    connectBtn: 'Contact Partnership Desk'
  },
  notFound: {
    statusBadge: 'HTTP 404 • Route Not Located',
    heading: 'Trade Resource Coordinates Not Found',
    description: 'The document link or trade directory you are looking for might have been updated, relocated under international standards, or the URL address was misspelled.',
    searchPlaceholder: 'Search commodities, shipping calculator, or certs...',
    resetBtn: 'Reset',
    backHome: 'Return to Home',
    exploreCommodities: 'Explore Commodities',
    contactDesk: 'Contact Trade Desk',
    recommendedTitle: 'Recommended Global Destinations',
    availableSuffix: 'available',
    visitPage: 'Visit Page',
    assistTitle: 'Need Direct Commercial Assistance?',
    assistDesc: (hotline, email) => `Contact our 24/7 trade desk at ${hotline} or email ${email}`,
    destinations: [
      { title: 'Global Product Catalog', desc: 'Premium dried whitebait, salted catfish, sun-dried squid & fish maw.', badge: 'Grade AAA' },
      { title: 'Shipping Freight Partners', desc: 'Instant ocean and priority air cargo options worldwide.', badge: 'Global Freight' },
      { title: 'Official Certifications', desc: 'BKIPM quarantine health certificate and HACCP Grade A accreditations.', badge: 'HACCP Grade A' },
      { title: 'Request for Quotation (RFQ)', desc: 'Submit institutional purchase inquiries directly to our trade managers.', badge: '24h Response' }
    ]
  },
  modals: {
    sslTitle: 'SSL / TLS 1.3 Security Certificate',
    sslSubtitle: 'Extended Validation (EV) Corporate Identity Verification',
    issuer: 'Official Issuer:',
    encryption: 'Encryption Strength:',
    cipher: 'Cipher Protocol:',
    validUntil: 'Certificate Validity:',
    org: 'Subject / Organization:',
    protectionsTitle: 'Guaranteed Client Data Protection:',
    protections: [
      'End-to-End Encryption for RFQ Forms & Export Documents',
      'Anti-Man-In-The-Middle HSTS Strict Protection',
      'Full Compliance with Data Privacy Regulations',
      'Periodic ISO 27001 Security Compliance Audits'
    ],
    sslClose: 'Close & Verify Securely',
    catalogTitle: 'Official Export Product Catalog DSG (PDF)',
    catalogBadge: 'LATEST EDITION • 16 PAGES',
    catalogUpdated: 'Updated 16-Page Catalog Content & Product Lineup:',
    catalogDownloadedTitle: 'Official 16-Page PDF Product Catalog Downloaded Successfully!',
    catalogDownloadedDesc: 'The 16-page PDF document includes technical specifications, container logistics, compliance certificates, and commercial terms.',
    openBrowser: 'Open / View in Browser',
    downloadHeading: 'Download Official DSG Product Catalog (PDF)',
    downloadFormat: 'Format: Official 16-Page PDF • Size: ~3.1 MB • High Resolution',
    previewPdf: 'Preview',
    preparingPdf: 'Preparing PDF...',
    downloadCatalog: 'Download Catalog',
    verifiedNotice: 'Official verified trade document: NIB 1408230135849 • P-IRT 5023315010556-31 • Health Certificate, CO, COA & HACCP Compliant',
    waStatus: 'Online & Ready for RFQ',
    waOfficial: 'Official B2B Trade WhatsApp (+62 889-8558-2838)',
    waChatBtn: 'Chat via WhatsApp',
    waEmailBtn: 'Email Trade Desk'
  },
  seo: {
    homeTitle: 'Dried Seafood Global - Certified Indonesian Dried Fish & Seafood Supplier',
    homeDesc: 'Direct supplier of Grade AAA Indonesian dried anchovy (teri nasi), salted fish (jambal roti), sun-dried squid, and fish maw. HACCP Grade A and BKIPM Quarantine certified.',
    productsTitle: 'Export Dried Seafood Products Catalog | Dried Seafood Global',
    productsDesc: 'Explore Grade AAA Indonesian dried anchovies, salted fish fillets, sun-dried squid, dried prawns, fish maw, and sea cucumber ready for global B2B export.',
    exportTitle: '9-Step B2B Dried Seafood Export Process & Compliance | Dried Seafood Global',
    qualityTitle: 'HACCP Quality Standards & Solar Dome Processing | Dried Seafood Global',
    facilityTitle: 'Muara Baru Processing & Storage Facilities | Dried Seafood Global',
    aboutTitle: 'Corporate Profile | PT Samdura Bara Persada - Dried Seafood Global',
    marketsTitle: 'Global Export Markets & International Shipping Ports | Dried Seafood Global',
    insightsTitle: 'Export Insights & Seafood Buyer Intelligence | Dried Seafood Global',
    quoteTitle: 'Request Official B2B Export Quotation (RFQ) | Dried Seafood Global',
    sampleTitle: 'Buyer Inquiry & Quality Sample Request | Dried Seafood Global',
    partnersTitle: 'Strategic Partners | Dried Seafood Global',
    notFoundTitle: '404 - Page Not Found | Dried Seafood Global'
  }
};

type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends (...args: any[]) => any
    ? T[K]
    : T[K] extends Array<infer U>
      ? Array<U>
      : T[K] extends object
        ? DeepPartial<T[K]>
        : T[K];
};

const ID_COPY: DeepPartial<UiCopy> = {
  common: {
    home: 'Beranda',
    products: 'Produk',
    about: 'Tentang',
    articles: 'Artikel',
    contactUs: 'Hubungi Kami',
    requestQuote: 'Minta Penawaran',
    requestSample: 'Minta Sampel',
    viewDetails: 'Detail Produk',
    viewAllCatalog: 'Lihat Semua Katalog',
    viewAllProducts: 'Lihat Semua Produk',
    eCatalog: 'E-Katalog',
    backToHome: 'Kembali ke Beranda',
    backToCatalog: 'Kembali ke Katalog Produk',
    loadingSupabase: 'Memuat data dari Supabase...',
    close: 'Tutup',
    resetFilters: 'Reset Filter',
    whatsapp: 'WhatsApp',
    readBtn: 'Baca',
    readArticle: 'Baca Artikel',
    visitPage: 'Buka Halaman',
    share: 'Bagikan',
    linkCopied: 'Link Tersalin!',
    hotlineLabel: 'Hotline',
    allProducts: 'Semua Produk',
    allTopics: 'Semua Topik'
  },
  navbar: {
    verifiedBuyers: 'Importir Terverifikasi Online',
    selectLanguage: 'Pilih Bahasa / Language',
    exportCommodities: 'Komoditas Ekspor',
    qualityBadge: 'HACCP Grade A',
    productsCatalog: 'Katalog Produk Ekspor',
    aboutCompany: 'Tentang Perusahaan',
    productSubmenu: [
      { label: 'Semua Komoditas Ekspor', path: '/products', desc: 'Katalog lengkap B2B & spesifikasi teknis' },
      { label: 'Teri Nasi Super (Grade AAA)', path: '/products/dried-anchovy', desc: 'Putih alami, Solar Dome, 0% formalin' },
      { label: 'Cumi Kering Sero Alami', path: '/products/dried-squid', desc: 'Cumi kering utuh, kadar air <14%' },
      { label: 'Udang Rebon / Ebi Super', path: '/products/dried-shrimp', desc: 'Bersih tanpa kepala, warna merah alami' },
      { label: 'Ikan Asin Jambal Roti Super', path: '/products/dried-fish', desc: 'Fillet tebal gurih, bebas bahan pengawet' },
      { label: 'Gelembung Ikan (Fish Maw)', path: '/products/fish-maw', desc: 'Tinggi kolagen, kemasan vakum higienis' },
      { label: 'Teripang Pasir Eksklusif', path: '/products/sea-cucumber', desc: 'Teripang kering alami grade ekspor premium' }
    ]
  },
  hero: {
    welcomeTo: 'Selamat Datang Di',
    stats: [
      { value: '1.000+ Ton', label: 'Kapasitas Pasokan Bulanan' },
      { value: 'Sertifikasi SFDA', label: 'Standar Keamanan Pangan' },
      { value: '25+ Spesies', label: 'Varietas Hasil Laut' },
      { value: 'Sejak 2015', label: 'Reputasi Terpercaya' }
    ]
  },
  aboutIntro: {
    badge: 'PROFIL PERUSAHAAN',
    title: 'Dried Seafood Global — Dioperasikan oleh PT Samdura Bara Persada',
    desc: 'Platform dan perusahaan ekspor hasil laut kering asal Indonesia yang melayani importir internasional, distributor grosir, dan industri pengolahan pangan melalui rantai pasok terstandarisasi, kadar air terkontrol, serta kepatuhan karantina resmi.',
    legalEntity: 'Badan Hukum Resmi: PT Samdura Bara Persada',
    learnMore: 'Pelajari Profil Lengkap & Legalitas',
    marqueeBadge: 'STANDAR AKREDITASI & EKOSISTEM LOGISTIK',
    marqueeTitle: 'Sertifikasi Mutu, Pelabuhan & Legalitas Terverifikasi',
    viewFullProfile: 'Buka Profil & Legalitas Lengkap',
    marqueeFooterNote: 'Seluruh sertifikat mutu karantina dan uji laboratorium (COA) diterbitkan resmi per batch keberangkatan.',
    marqueeFooterCta: 'Pelajari Struktur Manajemen & Layanan Perusahaan →'
  },
  commodities: {
    topProduct: 'Produk Unggulan',
    viewAllProducts: 'Lihat Semua Katalog Komoditas',
    showingCount: (count, total) => `Menampilkan ${count} dari ${total} komoditas ekspor unggulan`,
    showingSubtitle: 'Tersedia ragam komoditas hasil laut kering standar ekspor dengan spesifikasi lengkap dan dokumen karantina.',
    noResults: 'Tidak ada produk yang cocok dengan pencarian Anda.',
    originLabel: 'Asal:',
    gradeLabel: 'Grade:',
    moqLabel: 'MOQ:',
    supplyLabel: 'Pasokan:',
    certLabel: 'Sertifikasi Mutu:'
  },
  workflow: {
    badge: 'SOP & ALUR KERJA PERDAGANGAN',
    title: 'Alur Proses Perdagangan Berstandar Internasional',
    subtitle: 'Menjamin keamanan mutu produk, sertifikasi karantina ikan BKIPM, ketepatan jadwal kontainer, dan pelaporan rantai dingin dari pelabuhan muat Indonesia hingga gudang tujuan.',
    stepLabel: 'TAHAP',
    docLabel: 'Dokumen Legalitas & Audit:',
    qcLabel: 'Standar Eksekusi & Quality Control:',
    prevBtn: '← Tahap Sebelumnya',
    nextBtn: 'Tahap Berikutnya'
  },
  shipping: {
    badge: 'JASA PENGIRIMAN & LOGISTIK GLOBAL',
    title: 'Mitra Jasa Pengiriman Internasional',
    subtitle: 'Pengiriman cepat, aman, dan higienis ke lebih dari 140 negara tujuan melalui maskapai ekspedisi resmi dengan dukungan sertifikat karantina.',
    transitTime: 'Estimasi Transit',
    globalReach: 'Jangkauan Wilayah',
    keyServiceLabel: 'Layanan & Keamanan Prioritas:',
    doorToDoor: 'Pengiriman Door-to-Door / Pelabuhan',
    inquireCourier: 'Pilih Jasa Kirim Ini',
    oceanTitle: 'Kargo Laut Kontainer Penuh (FCL & LCL Reefer Container)',
    oceanDesc: 'Pengiriman kontainer 20ft & 40ft rutin setiap minggu melalui Pelabuhan Tanjung Priok (IDTPP) dan Tanjung Emas (IDSRG).',
    oceanCta: 'Konsultasi Kontainer',
    dhlService: 'Kargo Udara Kilat Prioritas (Air Express)',
    dhlTransit: '2 – 4 Hari Kerja',
    dhlReach: '220+ Negara & Teritori Global',
    dhlTagline: 'Pengiriman ekspres global tercepat dengan pemantauan suhu & kelembaban',
    dhlFeatures: [
      'Live GPS & Satelit Flight Tracking Real-Time',
      'On-Demand Delivery (ODD) & Signature on Delivery',
      'Kepatuhan Karantina Ikan Internasional Cepat',
      'Kemasan Khusus Insulasi Termal & Desiccant Food-Grade'
    ],
    fedexService: 'Pengiriman Cepat Internasional (Priority Freight)',
    fedexTransit: '2 – 5 Hari Kerja',
    fedexReach: '140+ Destinasi Utama Dunia',
    fedexTagline: 'Solusi logistik hasil laut bernilai tinggi dengan pengawasan IoT SenseAware',
    fedexFeatures: [
      'SenseAware IoT Multi-Sensor Monitoring (Suhu/Kelembaban)',
      'Customs Pre-Clearance & Jalur Prioritas Ekspor',
      'Penanganan Kargo Bernilai Tinggi (Fish Maw & Ebi Super)',
      'Jaminan Ketepatan Waktu & Garansi Pengiriman Internasional'
    ]
  },
  gallery: {
    badge: 'DOKUMENTASI LAPANGAN & KUALITAS OTENTIK',
    title: 'Galeri Fasilitas & Pengiriman Ekspor',
    subtitle: 'Dokumentasi autentik fasilitas Solar Dome Dryer higienis, seleksi mutu ikan asin, gudang kelembaban rendah, serta pemuatan kontainer ekspor.',
    emptyCategory: 'Belum ada dokumentasi galeri untuk kategori ini.',
    viewAllBtn: (count) => `Lihat Seluruh Fasilitas & Dokumentasi Ekspor (${count} Foto)`,
    locationLabel: 'Lokasi:',
    dateLabel: 'Tanggal:'
  },
  testimonials: {
    verifiedBuyer: 'Importir / Pembeli Terverifikasi',
    commodityPurchased: 'Komoditas Dibeli:',
    annualVolume: 'Volume Kontrak Rutin:',
    autoAdvance: 'Otomatis bergeser setiap 5 detik',
    bannerTitle: 'Ingin Menjadi Mitra Importir atau Pembeli Resmi Kami?',
    bannerDesc: 'Konsultasikan spesifikasi kargo, sampel uji laboratorium, dan skema pembayaran L/C dengan divisi perdagangan ekspor.',
    bannerCta: 'Hubungi Tim Ekspor',
    destinations: [
      { country: 'Amerika Serikat', flag: '🇺🇸', ports: 'Long Beach & New York', volume: '1.200+ TEUs/Thn' },
      { country: 'Jerman & Eropa', flag: '🇩🇪', ports: 'Hamburg & Rotterdam', volume: '950+ TEUs/Thn' },
      { country: 'Uni Emirat Arab', flag: '🇦🇪', ports: 'Jebel Ali Port (Dubai)', volume: '800+ TEUs/Thn' },
      { country: 'Jepang & Asia Timur', flag: '🇯🇵', ports: 'Yokohama & Tokyo Port', volume: '650+ TEUs/Thn' },
      { country: 'Australia & NZ', flag: '🇦🇺', ports: 'Sydney & Melbourne', volume: '420+ TEUs/Thn' },
      { country: 'Prancis & Swiss', flag: '🇫🇷', ports: 'Le Havre & Marseille', volume: '380+ TEUs/Thn' }
    ]
  },
  location: {
    badge: 'KANTOR PUSAT & SENTRA PENGERINGAN',
    title: 'Peta Lokasi Kantor Pusat',
    subtitle: 'Kunjungi kantor pusat dan sentra pengeringan terstandarisasi kami di Demak, Jawa Tengah.',
    liveGps: 'Koordinat GPS Langsung:',
    openMaps: 'Buka di Google Maps',
    hqBadge: 'Kantor Pusat Global',
    postalCode: 'Kode Pos:',
    timeZone: 'Zona Waktu:',
    addressLabel: 'Alamat Lengkap Kantor:',
    hoursLabel: 'Jam Operasional Layanan:',
    phoneLabel: 'Telepon Kantor:',
    emailLabel: 'Email Kantor:',
    verifiedTag: 'Lokasi Terverifikasi KKP RI & Karantina Mutu Perikanan'
  },
  blog: {
    badge: 'WAWASAN PASAR & PANDUAN EKSPOR',
    title: 'Blog & Wawasan Ekspor Hasil Laut',
    subtitle: 'Panduan mendalam mengenai standar kualitas ekspor ikan asin, kepatuhan karantina BKIPM, teknologi pengeringan higienis, dan peluang pasar global.',
    latestArticle: 'ARTIKEL TERBARU',
    moreArticles: 'EKSPLORASI WAWASAN LAINNYA',
    selectedInsights: 'Koleksi Artikel & Panduan Terpilih',
    viewAllArticles: (count) => `Lihat Semua Artikel & Panduan Ekspor (${count} Artikel)`,
    discussionTitle: (count) => `Diskusi & Tanggapan Pembeli (${count})`,
    noComments: 'Belum ada tanggapan. Jadilah yang pertama berkomentar!',
    writeComment: 'Tulis Tanggapan:',
    namePlaceholder: 'Nama Lengkap / Instansi *',
    emailPlaceholder: 'Email Bisnis *',
    commentPlaceholder: 'Tulis pesan atau tanggapan Anda...',
    sendBtn: 'Kirim',
    sendingBtn: 'Mengirim...',
    commentSaved: '✓ Komentar berhasil tersimpan!'
  },
  contact: {
    badge: 'FORMULIR TERENKRIPSI END-TO-END TLS 1.3',
    title: 'Konsultasi & Permintaan Penawaran (RFQ)',
    subtitle: 'Dapatkan penawaran harga FOB/CIF komoditas ikan asin & hasil laut kering Nusantara dalam waktu kurang dari 2 jam kerja.',
    cardTitle: 'Pusat Layanan Klien & RFQ Ekspor',
    cardDesc: 'Tim ekspor kami siap membantu permintaan sampel, uji lab COA kadar air/garam, sertifikat karantina BKIPM, serta pengiriman FCL/LCL atau kargo udara.',
    hotlineLabel: 'Hotline Korporat 24/7:',
    emailLabel: 'Email Permintaan RFQ:',
    slaLabel: 'Respon Penawaran < 2 Jam Kerja',
    securityTitle: 'Jaminan Kerahasiaan & Enkripsi SSL',
    securityDesc: 'Seluruh data perusahaan, dokumen manifest, dan estimasi kargo dilindungi dengan sertifikat SSL Extended Validation 256-bit.',
    fullName: 'Nama Lengkap / PIC Pengadaan *',
    emailField: 'Email Perusahaan (Corporate Email) *',
    phoneField: 'Nomor Telepon / WhatsApp',
    companyField: 'Nama Perusahaan / Institusi',
    inquiryTypeLabel: 'Jenis Kebutuhan / Topik Permintaan *',
    inquiryOptions: [
      { value: 'Permintaan Penawaran (RFQ)', label: 'Permintaan Penawaran Harga (RFQ) - Laut / Udara' },
      { value: 'Kemitraan Strategis', label: 'Kemitraan Pasokan Jangka Panjang & Kontrak' },
      { value: 'Dukungan Logistik', label: 'Inspeksi Mutu, COA Lab & Bantuan Karantina' },
      { value: 'Konsultasi Ekspor-Impor', label: 'Konsultasi Regulasi Impor & Tarif Kepabeanan' },
      { value: 'Lainnya', label: 'Pertanyaan Perdagangan Umum' }
    ],
    originLabel: 'Negara Asal',
    destLabel: 'Negara Tujuan',
    weightLabel: 'Est. Berat (Kg / Ton)',
    messageLabel: 'Detail Pesan / Spesifikasi Kargo *',
    messagePlaceholder: 'Tuliskan detail komoditas, kadar air, kemasan yang dibutuhkan, dan incoterm...',
    antiSpam: 'Verifikasi Anti-Spam:',
    wrongAnswer: 'Jawaban salah',
    btnSubmit: 'Kirim Permintaan Penawaran',
    btnSubmitting: 'Mengirim Data Terenkripsi...',
    successTitle: 'Permintaan Penawaran Anda Berhasil Terkirim!',
    successDesc: 'Terima kasih atas kepercayaan Anda. Tiket penawaran resmi telah dibuat dengan kode referensi:',
    successContact: 'Account Manager kami akan menghubungi Anda melalui email/telepon dalam kurang dari 2 jam kerja.',
    btnAnother: 'Kirim Permintaan Penawaran Lainnya'
  },
  footer: {
    standardTitle: 'Standar Keamanan Pangan & Mutu Ekspor Internasional',
    standardSubtitle: 'HACCP Grade A • Sertifikasi Karantina BKIPM • 0% Formalin Terverifikasi',
    rfqBtn: 'Minta Penawaran (RFQ)',
    desc: 'PT Samdura Bara Persada adalah perusahaan eksportir hasil laut terkemuka Indonesia yang memasok teri nasi super, cumi kering, udang rebon, ikan asin jambal, dan gelembung ikan langsung dari sentra nelayan pesisir ke pasar grosir global.',
    deskLabel: 'Meja Ekspor:',
    emailLabel: 'Email Penawaran:',
    socialLabel: 'Media Sosial Resmi:',
    productsTitle: 'Katalog Komoditas Ekspor',
    operationsTitle: 'Operasional & Standar Ekspor',
    allProductsBtn: 'Lihat Semua Katalog Komoditas →',
    backToTop: 'Kembali ke Atas',
    rightsReserved: 'Hak Cipta Dilindungi. Eksportir Hasil Laut Indonesia.',
    tlsVerified: 'TLS 1.3 Terverifikasi',
    officialRfq: 'RFQ Resmi',
    adminPortal: 'Portal Admin',
    productLinks: [
      { label: 'Teri Nasi Super (Grade AAA)', path: '/products/dried-anchovy' },
      { label: 'Cumi Kering Sero Alami', path: '/products/dried-squid' },
      { label: 'Udang Rebon / Ebi Kering Super', path: '/products/dried-shrimp' },
      { label: 'Ikan Asin Jambal Roti', path: '/products/dried-fish' },
      { label: 'Gelembung Ikan (Fish Maw)', path: '/products/fish-maw' },
      { label: 'Teripang Pasir Super', path: '/products/sea-cucumber' }
    ],
    operationLinks: [
      { label: 'Alur & SOP Ekspor (9 Tahap)', path: '/export-process' },
      { label: 'Standar Mutu & Uji Laboratorium', path: '/quality' },
      { label: 'Fasilitas Sentra & Solar Dome', path: '/facility' },
      { label: 'Pasar Ekspor Global & Pelabuhan', path: '/markets' },
      { label: 'Artikel & Wawasan Ekspor', path: '/insights' },
      { label: 'Hubungi Kami (B2B Desk)', path: '/request-quote', isHighlight: true },
      { label: 'Permintaan Sampel Mutu', path: '/buyer-inquiry' }
    ]
  },
  productsPage: {
    badge: 'Komoditas Ekspor Bahari Indonesia',
    title: 'Produk Hasil Laut Kering Bersertifikasi',
    subtitle: 'Pasokan ekspor langsung teri nasi, cumi kering, udang ebi, ikan asin jambal, dan gelembung ikan Indonesia yang diproses dengan teknologi Solar Dome berstandar HACCP.',
    showingCount: (count) => `Menampilkan ${count} komoditas kualitas ekspor`,
    testedNote: 'Semua lot teruji 0% Formalin & memenuhi standar BKIPM',
    noMatchTitle: 'Tidak ada produk yang sesuai pencarian Anda',
    noMatchDesc: 'Coba ubah filter kategori atau kata kunci pencarian, atau hubungi tim ekspor kami.',
    searchPlaceholder: 'Cari komoditas, HS Code, asal...',
    gradeLabel: 'Grade',
    moqLabel: 'MOQ',
    moistureLabel: 'Kadar Air',
    originLabel: 'Asal',
    contactUsValue: 'Hubungi kami',
    oemBadge: 'Pesanan Grosir Internasional',
    oemTitle: 'Membutuhkan Kemasan Khusus atau Private Label (OEM)?',
    oemDesc: 'Kami menyediakan kemasan vacuum pouch (100g hingga 5kg) serta master carton 10–20kg dengan label nutrisi multibahasa sesuai standar US FDA, GCC, dan ASEAN.',
    inquireOem: 'Konsultasi Private Label',
    downloadSpecs: 'Unduh Spesifikasi Lengkap'
  },
  productDetail: {
    photoCount: (cur, total) => `Foto ${cur} dari ${total}`,
    specSheetTitle: 'Lembar Spesifikasi Mutu Ekspor',
    origin: 'Wilayah Asal',
    grade: 'Standar Grade',
    moisture: 'Kadar Air (Moisture)',
    packaging: 'Standar Kemasan',
    moq: 'Minimum Order (MOQ)',
    supplyCapacity: 'Kapasitas Pasokan',
    shelfLife: 'Masa Simpan',
    characteristics: 'Karakteristik Fisik',
    certifications: 'Sertifikat & Izin Laboratorium Tersedia',
    destinations: 'Destinasi Utama Ekspor Komoditas Ini',
    requestQuote: 'Minta Penawaran Harga (FOB / CIF / CFR)',
    requestSample: 'Minta Sampel Produk',
    directPrice: 'Harga langsung produsen eksportir',
    freightSupport: 'Dukungan pengiriman kontainer laut & kargo udara',
    tabSpecs: 'Spesifikasi Lengkap',
    tabPackaging: 'Kemasan & Logistik',
    tabCompliance: 'Mutu & Karantina',
    tabFaq: 'Tanya Jawab B2B',
    relatedTitle: 'Komoditas Ekspor Terkait Lainnya',
    relatedSubtitle: 'Pilihan hasil laut kering lainnya yang dapat digabungkan dalam satu pengiriman kontainer.',
    viewSpecs: 'Detail & Spek',
    commercialName: 'Nama Komersial',
    localName: 'Nama Lokal Indonesia',
    hsCodeLabel: 'Kode Harmonized System (HS Code)',
    additivesLabel: 'Bahan Kimia / Pengawet Tambahan',
    additivesValue: '100% Bebas Formalin, Boraks, dan Zat Pemutih',
    packagingTitle: 'Spesifikasi Kemasan & Pemuatan Kontainer',
    retailTitle: 'Opsi Kemasan Ritel / Foodservice',
    retailPoints: [
      'Vacuum pouch: 100g, 250g, 500g, dan 1.000g bahan nilon multi-lapis food-grade',
      'Kemasan bantal nitrogen-flushed untuk kesegaran dan kerenyahan optimal',
      'Layanan kemasan OEM Private Label tersedia sesuai desain pembeli',
      'Label informasi gizi multibahasa sesuai standar FDA / Uni Eropa / GCC'
    ],
    masterTitle: 'Kemasan Luar Master Carton Ekspor',
    masterPoints: [
      'Karton master ekspor 5-ply kokoh (bobot bersih 10 Kg atau 20 Kg)',
      'Dilengkapi silica gel penyerap lembap di setiap master carton',
      'Disusun dengan wrapping & strapping di atas palet kayu standar ISPM-15',
      'Dukungan shipping mark khusus, barcode, dan kode QR pelacakan'
    ],
    incotermsPrefix: 'Incoterms Didukung:',
    incotermsValue: 'FOB Tanjung Priok (Jakarta), CIF, CFR, atau Kargo Udara EXW',
    complianceTitle: 'Karantina, Higienitas & Verifikasi Laboratorium',
    complianceDesc: 'Setiap lot produksi melalui inspeksi berlapis mulai dari pendaratan ikan segar di pelabuhan, pengeringan Solar Dome, penyortiran optik manual, hingga uji laboratorium terakreditasi KAN.',
    complianceCards: [
      { title: 'Karantina BKIPM', desc: 'Health Certificate resmi diterbitkan untuk setiap kontainer ekspor.' },
      { title: 'HACCP Grade A', desc: 'Jalur pemrosesan tersertifikasi standar pengendalian mutu pangan internasional.' },
      { title: 'Uji Lab 0% Formalin', desc: 'Hasil uji kimia negatif dengan laporan COA terperinci.' }
    ],
    faqTitle: 'Pertanyaan Umum Importir B2B',
    faqs: (productName) => [
      {
        q: `Berapa waktu persiapan produksi dan pengiriman untuk ${productName}?`,
        a: 'Persiapan standar ekspor membutuhkan 7 hingga 14 hari kerja sejak konfirmasi Purchase Order & L/C untuk kontainer 20ft FCL. Pengiriman kargo udara prioritas dapat dikirim dalam 4 hingga 6 hari kerja.'
      },
      {
        q: 'Apakah kemasan dapat disesuaikan dengan merek kami sendiri (Private Label / OEM)?',
        a: 'Ya. Kami menyediakan layanan OEM penuh mulai dari vacuum pouch ritel 100g, 250g, 500g, 1kg dengan label nutrisi multibahasa hingga master carton ekspor 10kg/20kg.'
      },
      {
        q: 'Dokumen ekspor apa saja yang disertakan dalam setiap pengiriman?',
        a: 'Setiap pengiriman dilengkapi Health Certificate resmi BKIPM KKP, Certificate of Origin (COO Form E / AK / D), Commercial Invoice, Packing List, Bill of Lading, dan Certificate of Analysis (COA) bebas formalin.'
      },
      {
        q: 'Metode pembayaran ekspor apa yang didukung?',
        a: 'Kami menerima Irrevocable Letter of Credit (L/C at sight) maupun Telegraphic Transfer (T/T: uang muka 30% dan pelunasan 70% terhadap salinan dokumen pengapalan & Bill of Lading).'
      }
    ]
  },
  insightsPage: {
    breadcrumb: 'Wawasan & Intelijen Pasar',
    badge: 'Pengetahuan Perdagangan Hasil Laut',
    title: 'Wawasan Ekspor & Panduan Pembeli',
    subtitle: 'Panduan teknis, pembaruan regulasi impor, rincian grading ukuran, dan analisis teknologi Solar Dome untuk profesional pengadaan hasil laut internasional.',
    searchPlaceholder: 'Cari artikel, panduan...',
    noArticlesTitle: 'Artikel tidak ditemukan',
    noArticlesDesc: 'Coba atur ulang filter kategori atau kata kunci pencarian Anda.'
  },
  articleDetail: {
    breadcrumb: 'Wawasan',
    backToAll: 'Kembali ke semua artikel',
    tagsLabel: 'Tag:',
    bannerTitle: 'Ingin Mengimpor Hasil Laut Kering Indonesia?',
    bannerDesc: 'Dapatkan pasokan ekspor langsung bersertifikat dari PT Samdura Bara Persada.',
    commentsTitle: (count) => `Komentar (${count})`,
    commentSuccess: 'Terima kasih! Komentar Anda telah tersimpan.',
    namePlaceholder: 'Nama Anda *',
    emailPlaceholder: 'Email Anda (Opsional)',
    commentPlaceholder: 'Tulis komentar atau pertanyaan Anda...',
    postComment: 'Kirim Komentar',
    posting: 'Mengirim...'
  },
  quotePage: {
    breadcrumbSample: 'Permintaan Sampel',
    breadcrumbRfq: 'Permintaan Penawaran (RFQ)',
    badge: 'Meja Komersial Ekspor Langsung',
    titleSample: 'Permintaan Sampel Uji Mutu Ekspor',
    titleRfq: 'Minta Penawaran Harga Ekspor Resmi B2B (RFQ)',
    subtitle: 'Kirimkan spesifikasi komoditas, estimasi volume, dan pelabuhan tujuan. Tim logistik ekspor kami akan menyiapkan Proforma Invoice (PI) resmi dalam 24 jam kerja.',
    formTitle: 'Formulir Permintaan Komersial',
    mandatoryNote: 'Kolom bertanda bintang (*) wajib diisi.',
    quoteBtn: 'Penawaran Harga (RFQ)',
    sampleBtn: 'Minta Sampel',
    requiredError: 'Harap lengkapi seluruh kolom wajib (*).',
    sec1Title: '1. Informasi Kontak & Perusahaan',
    fullName: 'Nama Lengkap *',
    companyName: 'Nama Perusahaan / Importir *',
    businessEmail: 'Email Bisnis *',
    phoneWhatsapp: 'Nomor WhatsApp / Telepon *',
    destCountry: 'Negara Tujuan *',
    sec2Title: '2. Kebutuhan Produk & Logistik',
    selectCommodity: 'Pilih Komoditas *',
    consolidatedOption: 'Kontainer Campuran Terkonsolidasi (Teri + Cumi + Udang)',
    customOption: 'Pencarian Komoditas Kustom / Lainnya',
    estVolume: 'Estimasi Volume Dibutuhkan *',
    pkgPref: 'Preferensi Kemasan',
    pkgOptions: [
      'Master Carton Ekspor 10 Kg (Curah)',
      'Master Carton Ekspor 20 Kg (Curah)',
      'Vacuum Pouch Ritel 250g / 500g',
      'Kemasan OEM Private Label (Merek Khusus)',
      'Kemasan Kargo Udara Prioritas Tahan Lembap'
    ],
    targetPort: 'Pelabuhan Tujuan (Discharge Port)',
    targetSchedule: 'Target Jadwal Pengiriman',
    additionalSpecs: 'Spesifikasi Tambahan / Catatan Mutu',
    specsPlaceholder: 'Jelaskan target kadar air, toleransi grading ukuran, ketentuan L/C, atau syarat karantina khusus...',
    tlsNote: 'Terenkripsi TLS 256-bit & dijaga kerahasiaannya.',
    submitBtn: 'Kirim Permintaan Penawaran',
    submittingBtn: 'Mengirim Permintaan...',
    deskBadge: 'Meja Ekspor Langsung',
    deskTitle: 'Butuh Bantuan Komersial Segera?',
    deskDesc: 'Tim perdagangan multibahasa kami membantu importir di berbagai zona waktu. Hubungi langsung via WhatsApp resmi.',
    waBtn: 'WhatsApp Export Desk (+62 889-8558-2838)',
    deskHoursLabel: 'Jam Layanan:',
    deskHoursVal: 'Sen - Sab (08:00 - 18:00 WIB / UTC+7)',
    corpEmailLabel: 'Email Resmi:',
    respTimeLabel: 'Waktu Respon:',
    respTimeVal: '< 24 Jam Kerja',
    legalBadge: 'Badan Hukum Terverifikasi',
    successTitle: 'Permintaan Penawaran Berhasil Dikirim',
    successSummary: 'Ringkasan Pengajuan',
    waDeskBtn: 'Chat Langsung WhatsApp Trade Desk',
    anotherBtn: 'Ajukan Permintaan Lainnya'
  },
  aboutPage: {
    breadcrumb: 'Profil & Kapabilitas Perusahaan',
    title: 'Profil Perusahaan & Standar Ekspor Bahari',
    subtitle: 'Dioperasikan oleh PT Samdura Bara Persada dengan merek dagang Dried Seafood Global, menghubungkan hasil laut tangkapan nelayan pesisir Indonesia dengan importir dan industri pangan global.',
    tabs: {
      profile: 'Profil Perusahaan',
      services: 'Layanan & Kapabilitas',
      leadership: 'Tim Eksekutif',
      certifications: 'Akreditasi & Kepatuhan'
    },
    ctaTitle: 'Bermitra dengan Eksportir Bahari Indonesia Resmi',
    ctaDesc: 'Dapatkan penawaran harga FOB/CIF, dokumen sertifikat analisis (COA), serta pengiriman sampel uji laboratorium untuk kebutuhan bisnis Anda.',
    ctaQuote: 'Minta Penawaran Resmi (RFQ)',
    ctaCatalog: 'Lihat Katalog Produk'
  },
  exportPage: {
    breadcrumb: 'Alur Ekspor',
    badge: 'Alur Kerja Perdagangan & Logistik Internasional',
    title: 'Proses Ekspor B2B Terintegrasi',
    subtitle: 'Dari pendaratan ikan segar di pelabuhan hingga kepabeanan dan keberangkatan kapal, simak 9 tahap alur ekspor terstandarisasi untuk importir dan distributor internasional.',
    journeyTitle: '9 Tahap Perjalanan Ekspor',
    journeySubtitle: 'Dirancang untuk transparansi operasional, jaminan mutu ketat, dan ketepatan pengiriman pelabuhan.',
    timelineLabel: 'Estimasi Waktu:',
    ctaTitle: 'Siap Memulai Pengiriman Uji Coba atau Meminta Penawaran?',
    ctaDesc: 'Tim ekspor multibahasa kami memberikan penawaran resmi dalam 24 jam kerja.',
    ctaQuote: 'Minta Penawaran Resmi (RFQ)',
    ctaSample: 'Pesan Sampel Uji Mutu'
  },
  qualityPage: {
    breadcrumb: 'Kualitas & Standar',
    badge: 'Standar Keamanan Pangan Internasional',
    title: 'Kualitas & Higienitas Hasil Laut Tanpa Kompromi',
    subtitle: 'Pelajari bagaimana PT Samdura Bara Persada memadukan keahlian pengeringan tradisional Indonesia dengan teknologi Solar Dome modern dan pengujian laboratorium bebas bahan kimia.',
    verifiedTitle: 'Pengujian & Sertifikasi Terverifikasi',
    verifiedSubtitle: 'Setiap pengiriman didukung dokumentasi laboratorium yang memenuhi persyaratan impor AS, Uni Eropa, Jepang, GCC, dan Asia Timur.',
    ctaTitle: 'Ingin memeriksa laporan uji laboratorium atau memesan sampel?',
    ctaDesc: 'Hubungi tim penjaminan mutu kami untuk mendapatkan sertifikat spesifikasi lengkap.',
    ctaSample: 'Pesan Sampel Uji Mutu',
    ctaQuote: 'Minta Penawaran'
  },
  facilityPage: {
    breadcrumb: 'Fasilitas Pengolahan',
    badge: 'Operasional Muara Baru & Marunda',
    title: 'Fasilitas Pengolahan Higienis',
    subtitle: 'Lihat langsung fasilitas produksi terpadu kami yang dibangun melampaui standar HACCP Grade A untuk kontrak ekspor internasional bervolume besar.',
    loading: 'Memuat dokumentasi fasilitas dari Supabase...',
    emptyTitle: 'Belum ada dokumentasi fasilitas terpublikasi',
    emptyDesc: 'Tambahkan atau publikasikan foto dokumentasi melalui Panel Admin.',
    monitoredBadge: 'Terpantau HACCP',
    areaPrefix: 'Area #',
    ctaTitle: 'Berencana Melakukan Audit Pabrik atau Kunjungan Lokasi?',
    ctaDesc: 'Kami menyambut pembeli internasional, atase perdagangan, dan lembaga inspeksi pihak ketiga (SGS, Bureau Veritas, Intertek).',
    ctaBtn: 'Jadwalkan Audit Fasilitas / Tanya Jawab'
  },
  marketsPage: {
    breadcrumb: 'Pasar Global',
    badge: 'Jangkauan Pengiriman & Ekspor Dunia',
    title: 'Pasar Ekspor & Pelabuhan Internasional',
    subtitle: 'Memasok importir hasil laut, grosir, distributor ritel, dan pengolah pangan di Asia, Timur Tengah, Amerika Utara, dan Eropa.',
    corridorPrefix: 'Koridor Dagang #',
    portsLabel: 'Pelabuhan Tujuan Reguler',
    topCommoditiesLabel: 'Komoditas Utama',
    compliantLabel: 'Sesuai Kepabeanan',
    inquireFreight: 'Tanyakan Tarif Pengiriman →',
    hubsTitle: 'Pelabuhan Keberangkatan Utama Indonesia',
    hubsSubtitle: 'Keberangkatan kontainer langsung dari terminal laut utama Indonesia.',
    ctaTitle: 'Ingin Mengimpor Hasil Laut Kering Indonesia ke Negara Anda?',
    ctaDesc: 'Kirimkan pelabuhan tujuan Anda untuk mendapatkan penawaran tarif angkutan laut CIF terperinci.',
    ctaBtn: 'Dapatkan Penawaran Port-to-Port'
  },
  partnersPage: {
    headerTitle: 'Mitra Strategis',
    badge: 'Jaringan Kolaborasi',
    title: 'Mitra yang Bertumbuh Bersama',
    desc: 'Dried Seafood Global membangun jaringan kolaborasi komprehensif untuk menghadirkan hasil laut kering Indonesia dengan keandalan pasokan dan kepatuhan karantina tinggi.',
    backBtn: 'Kembali ke Beranda',
    connectTitle: 'Ingin Menjadi Mitra Strategis Kami?',
    connectDesc: 'Kami terbuka untuk kolaborasi pasokan, logistik dingin, dan distribusi ekspor hasil laut Indonesia.',
    connectBtn: 'Hubungi Tim Kemitraan'
  },
  notFound: {
    statusBadge: 'HTTP 404 • Rute Navigasi Terputus',
    heading: 'Koordinat Halaman Tidak Ditemukan',
    description: 'Tautan dokumen, katalog spesifik, atau halaman yang Anda tuju telah dipindahkan ke direktori baru atau alamat URL kurang tepat.',
    searchPlaceholder: 'Cari komoditas, kalkulator, atau sertifikat...',
    resetBtn: 'Reset',
    backHome: 'Kembali ke Beranda Utama',
    exploreCommodities: 'Jelajahi Katalog Komoditas',
    contactDesk: 'Hubungi Trade Desk',
    recommendedTitle: 'Rekomendasi Rute Navigasi Global',
    availableSuffix: 'direktori tersedia',
    visitPage: 'Buka Halaman',
    assistTitle: 'Membutuhkan Bantuan Langsung?',
    assistDesc: (hotline, email) => `Hubungi hotline ekspor 24/7 kami di ${hotline} atau email ${email}`,
    destinations: [
      { title: 'Katalog Komoditas Global', desc: 'Teri Nasi Medan, Jambal Roti, Cumi Kering & Fish Maw Grade AAA.', badge: 'Grade AAA' },
      { title: 'Mitra Pengiriman Global', desc: 'Opsi pengiriman kontainer laut dan kargo udara prioritas ke seluruh dunia.', badge: 'Global Freight' },
      { title: 'Sertifikasi Karantina & Mutu', desc: 'Sertifikat Karantina BKIPM, HACCP Grade A, dan Health Certificate.', badge: 'HACCP Grade A' },
      { title: 'Permintaan Penawaran (RFQ)', desc: 'Kirim spesifikasi pesanan B2B langsung ke tim trade desk kami.', badge: 'Respon 24 Jam' }
    ]
  },
  modals: {
    sslTitle: 'Sertifikat Keamanan SSL / TLS 1.3',
    sslSubtitle: 'Validasi Identitas Perusahaan Extended Validation (EV)',
    issuer: 'Penerbit Resmi (Issuer):',
    encryption: 'Tingkat Enkripsi:',
    cipher: 'Protokol Cipher:',
    validUntil: 'Masa Berlaku Sertifikat:',
    org: 'Subject / Organisasi:',
    protectionsTitle: 'Proteksi Data Klien yang Dijamin:',
    protections: [
      'Enkripsi Formulir RFQ & Dokumen Ekspor-Impor',
      'Perlindungan Anti-Man-In-The-Middle (HSTS)',
      'Kepatuhan Penuh UU PDP No. 27 Tahun 2022',
      'Audit Berkala Standar Keamanan ISO 27001'
    ],
    sslClose: 'Tutup & Verifikasi Aman',
    catalogTitle: 'E-Katalog Produk Ekspor Resmi DSG (PDF)',
    catalogBadge: 'EDISI TERBARU • 16 HALAMAN',
    catalogUpdated: 'Daftar Komoditas & Konten Katalog Terbaru (16 Halaman):',
    catalogDownloadedTitle: 'File PDF E-Katalog Resmi (16 Halaman) Berhasil Diunduh!',
    catalogDownloadedDesc: 'File PDF 16 halaman memuat spesifikasi lengkap kadar air, kadar garam, portofolio ekspor kontainer, dan dokumen karantina.',
    openBrowser: 'Buka / Baca Langsung di Browser',
    downloadHeading: 'Unduh E-Katalog Produk Resmi DSG (PDF)',
    downloadFormat: 'Format: PDF Resmi 16 Halaman • Ukuran: ~3.1 MB • Resolusi Tinggi',
    previewPdf: 'Lihat PDF',
    preparingPdf: 'Menyiapkan PDF...',
    downloadCatalog: 'Download E-Katalog',
    verifiedNotice: 'Dokumen resmi terverifikasi: NIB 1408230135849 • P-IRT 5023315010556-31 • Health Certificate, CO, COA & HACCP',
    waStatus: 'Online & Siap Melayani RFQ',
    waOfficial: 'WhatsApp Perdagangan B2B Resmi (+62 889-8558-2838)',
    waChatBtn: 'Chat via WhatsApp',
    waEmailBtn: 'Email Trade Desk'
  },
  seo: {
    homeTitle: 'Dried Seafood Global - Eksportir Resmi Ikan Asin & Hasil Laut Kering Indonesia',
    homeDesc: 'Eksportir langsung ikan asin jambal roti, teri nasi super, cumi kering sero, dan gelembung ikan khas Indonesia bersertifikasi HACCP dan Karantina BKIPM.',
    productsTitle: 'Katalog Produk Hasil Laut Kering Ekspor | Dried Seafood Global',
    productsDesc: 'Jelajahi komoditas teri nasi super, cumi kering, udang ebi, jambal roti, gelembung ikan, dan teripang kualitas ekspor dari Indonesia.',
    exportTitle: 'Proses Ekspor B2B 9 Tahap & Kepatuhan | Dried Seafood Global',
    qualityTitle: 'Standar Mutu HACCP & Teknologi Solar Dome | Dried Seafood Global',
    facilityTitle: 'Fasilitas Pengolahan & Gudang Muara Baru | Dried Seafood Global',
    aboutTitle: 'Profil Perusahaan | PT Samdura Bara Persada - Dried Seafood Global',
    marketsTitle: 'Pasar Ekspor Global & Pelabuhan Pengiriman | Dried Seafood Global',
    insightsTitle: 'Artikel & Wawasan Pasar Ekspor Hasil Laut | Dried Seafood Global',
    quoteTitle: 'Minta Penawaran Harga Ekspor Resmi (RFQ) | Dried Seafood Global',
    sampleTitle: 'Permintaan Sampel Mutu & Konsultasi Pembeli | Dried Seafood Global',
    partnersTitle: 'Mitra Strategis | Dried Seafood Global',
    notFoundTitle: '404 - Halaman Tidak Ditemukan | Dried Seafood Global'
  }
};

// Remaining 9 language dictionaries (zh, ja, ko, ar, es, fr, de, vi, ru)
// Deep-merged onto EN_COPY so every property is guaranteed non-undefined.
const LOCALE_OVERRIDES: Partial<Record<SupportedLanguage, DeepPartial<UiCopy>>> = {
  id: ID_COPY,
  zh: {
    common: {
      home: '首页',
      products: '产品中心',
      about: '关于我们',
      articles: '行业资讯',
      contactUs: '联系我们',
      requestQuote: '获取报价',
      requestSample: '申请样品',
      viewDetails: '查看详情',
      viewAllCatalog: '查看全部目录',
      viewAllProducts: '查看所有产品',
      eCatalog: '电子目录',
      backToHome: '返回首页',
      backToCatalog: '返回产品目录',
      loadingSupabase: '正在从数据库加载数据...',
      close: '关闭',
      resetFilters: '重置筛选',
      whatsapp: 'WhatsApp',
      readBtn: '阅读',
      readArticle: '阅读全文',
      visitPage: '访问页面',
      share: '分享',
      linkCopied: '链接已复制！',
      hotlineLabel: '热线',
      allProducts: '全部产品',
      allTopics: '全部主题'
    },
    navbar: {
      verifiedBuyers: '认证买家在线',
      selectLanguage: '选择语言 / Language',
      exportCommodities: '出口海产商品',
      qualityBadge: 'HACCP A级',
      productsCatalog: '出口产品目录',
      aboutCompany: '关于公司',
      productSubmenu: [
        { label: '全部出口海产目录', path: '/products', desc: '完整B2B规格参数与出口目录' },
        { label: '特级白饭鱼干 (Teri Nasi)', path: '/products/dried-anchovy', desc: 'AAA级天然日晒，0%甲醛无漂白' },
        { label: '天然日晒鱿鱼干 (Cumi Sero)', path: '/products/dried-squid', desc: '整只生晒鱿鱼干，水分<14%' },
        { label: '特级海捕红虾干 / 虾米', path: '/products/dried-shrimp', desc: '去头干净，天然海红甜鲜' },
        { label: '传统海盐咸鱼块 (Jambal Roti)', path: '/products/dried-fish', desc: '厚肉鱼柳，传统天然海盐腌制' },
        { label: '印尼特级鱼胶花胶 (Fish Maw)', path: '/products/fish-maw', desc: '高胶原厚壁鱼鳔，独立真空包装' },
        { label: '野生沙参 / 海参干 (Teripang)', path: '/products/sea-cucumber', desc: '高泡发率野生天然晒干海参' }
      ]
    },
    hero: {
      welcomeTo: '欢迎来到',
      stats: [
        { value: '1,000+ 吨', label: '月度稳定出口供应' },
        { value: 'SFDA 认证', label: '食品安全国际合规' },
        { value: '25+ 海产类目', label: '丰富海产干货品类' },
        { value: '始于 2015', label: '资深出口贸易信誉' }
      ]
    },
    aboutIntro: {
      badge: '企业简介',
      title: 'Dried Seafood Global — 由 PT Samdura Bara Persada 官方运营',
      desc: '立足印度尼西亚的专业海产干货B2B出口平台，为全球进口商、批发商及食品加工企业提供标准化分级、精准水分控制与印尼官方检疫清关直供服务。',
      legalEntity: '官方运营主体：PT Samdura Bara Persada',
      learnMore: '查看完整企业资质与介绍',
      marqueeBadge: '全球认证与海运物流生态',
      marqueeTitle: '官方认证合规、核心港口与国际标准',
      viewFullProfile: '查看完整企业简介',
      marqueeFooterNote: '每批次出口货柜均随附官方检疫证书与第三方COA实验室检测报告。',
      marqueeFooterCta: '了解管理团队与企业服务 →'
    },
    commodities: {
      topProduct: '明星产品',
      viewAllProducts: '浏览全部出口商品',
      showingCount: (c, t) => `当前显示 ${c} 项，共 ${t} 项核心出口海产`,
      showingSubtitle: '浏览完整商品列表，获取技术规格、水分控制标准及出口合规单证。',
      noResults: '未找到符合筛选条件的产品。',
      originLabel: '产地：',
      gradeLabel: '等级：',
      moqLabel: '起订量：',
      supplyLabel: '月供货量：',
      certLabel: '质量认证：'
    },
    workflow: {
      badge: 'SOP 标准化出口作业流程',
      title: '严苛遵照国际标准的端到端出口流程',
      subtitle: '确保食品安全、印尼BKIPM水产检疫出证、准时订舱装柜，以及从起运港到海外仓库的全程品质把控。',
      stepLabel: '阶段',
      docLabel: '法定报关与合规单证：',
      qcLabel: '品控执行标准与SOP操作：',
      prevBtn: '← 上一阶段',
      nextBtn: '下一阶段'
    },
    shipping: {
      badge: '全球物流与快递合作伙伴',
      title: '国际空运与海运物流体系',
      subtitle: '依托认证国际承运商网络，将温湿度可控的海产干货安全快速发往全球140多个国家和地区。',
      transitTime: '运输时效',
      globalReach: '覆盖区域',
      keyServiceLabel: '核心服务与安全保障：',
      doorToDoor: '门到门 / 港口清关配送',
      inquireCourier: '咨询此运输渠道',
      oceanTitle: '远洋集装箱海运 (FCL 整柜 / LCL 拼箱)',
      oceanDesc: '每周固定由雅加达丹戎不碌港 (IDTPP) 与三宝垄港 (IDSRG) 发运20尺/40尺货柜。',
      oceanCta: '海运整柜询价',
      dhlService: '全球优先空运特快专递',
      dhlTransit: '2 – 4 个工作日',
      dhlReach: '220+ 国家和地区',
      dhlTagline: '极速全球航空直达，全程温湿度监控保障',
      fedexService: '国际优先航空货运',
      fedexTransit: '2 – 5 个工作日',
      fedexReach: '140+ 全球核心目的地',
      fedexTagline: '高价值花胶与精品海产专属IoT物联网追踪方案'
    },
    gallery: {
      badge: '实地拍摄与真实品控记录',
      title: '加工厂区与出口装柜实景',
      subtitle: '真实展示卫生太阳能穹顶烘干房、分级选拣车间、除湿恒温仓库及出口集装箱装运现场。',
      emptyCategory: '该分类下暂无公开设施照片。',
      viewAllBtn: (count) => `查看全部加工设施与出口实景 (${count} 张)`,
      locationLabel: '地点：',
      dateLabel: '日期：'
    },
    testimonials: {
      verifiedBuyer: '认证国际买家',
      commodityPurchased: '采购产品：',
      annualVolume: '年度合同量：',
      autoAdvance: '每5秒自动切换',
      bannerTitle: '成为我们的官方授权进口商或分销伙伴',
      bannerDesc: '直接与出口部门对接产品规格、寄样检测与信用证 (L/C) 结算方案。',
      bannerCta: '联系出口贸易部'
    },
    location: {
      badge: '公司总部与干燥加工中心',
      title: '总部位置地图',
      subtitle: '欢迎莅临参观位于印尼中爪哇淡目 (Demak) 的总部与标准化干燥加工中心。',
      liveGps: '实时 GPS 坐标：',
      openMaps: '在 Google 地图中打开',
      hqBadge: '全球运营总部',
      postalCode: '邮编：',
      timeZone: '时区：',
      addressLabel: '详细办公地址：',
      hoursLabel: '营业时间：',
      phoneLabel: '联系电话：',
      emailLabel: '企业邮箱：',
      verifiedTag: '印尼海洋渔业部 KKP 认证加工与检疫基地'
    },
    blog: {
      badge: '市场情报与贸易指南',
      title: '出口洞察与海产行业资讯',
      subtitle: '深入解析印尼干海产分级标准、BKIPM检疫合规流程、太阳能穹顶烘干技术及全球批发市场机遇。',
      latestArticle: '最新精选文章',
      moreArticles: '更多行业深度指南',
      selectedInsights: '精选贸易洞察报告',
      viewAllArticles: (count) => `查看全部资讯与采购指南 (${count} 篇)`,
      discussionTitle: (count) => `买家评论与交流 (${count})`,
      noComments: '暂无评论，欢迎率先发表您的见解！',
      writeComment: '发表评论：',
      namePlaceholder: '姓名 / 公司名称 *',
      emailPlaceholder: '商务邮箱 *',
      commentPlaceholder: '请输入您的留言或技术咨询...',
      sendBtn: '提交',
      sendingBtn: '发送中...',
      commentSaved: '✓ 评论已成功保存！'
    },
    footer: {
      standardTitle: '国际食品安全与出口质量认证',
      standardSubtitle: 'HACCP A级体系 • BKIPM官方检疫认证 • 0%甲醛检测合格',
      rfqBtn: '获取正式报价 (RFQ)',
      desc: 'PT Samdura Bara Persada 是印度尼西亚领先的海产出口企业，直供特级白饭鱼干、日晒鱿鱼干、红虾米、咸马友鱼及深海花胶，服务全球批发商与食品供应链。',
      deskLabel: '出口专线：',
      emailLabel: '询盘邮箱：',
      socialLabel: '官方社交媒体：',
      productsTitle: '出口海产目录',
      operationsTitle: '出口流程与服务',
      allProductsBtn: '查看全部出口产品目录 →',
      backToTop: '返回顶部',
      rightsReserved: '版权所有。印度尼西亚官方海产出口商。',
      tlsVerified: 'TLS 1.3 安全认证',
      officialRfq: '正式询盘 RFQ',
      adminPortal: '管理后台',
      productLinks: [
        { label: '特级白饭鱼干 (Teri Nasi)', path: '/products/dried-anchovy' },
        { label: '天然日晒鱿鱼干 (Cumi Sero)', path: '/products/dried-squid' },
        { label: '特级海捕虾米 (Ebi Super)', path: '/products/dried-shrimp' },
        { label: '海盐咸鱼块 (Jambal Roti)', path: '/products/dried-fish' },
        { label: '特级鱼胶花胶 (Fish Maw)', path: '/products/fish-maw' },
        { label: '野生沙参干 (Teripang)', path: '/products/sea-cucumber' }
      ],
      operationLinks: [
        { label: '9步标准化出口流程', path: '/export-process' },
        { label: '质量标准与实验室检测', path: '/quality' },
        { label: 'Muara Baru 厂区与设施', path: '/facility' },
        { label: '全球出口市场与港口', path: '/markets' },
        { label: '行业洞察与买家指南', path: '/insights' },
        { label: '联系商务部 (B2B)', path: '/request-quote', isHighlight: true },
        { label: '申请质量检测样品', path: '/buyer-inquiry' }
      ]
    },
    productsPage: {
      badge: '印度尼西亚海产出口商品',
      title: '认证水产干货与咸鱼目录',
      subtitle: '直供印尼特级白饭鱼干、鱿鱼干、虾干、咸马友鱼及天然花胶，全部采用太阳能穹顶技术与 HACCP 严格品控。',
      showingCount: (c) => `当前共 ${c} 款出口级海产商品`,
      testedNote: '所有批次均通过 0% 甲醛检测与 BKIPM 检疫合规',
      noMatchTitle: '未找到匹配的产品',
      noMatchDesc: '请调整分类或搜索关键词，或直接联系我们定制货源需求。',
      searchPlaceholder: '搜索品名、HS编码、产地...',
      gradeLabel: '等级',
      moqLabel: '起订量',
      moistureLabel: '水分含量',
      originLabel: '产地',
      contactUsValue: '欢迎垂询',
      oemBadge: '全球批发与定制代工',
      oemTitle: '需要定制零售包装或 OEM 自有品牌贴牌？',
      oemDesc: '我们提供100克至5公斤多规格真空包装及10–20公斤出口外箱，支持多语言营养标签，符合美国FDA、海湾国家及东盟法规。',
      inquireOem: '咨询 OEM 贴牌定制',
      downloadSpecs: '下载完整规格表'
    },
    productDetail: {
      photoCount: (c, t) => `第 ${c} 张 / 共 ${t} 张`,
      specSheetTitle: '出口质量技术规格参数表',
      origin: '原产海域',
      grade: '品质等级标准',
      moisture: '水分含量标准',
      packaging: '标准出口包装',
      moq: '最小起订量 (MOQ)',
      supplyCapacity: '月度供货能力',
      shelfLife: '建议保质期',
      characteristics: '感官与物理特性',
      certifications: '可提供的官方检疫与质检证书',
      destinations: '本商品主要出口市场',
      requestQuote: '立即询价 (FOB / CIF / CFR)',
      requestSample: '申请寄样检测',
      directPrice: '源头加工厂直供报价',
      freightSupport: '支持全球海运整柜拼箱与空运直达',
      tabSpecs: '详细规格参数',
      tabPackaging: '包装与物流方案',
      tabCompliance: '质检与检疫合规',
      tabFaq: '买家常见问题',
      relatedTitle: '其他相关出口海产',
      relatedSubtitle: '支持多品类海产干货同柜拼装出口，优化采购成本。',
      viewSpecs: '查看参数',
      commercialName: '标准商品名',
      localName: '印尼本地名称',
      hsCodeLabel: '国际海关 HS 编码',
      additivesLabel: '化学添加剂检测',
      additivesValue: '100% 不含甲醛、硼砂及任何人工漂白剂',
      packagingTitle: '包装规格与集装箱装运标准',
      faqTitle: 'B2B 进口商常见问题解答'
    },
    insightsPage: {
      breadcrumb: '行业洞察与市场情报',
      badge: '水产国际贸易知识库',
      title: '出口洞察与专业采购指南',
      subtitle: '涵盖出口技术指南、主要进口国法规更新、规格分级标准及太阳能穹顶卫生干燥工艺分析。',
      searchPlaceholder: '搜索文章或关键词...',
      noArticlesTitle: '暂无相关文章',
      noArticlesDesc: '请尝试重置筛选或更换关键词。'
    },
    articleDetail: {
      breadcrumb: '行业资讯',
      backToAll: '返回文章列表',
      tagsLabel: '标签：',
      bannerTitle: '正在采购印尼优质海产干货？',
      bannerDesc: '联系 PT Samdura Bara Persada 获取权威检疫认证与直供报价。',
      commentsTitle: (c) => `读者评论 (${c})`,
      commentSuccess: '感谢参与！您的评论已成功提交。',
      namePlaceholder: '您的姓名 *',
      emailPlaceholder: '商务邮箱 (选填)',
      commentPlaceholder: '请输入您的评论或咨询问题...',
      postComment: '发表评论',
      posting: '提交中...'
    },
    quotePage: {
      breadcrumbSample: '申请样品',
      breadcrumbRfq: '正式询盘 RFQ',
      badge: '国际出口商务直通车',
      titleSample: '申请出口质检样品',
      titleRfq: '提交 B2B 正式出口报价请求 (RFQ)',
      subtitle: '请填写所需海产品类、采购数量及目的港，我们的出口团队将在24工作小时内提供正式形式发票 (PI) 与船期方案。',
      formTitle: '商务询盘申请表',
      mandatoryNote: '带星号 (*) 为必填项目。',
      quoteBtn: '索取正式报价 (RFQ)',
      sampleBtn: '申请品质样品',
      requiredError: '请完整填写所有必填项 (*)。',
      sec1Title: '1. 联系人与企业信息',
      fullName: '您的姓名 *',
      companyName: '公司 / 进口商名称 *',
      businessEmail: '企业电子邮箱 *',
      phoneWhatsapp: '联系电话 / WhatsApp *',
      destCountry: '目的国 / 地区 *',
      sec2Title: '2. 商品规格与物流需求',
      selectCommodity: '选择海产商品 *',
      consolidatedOption: '多品类混合拼柜 (银鱼干 + 鱿鱼干 + 虾干)',
      customOption: '定制化采购需求 / 其他海产品种',
      estVolume: '预计采购数量 *',
      pkgPref: '包装方式偏好',
      targetPort: '目标卸货港',
      targetSchedule: '预计装运时间',
      additionalSpecs: '补充规格要求或质量备注',
      tlsNote: '256位 TLS 加密传输，严格保护商业机密。',
      submitBtn: '提交正式询盘请求',
      submittingBtn: '正在传输请求...',
      deskBadge: '出口专员直联',
      deskTitle: '需要即时商务沟通？',
      deskDesc: '我们的多语种外贸团队跨时区支持全球买家，欢迎通过官方 WhatsApp 直接沟通。',
      waBtn: 'WhatsApp 出口专线 (+62 889-8558-2838)',
      deskHoursLabel: '服务时间：',
      corpEmailLabel: '企业邮箱：',
      respTimeLabel: '响应速度：',
      respTimeVal: '< 24 工作小时',
      legalBadge: '印尼官方认证出口主体',
      successTitle: '询盘申请已成功提交！',
      successSummary: '提交内容摘要',
      waDeskBtn: '立即通过 WhatsApp 沟通',
      anotherBtn: '提交新的询盘请求'
    },
    aboutPage: {
      breadcrumb: '企业简介与核心能力',
      title: '企业概况与国际海产出口标准',
      tabs: { profile: '公司简介', services: '出口服务能力', leadership: '核心管理层', certifications: '合规认证资质' },
      ctaTitle: '携手印尼官方认证海产出口商',
      ctaDesc: '立即获取 FOB/CIF 贸易报价、COA检测报告及实验室评测样品。',
      ctaQuote: '提交企业询盘 (RFQ)',
      ctaCatalog: '浏览出口产品目录'
    },
    exportPage: {
      breadcrumb: '出口流程',
      badge: '国际贸易与端到端物流流程',
      title: '9步标准化 B2B 出口作业体系',
      journeyTitle: '9步出口全流程透明追踪',
      timelineLabel: '耗时参考：',
      docsBadge: '全套法定合规单证',
      docsTitle: '国际海运与空运报关单证清单',
      ctaTitle: '准备好开始首批试单或获取报价了吗？',
      ctaQuote: '申请正式出口报价 (RFQ)',
      ctaSample: '申请质检样品'
    },
    qualityPage: {
      breadcrumb: '质量与标准',
      badge: '国际食品安全与品控体系',
      title: '严苛海产安全与卫生加工标准',
      verifiedTitle: '权威检测报告与官方资质',
      ctaTitle: '需要查看实验室检测报告或寄送样品？',
      ctaSample: '申请质检样品',
      ctaQuote: '索取报价单'
    },
    facilityPage: {
      breadcrumb: '加工厂区',
      badge: 'Muara Baru & Marunda 核心基地',
      title: '现代化卫生加工与仓储设施',
      loading: '正在从 Supabase 加载厂区实景...',
      monitoredBadge: 'HACCP 实时监控',
      areaPrefix: '作业区 #',
      ctaTitle: '计划安排实地验厂或第三方检验？',
      ctaBtn: '预约验厂 / 商务咨询'
    },
    marketsPage: {
      breadcrumb: '全球市场',
      badge: '全球远洋航线与出口网络',
      title: '主要出口市场与国际港口覆盖',
      corridorPrefix: '贸易走廊 #',
      portsLabel: '常规目的港口',
      topCommoditiesLabel: '热门出口品类',
      compliantLabel: '通关单证齐全',
      inquireFreight: '查询运费与船期 →',
      hubsTitle: '印尼核心起运枢纽',
      ctaTitle: '希望将印尼优质海产干货进口到您的国家？',
      ctaBtn: '获取港到港物流报价'
    },
    partnersPage: {
      headerTitle: '战略合作伙伴',
      badge: '全球合作网络',
      title: '携手共进的行业与物流伙伴',
      backBtn: '返回首页',
      connectTitle: '洽谈战略合作与长期供货',
      connectBtn: '联系合作部门'
    },
    notFound: {
      statusBadge: 'HTTP 404 • 未找到页面路由',
      heading: '未能定位该页面地址',
      description: '您访问的页面链接可能已迁移至全新目录结构，或网址拼写有误。请使用下方快捷导航继续浏览。',
      searchPlaceholder: '搜索海产目录、货运伙伴或认证...',
      resetBtn: '重置',
      backHome: '返回网站首页',
      exploreCommodities: '浏览产品目录',
      contactDesk: '联系出口专员',
      recommendedTitle: '推荐全局导航入口',
      availableSuffix: '项可用',
      visitPage: '前往页面',
      assistTitle: '需要人工即时协助？'
    },
    seo: {
      homeTitle: 'Dried Seafood Global - 印度尼西亚特级水产干货与咸鱼官方出口商',
      homeDesc: '专业直供印尼特级白饭鱼干、咸马友鱼、优质鱿鱼干与花胶鱼鳔，持有 HACCP A 级体系与印尼官方检疫证书。',
      productsTitle: '出口水产干货目录 | Dried Seafood Global',
      aboutTitle: '企业简介 | PT Samdura Bara Persada - Dried Seafood Global',
      partnersTitle: '战略合作伙伴 | Dried Seafood Global',
      notFoundTitle: '404 - 页面未找到 | Dried Seafood Global'
    }
  },
  ja: {
    common: {
      home: 'ホーム',
      products: '製品一覧',
      about: '企業情報',
      articles: 'コラム',
      contactUs: 'お問い合わせ',
      requestQuote: 'お見積り依頼',
      requestSample: 'サンプル請求',
      viewDetails: '詳細を見る',
      viewAllCatalog: '全カタログを見る',
      viewAllProducts: 'すべての製品',
      eCatalog: '電子カタログ',
      backToHome: 'ホームに戻る',
      backToCatalog: 'カタログに戻る',
      loadingSupabase: 'データベースから読み込み中...',
      close: '閉じる',
      resetFilters: 'リセット',
      whatsapp: 'WhatsApp',
      readBtn: '読む',
      readArticle: '記事を読む',
      visitPage: 'ページを開く',
      share: '共有',
      linkCopied: 'コピーしました',
      hotlineLabel: 'ホットライン',
      allProducts: 'すべての製品',
      allTopics: 'すべてのトピック'
    },
    navbar: {
      verifiedBuyers: '認定バイヤー接続中',
      selectLanguage: '言語を選択 / Language',
      exportCommodities: '輸出海産物ラインナップ',
      qualityBadge: 'HACCP A級',
      productsCatalog: '輸出製品カタログ',
      aboutCompany: '会社概要',
      productSubmenu: [
        { label: 'すべての輸出水産品', path: '/products', desc: '全B2Bカタログ・技術仕様' },
        { label: '極上チリメンジャコ (Teri Nasi)', path: '/products/dried-anchovy', desc: 'AAA等級・天日/ソーラードーム乾燥・無添加' },
        { label: '天日干しスルメイカ (Cumi Sero)', path: '/products/dried-squid', desc: '丸干しイカ・水分含有率14%未満' },
        { label: '天然干しエビ / 桜エビ級 (Ebi)', path: '/products/dried-shrimp', desc: '無着色・自然な海赤色の特級干しエビ' },
        { label: '塩干フィッシュフィレ (Jambal Roti)', path: '/products/dried-fish', desc: '肉厚白身魚の伝統海塩熟成フィレ' },
        { label: '最高級天然魚鰾 (フィッシュモー)', path: '/products/fish-maw', desc: '高コラーゲン・真空個別包装' },
        { label: '天然乾燥ナマコ (Teripang)', path: '/products/sea-cucumber', desc: 'サンドフィッシュ等プレミアム輸出等級' }
      ]
    },
    hero: {
      welcomeTo: 'ようこそ',
      stats: [
        { value: '1,000+ トン', label: '月間安定供給能力' },
        { value: 'SFDA 認証', label: '国際食品安全基準適合' },
        { value: '25+ 魚種', label: '豊富な水産乾物ライン' },
        { value: '創業 2015年', label: '確かな輸出実績' }
      ]
    },
    aboutIntro: {
      badge: '企業概要',
      title: 'Dried Seafood Global — PT Samdura Bara Persada 公式運営',
      desc: 'PT Samdura Bara Persadaが運営するインドネシア水産乾物専門輸出プラットフォーム。徹底した水分管理と公的検疫証明書（BKIPM）を備えた高品質海産物を世界の輸入業者・卸売市場へ直送します。',
      legalEntity: '公式運営法人：PT Samdura Bara Persada',
      learnMore: '会社概要・輸出ライセンス詳細へ',
      marqueeBadge: '国際認証と海運ロジスティクス網',
      marqueeTitle: '公的品質認証・主要港湾・輸出コンプライアンス',
      viewFullProfile: '詳細な企業プロファイルを見る',
      marqueeFooterNote: 'すべての輸出ロットに対し、公的衛生証明書および独立検査機関のCOA分析書を発行しています。',
      marqueeFooterCta: '経営陣・提供サービスの詳細を見る →'
    },
    commodities: {
      topProduct: '主要製品',
      viewAllProducts: 'すべての輸出製品カタログを見る',
      showingCount: (c, t) => `全 ${t} 品目中 ${c} 品目を表示中`,
      showingSubtitle: '各品目の技術仕様、水分上限値、輸出検疫証明書類をご確認いただけます。',
      noResults: '条件に一致する製品が見つかりませんでした。',
      originLabel: '原産地：',
      gradeLabel: '等級：',
      moqLabel: '最小発注量：',
      supplyLabel: '供給能力：',
      certLabel: '品質認証：'
    },
    workflow: {
      badge: '輸出標準作業手順 (SOP)',
      title: '国際基準に準拠した輸出ワークフロー',
      subtitle: '厳格な品質管理、インドネシア検疫機関(BKIPM)証明書発行、コンテナ船積スケジュールの遵守、温度管理コールドチェーンを徹底。',
      stepLabel: 'ステップ',
      docLabel: '法定通関書類 & 監査証明：',
      qcLabel: '品質管理実行基準 & SOP：',
      prevBtn: '← 前のステップ',
      nextBtn: '次のステップ'
    },
    shipping: {
      badge: '国際航空・海上輸送パートナー',
      title: '国際輸送・クーリエ提携網',
      subtitle: '認定国際キャリアとの連携により、世界140カ国以上へ衛生・湿度管理された状態で迅速かつ安全にお届けします。',
      transitTime: '輸送目安',
      globalReach: '対応エリア',
      keyServiceLabel: '主な輸送・セキュリティ体制：',
      doorToDoor: 'ドア・ツー・ドア / 指定港渡し',
      inquireCourier: 'この輸送方法を相談する',
      oceanTitle: '海上コンテナ輸送（FCL 満船 / LCL 混載）',
      oceanDesc: 'タンジュンプリオク港（IDTPP）およびタンジュンマス港（IDSRG）より週次定期出港。',
      oceanCta: 'コンテナ見積依頼',
      dhlService: '国際プライオリティ航空エクスプレス',
      dhlTransit: '2 – 4 営業日',
      dhlReach: '220+ カ国・地域',
      dhlTagline: '温湿度モニタリング付き最速航空輸送',
      fedexService: '国際プライオリティ貨物便',
      fedexTransit: '2 – 5 営業日',
      fedexReach: '140+ 主要都市・空港',
      fedexTagline: 'IoTセンサー監視による高付加価値海産物専用輸送'
    },
    gallery: {
      badge: '加工現場・品質管理の現地記録',
      title: '加工施設・輸出コンテナ積込ギャラリー',
      subtitle: '密閉型ソーラードーム乾燥施設、目視選別ライン、除湿管理倉庫および輸出コンテナ積込作業の記録をご覧いただけます。',
      emptyCategory: 'このカテゴリーの施設写真はまだ登録されていません。',
      viewAllBtn: (count) => `すべての加工施設・輸出写真を見る (${count} 枚)`,
      locationLabel: '所在地：',
      dateLabel: '撮影日：'
    },
    testimonials: {
      verifiedBuyer: '認定輸入バイヤー',
      commodityPurchased: '購入品目：',
      annualVolume: '年間契約量：',
      autoAdvance: '5秒ごとに自動切替',
      bannerTitle: '公式輸入パートナー・お取引先募集',
      bannerDesc: '貨物仕様、検査用サンプル発送、L/C決済条件について輸出専門チームへ直接ご相談ください。',
      bannerCta: '輸出チームに問い合わせる'
    },
    location: {
      badge: '本社・乾燥加工センター',
      title: '本社ロケーションマップ',
      subtitle: 'インドネシア中部ジャワ州ドゥマクの本社および標準化乾燥センターのご案内です。',
      liveGps: 'GPS座標：',
      openMaps: 'Google マップで開く',
      hqBadge: 'グローバル本社',
      postalCode: '郵便番号：',
      timeZone: 'タイムゾーン：',
      addressLabel: '所在地：',
      hoursLabel: '営業時間：',
      phoneLabel: '電話番号：',
      emailLabel: 'メール：',
      verifiedTag: 'インドネシア海洋水産省 KKP 認定加工・検疫拠点'
    },
    blog: {
      badge: '市場インテリジェンス・輸入ガイド',
      title: '輸出インサイト＆海産市場コラム',
      subtitle: 'インドネシア産水産乾物の等級基準、BKIPM検疫手続き、ソーラードーム乾燥技術、世界市場動向を解説します。',
      latestArticle: '最新の注目記事',
      moreArticles: 'その他の専門記事',
      selectedInsights: '厳選ビジネスコラム',
      viewAllArticles: (count) => `すべての記事・ガイドを読む (${count} 本)`,
      discussionTitle: (count) => `バイヤーコメント (${count})`,
      noComments: 'まだコメントはありません。ご質問をお気軽にご投稿ください。',
      writeComment: 'コメントを投稿：',
      namePlaceholder: 'お名前 / 貴社名 *',
      emailPlaceholder: '法人メールアドレス *',
      commentPlaceholder: 'コメントやご質問をご記入ください...',
      sendBtn: '送信する',
      sendingBtn: '送信中...',
      commentSaved: '✓ コメントを保存しました！'
    },
    footer: {
      standardTitle: '国際食品安全・輸出品質基準',
      standardSubtitle: 'HACCP A級認証 • BKIPM公的検疫済 • ホルマリン0%検査保証',
      rfqBtn: '見積依頼 (RFQ)',
      desc: 'PT Samdura Bara Persadaは、高品質なチリメンジャコ、干しイカ、干しエビ、塩干魚、高級魚鰾をインドネシア沿岸産地より世界の卸売・食品メーカーへ供給する公認海産物輸出企業です。',
      deskLabel: '輸出デスク：',
      emailLabel: 'RFQ窓口：',
      socialLabel: '公式SNSチャンネル：',
      productsTitle: '輸出製品カタログ',
      operationsTitle: '輸出オペレーション＆規格',
      allProductsBtn: '全製品カタログ一覧へ →',
      backToTop: 'ページトップへ',
      rightsReserved: 'All Rights Reserved. インドネシア水産乾物公式輸出商社。',
      tlsVerified: 'TLS 1.3 暗号化認証',
      officialRfq: '公式RFQ窓口',
      adminPortal: '管理ポータル',
      productLinks: [
        { label: '極上チリメンジャコ (Teri Nasi)', path: '/products/dried-anchovy' },
        { label: '天日干しスルメイカ (Cumi Sero)', path: '/products/dried-squid' },
        { label: '特級天然干しエビ (Ebi Super)', path: '/products/dried-shrimp' },
        { label: '伝統海塩熟成魚 (Jambal Roti)', path: '/products/dried-fish' },
        { label: '最高級天然魚鰾 (Fish Maw)', path: '/products/fish-maw' },
        { label: '天然乾燥ナマコ (Teripang)', path: '/products/sea-cucumber' }
      ],
      operationLinks: [
        { label: '9段階輸出プロセス (SOP)', path: '/export-process' },
        { label: '品質基準・ラボ検査体制', path: '/quality' },
        { label: 'Muara Baru 加工施設紹介', path: '/facility' },
        { label: '世界の輸出市場・主要港', path: '/markets' },
        { label: '輸出インサイト・コラム', path: '/insights' },
        { label: 'お問い合わせ (B2B)', path: '/request-quote', isHighlight: true },
        { label: '品質確認サンプル請求', path: '/buyer-inquiry' }
      ]
    },
    productsPage: {
      badge: 'インドネシア輸出海産物',
      title: '認定水産乾物・塩干魚ラインナップ',
      subtitle: 'HACCP管理下のソーラードーム乾燥技術で加工されたチリメンジャコ、スルメイカ、干しエビ、魚鰾などを直接輸出します。',
      showingCount: (c) => `全 ${c} 品目の輸出規格製品を表示中`,
      testedNote: '全ロット ホルマリン0%検査済・BKIPM適合',
      noMatchTitle: '該当する製品がありません',
      noMatchDesc: '検索条件を変更するか、ご希望の品目について輸出デスクまで直接お問い合わせください。',
      searchPlaceholder: '品名、HSコード、産地で検索...',
      gradeLabel: '等級',
      moqLabel: '最小発注',
      moistureLabel: '水分値',
      originLabel: '産地',
      contactUsValue: '要相談',
      oemBadge: '国際卸売・OEM受託製造',
      oemTitle: 'OEM・プライベートブランド包装をご希望ですか？',
      oemDesc: '100g〜5kgの小売用真空パックおよび10〜20kg輸出用マスターカートンにて、米国FDA・GCC・アジア各国基準対応の多言語栄養表示OEM製造に対応いたします。',
      inquireOem: 'OEM包装を相談する',
      downloadSpecs: '全製品仕様書をダウンロード'
    },
    productDetail: {
      photoCount: (c, t) => `写真 ${c} / ${t}`,
      specSheetTitle: '輸出品質技術仕様シート',
      origin: '原産地域',
      grade: '品質等級',
      moisture: '水分含有率',
      packaging: '標準梱包仕様',
      moq: '最小発注数量 (MOQ)',
      supplyCapacity: '月間供給能力',
      shelfLife: '賞味・保存期間',
      characteristics: '物理的特徴・外観',
      certifications: '発行可能な証明書・検査許可証',
      destinations: '主な輸出先国・地域',
      requestQuote: 'お見積りを依頼する (FOB / CIF / CFR)',
      requestSample: '品質サンプル請求',
      directPrice: '製造元直販輸出プライス',
      freightSupport: '海上コンテナ・航空貨物手配対応',
      tabSpecs: '詳細スペック',
      tabPackaging: '梱包・物流仕様',
      tabCompliance: '品質・検疫基準',
      tabFaq: 'よくある質問',
      relatedTitle: 'その他の関連輸出製品',
      relatedSubtitle: '同一コンテナでの混載発送が可能な関連水産乾物です。',
      viewSpecs: '詳細仕様',
      commercialName: '製品名',
      localName: 'インドネシア語名称',
      hsCodeLabel: 'HSコード (統計品目番号)',
      additivesLabel: '化学添加物・保存料',
      additivesValue: 'ホルマリン・ホウ砂・漂白剤 100%不使用',
      packagingTitle: '梱包仕様およびコンテナ積載情報',
      faqTitle: '輸入バイヤー様向け よくあるご質問'
    },
    insightsPage: {
      breadcrumb: '輸出インサイト＆市場情報',
      badge: '水産貿易ナレッジベース',
      title: '輸出インサイト＆調達ガイド',
      subtitle: 'サイズ選別基準、各国輸入規制、ソーラードーム乾燥工程に関する専門記事をご覧いただけます。',
      searchPlaceholder: '記事やキーワードを検索...',
      noArticlesTitle: '記事が見つかりません',
      noArticlesDesc: 'フィルターまたは検索語を変更してお試しください。'
    },
    articleDetail: {
      breadcrumb: 'コラム',
      backToAll: '記事一覧へ戻る',
      tagsLabel: 'タグ：',
      bannerTitle: 'インドネシア産水産乾物の調達をご検討中ですか？',
      bannerDesc: 'PT Samdura Bara Persadaより公的検疫証明付きの直送見積をご案内いたします。',
      commentsTitle: (c) => `コメント (${c})`,
      commentSuccess: 'ありがとうございます。コメントが保存されました。',
      namePlaceholder: 'お名前 *',
      emailPlaceholder: 'メールアドレス (任意)',
      commentPlaceholder: 'コメントやご質問を入力してください...',
      postComment: 'コメントを投稿',
      posting: '送信中...'
    },
    quotePage: {
      breadcrumbSample: 'サンプル請求',
      breadcrumbRfq: 'お見積り依頼 (RFQ)',
      badge: '公式B2B輸出見積デスク',
      titleSample: '輸出品質確認用サンプルのご請求',
      titleRfq: '公式B2B輸出お見積り依頼 (RFQ)',
      subtitle: 'ご希望品目、予定数量、荷揚港をご入力ください。24営業時間以内にプロフォーマインボイス（PI）と輸送スケジュールをご案内いたします。',
      formTitle: '輸出商談・お見積りフォーム',
      mandatoryNote: '(*) は必須入力項目です。',
      quoteBtn: 'お見積り (RFQ)',
      sampleBtn: 'サンプル請求',
      requiredError: '必須項目 (*) をすべてご入力ください。',
      sec1Title: '1. ご担当者様・貴社情報',
      fullName: 'ご担当者様氏名 *',
      companyName: '貴社名 / 輸入業者名 *',
      businessEmail: '法人メールアドレス *',
      phoneWhatsapp: 'お電話番号 / WhatsApp *',
      destCountry: '仕向国 *',
      sec2Title: '2. 製品・物流条件',
      selectCommodity: 'ご希望品目 *',
      consolidatedOption: '複数品目混載コンテナ（じゃこ + イカ + エビ）',
      customOption: '特注規格・その他品目',
      estVolume: '予定発注数量 *',
      pkgPref: 'ご希望梱包形態',
      targetPort: '荷揚予定港',
      targetSchedule: 'ご希望船積時期',
      additionalSpecs: 'その他仕様・品質条件',
      tlsNote: '256-bit TLS暗号化通信により安全に送信されます。',
      submitBtn: '見積依頼を送信する',
      submittingBtn: '送信中...',
      deskBadge: '直接貿易相談窓口',
      deskTitle: 'お急ぎのご相談ですか？',
      deskDesc: '多言語対応の貿易担当者が公式WhatsAppにて迅速にサポートいたします。',
      waBtn: 'WhatsApp 輸出デスク (+62 889-8558-2838)',
      deskHoursLabel: '対応時間：',
      corpEmailLabel: '代表メール：',
      respTimeLabel: '回答目安：',
      respTimeVal: '24営業時間以内',
      legalBadge: '公式認証輸出法人',
      successTitle: 'お見積り依頼を正常に受信いたしました',
      successSummary: 'ご送信内容の控え',
      waDeskBtn: 'WhatsAppで即時相談する',
      anotherBtn: '別の見積依頼を作成する'
    },
    aboutPage: {
      breadcrumb: '会社概要・事業能力',
      title: '会社概要と海産物輸出基準',
      tabs: { profile: '企業プロフィール', services: 'サービスと能力', leadership: '経営陣', certifications: '認証・コンプライアンス' },
      ctaTitle: '公認インドネシア海産物輸出企業とのパートナーシップ',
      ctaQuote: '公式見積 (RFQ) を依頼',
      ctaCatalog: '製品カタログを見る'
    },
    exportPage: {
      breadcrumb: '輸出プロセス',
      badge: '国際貿易・物流ワークフロー',
      title: '9ステップ B2B輸出プロセス',
      journeyTitle: '標準化された9段階の輸出工程',
      timelineLabel: '所要日数：',
      docsBadge: '輸出法定書類一式',
      docsTitle: '輸出通関・検疫ドキュメントパッケージ',
      ctaTitle: '試験輸出や本発注のお見積りをご希望ですか？',
      ctaQuote: '公式見積を依頼 (RFQ)',
      ctaSample: '品質サンプルを請求'
    },
    qualityPage: {
      breadcrumb: '品質と衛生基準',
      badge: '国際食品安全基準',
      title: '妥協なき海産物の品質と衛生管理',
      verifiedTitle: '公的検査機関および認証実績',
      ctaTitle: '分析証明書（COA）の閲覧やサンプル手配をご希望ですか？',
      ctaSample: 'サンプルを請求',
      ctaQuote: 'お見積り依頼'
    },
    facilityPage: {
      breadcrumb: '加工施設',
      badge: 'Muara Baru & Marunda 拠点',
      title: '衛生管理加工・保管施設',
      loading: 'Supabaseから施設写真を読み込み中...',
      monitoredBadge: 'HACCP 管理済',
      areaPrefix: '施設エリア #',
      ctaTitle: '工場視察・第三者機関監査をご予定ですか？',
      ctaBtn: '工場視察・監査を予約する'
    },
    marketsPage: {
      breadcrumb: '輸出市場',
      badge: 'グローバル輸出ネットワーク',
      title: '主要輸出市場と国際対応港湾',
      corridorPrefix: '輸出ルート #',
      portsLabel: '主要荷揚港',
      topCommoditiesLabel: '主力輸出品目',
      compliantLabel: '通関規制適合',
      inquireFreight: '海上運賃を問い合わせる →',
      hubsTitle: 'インドネシア主要積出港',
      ctaTitle: '貴国へのインドネシア産海産乾物の輸入をお考えですか？',
      ctaBtn: '港別CIF見積を取得する'
    },
    partnersPage: {
      headerTitle: '戦略的パートナー',
      badge: 'パートナーネットワーク',
      title: '戦略的輸出・物流パートナー',
      backBtn: 'ホームに戻る',
      connectTitle: 'パートナーシップのご相談',
      connectBtn: '提携窓口へ連絡する'
    },
    notFound: {
      statusBadge: 'HTTP 404 • ページが見つかりません',
      heading: '指定されたページが見つかりませんでした',
      description: 'アクセスされたURLは移動または更新された可能性があります。下記のメニューよりご希望のページへお進みください。',
      searchPlaceholder: '製品・配送・認証を検索...',
      resetBtn: 'リセット',
      backHome: 'トップページへ戻る',
      exploreCommodities: '製品カタログを見る',
      contactDesk: '輸出デスクへ連絡',
      recommendedTitle: 'おすすめナビゲーション',
      availableSuffix: '件利用可能',
      visitPage: 'ページへ移動',
      assistTitle: 'お急ぎのお問い合わせ'
    },
    seo: {
      homeTitle: 'Dried Seafood Global - インドネシア産高級水産乾物・チリメンジャコ正規輸出商社',
      homeDesc: '極上チリメンジャコ、塩干魚、スルメイカ、魚鰾の正規輸出。HACCP A級基準および国家検疫BKIPM認証取得。',
      productsTitle: '輸出水産乾物カタログ | Dried Seafood Global',
      aboutTitle: '企業情報 | PT Samdura Bara Persada - Dried Seafood Global',
      partnersTitle: '戦略的パートナー | Dried Seafood Global',
      notFoundTitle: '404 - ページが見つかりません | Dried Seafood Global'
    }
  },
  ko: {
    common: {
      home: '홈',
      products: '제품 카탈로그',
      about: '회사소개',
      articles: '인사이트',
      contactUs: '문의하기',
      requestQuote: '견적 요청',
      requestSample: '샘플 요청',
      viewDetails: '상세 보기',
      viewAllCatalog: '전체 카탈로그',
      viewAllProducts: '전체 제품 보기',
      eCatalog: 'E-카탈로그',
      backToHome: '홈으로',
      backToCatalog: '카탈로그로',
      loadingSupabase: '데이터를 불러오는 중...',
      close: '닫기',
      resetFilters: '초기화',
      whatsapp: 'WhatsApp',
      readBtn: '읽기',
      readArticle: '기사 보기',
      visitPage: '페이지 이동',
      share: '공유',
      linkCopied: '복사됨!',
      hotlineLabel: '핫라인',
      allProducts: '전체 품목',
      allTopics: '전체 주제'
    },
    navbar: {
      verifiedBuyers: '인증 바이어 접속 중',
      selectLanguage: '언어 선택 / Language',
      exportCommodities: '수출 수산물 품목',
      qualityBadge: 'HACCP Grade A',
      productsCatalog: '수출 제품 카탈로그',
      aboutCompany: '회사 소개',
      productSubmenu: [
        { label: '전체 수출 수산물', path: '/products', desc: 'B2B 전체 카탈로그 및 기술 사양' },
        { label: '특급 백자멸치 (Teri Nasi)', path: '/products/dried-anchovy', desc: 'AAA 등급, 태양광 돔 건조, 무포르말린' },
        { label: '자연건조 마른오징어 (Cumi Sero)', path: '/products/dried-squid', desc: '통건조 한치·오징어, 수분 14% 미만' },
        { label: '건새우 / 보리새우 (Ebi Super)', path: '/products/dried-shrimp', desc: '무색소 천연 해홍빛 건새우' },
        { label: '전통 염장 생선 필레 (Jambal Roti)', path: '/products/dried-fish', desc: '두툼한 백색육 필레, 천일염 숙성' },
        { label: '프리미엄 어교 / 부레 (Fish Maw)', path: '/products/fish-maw', desc: '고콜라겐 특등급, 진공 개별 포장' },
        { label: '자연산 건해삼 (Teripang)', path: '/products/sea-cucumber', desc: '높은 복원율의 프리미엄 자연 건조 해삼' }
      ]
    },
    hero: {
      welcomeTo: '환영합니다',
      stats: [
        { value: '1,000+ 톤', label: '월간 안정적 공급량' },
        { value: 'SFDA 인증', label: '식품 안전 기준 충족' },
        { value: '25+ 어종', label: '다양한 건어물 라인업' },
        { value: '2015년 설립', label: '검증된 수출 노하우' }
      ]
    },
    aboutIntro: {
      badge: '기업 소개',
      title: 'Dried Seafood Global — PT Samdura Bara Persada 공식 운영',
      desc: '인도네시아 청정 해역의 건어물과 염장 수산물을 표준화된 품질 관리, 수분 제어 및 공식 BKIPM 검역 인증과 함께 전 세계 수입업체 및 식품 제조사에 직접 수출합니다.',
      legalEntity: '공식 운영 법인: PT Samdura Bara Persada',
      learnMore: '기업 프로필 및 법적 인증 상세 보기',
      marqueeBadge: '글로벌 인증 및 해운 물류 네트워크',
      marqueeTitle: '공인 품질 인증, 주요 항만 및 국제 수출 표준',
      viewFullProfile: '전체 기업 소개 보기',
      marqueeFooterNote: '모든 출하 배치마다 공식 검역 증명서와 공인 시험기관의 COA 성적서가 발행됩니다.',
      marqueeFooterCta: '경영진 및 기업 서비스 자세히 보기 →'
    },
    commodities: {
      topProduct: '주력 상품',
      viewAllProducts: '전체 수출 품목 보기',
      showingCount: (c, t) => `총 ${t}개 중 ${c}개 대표 수출 품목 표시`,
      showingSubtitle: '전체 품목의 상세 규격, 수분 기준 및 수출 검역 서류를 확인하세요.',
      noResults: '검색 조건에 일치하는 제품이 없습니다.',
      originLabel: '원산지:',
      gradeLabel: '등급:',
      moqLabel: 'MOQ:',
      supplyLabel: '공급능력:',
      certLabel: '품질 인증:'
    },
    workflow: {
      badge: '표준 수출 작업 절차 (SOP)',
      title: '국제 표준을 준수하는 체계적 수출 프로세스',
      subtitle: '식품 안전성 확보, 인도네시아 BKIPM 검역 인증, 정시 선적 및 목적지 창고까지의 콜드체인 품질 관리를 보장합니다.',
      stepLabel: '단계',
      docLabel: '법정 통관 및 검역 서류:',
      qcLabel: '품질 관리 기준 및 실행:',
      prevBtn: '← 이전 단계',
      nextBtn: '다음 단계'
    },
    shipping: {
      badge: '글로벌 항공·해상 물류 파트너',
      title: '국제 특송 및 화물 운송 파트너',
      subtitle: '공인 글로벌 특송사와의 협력을 통해 전 세계 140여 개국으로 안전하고 신속하게 수출 화물을 배송합니다.',
      transitTime: '운송 기간',
      globalReach: '운송 지역',
      keyServiceLabel: '핵심 물류 및 보안 서비스:',
      doorToDoor: '도어 투 도어 / 항구 인도',
      inquireCourier: '운송 문의하기',
      oceanTitle: '해상 냉동·건화물 컨테이너 (FCL & LCL)',
      oceanDesc: '탄중 프리옥항(IDTPP) 및 탄중 에마스항(IDSRG)에서 매주 20ft/40ft 정기 출항.',
      oceanCta: '컨테이너 견적 문의'
    },
    gallery: {
      badge: '현장 실사 및 정품 품질 기록',
      title: '가공 시설 및 수출 선적 갤러리',
      subtitle: '위생적인 태양광 돔 건조장, 선별 라인, 제습 창고 및 수출 컨테이너 선적 현장을 직접 확인하세요.',
      emptyCategory: '해당 카테고리의 시설 사진이 아직 없습니다.',
      viewAllBtn: (count) => `모든 가공 시설 및 선적 사진 보기 (${count}장)`,
      locationLabel: '위치:',
      dateLabel: '날짜:'
    },
    testimonials: {
      verifiedBuyer: '인증 수입 바이어',
      commodityPurchased: '수입 품목:',
      annualVolume: '연간 계약 물량:',
      autoAdvance: '5초마다 자동 전환',
      bannerTitle: '공식 수입 파트너가 되어 보세요',
      bannerDesc: '화물 규격, 실험실 테스트 샘플 및 L/C 결제 조건을 수출 전담팀과 직접 상담하세요.',
      bannerCta: '수출팀에 문의하기'
    },
    location: {
      badge: '본사 및 건조 가공 허브',
      title: '본사 위치 안내',
      subtitle: '인도네시아 중부 자바 드막(Demak)에 위치한 본사 및 표준 가공 시설입니다.',
      liveGps: '실시간 GPS 좌표:',
      openMaps: 'Google 지도에서 열기',
      hqBadge: '글로벌 본사',
      postalCode: '우편번호:',
      timeZone: '시간대:',
      addressLabel: '상세 주소:',
      hoursLabel: '운영 시간:',
      phoneLabel: '대표 전화:',
      emailLabel: '이메일:',
      verifiedTag: '인도네시아 해양수산부 KKP 공인 가공·검역 시설'
    },
    blog: {
      badge: '시장 인사이트 및 무역 가이드',
      title: '수출 인사이트 & 수산 시장 리포트',
      subtitle: '인도네시아 건어물 등급 기준, BKIPM 검역 절차, 솔라 돔 건조 기술 및 글로벌 도매 시장 동향을 제공합니다.',
      latestArticle: '최신 주요 아티클',
      moreArticles: '더 많은 무역 아티클',
      selectedInsights: '엄선된 산업 인사이트',
      viewAllArticles: (count) => `모든 아티클 및 가이드 보기 (${count}편)`,
      discussionTitle: (count) => `바이어 의견 및 댓글 (${count})`,
      noComments: '아직 댓글이 없습니다. 첫 번째 의견을 남겨보세요!',
      writeComment: '댓글 작성:',
      namePlaceholder: '성함 / 회사명 *',
      emailPlaceholder: '비즈니스 이메일 *',
      commentPlaceholder: '문의사항이나 의견을 입력해 주세요...',
      sendBtn: '등록',
      sendingBtn: '전송 중...',
      commentSaved: '✓ 댓글이 저장되었습니다!'
    },
    footer: {
      standardTitle: '국제 식품 안전 및 수출 품질 표준',
      standardSubtitle: 'HACCP Grade A • BKIPM 검역 인증 • 포르말린 0% 검증',
      rfqBtn: '견적 요청 (RFQ)',
      desc: 'PT Samdura Bara Persada는 인도네시아 연안 어민 네트워크를 통해 특급 백멸치, 건오징어, 건새우, 염장 생선 및 어교(부레)를 전 세계 도매 시장에 직수출하는 기업입니다.',
      deskLabel: '수출 데스크:',
      emailLabel: '견적 이메일:',
      socialLabel: '공식 소셜 미디어:',
      productsTitle: '수출 품목 안내',
      operationsTitle: '수출 및 품질 운영',
      allProductsBtn: '전체 제품 카탈로그 보기 →',
      backToTop: '맨 위로',
      rightsReserved: 'All Rights Reserved. 인도네시아 공식 수산물 수출기업.',
      tlsVerified: 'TLS 1.3 보안 인증',
      officialRfq: '공식 견적(RFQ)',
      adminPortal: '관리자 포털',
      productLinks: [
        { label: '특급 백자멸치 (Teri Nasi)', path: '/products/dried-anchovy' },
        { label: '자연건조 오징어 (Cumi Sero)', path: '/products/dried-squid' },
        { label: '건새우 / 에비 슈퍼', path: '/products/dried-shrimp' },
        { label: '염장 생선 (Jambal Roti)', path: '/products/dried-fish' },
        { label: '프리미엄 어교 (Fish Maw)', path: '/products/fish-maw' },
        { label: '건해삼 (Teripang)', path: '/products/sea-cucumber' }
      ],
      operationLinks: [
        { label: '9단계 수출 프로세스', path: '/export-process' },
        { label: '품질 및 실험실 검사 기준', path: '/quality' },
        { label: '가공 및 건조 시설', path: '/facility' },
        { label: '글로벌 수출 시장 및 항만', path: '/markets' },
        { label: '수출 인사이트 및 가이드', path: '/insights' },
        { label: '문의하기 (B2B 데스크)', path: '/request-quote', isHighlight: true },
        { label: '품질 샘플 신청', path: '/buyer-inquiry' }
      ]
    },
    productsPage: {
      badge: '인도네시아 해양 수출 품목',
      title: '인증 건어물 수출 제품군',
      subtitle: '엄격한 HACCP 기준 아래 솔라 돔 기술로 가공된 인도네시아산 멸치, 마른오징어, 건새우, 어교 등을 직접 공급합니다.',
      showingCount: (c) => `총 ${c}개 수출 등급 상품 표시 중`,
      testedNote: '전 로트 포르말린 0% 테스트 및 BKIPM 기준 적합',
      noMatchTitle: '검색 결과가 없습니다',
      noMatchDesc: '카테고리 필터나 검색어를 변경하거나 수출 데스크로 직접 문의해 주세요.',
      searchPlaceholder: '품목명, HS 코드, 원산지 검색...',
      oemTitle: '맞춤형 포장 또는 OEM 자체 브랜드가 필요하신가요?',
      inquireOem: 'OEM 맞춤 포장 문의',
      downloadSpecs: '전체 사양서 다운로드'
    },
    productDetail: {
      photoCount: (c, t) => `사진 ${c} / ${t}`,
      specSheetTitle: '수출 품질 사양서',
      origin: '원산지',
      grade: '등급 기준',
      moisture: '수분 함량',
      packaging: '포장 규격',
      moq: '최소 주문량 (MOQ)',
      supplyCapacity: '월간 공급량',
      shelfLife: '유통기한',
      characteristics: '물리적 특성',
      certifications: '보유 인증서 및 시험성적서',
      destinations: '주요 수출 대상국',
      requestQuote: '공식 견적 요청 (FOB / CIF / CFR)',
      requestSample: '샘플 요청',
      tabSpecs: '상세 규격',
      tabPackaging: '포장 및 물류',
      tabCompliance: '품질 및 검역',
      tabFaq: 'B2B FAQ',
      relatedTitle: '관련 수출 품목',
      viewSpecs: '사양 보기'
    },
    insightsPage: {
      breadcrumb: '인사이트 및 시장 정보',
      badge: '수산물 무역 지식 허브',
      title: '수출 인사이트 및 바이어 가이드',
      searchPlaceholder: '기사 및 가이드 검색...'
    },
    articleDetail: {
      breadcrumb: '인사이트',
      backToAll: '전체 글 목록으로',
      tagsLabel: '태그:',
      bannerTitle: '인도네시아 건어물 수입을 검토 중이신가요?',
      commentsTitle: (c) => `댓글 (${c})`,
      postComment: '댓글 등록'
    },
    quotePage: {
      breadcrumbSample: '샘플 요청',
      breadcrumbRfq: '견적 요청 (RFQ)',
      titleSample: '품질 확인용 수출 샘플 신청',
      titleRfq: '공식 B2B 수출 견적 요청 (RFQ)',
      quoteBtn: '가격 견적 (RFQ)',
      sampleBtn: '샘플 신청',
      submitBtn: '견적 요청 제출',
      anotherBtn: '추가 요청 작성'
    },
    aboutPage: {
      breadcrumb: '기업 소개 및 역량',
      title: '기업 프로필 및 해양 수출 표준',
      tabs: { profile: '기업 프로필', services: '서비스 및 역량', leadership: '경영진', certifications: '인증 및 규정 준수' },
      ctaTitle: '검증된 인도네시아 수산물 수출 파트너',
      ctaQuote: '기업 견적(RFQ) 요청',
      ctaCatalog: '제품 카탈로그 탐색'
    },
    exportPage: {
      breadcrumb: '수출 프로세스',
      title: '9단계 B2B 수출 프로세스',
      ctaQuote: '공식 견적 요청 (RFQ)',
      ctaSample: '품질 샘플 신청'
    },
    qualityPage: {
      breadcrumb: '품질 및 기준',
      title: '타협 없는 수산물 품질 및 위생 관리',
      ctaSample: '품질 샘플 신청',
      ctaQuote: '견적 요청'
    },
    facilityPage: {
      breadcrumb: '가공 시설',
      title: '위생 가공 및 저장 시설',
      ctaBtn: '시설 실사 및 문의 예약'
    },
    marketsPage: {
      breadcrumb: '글로벌 시장',
      title: '글로벌 수출 시장 및 국제 항만',
      ctaBtn: '항만별 해상 운임 견적 받기'
    },
    partnersPage: {
      headerTitle: '전략적 파트너',
      title: '전략적 수출 및 물류 파트너',
      backBtn: '홈으로 돌아가기',
      connectBtn: '파트너십 데스크 문의'
    },
    notFound: {
      statusBadge: 'HTTP 404 • 경로를 찾을 수 없음',
      heading: '요청하신 페이지를 찾을 수 없습니다',
      backHome: '홈으로 돌아가기',
      exploreCommodities: '품목 카탈로그 보기',
      contactDesk: '무역 데스크 문의'
    },
    seo: {
      homeTitle: 'Dried Seafood Global - 인도네시아산 프리미엄 건어물·멸치·어교 공식 수출기업',
      homeDesc: '인도네시아산 특급 백자멸치, 염장 생선, 마른오징어, 생선 부레 직수출. HACCP Grade A 및 인도네시아 해양수산부 검역 인증.',
      notFoundTitle: '404 - 페이지를 찾을 수 없습니다 | Dried Seafood Global'
    }
  },
  ar: {
    common: {
      home: 'الرئيسية',
      products: 'المنتجات',
      about: 'من نحن',
      articles: 'المقالات',
      contactUs: 'تواصل معنا',
      requestQuote: 'طلب عرض سعر',
      requestSample: 'طلب عينة',
      viewDetails: 'تفاصيل المنتج',
      viewAllCatalog: 'عرض الكتالوج الكامل',
      viewAllProducts: 'عرض جميع المنتجات',
      eCatalog: 'الكتالوج الإلكتروني',
      backToHome: 'العودة إلى الرئيسية',
      backToCatalog: 'العودة إلى الكتالوج',
      loadingSupabase: 'جارٍ تحميل البيانات من قاعدة البيانات...',
      close: 'إغلاق',
      resetFilters: 'إعادة ضبط التصفية',
      whatsapp: 'واتساب',
      readBtn: 'اقرأ',
      readArticle: 'اقرأ المقال',
      visitPage: 'زيارة الصفحة',
      share: 'مشاركة',
      linkCopied: 'تم نسخ الرابط!',
      hotlineLabel: 'الخط الساخن',
      allProducts: 'جميع المنتجات',
      allTopics: 'جميع المواضيع'
    },
    navbar: {
      verifiedBuyers: 'مشترون دوليون متصلون',
      selectLanguage: 'اختر اللغة / Select Language',
      exportCommodities: 'سلع التصدير البحرية',
      qualityBadge: 'HACCP الفئة A',
      productsCatalog: 'كتالوج منتجات التصدير',
      aboutCompany: 'نبذة عن الشركة',
      productSubmenu: [
        { label: 'جميع سلع التصدير', path: '/products', desc: 'كتالوج B2B الكامل والمواصفات الفنية' },
        { label: 'الأنشوجة البيضاء الفاخرة (تيري ناسي)', path: '/products/dried-anchovy', desc: 'درجة AAA، تجفيف شمسي، 0% فورمالين' },
        { label: 'حبار كاليماري مجفف بالشمس (سيرو)', path: '/products/dried-squid', desc: 'حبار مجفف كامل، رطوبة أقل من 14%' },
        { label: 'روبيان بحري أحمر مجفف (إيبي)', path: '/products/dried-shrimp', desc: 'روبيان نظيف بدون رأس ولون طبيعي' },
        { label: 'سمك جامبال روتي المملح', path: '/products/dried-fish', desc: 'شرائح فيليه سميكة للتصدير الفاخر' },
        { label: 'حويصلات الأسماك الفاخرة (فيش ماو)', path: '/products/fish-maw', desc: 'غنية بالكولاجين ومعبأة بالتفريغ الهوائي' },
        { label: 'خيار البحر المجفف (تيريبانغ)', path: '/products/sea-cucumber', desc: 'درجة تصدير ممتازة ومعالجة احترافية' }
      ]
    },
    hero: {
      welcomeTo: 'مرحباً بكم في',
      stats: [
        { value: '+1,000 طن', label: 'إمداد شهري منتظم' },
        { value: 'معتمد من SFDA', label: 'أعلى معايير السلامة' },
        { value: '+25 نوعاً', label: 'تشكيلة بحرية متنوعة' },
        { value: 'تأسس 2015', label: 'خبرة وموثوقية عريقة' }
      ]
    },
    aboutIntro: {
      badge: 'تعريف بالشركة',
      title: 'Dried Seafood Global — بإدارة شركة PT Samdura Bara Persada',
      desc: 'منصة وشركة إندونيسية رائدة في تصدير الأسماك والمأكولات البحرية المجففة، تخدم المستوردين الدوليين وتجار الجملة ومصانع الأغذية وفق معايير جودة موحدة وشهادات حجر صحي رسمية.',
      legalEntity: 'الكيان القانوني الرسمي: PT Samdura Bara Persada',
      learnMore: 'تعرف على الملف التعريفي والتراخيص',
      marqueeBadge: 'الاعتماد الدولي والمنظومة البحرية',
      marqueeTitle: 'شهادات الامتثال، الموانئ العالمية والمعايير الرسمية',
      viewFullProfile: 'عرض الملف الكامل للشركة',
      marqueeFooterNote: 'يتم إصدار شهادات الحجر الصحي وتقارير التحليل المخبري (COA) رسمياً لكل شحنة تصدير.',
      marqueeFooterCta: 'استعراض الإدارة والخدمات المؤسسية ←'
    },
    commodities: {
      topProduct: 'منتج رئيسي',
      viewAllProducts: 'عرض جميع منتجات التصدير',
      showingCount: (c, t) => `عرض ${c} من أصل ${t} سلعة تصدير رئيسية`,
      showingSubtitle: 'استكشف المجموعة الكاملة مع المواصفات الفنية وحدود الرطوبة ومستندات التصدير.',
      noResults: 'لم يتم العثور على منتجات مطابقة لبحثك.',
      originLabel: 'المنشأ:',
      gradeLabel: 'الجودة:',
      moqLabel: 'الحد الأدنى:',
      supplyLabel: 'الإمداد:',
      certLabel: 'شهادات الجودة:'
    },
    workflow: {
      badge: 'إجراءات التشغيل القياسية للتصدير (SOP)',
      title: 'مسار تصدير معتمد وفق أعلى المعايير الدولية',
      subtitle: 'ضمان سلامة الجودة، شهادات الحجر الصحي BKIPM، دقة مواعيد الشحن بالحاويات، وتتبع سلسلة التبريد حتى وجهة الوصول.',
      stepLabel: 'مرحلة',
      docLabel: 'الوثائق القانونية والمطابقة:',
      qcLabel: 'معايير فحص ومراقبة الجودة:',
      prevBtn: '← الخطوة السابقة',
      nextBtn: 'الخطوة التالية'
    },
    shipping: {
      badge: 'خدمات الشحن واللوجستيات العالمية',
      title: 'شركاء الشحن الجوي والبحري الدولي',
      subtitle: 'توصيل سريع وآمن ومعقم إلى أكثر من 140 وجهة حول العالم عبر كبرى شركات الشحن الدولية المعتمدة مع التوثيق الكامل.',
      transitTime: 'مدة الشحن',
      globalReach: 'التغطية العالمية',
      keyServiceLabel: 'مزايا الأمان والخدمة:',
      doorToDoor: 'توصيل من الباب للباب / الميناء',
      inquireCourier: 'استفسر عبر هذه الشركة',
      oceanTitle: 'الشحن البحري بالحاويات الكاملة والجزئية (FCL & LCL)',
      oceanDesc: 'إبحار أسبوعي لحاويات 20 و40 قدماً عبر ميناء تانجونغ بريوك وتانجونغ إيماس.',
      oceanCta: 'طلب تسعير حاوية FCL',
      dhlService: 'شحن جوي سريع دولي',
      dhlTransit: '2 - 4 أيام عمل',
      dhlReach: '+220 دولة ومنطقة',
      fedexService: 'شحن دولي ذو أولوية فائقة',
      fedexTransit: '2 - 5 أيام عمل',
      fedexReach: '+140 وجهة عالمية'
    },
    gallery: {
      badge: 'التوثيق الميداني والجودة الفعلية',
      title: 'معرض مرافق التجهيز وشحنات التصدير',
      subtitle: 'توثيق حي لمرافق القباب الشمسية، خطوط الفرز، المخازن مضبوطة الرطوبة، وعمليات تحميل الحاويات.',
      emptyCategory: 'لا توجد صور متاحة في هذا التصنيف حالياً.',
      viewAllBtn: (count) => `عرض جميع مرافق التجهيز والتوثيق (${count} صور)`,
      locationLabel: 'الموقع:',
      dateLabel: 'التاريخ:'
    },
    testimonials: {
      verifiedBuyer: 'مستورد ومشتري معتمد',
      commodityPurchased: 'السلعة المشتراة:',
      annualVolume: 'حجم التعاقد الدوري:',
      autoAdvance: 'يتحرك تلقائياً كل 5 ثوانٍ',
      bannerTitle: 'هل ترغب في أن تصبح مستورداً أو شريكاً رسمياً لنا؟',
      bannerDesc: 'استشر فريق التجارة الدولية حول مواصفات الشحنات وعينات المختبر وخيارات الاعتماد المستندي (L/C).',
      bannerCta: 'تواصل مع فريق التصدير'
    },
    location: {
      badge: 'المقر الرئيسي ومركز التجفيف',
      title: 'خريطة موقع المقر الرئيسي',
      subtitle: 'قم بزيارة مقرنا الرئيسي ومركز التجفيف المعياري في ديماك، جاوة الوسطى، إندونيسيا.',
      liveGps: 'إحداثيات GPS المباشرة:',
      openMaps: 'افتح في خرائط جوجل',
      hqBadge: 'المقر الرئيسي العالمي',
      postalCode: 'الرمز البريدي:',
      timeZone: 'المنطقة الزمنية:',
      addressLabel: 'العنوان الكامل:',
      hoursLabel: 'ساعات العمل:',
      phoneLabel: 'هاتف المكتب:',
      emailLabel: 'البريد الرسمي:',
      verifiedTag: 'منشأة معتمدة من وزارة الثروة السمكية الإندونيسية KKP'
    },
    blog: {
      badge: 'ذكاء السوق وأدلة التجارة',
      title: 'المدونة ورؤى تصدير المأكولات البحرية',
      subtitle: 'أدلة تفصيلية حول تصنيف الأسماك المجففة، اشتراطات الحجر الصحي BKIPM، وتقنيات التجفيف بالقباب الشمسية.',
      latestArticle: 'أحدث مقال تحليلي',
      moreArticles: 'مقالات تجارية إضافية',
      selectedInsights: 'رؤى وأدلة مختارة',
      viewAllArticles: (count) => `عرض جميع المقالات والأدلة (${count} مقالات)`,
      discussionTitle: (count) => `نقاش وتعليقات المشترين (${count})`,
      noComments: 'لا توجد تعليقات بعد. كن أول من يشارك برأيه!',
      writeComment: 'أضف تعليقاً:',
      namePlaceholder: 'الاسم الكامل / الشركة *',
      emailPlaceholder: 'البريد الإلكتروني للعمل *',
      commentPlaceholder: 'اكتب رسالتك أو استفسارك...',
      sendBtn: 'إرسال',
      sendingBtn: 'جارٍ الإرسال...',
      commentSaved: '✓ تم حفظ التعليق بنجاح!'
    },
    footer: {
      standardTitle: 'معايير سلامة الأغذية وجودة التصدير الدولية',
      standardSubtitle: 'HACCP الفئة A • معتمد من الحجر الصحي BKIPM • فحص 0% فورمالين',
      rfqBtn: 'طلب عرض أسعار (RFQ)',
      desc: 'شركة PT Samdura Bara Persada هي شركة رائدة في تصدير المنتجات البحرية الإندونيسية، تقدم الأنشوجة البيضاء، الحبار، الروبيان، والأسماك المجففة الفاخرة إلى الأسواق العالمية.',
      deskLabel: 'مكتب التصدير:',
      emailLabel: 'البريد الإلكتروني:',
      socialLabel: 'وسائل التواصل الرسمية:',
      productsTitle: 'منتجات التصدير',
      operationsTitle: 'التصدير والعمليات',
      allProductsBtn: 'عرض جميع منتجات التصدير ←',
      backToTop: 'العودة للأعلى',
      rightsReserved: 'جميع الحقوق محفوظة. مصدّر المأكولات البحرية الإندونيسية.',
      tlsVerified: 'تشفير TLS 1.3 معتمد',
      officialRfq: 'طلب تسعير رسمي',
      adminPortal: 'بوابة الإدارة',
      productLinks: [
        { label: 'أنشوجة بيضاء مجففة سوبر (تيري ناسي)', path: '/products/dried-anchovy' },
        { label: 'حبار كاليماري طبيعي مجفف', path: '/products/dried-squid' },
        { label: 'روبيان بحري أحمر مجفف', path: '/products/dried-shrimp' },
        { label: 'سمك الثريدفين المملح (جامبال)', path: '/products/dried-fish' },
        { label: 'حويصلات الأسماك (فيش ماو)', path: '/products/fish-maw' },
        { label: 'خيار البحر المجفف الطبيعي', path: '/products/sea-cucumber' }
      ],
      operationLinks: [
        { label: 'مراحل وإجراءات التصدير (9 خطوات)', path: '/export-process' },
        { label: 'معايير الجودة والمختبر', path: '/quality' },
        { label: 'مرافق التجفيف والتخزين', path: '/facility' },
        { label: 'أسواق التصدير العالمية', path: '/markets' },
        { label: 'المقالات والرؤى التجارية', path: '/insights' },
        { label: 'تواصل معنا (B2B)', path: '/request-quote', isHighlight: true },
        { label: 'طلب عينات تجريبية', path: '/buyer-inquiry' }
      ]
    },
    productsPage: {
      badge: 'سلع التصدير البحرية الإندونيسية',
      title: 'منتجات المأكولات البحرية المجففة المعتمدة',
      subtitle: 'توريد تصديري مباشر للأنشوجة البيضاء، الحبار، الروبيان، والأسماك المملحة وحويصلات الأسماك بمعايير HACCP والقباب الشمسية.',
      showingCount: (c) => `عرض ${c} منتج تصدير معتمد`,
      testedNote: 'جميع الدفعات خالية 0% من الفورمالين ومعتمدة من BKIPM',
      noMatchTitle: 'لم يتم العثور على منتجات مطابقة',
      noMatchDesc: 'حاول تعديل الفئة أو كلمات البحث، أو تواصل مع مكتب التصدير للطلبات الخاصة.',
      searchPlaceholder: 'ابحث بالاسم، رمز HS، أو المنشأ...'
    },
    productDetail: {
      photoCount: (c, t) => `صورة ${c} من ${t}`,
      specSheetTitle: 'ورقة المواصفات الفنية للتصدير',
      origin: 'ميناء المنشأ',
      grade: 'معيار الجودة',
      moisture: 'نسبة الرطوبة',
      packaging: 'التعبئة والتغليف',
      moq: 'الحد الأدنى للطلب',
      supplyCapacity: 'طاقة الإمداد',
      shelfLife: 'مدة الصلاحية',
      characteristics: 'الخصائص الفيزيائية',
      certifications: 'الشهادات والتحاليل المخبرية المتوفرة',
      destinations: 'وجهات التصدير الرئيسية لهذه السلعة',
      requestQuote: 'طلب عرض أسعار رسمي (FOB / CIF / CFR)',
      requestSample: 'طلب عينة',
      tabSpecs: 'المواصفات الكاملة',
      tabPackaging: 'التعبئة واللوجستيات',
      tabCompliance: 'الجودة والامتثال',
      tabFaq: 'الأسئلة الشائعة',
      relatedTitle: 'سلع تصدير أخرى ذات صلة',
      viewSpecs: 'المواصفات'
    },
    notFound: {
      statusBadge: 'HTTP 404 • الصفحة غير متوفرة',
      heading: 'لم يتم العثور على الصفحة المطلوبة',
      description: 'ربما تم نقل رابط المستند أو الكتالوج إلى مسار جديد، أو أن العنوان الذي تم إدخاله غير صحيح.',
      backHome: 'العودة إلى الرئيسية',
      exploreCommodities: 'استكشاف المنتجات',
      contactDesk: 'التواصل مع مكتب التصدير',
      visitPage: 'زيارة الصفحة'
    },
    seo: {
      homeTitle: 'Dried Seafood Global - المصدّر المعتمد للأسماك والمأكولات البحرية المجففة من إندونيسيا',
      homeDesc: 'مصدّر معتمد لأسماك الأنشوجة البيضاء، الأسماك المملحة، الحبار، وحويصلات الأسماك من إندونيسيا بشهادات HACCP والفحص البيطري.',
      aboutTitle: 'الملف التعريفي للشركة | Dried Seafood Global',
      partnersTitle: 'الشركاء الاستراتيجيون | Dried Seafood Global',
      notFoundTitle: '404 - الصفحة غير متوفرة | Dried Seafood Global'
    }
  },
  es: {
    common: {
      home: 'Inicio',
      products: 'Productos',
      about: 'Nosotros',
      articles: 'Artículos',
      contactUs: 'Contáctenos',
      requestQuote: 'Solicitar Cotización',
      requestSample: 'Solicitar Muestra',
      viewDetails: 'Ver Detalles',
      viewAllCatalog: 'Ver Catálogo Completo',
      viewAllProducts: 'Ver Todos los Productos',
      eCatalog: 'E-Catálogo',
      backToHome: 'Volver al Inicio',
      backToCatalog: 'Volver al Catálogo',
      loadingSupabase: 'Cargando datos desde Supabase...',
      close: 'Cerrar',
      resetFilters: 'Restablecer',
      whatsapp: 'WhatsApp',
      readBtn: 'Leer',
      readArticle: 'Leer Artículo',
      visitPage: 'Visitar Página',
      share: 'Compartir',
      linkCopied: '¡Enlace Copiado!',
      hotlineLabel: 'Línea Directa',
      allProducts: 'Todos los Productos',
      allTopics: 'Todos los Temas'
    },
    navbar: {
      verifiedBuyers: 'Compradores Verificados en Línea',
      selectLanguage: 'Seleccionar Idioma',
      exportCommodities: 'Productos de Exportación',
      productsCatalog: 'Catálogo de Productos',
      aboutCompany: 'Sobre la Empresa',
      productSubmenu: [
        { label: 'Todos los Productos de Exportación', path: '/products', desc: 'Catálogo B2B completo y especificaciones' },
        { label: 'Anchoa Blanca Seca (Teri Nasi)', path: '/products/dried-anchovy', desc: 'Grado AAA, secado solar, 0% formalina' },
        { label: 'Calamar Seco al Sol (Cumi Sero)', path: '/products/dried-squid', desc: 'Calamar entero seco, humedad <14%' },
        { label: 'Camarón Seco Premium (Ebi)', path: '/products/dried-shrimp', desc: 'Limpio, sin cabeza, color rojo natural' },
        { label: 'Filete Salado (Jambal Roti)', path: '/products/dried-fish', desc: 'Filete grueso gourmet curado en sal marina' },
        { label: 'Buche de Pescado Premium (Fish Maw)', path: '/products/fish-maw', desc: 'Alto colágeno, envasado al vacío' },
        { label: 'Pepino de Mar Seco (Teripang)', path: '/products/sea-cucumber', desc: 'Grado premium silvestre de exportación' }
      ]
    },
    hero: {
      welcomeTo: 'Bienvenido a',
      stats: [
        { value: '1,000+ Ton', label: 'Suministro Mensual' },
        { value: 'Certificado SFDA', label: 'Seguridad Alimentaria' },
        { value: '25+ Especies', label: 'Variedades Marinas' },
        { value: 'Desde 2015', label: 'Trayectoria Confiable' }
      ]
    },
    aboutIntro: {
      badge: 'INTRODUCCIÓN CORPORATIVA',
      title: 'Dried Seafood Global — Operado por PT Samdura Bara Persada',
      desc: 'Plataforma especializada en exportación de pescados y mariscos secos de Indonesia que conecta directamente con importadores internacionales bajo control estricto de humedad y certificación sanitaria BKIPM.',
      legalEntity: 'Entidad Operadora Oficial: PT Samdura Bara Persada',
      learnMore: 'Conocer Perfil Corporativo Completo',
      marqueeBadge: 'ACREDITACIÓN GLOBAL Y ECOSISTEMA MARÍTIMO',
      marqueeTitle: 'Certificaciones, Puertos Globales y Estándares Oficiales',
      viewFullProfile: 'Ver Perfil Corporativo'
    },
    commodities: {
      topProduct: 'Destacado',
      viewAllProducts: 'Ver Todos los Productos de Exportación',
      showingCount: (c, t) => `Mostrando ${c} de ${t} productos destacados`
    },
    workflow: {
      badge: 'FLUJO DE EXPORTACIÓN ESTÁNDAR (SOP)',
      title: 'Proceso Comercial Estructurado Bajo Normas Globales',
      prevBtn: '← Paso Anterior',
      nextBtn: 'Siguiente Paso'
    },
    shipping: {
      badge: 'SOCIOS DE LOGÍSTICA Y TRANSPORTE GLOBAL',
      title: 'Socios de Carga Aérea y Marítima',
      oceanTitle: 'Transporte Marítimo en Contenedores (FCL & LCL)',
      oceanCta: 'Cotizar Contenedor FCL'
    },
    gallery: {
      badge: 'DOCUMENTACIÓN DE CAMPO Y CALIDAD AUTÉNTICA',
      title: 'Galería de Instalaciones y Envíos de Exportación',
      viewAllBtn: (count) => `Ver Todas las Instalaciones y Documentación (${count} Fotos)`
    },
    footer: {
      standardTitle: 'Estándar Internacional de Seguridad Alimentaria y Exportación',
      rfqBtn: 'Solicitar Cotización (RFQ)',
      allProductsBtn: 'Ver Catálogo Completo →',
      backToTop: 'Volver Arriba',
      rightsReserved: 'Todos los Derechos Reservados. Exportador Oficial de Mariscos de Indonesia.'
    },
    notFound: {
      statusBadge: 'HTTP 404 • Ruta No Localizada',
      heading: 'Página No Encontrada',
      backHome: 'Volver al Inicio',
      exploreCommodities: 'Explorar Productos',
      contactDesk: 'Contactar Mesa Comercial'
    },
    seo: {
      homeTitle: 'Dried Seafood Global - Proveedor Certificado de Pescado y Mariscos Secos de Indonesia',
      homeDesc: 'Proveedor directo de anchoa seca indonesia, pescado salado, calamar seco y buches de pescado. Certificación HACCP Grado A y BKIPM.',
      notFoundTitle: '404 - Página No Encontrada | Dried Seafood Global'
    }
  },
  fr: {
    common: {
      home: 'Accueil',
      products: 'Produits',
      about: 'À propos',
      articles: 'Articles',
      contactUs: 'Contactez-nous',
      requestQuote: 'Demander un Devis',
      requestSample: 'Demander un Échantillon',
      viewDetails: 'Voir Détails',
      viewAllCatalog: 'Voir Tout le Catalogue',
      viewAllProducts: 'Voir Tous les Produits',
      eCatalog: 'E-Catalogue',
      backToHome: 'Retour à l’Accueil',
      backToCatalog: 'Retour au Catalogue',
      loadingSupabase: 'Chargement des données depuis Supabase...',
      close: 'Fermer',
      resetFilters: 'Réinitialiser',
      whatsapp: 'WhatsApp',
      readBtn: 'Lire',
      readArticle: 'Lire l’Article',
      visitPage: 'Visiter la Page',
      share: 'Partager',
      linkCopied: 'Lien Copié !',
      hotlineLabel: 'Ligne Directe',
      allProducts: 'Tous les Produits',
      allTopics: 'Tous les Sujets'
    },
    navbar: {
      verifiedBuyers: 'Acheteurs Vérifiés en Ligne',
      selectLanguage: 'Choisir la Langue',
      exportCommodities: 'Produits d’Exportation',
      productsCatalog: 'Catalogue Produits',
      aboutCompany: 'À Propos de l’Entreprise',
      productSubmenu: [
        { label: 'Tous les Produits d’Exportation', path: '/products', desc: 'Catalogue B2B complet et spécifications' },
        { label: 'Anchois Blancs Séchés (Teri Nasi)', path: '/products/dried-anchovy', desc: 'Qualité AAA, séchage solaire, 0% formol' },
        { label: 'Calmars Séchés au Soleil (Cumi Sero)', path: '/products/dried-squid', desc: 'Calmars entiers séchés, humidité <14%' },
        { label: 'Crevettes Séchées Premium (Ebi)', path: '/products/dried-shrimp', desc: 'Propres, étêtées, couleur rouge naturelle' },
        { label: 'Filets de Poisson Salé (Jambal Roti)', path: '/products/dried-fish', desc: 'Filets épais salés au sel marin pur' },
        { label: 'Vessies Natatoires (Fish Maw)', path: '/products/fish-maw', desc: 'Riche en collagène, sous vide' },
        { label: 'Holothuries Séchées (Teripang)', path: '/products/sea-cucumber', desc: 'Qualité export supérieure sauvage' }
      ]
    },
    hero: {
      welcomeTo: 'Bienvenue chez',
      stats: [
        { value: '1 000+ Tonnes', label: 'Capacité Mensuelle' },
        { value: 'Certifié SFDA', label: 'Sécurité Alimentaire' },
        { value: '25+ Espèces', label: 'Produits de la Mer' },
        { value: 'Depuis 2015', label: 'Expertise Reconnue' }
      ]
    },
    aboutIntro: {
      badge: 'PRÉSENTATION DE L’ENTREPRISE',
      title: 'Dried Seafood Global — Exploité par PT Samdura Bara Persada',
      desc: 'Plateforme indonésienne d’exportation de poissons séchés et fruits de mer fournissant importateurs, grossistes et industriels avec contrôle d’humidité et certificats sanitaires BKIPM.',
      legalEntity: 'Entité Officielle : PT Samdura Bara Persada',
      learnMore: 'Découvrir le Profil Complet',
      marqueeBadge: 'ACCRÉDITATION MONDIALE & ÉCOSYSTÈME MARITIME',
      marqueeTitle: 'Conformité Certifiée, Ports Mondiaux & Normes Officielles',
      viewFullProfile: 'Voir le Profil Complet'
    },
    commodities: {
      topProduct: 'Produit Phare',
      viewAllProducts: 'Voir Tous les Produits d’Exportation',
      showingCount: (c, t) => `Affichage de ${c} sur ${t} produits phares`
    },
    workflow: {
      badge: 'PROCÉDURE D’EXPORTATION (SOP)',
      title: 'Processus Commercial Structuré Selon les Normes Mondiales',
      prevBtn: '← Étape Précédente',
      nextBtn: 'Étape Suivante'
    },
    shipping: {
      badge: 'PARTENAIRES LOGISTIQUES & FRET MONDIAL',
      title: 'Partenaires de Fret International',
      oceanTitle: 'Transport Maritime par Conteneur (FCL & LCL)',
      oceanCta: 'Devis Conteneur FCL'
    },
    gallery: {
      badge: 'DOCUMENTATION TERRAIN & QUALITÉ AUTHENTIQUE',
      title: 'Galerie des Installations et Expéditions',
      viewAllBtn: (count) => `Voir Toutes les Installations & Photos (${count})`
    },
    footer: {
      standardTitle: 'Norme Internationale de Sécurité Alimentaire & Exportation',
      rfqBtn: 'Demander un Devis (RFQ)',
      allProductsBtn: 'Voir Tout le Catalogue →',
      backToTop: 'Haut de page',
      rightsReserved: 'Tous Droits Réservés. Exportateur Indonésien de Produits de la Mer.'
    },
    notFound: {
      statusBadge: 'HTTP 404 • Route Introuvable',
      heading: 'Page Non Trouvée',
      backHome: 'Retour à l’Accueil',
      exploreCommodities: 'Explorer les Produits',
      contactDesk: 'Contacter le Bureau Export'
    },
    seo: {
      homeTitle: 'Dried Seafood Global - Fournisseur Agréé de Poissons Séchés & Produits Halieutiques d\'Indonésie',
      homeDesc: 'Fournisseur direct d\'anchois séchés indonésiens, poissons salés, calmars séchés et vessies natatoires. Certifié HACCP Grade A et BKIPM.',
      notFoundTitle: '404 - Page Non Trouvée | Dried Seafood Global'
    }
  },
  de: {
    common: {
      home: 'Startseite',
      products: 'Produkte',
      about: 'Über uns',
      articles: 'Artikel',
      contactUs: 'Kontakt',
      requestQuote: 'Angebot anfordern',
      requestSample: 'Muster anfordern',
      viewDetails: 'Details ansehen',
      viewAllCatalog: 'Gesamtkatalog',
      viewAllProducts: 'Alle Produkte ansehen',
      eCatalog: 'E-Katalog',
      backToHome: 'Zur Startseite',
      backToCatalog: 'Zurück zum Katalog',
      loadingSupabase: 'Daten werden aus Supabase geladen...',
      close: 'Schließen',
      resetFilters: 'Zurücksetzen',
      whatsapp: 'WhatsApp',
      readBtn: 'Lesen',
      readArticle: 'Artikel lesen',
      visitPage: 'Seite öffnen',
      share: 'Teilen',
      linkCopied: 'Link kopiert!',
      hotlineLabel: 'Hotline',
      allProducts: 'Alle Produkte',
      allTopics: 'Alle Themen'
    },
    navbar: {
      verifiedBuyers: 'Verifizierte Einkäufer Online',
      selectLanguage: 'Sprache wählen',
      exportCommodities: 'Exportprodukte',
      productsCatalog: 'Produktkatalog',
      aboutCompany: 'Über das Unternehmen',
      productSubmenu: [
        { label: 'Alle Exportprodukte', path: '/products', desc: 'Vollständiger B2B-Katalog & Spezifikationen' },
        { label: 'Getrocknete Sardellen (Teri Nasi)', path: '/products/dried-anchovy', desc: 'Güteklasse AAA, Solar-Dome-getrocknet, 0% Formalin' },
        { label: 'Sonnengetrockneter Tintenfisch', path: '/products/dried-squid', desc: 'Ganz getrocknet, Feuchtigkeit <14%' },
        { label: 'Getrocknete Garnelen (Ebi)', path: '/products/dried-shrimp', desc: 'Sauber, ohne Kopf, natürliche Farbe' },
        { label: 'Gesalzener Fischfilet (Jambal Roti)', path: '/products/dried-fish', desc: 'Dicke Filets in Meersalz gereift' },
        { label: 'Premium Fischblasen (Fish Maw)', path: '/products/fish-maw', desc: 'Kollagenreich, vakuumverpackt' },
        { label: 'Getrocknete Seegurken (Teripang)', path: '/products/sea-cucumber', desc: 'Wildfang in Premium-Exportqualität' }
      ]
    },
    hero: {
      welcomeTo: 'Willkommen bei',
      stats: [
        { value: '1.000+ Tonnen', label: 'Monatliche Kapazität' },
        { value: 'SFDA Zertifiziert', label: 'Lebensmittelsicherheit' },
        { value: '25+ Arten', label: 'Meeresfrüchte-Sortiment' },
        { value: 'Seit 2015', label: 'Vertrauenswürdige Erfahrung' }
      ]
    },
    aboutIntro: {
      badge: 'UNTERNEHMENSVORSTELLUNG',
      title: 'Dried Seafood Global — Betrieben durch PT Samdura Bara Persada',
      desc: 'Führende indonesische B2B-Exportplattform für Trockenfisch und getrocknete Meeresfrüchte mit standardisierter Feuchtigkeitskontrolle und offizieller BKIPM-Quarantäne-Zertifizierung.',
      legalEntity: 'Offizielle Betreibergesellschaft: PT Samdura Bara Persada',
      learnMore: 'Mehr über das Unternehmensprofil erfahren',
      marqueeBadge: 'GLOBALE AKKREDITIERUNG & MARITIMES ÖKOSYSTEM',
      marqueeTitle: 'Zertifizierte Standards, Welthäfen & Compliance',
      viewFullProfile: 'Vollständiges Firmenprofil ansehen'
    },
    commodities: {
      topProduct: 'Top-Produkt',
      viewAllProducts: 'Alle Exportprodukte ansehen',
      showingCount: (c, t) => `${c} von ${t} Exportprodukten angezeigt`
    },
    workflow: {
      badge: 'STANDARD-EXPORTVERFAHREN (SOP)',
      title: 'Strukturierter Handelsprozess nach globalen Standards',
      prevBtn: '← Vorheriger Schritt',
      nextBtn: 'Nächster Schritt'
    },
    shipping: {
      badge: 'GLOBALE FRACHT- & LOGISTIKPARTNER',
      title: 'Internationale Luft- & Seefrachtpartner',
      oceanTitle: 'Seecontainer-Versand (FCL & LCL)',
      oceanCta: 'Container-Angebot anfordern'
    },
    gallery: {
      badge: 'FELDDKUMENTATION & AUTHENTISCHE QUALITÄT',
      title: 'Anlagen- & Exportversand-Galerie',
      viewAllBtn: (count) => `Alle Verarbeitungsanlagen & Fotos ansehen (${count})`
    },
    footer: {
      standardTitle: 'Internationaler Lebensmittelsicherheits- & Exportstandard',
      rfqBtn: 'Angebot anfordern (RFQ)',
      allProductsBtn: 'Gesamten Produktkatalog ansehen →',
      backToTop: 'Nach oben',
      rightsReserved: 'Alle Rechte vorbehalten. Indonesischer Meeresfrüchte-Exporteur.'
    },
    notFound: {
      statusBadge: 'HTTP 404 • Route nicht gefunden',
      heading: 'Seite nicht gefunden',
      backHome: 'Zur Startseite',
      exploreCommodities: 'Produkte entdecken',
      contactDesk: 'Handelsbüro kontaktieren'
    },
    seo: {
      homeTitle: 'Dried Seafood Global - Zertifizierter Lieferant für Indonesischen Trockenfisch & Meeresfrüchte',
      homeDesc: 'Direktlieferant für indonesische getrocknete Sardellen (Teri Nasi), gesalzenen Fisch, getrockneten Tintenfisch und Fischblasen. HACCP Klasse A und BKIPM-zertifiziert.',
      notFoundTitle: '404 - Seite nicht gefunden | Dried Seafood Global'
    }
  },
  vi: {
    common: {
      home: 'Trang chủ',
      products: 'Sản phẩm',
      about: 'Giới thiệu',
      articles: 'Bài viết',
      contactUs: 'Liên hệ',
      requestQuote: 'Yêu cầu báo giá',
      requestSample: 'Yêu cầu mẫu thử',
      viewDetails: 'Xem chi tiết',
      viewAllCatalog: 'Xem toàn bộ danh mục',
      viewAllProducts: 'Xem tất cả sản phẩm',
      eCatalog: 'E-Catalog',
      backToHome: 'Về trang chủ',
      backToCatalog: 'Quay lại danh mục',
      loadingSupabase: 'Đang tải dữ liệu từ Supabase...',
      close: 'Đóng',
      resetFilters: 'Đặt lại',
      whatsapp: 'WhatsApp',
      readBtn: 'Đọc',
      readArticle: 'Đọc bài viết',
      visitPage: 'Mở trang',
      share: 'Chia sẻ',
      linkCopied: 'Đã sao chép!',
      hotlineLabel: 'Hotline',
      allProducts: 'Tất cả sản phẩm',
      allTopics: 'Tất cả chủ đề'
    },
    navbar: {
      verifiedBuyers: 'Khách hàng xác thực đang trực tuyến',
      selectLanguage: 'Chọn Ngôn Ngữ',
      exportCommodities: 'Mặt hàng xuất khẩu',
      productsCatalog: 'Danh mục sản phẩm',
      aboutCompany: 'Về công ty',
      productSubmenu: [
        { label: 'Tất cả mặt hàng xuất khẩu', path: '/products', desc: 'Danh mục B2B đầy đủ & thông số kỹ thuật' },
        { label: 'Cá cơm khô trắng (Teri Nasi)', path: '/products/dried-anchovy', desc: 'Hạng AAA, sấy năng lượng mặt trời, 0% formalin' },
        { label: 'Mực khô phơi nắng (Cumi Sero)', path: '/products/dried-squid', desc: 'Mực nguyên con, độ ẩm <14%' },
        { label: 'Tôm khô biển cao cấp (Ebi)', path: '/products/dried-shrimp', desc: 'Sạch vỏ, màu đỏ tự nhiên' },
        { label: 'Cá muối phi lê (Jambal Roti)', path: '/products/dried-fish', desc: 'Thịt dày ướp muối biển tự nhiên' },
        { label: 'Bong bóng cá cao cấp (Fish Maw)', path: '/products/fish-maw', desc: 'Giàu collagen, đóng gói hút chân không' },
        { label: 'Hải sâm khô tự nhiên (Teripang)', path: '/products/sea-cucumber', desc: 'Hàng xuất khẩu cao cấp đánh bắt tự nhiên' }
      ]
    },
    hero: {
      welcomeTo: 'Chào mừng đến với',
      stats: [
        { value: '1.000+ Tấn', label: 'Nguồn cung hàng tháng' },
        { value: 'Chứng nhận SFDA', label: 'An toàn thực phẩm' },
        { value: '25+ Loài', label: 'Thủy hải sản đa dạng' },
        { value: 'Từ 2015', label: 'Uy tín lâu năm' }
      ]
    },
    aboutIntro: {
      badge: 'GIỚI THIỆU DOANH NGHIỆP',
      title: 'Dried Seafood Global — Vận hành bởi PT Samdura Bara Persada',
      desc: 'Nền tảng xuất khẩu thủy hải sản khô Indonesia kết nối trực tiếp nhà nhập khẩu toàn cầu với quy trình kiểm soát độ ẩm tiêu chuẩn và chứng nhận kiểm dịch BKIPM.',
      legalEntity: 'Pháp nhân chính thức: PT Samdura Bara Persada',
      learnMore: 'Tìm hiểu hồ sơ năng lực đầy đủ',
      marqueeBadge: 'CHỨNG NHẬN TOÀN CẦU & HỆ SINH THÁI HÀNG HẢI',
      marqueeTitle: 'Tuân thủ tiêu chuẩn, Cảng biển & Chứng nhận chính thức',
      viewFullProfile: 'Xem hồ sơ doanh nghiệp'
    },
    commodities: {
      topProduct: 'Sản phẩm chủ lực',
      viewAllProducts: 'Xem tất cả sản phẩm xuất khẩu',
      showingCount: (c, t) => `Hiển thị ${c} trên tổng số ${t} mặt hàng xuất khẩu`
    },
    workflow: {
      badge: 'QUY TRÌNH XUẤT KHẨU CHUẨN (SOP)',
      title: 'Quy trình thương mại quốc tế bài bản',
      prevBtn: '← Bước trước',
      nextBtn: 'Bước tiếp theo'
    },
    shipping: {
      badge: 'ĐỐI TÁC VẬN TẢI & LOGISTICS TOÀN CẦU',
      title: 'Đối tác vận chuyển hàng không & đường biển',
      oceanTitle: 'Vận chuyển container đường biển (FCL & LCL)',
      oceanCta: 'Báo giá container FCL'
    },
    gallery: {
      badge: 'TƯ LIỆU THỰC TẾ & CHẤT LƯỢNG XÁC THỰC',
      title: 'Thư viện nhà máy & Đóng hàng xuất khẩu',
      viewAllBtn: (count) => `Xem tất cả cơ sở chế biến & hình ảnh (${count} ảnh)`
    },
    footer: {
      standardTitle: 'Tiêu chuẩn An toàn Thực phẩm & Xuất khẩu Quốc tế',
      rfqBtn: 'Yêu cầu báo giá (RFQ)',
      allProductsBtn: 'Xem tất cả danh mục sản phẩm →',
      backToTop: 'Lên đầu trang',
      rightsReserved: 'Bản quyền được bảo lưu. Nhà xuất khẩu thủy hải sản Indonesia.'
    },
    notFound: {
      statusBadge: 'HTTP 404 • Không tìm thấy đường dẫn',
      heading: 'Không tìm thấy trang yêu cầu',
      backHome: 'Quay về trang chủ',
      exploreCommodities: 'Khám phá sản phẩm',
      contactDesk: 'Liên hệ phòng xuất khẩu'
    },
    seo: {
      homeTitle: 'Dried Seafood Global - Doanh Nghiệp Xuất Khẩu Thủy Hải Sản Khô & Cá Muối Indonesia Chính Thức',
      homeDesc: 'Xuất khẩu trực tiếp cá cơm khô trắng Indonesia (teri nasi), cá mặn, mực khô và bong bóng cá. Chứng nhận HACCP Hạng A và kiểm dịch BKIPM.',
      notFoundTitle: '404 - Không tìm thấy trang | Dried Seafood Global'
    }
  },
  ru: {
    common: {
      home: 'Главная',
      products: 'Продукция',
      about: 'О компании',
      articles: 'Статьи',
      contactUs: 'Связаться с нами',
      requestQuote: 'Запросить цену',
      requestSample: 'Заказать образец',
      viewDetails: 'Подробнее',
      viewAllCatalog: 'Весь каталог',
      viewAllProducts: 'Все товары',
      eCatalog: 'Электронный каталог',
      backToHome: 'На главную',
      backToCatalog: 'Назад в каталог',
      loadingSupabase: 'Загрузка данных из Supabase...',
      close: 'Закрыть',
      resetFilters: 'Сбросить',
      whatsapp: 'WhatsApp',
      readBtn: 'Читать',
      readArticle: 'Читать статью',
      visitPage: 'Открыть страницу',
      share: 'Поделиться',
      linkCopied: 'Ссылка скопирована!',
      hotlineLabel: 'Горячая линия',
      allProducts: 'Все товары',
      allTopics: 'Все темы'
    },
    navbar: {
      verifiedBuyers: 'Проверенные покупатели онлайн',
      selectLanguage: 'Выбрать язык',
      exportCommodities: 'Экспортные позиции',
      productsCatalog: 'Каталог продукции',
      aboutCompany: 'О компании',
      productSubmenu: [
        { label: 'Вся экспортная продукция', path: '/products', desc: 'Полный B2B каталог и спецификации' },
        { label: 'Сушеный белый анчоус (Teri Nasi)', path: '/products/dried-anchovy', desc: 'Сорт AAA, солнечная сушка, 0% формалина' },
        { label: 'Сушеный кальмар (Cumi Sero)', path: '/products/dried-squid', desc: 'Цельный сушеный кальмар, влажность <14%' },
        { label: 'Сушеная морская креветка (Ebi)', path: '/products/dried-shrimp', desc: 'Очищенная, натуральный красный цвет' },
        { label: 'Соленое филе рыбы (Jambal Roti)', path: '/products/dried-fish', desc: 'Толстое филе морского посола' },
        { label: 'Премиальные рыбьи пузыри (Fish Maw)', path: '/products/fish-maw', desc: 'Высокий коллаген, вакуумная упаковка' },
        { label: 'Сушеный морской огурец (Teripang)', path: '/products/sea-cucumber', desc: 'Дикий трепанг высшего экспортного сорта' }
      ]
    },
    hero: {
      welcomeTo: 'Добро пожаловать в',
      stats: [
        { value: '1 000+ тонн', label: 'Ежемесячные поставки' },
        { value: 'Сертификация SFDA', label: 'Безопасность продукции' },
        { value: '25+ видов', label: 'Ассортимент морепродуктов' },
        { value: 'С 2015 года', label: 'Проверенная репутация' }
      ]
    },
    aboutIntro: {
      badge: 'О КОМПАНИИ',
      title: 'Dried Seafood Global — под управлением PT Samdura Bara Persada',
      desc: 'Индонезийский экспортер сушеной рыбы и морепродуктов, поставляющий продукцию международным импортерам и дистрибьюторам со строгим контролем влажности и сертификацией BKIPM.',
      legalEntity: 'Официальное юридическое лицо: PT Samdura Bara Persada',
      learnMore: 'Узнать подробнее о компании',
      marqueeBadge: 'МЕЖДУНАРОДНАЯ АККРЕДИТАЦИЯ И ЛОГИСТИКА',
      marqueeTitle: 'Сертифицированное соответствие, порты и стандарты',
      viewFullProfile: 'Профиль компании'
    },
    commodities: {
      topProduct: 'Хит экспорта',
      viewAllProducts: 'Смотреть все экспортные товары',
      showingCount: (c, t) => `Показано ${c} из ${t} позиций`
    },
    workflow: {
      badge: 'СТАНДАРТНЫЙ ЭКСПОРТНЫЙ ПРОЦЕСС (SOP)',
      title: 'Структурированный экспорт по мировым стандартам',
      prevBtn: '← Предыдущий шаг',
      nextBtn: 'Следующий шаг'
    },
    shipping: {
      badge: 'МЕЖДУНАРОДНЫЕ ПАРТНЕРЫ ПО ДОСТАВКЕ',
      title: 'Партнеры по авиа- и морским перевозкам',
      oceanTitle: 'Морские контейнерные перевозки (FCL и LCL)',
      oceanCta: 'Запросить ставку FCL'
    },
    gallery: {
      badge: 'ДОКУМЕНТАЦИЯ И КОНТРОЛЬ КАЧЕСТВА',
      title: 'Галерея производства и отгрузок',
      viewAllBtn: (count) => `Смотреть все цеха и фотоотчеты (${count} фото)`
    },
    footer: {
      standardTitle: 'Международные стандарты качества и безопасности пищевых продуктов',
      rfqBtn: 'Запросить цену (RFQ)',
      allProductsBtn: 'Смотреть весь каталог →',
      backToTop: 'Наверх',
      rightsReserved: 'Все права защищены. Официальный экспортер морепродуктов Индонезии.'
    },
    notFound: {
      statusBadge: 'HTTP 404 • Страница не найдена',
      heading: 'Страница не найдена',
      backHome: 'Вернуться на главную',
      exploreCommodities: 'Смотреть каталог',
      contactDesk: 'Связаться с отделом экспорта'
    },
    seo: {
      homeTitle: 'Dried Seafood Global - Официальный Экспортер Индонезийской Сушеной Рыбы и Морепродуктов',
      homeDesc: 'Прямой экспортер индонезийского сушеного анчоуса, соленой рыбы, сушеного кальмара и рыбьих пузырей. Сертифицировано HACCP Grade A и BKIPM.',
      notFoundTitle: '404 - Страница не найдена | Dried Seafood Global'
    }
  }
};

function mergeDeep<T extends Record<string, any>>(base: T, override?: DeepPartial<T>): T {
  if (!override) return base;
  const result: any = { ...base };
  for (const key of Object.keys(override) as (keyof T)[]) {
    const val = override[key];
    if (val === undefined) continue;
    const baseVal = base[key];
    if (
      val &&
      typeof val === 'object' &&
      !Array.isArray(val) &&
      typeof val !== 'function' &&
      baseVal &&
      typeof baseVal === 'object' &&
      !Array.isArray(baseVal)
    ) {
      result[key] = mergeDeep(baseVal, val as any);
    } else {
      result[key] = val;
    }
  }
  return result as T;
}

const RESOLVED_CACHE: Partial<Record<SupportedLanguage, UiCopy>> = {
  en: EN_COPY
};

export function getUiCopy(lang: SupportedLanguage): UiCopy {
  const cached = RESOLVED_CACHE[lang];
  if (cached) return cached;
  const built = mergeDeep(EN_COPY, LOCALE_OVERRIDES[lang]);
  RESOLVED_CACHE[lang] = built;
  return built;
}
