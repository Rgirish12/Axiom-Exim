import type { Locale } from './utils';
import type { ProductSlug } from '../data/site';

export interface ProductTranslation {
  slug: ProductSlug;
  name: string;
  category: string;
  shortDesc: string;
  buyerSegment: string;
  detailDesc: string;
}

export interface ServiceTranslation {
  id: string;
  title: string;
  summary: string;
  detail: string;
}

export interface CoreValueTranslation {
  title: string;
  description: string;
}

export interface TranslationSchema {
  langLabel: string;
  switchLabel: string;
  nav: {
    home: string;
    about: string;
    products: string;
    contact: string;
    quoteCta: string;
    openMenu: string;
    closeMenu: string;
  };
  seo: {
    home: { title: string; description: string };
    about: { title: string; description: string };
    products: { title: string; description: string };
    contact: { title: string; description: string };
  };
  common: {
    tagline: string;
    requestQuote: string;
    whatsappBtn: string;
    whatsappFloatLabel: string;
    viewAllProducts: string;
    requestSpecsQuote: string;
    learnMore: string;
    disclaimerTitle: string;
    disclaimerText: string;
    indiaLocation: string;
    phoneLabel: string;
    emailLabel: string;
    addressLabel: string;
    otherProductsTitle: string;
    otherProductsDesc: string;
    otherProductsCta: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subtext: string;
    portCaption: string;
    highlights: { label: string; value: string }[];
  };
  home: {
    productsEyebrow: string;
    productsTitle: string;
    productsSubtitle: string;
    servicesEyebrow: string;
    servicesTitle: string;
    servicesSubtitle: string;
    whyEyebrow: string;
    whyTitle: string;
    whySubtitle: string;
    marketsEyebrow: string;
    marketsTitle: string;
    marketsSubtitle: string;
    marketsNote: string;
    processEyebrow: string;
    processTitle: string;
    processSteps: { step: string; title: string; desc: string }[];
    ctaEyebrow: string;
    ctaTitle: string;
    ctaSubtitle: string;
  };
  about: {
    pageEyebrow: string;
    heading: string;
    paragraphs: string[];
    missionLabel: string;
    missionText: string;
    visionLabel: string;
    visionText: string;
    valuesEyebrow: string;
    valuesTitle: string;
    values: CoreValueTranslation[];
    closingLine: string;
    originEyebrow: string;
    originTitle: string;
    originText: string;
  };
  productsPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    portfolioTitle: string;
    portfolioSubtitle: string;
    buyerLabel: string;
    servicesEyebrow: string;
    servicesTitle: string;
    servicesSubtitle: string;
    marketsTitle: string;
  };
  products: ProductTranslation[];
  services: ServiceTranslation[];
  whyChooseUs: { title: string; desc: string }[];
  markets: { name: string; region: string }[];
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    directTitle: string;
    directSubtitle: string;
    whatsappCardTitle: string;
    whatsappCardDesc: string;
    formTitle: string;
    formSubtitle: string;
    fields: {
      name: string;
      company: string;
      country: string;
      email: string;
      whatsapp: string;
      product: string;
      quantity: string;
      specifications: string;
      destination: string;
      message: string;
    };
    placeholders: {
      name: string;
      company: string;
      country: string;
      email: string;
      whatsapp: string;
      productSelect: string;
      quantity: string;
      specifications: string;
      destination: string;
      message: string;
    };
    productOtherOption: string;
    optionalTag: string;
    submitBtn: string;
    submittingBtn: string;
    privacyNote: string;
    validation: {
      required: string;
      emailInvalid: string;
      whatsappInvalid: string;
      formErrorSummary: string;
    };
    successTitle: string;
    successBody: string;
    errorTitle: string;
    errorBody: string;
    unconfiguredTitle: string;
    unconfiguredBody: string;
    sendViaWhatsapp: string;
    sendViaEmail: string;
  };
  footer: {
    aboutSnippet: string;
    quickLinks: string;
    productsHeading: string;
    contactHeading: string;
    marketsNote: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationSchema> = {
  en: {
    langLabel: 'EN',
    switchLabel: 'मराठी',
    nav: {
      home: 'Home',
      about: 'About Us',
      products: 'Services / Products',
      contact: 'Contact Us',
      quoteCta: 'Request a Quote',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    seo: {
      home: {
        title: 'Axiom Exim | Agricultural & Food Products Exporter from India',
        description:
          'Axiom Exim is an India-based import and export company in Savda, Jalgaon, Maharashtra supplying Fresh Bananas, Banana Chips, Banana Powder, Turmeric Powder, Moringa Powder and other agricultural and food products.',
      },
      about: {
        title: 'About Us | Axiom Exim – Beyond Borders, Building Trust',
        description:
          'Learn about Axiom Exim, our mission, vision, and core values connecting Indian agricultural products, food products and quality suppliers with international markets.',
      },
      products: {
        title: 'Products & Export Services | Axiom Exim India',
        description:
          'Explore Fresh Bananas, Banana Chips, Banana Powder, Turmeric Powder, Moringa Powder and international trade, global sourcing, and import-export services from Axiom Exim.',
      },
      contact: {
        title: 'Contact Us & Request a Quote | Axiom Exim',
        description:
          'Send a B2B product enquiry to Axiom Exim in Savda, Jalgaon district, Maharashtra, India. Phone & WhatsApp: +91 81499 36359 | Email: axiomexim18@gmail.com.',
      },
    },
    common: {
      tagline: 'Delivering Quality Across Borders',
      requestQuote: 'Request a Quote',
      whatsappBtn: 'WhatsApp Enquiry',
      whatsappFloatLabel: 'Chat with Axiom Exim on WhatsApp',
      viewAllProducts: 'Explore Products & Services',
      requestSpecsQuote: 'Request Specs & Quote',
      learnMore: 'Learn More About Us',
      disclaimerTitle: 'Supply Confirmation Note',
      disclaimerText:
        'Product specifications, availability, minimum order quantities and packaging are subject to confirmation based on buyer requirements.',
      indiaLocation: 'Savda, Jalgaon, Maharashtra, India',
      phoneLabel: 'Phone & WhatsApp',
      emailLabel: 'Email',
      addressLabel: 'Address',
      otherProductsTitle: 'Other Agricultural & Food Products',
      otherProductsDesc:
        'Beyond our core highlights, Axiom Exim also sources and supplies other agricultural and food products from India based on buyer enquiries and specifications.',
      otherProductsCta: 'Enquire About Your Requirement',
    },
    hero: {
      eyebrow: 'India · Global Import & Export',
      headline: 'Exporting Quality Indian Agricultural & Food Products Across Borders',
      subtext:
        'Delivering Quality Across Borders — connecting international importers, wholesalers, distributors, supermarket chains, and food manufacturers with reliable Indian sourcing from Savda, Jalgaon district, Maharashtra.',
      portCaption: 'International Maritime Export Logistics',
      highlights: [
        { label: 'Headquarters', value: 'Savda, Jalgaon, India' },
        { label: 'Core Focus', value: 'Agri & Food Products' },
        { label: 'Trade Model', value: 'Import, Export & Sourcing' },
        { label: 'Buyer Response', value: 'Direct B2B Coordination' },
      ],
    },
    home: {
      productsEyebrow: 'Product Portfolio',
      productsTitle: 'Indian Agricultural & Food Products for Global Trade',
      productsSubtitle:
        'Focused on consistent buyer-aligned sourcing across fresh produce, dehydrated ingredients, and spice categories.',
      servicesEyebrow: 'Our Services',
      servicesTitle: 'End-to-End Import, Export & Sourcing Coordination',
      servicesSubtitle:
        'Structured trade support from initial product enquiry and competitive quotation through documentation and logistics.',
      whyEyebrow: 'Why Choose Axiom Exim',
      whyTitle: 'Built for Trust, Transparency & Long-Term Trade',
      whySubtitle:
        'We approach every buyer requirement with clear communication, dependable coordination, and respect for international trade expectations.',
      marketsEyebrow: 'Markets Served & Targeted',
      marketsTitle: 'Connecting Indian Supply to International Markets',
      marketsSubtitle:
        'We actively serve or target enquiries from global buyers across the Middle East, Europe, North America, and other international destinations.',
      marketsNote:
        'Regions listed reflect markets served or targeted by Axiom Exim for international trade partnerships and buyer enquiries.',
      processEyebrow: 'How We Work',
      processTitle: 'Simple, Transparent B2B Enquiry Process',
      processSteps: [
        {
          step: '01',
          title: 'Share Your Requirement',
          desc: 'Tell us your product, expected quantity, packaging preference, and destination port via our enquiry form or WhatsApp.',
        },
        {
          step: '02',
          title: 'Quotation & Alignment',
          desc: 'We review buyer specifications and coordinate competitive export quotations, availability, and confirmation details.',
        },
        {
          step: '03',
          title: 'Documentation & Logistics',
          desc: 'Once confirmed, we coordinate sourcing, export documentation, packaging alignment, and buyer-supplier logistics.',
        },
      ],
      ctaEyebrow: 'Start a Trade Conversation',
      ctaTitle: 'Looking for a Reliable Indian Agricultural & Food Export Partner?',
      ctaSubtitle:
        'Share your product requirements, target destination, and packaging needs. Our team responds directly to genuine B2B enquiries.',
    },
    about: {
      pageEyebrow: 'About Axiom Exim',
      heading: 'Beyond Borders, Building Trust.',
      paragraphs: [
        'Welcome to AXIOM EXIM, an India-based Import & Export company committed to connecting Indian agricultural products, food products and quality suppliers with international markets.',
        'We specialize in sourcing and supplying quality products from India to global buyers, importers, wholesalers, distributors and food manufacturers.',
        'Our product portfolio includes Fresh Bananas, Banana Chips, Banana Powder, Turmeric Powder, Moringa Powder and other agricultural and food products.',
        'At AXIOM EXIM, we believe that successful international trade is built on trust, product quality, transparency and long-term business relationships. We focus on understanding buyer requirements and coordinating reliable sourcing, competitive quotations, export documentation and logistics.',
      ],
      missionLabel: 'Our Mission',
      missionText:
        'To deliver quality Indian products to international markets while building strong, reliable and long-term relationships with global buyers.',
      visionLabel: 'Our Vision',
      visionText:
        'To become a trusted global trading partner representing Indian products in international markets.',
      valuesEyebrow: 'What Guides Us',
      valuesTitle: 'Core Values',
      values: [
        {
          title: 'Quality',
          description: 'Commitment to product quality and buyer specifications.',
        },
        {
          title: 'Trust',
          description: 'Transparent and professional business relationships.',
        },
        {
          title: 'Reliability',
          description: 'Focus on dependable sourcing and supply coordination.',
        },
        {
          title: 'Customer Satisfaction',
          description: 'Understanding and meeting international buyer requirements.',
        },
        {
          title: 'Global Connectivity',
          description: 'Connecting Indian suppliers with worldwide opportunities.',
        },
      ],
      closingLine: 'AXIOM EXIM – Connecting India to the World.',
      originEyebrow: 'Our Base in India',
      originTitle: 'Savda, Tal. Raver, Dist. Jalgaon, Maharashtra',
      originText:
        'Situated in Jalgaon district of Maharashtra, Axiom Exim coordinates directly with Indian suppliers, farmers, and manufacturers to serve international importers, distributors, supermarket chains, and food manufacturers.',
    },
    productsPage: {
      eyebrow: 'Products & Services',
      title: 'Quality Products. Coordinated Global Trade.',
      subtitle:
        'Our portfolio spans core Indian agricultural and food products alongside comprehensive import, export, sourcing, and trade coordination services.',
      portfolioTitle: 'Core Product Portfolio',
      portfolioSubtitle:
        'Select any product below to request current specifications, packaging options, availability, and a tailored quotation.',
      buyerLabel: 'Ideal for',
      servicesEyebrow: 'Trade Capabilities',
      servicesTitle: 'Our Import & Export Services',
      servicesSubtitle:
        'Supporting both international buyers sourcing from India and Indian buyers seeking products from international markets.',
      marketsTitle: 'Markets Served & Targeted',
    },
    products: [
      {
        slug: 'fresh-bananas',
        name: 'Fresh Bananas',
        category: 'Fresh Produce',
        shortDesc:
          'Sourced for international importers, wholesalers, and supermarket chains subject to grade and packing confirmation.',
        buyerSegment: 'Importers, Wholesalers & Supermarket Chains',
        detailDesc:
          'Fresh Indian bananas coordinated directly around buyer specifications, destination market requirements, and export packing confirmations.',
      },
      {
        slug: 'banana-chips',
        name: 'Banana Chips',
        category: 'Value-Added Food',
        shortDesc:
          'Prepared food product suitable for distributors, retail buyers, and bulk wholesale requirements.',
        buyerSegment: 'Distributors, Wholesalers & Retail Buyers',
        detailDesc:
          'Sourced from Indian food suppliers for international distribution. Cut style, seasoning preferences, and bulk or retail packaging are confirmed upon enquiry.',
      },
      {
        slug: 'banana-powder',
        name: 'Banana Powder',
        category: 'Dehydrated Ingredient',
        shortDesc:
          'Agricultural food ingredient supplied for food manufacturers, ingredient distributors, and bulk buyers.',
        buyerSegment: 'Food Manufacturers & Ingredient Distributors',
        detailDesc:
          'Dehydrated banana powder coordinated for food processing and wholesale trade applications. Grade, moisture limits, and pack sizes are confirmed per requirement.',
      },
      {
        slug: 'turmeric-powder',
        name: 'Turmeric Powder',
        category: 'Spices & Ingredients',
        shortDesc:
          'Indian spice supply aligned to international wholesale, food service, and manufacturing specifications.',
        buyerSegment: 'Spice Importers, Wholesalers & Food Manufacturers',
        detailDesc:
          'Turmeric powder sourced through Indian suppliers with specifications, mesh size, colour profile, and packaging confirmed against each buyer enquiry.',
      },
      {
        slug: 'moringa-powder',
        name: 'Moringa Powder',
        category: 'Botanical Ingredient',
        shortDesc:
          'Botanical leaf powder supplied for international food, nutrition, and ingredient trade enquiries.',
        buyerSegment: 'Food Manufacturers, Importers & Wholesalers',
        detailDesc:
          'Moringa leaf powder coordinated from Indian suppliers for global B2B requirements. Product grade, testing requests, and packaging formats are subject to confirmation.',
      },
    ],
    services: [
      {
        id: 'agricultural-exports',
        title: 'Agricultural Exports',
        summary: 'Reliable export coordination for fresh and processed Indian agricultural produce.',
        detail:
          'We connect international buyers with Indian agricultural supply, aligning sourcing, packing expectations, and export coordination.',
      },
      {
        id: 'food-exports',
        title: 'Food Exports',
        summary: 'Quality Indian food products for international markets.',
        detail:
          'Supplying food products and ingredients from India tailored to wholesalers, distributors, retail groups, and food manufacturers abroad.',
      },
      {
        id: 'global-sourcing',
        title: 'Global Sourcing',
        summary: 'Connecting international buyers with Indian manufacturers, farmers and suppliers.',
        detail:
          'Acting as a dedicated sourcing coordinator in India to match buyer product requirements with dependable local producers and suppliers.',
      },
      {
        id: 'import-business',
        title: 'Import Business',
        summary: 'Sourcing products from international markets for Indian buyers.',
        detail:
          'Facilitating international sourcing, supplier communication, and import coordination for Indian businesses seeking global products.',
      },
      {
        id: 'international-trade',
        title: 'International Trade',
        summary: 'Enquiries, quotations, documentation, logistics and buyer-supplier coordination.',
        detail:
          'End-to-end commercial coordination covering requirement assessment, export quotations, paperwork alignment, and shipping follow-through.',
      },
    ],
    whyChooseUs: [
      {
        title: 'Indian Product Sourcing Expertise',
        desc: 'Rooted in Jalgaon district, Maharashtra with practical coordination across Indian agricultural and food suppliers.',
      },
      {
        title: 'Competitive Export Quotations',
        desc: 'Clear, requirement-specific commercial quotations prepared directly against your product, quantity, and destination.',
      },
      {
        title: 'Buyer-Focused Service',
        desc: 'Responsive communication shaped around importer specifications, packaging needs, and market expectations.',
      },
      {
        title: 'Professional Export Coordination',
        desc: 'Disciplined handling of enquiries, quotations, export documentation, logistics planning, and supplier follow-up.',
      },
      {
        title: 'Commitment to Long-Term Partnerships',
        desc: 'Focused on trust, transparency, and repeat business relationships rather than one-time transactions.',
      },
    ],
    markets: [
      { name: 'UAE', region: 'Middle East' },
      { name: 'Saudi Arabia', region: 'Middle East' },
      { name: 'Oman', region: 'Middle East' },
      { name: 'Qatar', region: 'Middle East' },
      { name: 'Kuwait', region: 'Middle East' },
      { name: 'USA', region: 'North America' },
      { name: 'UK', region: 'United Kingdom' },
      { name: 'Other International Markets', region: 'Global Enquiries Welcome' },
    ],
    contact: {
      eyebrow: 'Get in Touch',
      title: 'Request an Export Quotation',
      subtitle:
        'Share your product requirements below for a direct B2B response, or reach Axiom Exim directly by phone, WhatsApp, or email.',
      directTitle: 'Direct Contact Details',
      directSubtitle: 'Speak directly with our trade coordination team in Savda, Jalgaon district.',
      whatsappCardTitle: 'Quick WhatsApp Enquiry',
      whatsappCardDesc:
        'Send your product, quantity, and destination directly to our WhatsApp desk for fast coordination.',
      formTitle: 'B2B Product Enquiry Form',
      formSubtitle:
        'Please include your destination and approximate quantity so we can prepare an accurate response.',
      fields: {
        name: 'Full Name',
        company: 'Company Name',
        country: 'Country',
        email: 'Business Email',
        whatsapp: 'WhatsApp Number',
        product: 'Product Required',
        quantity: 'Quantity Required',
        specifications: 'Specifications or Packaging',
        destination: 'Destination Port / City',
        message: 'Message',
      },
      placeholders: {
        name: 'Your full name',
        company: 'Your company or trading firm',
        country: 'e.g. UAE, UK, USA',
        email: 'name@company.com',
        whatsapp: '+971 / +44 / +1 ...',
        productSelect: 'Select a product',
        quantity: 'e.g. 1 × 20ft FCL / 5 MT / Trial order',
        specifications: 'Grade, pack size, bulk or retail packaging',
        destination: 'e.g. Jebel Ali Port, Dubai',
        message: 'Any timeline, shipping term, or additional requirement details',
      },
      productOtherOption: 'Other Agricultural / Food Product',
      optionalTag: '(Optional)',
      submitBtn: 'Submit Enquiry',
      submittingBtn: 'Sending Enquiry…',
      privacyNote:
        'Your details are used solely to respond to your business enquiry. Specifications, availability, MOQ, and packaging remain subject to confirmation.',
      validation: {
        required: 'This field is required.',
        emailInvalid: 'Please enter a valid email address.',
        whatsappInvalid: 'Please enter a valid phone/WhatsApp number (at least 7 digits).',
        formErrorSummary: 'Please review the highlighted fields before submitting.',
      },
      successTitle: 'Enquiry Sent Successfully',
      successBody:
        'Thank you for contacting Axiom Exim. Your requirement has been delivered and our team will respond directly via email or WhatsApp.',
      errorTitle: 'Unable to Send Automatically',
      errorBody:
        'We could not deliver your form submission due to a network or server error. Please use the buttons below to send these exact details directly via WhatsApp or Email.',
      unconfiguredTitle: 'Online Form Endpoint Pending Activation',
      unconfiguredBody:
        'Your enquiry details are validated and ready. While the email delivery endpoint is being connected, please send this exact enquiry instantly via WhatsApp or Email below.',
      sendViaWhatsapp: 'Send Details on WhatsApp',
      sendViaEmail: 'Send Details via Email',
    },
    footer: {
      aboutSnippet:
        'India-based import and export company connecting Indian agricultural products, food products and quality suppliers with international markets.',
      quickLinks: 'Quick Links',
      productsHeading: 'Products',
      contactHeading: 'Contact Us',
      marketsNote:
        'Markets served or targeted: UAE, Saudi Arabia, Oman, Qatar, Kuwait, USA, UK and other international markets.',
      copyright: 'Axiom Exim. All rights reserved.',
    },
  },
  mr: {
    langLabel: 'EN',
    switchLabel: 'English',
    nav: {
      home: 'होम',
      about: 'आमच्याबद्दल',
      products: 'सेवा / उत्पादने',
      contact: 'संपर्क करा',
      quoteCta: 'कोटेशन मागवा',
      openMenu: 'नेव्हिगेशन मेनू उघडा',
      closeMenu: 'नेव्हिगेशन मेनू बंद करा',
    },
    seo: {
      home: {
        title: 'Axiom Exim | भारतातील कृषी आणि अन्न उत्पादनांचे निर्यातदार',
        description:
          'Axiom Exim ही सावदा, ता. रावेर, जि. जळगाव, महाराष्ट्र येथील आयात व निर्यात कंपनी असून ताजी केळी, केळी चिप्स, केळी पावडर, हळद पावडर, मोरिंगा पावडर आणि इतर कृषी व अन्न उत्पादने पुरवते.',
      },
      about: {
        title: 'आमच्याबद्दल | Axiom Exim – सीमेपलीकडे, विश्वासाची निर्मिती',
        description:
          'भारतातील दर्जेदार कृषी व अन्न उत्पादने आणि पुरवठादार यांना आंतरराष्ट्रीय बाजारपेठेशी जोडणाऱ्या Axiom Exim चे ध्येय, दृष्टी आणि मूल्ये जाणून घ्या.',
      },
      products: {
        title: 'उत्पादने व सेवा | Axiom Exim भारत',
        description:
          'ताजी केळी, केळी चिप्स, केळी पावडर, हळद पावडर, मोरिंगा पावडर तसेच कृषी निर्यात, अन्न निर्यात, ग्लोबल सोर्सिंग, आयात व्यवसाय आणि आंतरराष्ट्रीय व्यापार सेवा.',
      },
      contact: {
        title: 'संपर्क करा आणि कोटेशन मागवा | Axiom Exim',
        description:
          'Axiom Exim, सावदा, ता. रावेर, जि. जळगाव, महाराष्ट्र यांच्याशी थेट B2B चौकशीसाठी संपर्क साधा. फोन व WhatsApp: +91 81499 36359.',
      },
    },
    common: {
      tagline: 'सीमेपलीकडे दर्जेदार पुरवठा',
      requestQuote: 'कोटेशन मागवा',
      whatsappBtn: 'WhatsApp चौकशी',
      whatsappFloatLabel: 'WhatsApp वर Axiom Exim शी संपर्क साधा',
      viewAllProducts: 'उत्पादने आणि सेवा पहा',
      requestSpecsQuote: 'तपशील व कोटेशन मागवा',
      learnMore: 'आमच्याबद्दल अधिक जाणून घ्या',
      disclaimerTitle: 'पुरवठा पुष्टी सूचना',
      disclaimerText:
        'उत्पादनांचे तपशील, उपलब्धता, किमान ऑर्डर प्रमाण (MOQ) आणि पॅकेजिंग हे खरेदीदाराच्या आवश्यकतेनुसार पुष्टीच्या अधीन आहेत.',
      indiaLocation: 'सावदा, जळगाव, महाराष्ट्र, भारत',
      phoneLabel: 'फोन आणि WhatsApp',
      emailLabel: 'ईमेल',
      addressLabel: 'पत्ता',
      otherProductsTitle: 'इतर कृषी व अन्न उत्पादने',
      otherProductsDesc:
        'आमच्या मुख्य उत्पादनांव्यतिरिक्त, खरेदीदारांच्या चौकशीनुसार व आवश्यकतेनुसार आम्ही भारतातील इतर कृषी व अन्न उत्पादनेदेखील सोर्स करून पुरवतो.',
      otherProductsCta: 'तुमच्या आवश्यकतेबद्दल चौकशी करा',
    },
    hero: {
      eyebrow: 'भारत · जागतिक आयात व निर्यात',
      headline: 'भारतातील दर्जेदार कृषी व अन्न उत्पादनांची जगभरात निर्यात',
      subtext:
        'सीमेपलीकडे दर्जेदार पुरवठा — सावदा, जळगाव जिल्हा, महाराष्ट्र येथून आंतरराष्ट्रीय आयातदार, घाऊक विक्रेते, वितरक, सुपरमार्केट चेन आणि अन्न उत्पादक यांना विश्वसनीय भारतीय सोर्सिंगशी जोडत आहोत.',
      portCaption: 'आंतरराष्ट्रीय सागरी निर्यात लॉजिस्टिक्स',
      highlights: [
        { label: 'मुख्य कार्यालय', value: 'सावदा, जळगाव, भारत' },
        { label: 'मुख्य क्षेत्र', value: 'कृषी व अन्न उत्पादने' },
        { label: 'व्यापार मॉडेल', value: 'आयात, निर्यात व सोर्सिंग' },
        { label: 'संपर्क समन्वय', value: 'थेट B2B सेवा' },
      ],
    },
    home: {
      productsEyebrow: 'उत्पादन श्रेणी',
      productsTitle: 'आंतरराष्ट्रीय व्यापारासाठी भारतीय कृषी व अन्न उत्पादने',
      productsSubtitle:
        'ताजी कृषी उत्पादने, निर्जलीकृत घटक आणि मसाल्यांच्या श्रेणींमध्ये खरेदीदारांच्या आवश्यकतेनुसार सुसंगत सोर्सिंग.',
      servicesEyebrow: 'आमच्या सेवा',
      servicesTitle: 'आयात, निर्यात आणि सोर्सिंगचे संपूर्ण समन्वय',
      servicesSubtitle:
        'प्राथमिक चौकशी आणि स्पर्धात्मक कोटेशनपासून कागदपत्रे आणि लॉजिस्टिक्सपर्यंत व्यावसायिक व्यापार सहाय्य.',
      whyEyebrow: 'Axiom Exim का निवडावे',
      whyTitle: 'विश्वास, पारदर्शकता आणि दीर्घकालीन भागीदारीवर आधारित',
      whySubtitle:
        'प्रत्येक खरेदीदाराच्या आवश्यकतेकडे स्पष्ट संवाद, विश्वासार्ह समन्वय आणि आंतरराष्ट्रीय मानकांच्या आदराने आम्ही पाहतो.',
      marketsEyebrow: 'सेवा दिल्या जाणाऱ्या व लक्ष्य बाजारपेठा',
      marketsTitle: 'भारतीय पुरवठ्याला जागतिक बाजारपेठांशी जोडणे',
      marketsSubtitle:
        'मध्य पूर्व, युरोप, उत्तर अमेरिका आणि इतर आंतरराष्ट्रीय देशांमधील खरेदीदारांच्या चौकशांसाठी आम्ही सक्रियपणे कार्यरत आहोत.',
      marketsNote:
        'वरील देश हे Axiom Exim च्या आंतरराष्ट्रीय व्यापार भागीदारीसाठी सेवा दिल्या जाणाऱ्या किंवा लक्ष्य केलेल्या बाजारपेठा दर्शवतात.',
      processEyebrow: 'आमची कार्यपद्धती',
      processTitle: 'सोपी आणि पारदर्शक B2B चौकशी प्रक्रिया',
      processSteps: [
        {
          step: '01',
          title: 'तुमची आवश्यकता कळवा',
          desc: 'आमच्या चौकशी फॉर्मद्वारे किंवा WhatsApp वर उत्पादन, अंदाजे प्रमाण, पॅकेजिंग प्राधान्य आणि गंतव्य बंदर कळवा.',
        },
        {
          step: '02',
          title: 'कोटेशन आणि समन्वय',
          desc: 'आम्ही तुमच्या तपशिलांचा अभ्यास करून स्पर्धात्मक निर्यात कोटेशन, उपलब्धता आणि पुष्टी तपशील देतो.',
        },
        {
          step: '03',
          title: 'कागदपत्रे आणि लॉजिस्टिक्स',
          desc: 'पुष्टी झाल्यानंतर सोर्सिंग, निर्यात कागदपत्रे, पॅकेजिंग आणि खरेदीदार-पुरवठादार लॉजिस्टिक्सचा समन्वय करतो.',
        },
      ],
      ctaEyebrow: 'व्यावसायिक संवाद सुरू करा',
      ctaTitle: 'भारतातील विश्वासार्ह कृषी व अन्न निर्यात भागीदाराच्या शोधात आहात का?',
      ctaSubtitle:
        'तुमची उत्पादने, गंतव्य देश आणि पॅकेजिंग आवश्यकता आम्हाला कळवा. आमची टीम अस्सल B2B चौकशांना थेट प्रतिसाद देते.',
    },
    about: {
      pageEyebrow: 'Axiom Exim बद्दल',
      heading: 'सीमेपलीकडे, विश्वासाची निर्मिती.',
      paragraphs: [
        'AXIOM EXIM मध्ये आपले स्वागत आहे. आम्ही भारतातील आयात व निर्यात कंपनी असून भारतीय कृषी उत्पादने, अन्न उत्पादने आणि दर्जेदार पुरवठादारांना आंतरराष्ट्रीय बाजारपेठांशी जोडण्यासाठी कटिबद्ध आहोत.',
        'आम्ही भारतातील दर्जेदार उत्पादनांचे सोर्सिंग करून जगभरातील खरेदीदार, आयातदार, घाऊक विक्रेते, वितरक आणि अन्न उत्पादकांना पुरवठा करण्यावर भर देतो.',
        'आमच्या उत्पादन श्रेणीमध्ये ताजी केळी, केळी चिप्स, केळी पावडर, हळद पावडर, मोरिंगा पावडर आणि इतर कृषी व अन्न उत्पादने यांचा समावेश आहे.',
        'AXIOM EXIM चा असा विश्वास आहे की यशस्वी आंतरराष्ट्रीय व्यापार हा विश्वास, उत्पादनाचा दर्जा, पारदर्शकता आणि दीर्घकालीन व्यावसायिक संबंधांवर उभा असतो. खरेदीदारांच्या आवश्यकता समजून घेऊन विश्वासार्ह सोर्सिंग, स्पर्धात्मक कोटेशन्स, निर्यात कागदपत्रे आणि लॉजिस्टिक्सचा समन्वय साधण्यावर आम्ही लक्ष केंद्रित करतो.',
      ],
      missionLabel: 'आमचे ध्येय (Mission)',
      missionText:
        'जागतिक खरेदीदारांशी मजबूत, विश्वासार्ह आणि दीर्घकालीन संबंध निर्माण करताना आंतरराष्ट्रीय बाजारपेठेत दर्जेदार भारतीय उत्पादने पोहोचवणे.',
      visionLabel: 'आमची दृष्टी (Vision)',
      visionText:
        'आंतरराष्ट्रीय बाजारपेठेत भारतीय उत्पादनांचे प्रतिनिधित्व करणारा एक विश्वासार्ह जागतिक व्यापार भागीदार बनणे.',
      valuesEyebrow: 'आमची तत्त्वे',
      valuesTitle: 'मूळ मूल्ये (Core Values)',
      values: [
        {
          title: 'दर्जा (Quality)',
          description: 'उत्पादनाचा दर्जा आणि खरेदीदारांच्या तपशिलांप्रती वचनबद्धता.',
        },
        {
          title: 'विश्वास (Trust)',
          description: 'पारदर्शक आणि व्यावसायिक संबंध.',
        },
        {
          title: 'विश्वसनीयता (Reliability)',
          description: 'भरवशाचे सोर्सिंग आणि पुरवठा समन्वयावर भर.',
        },
        {
          title: 'ग्राहक समाधान (Customer Satisfaction)',
          description: 'आंतरराष्ट्रीय खरेदीदारांच्या गरजा समजून त्यांची पूर्तता करणे.',
        },
        {
          title: 'जागतिक संपर्क (Global Connectivity)',
          description: 'भारतीय पुरवठादारांना जगभरातील संधींशी जोडणे.',
        },
      ],
      closingLine: 'AXIOM EXIM – भारताला जगाशी जोडणे.',
      originEyebrow: 'भारतातील आमचे स्थान',
      originTitle: 'सावदा, ता. रावेर, जि. जळगाव, महाराष्ट्र',
      originText:
        'महाराष्ट्रातील जळगाव जिल्ह्यात स्थित Axiom Exim आंतरराष्ट्रीय आयातदार, वितरक, सुपरमार्केट चेन आणि अन्न उत्पादकांच्या सेवेसाठी भारतीय पुरवठादार, शेतकरी आणि उत्पादकांशी थेट समन्वय साधते.',
    },
    productsPage: {
      eyebrow: 'उत्पादने व सेवा',
      title: 'दर्जेदार उत्पादने. सुसंघटित जागतिक व्यापार.',
      subtitle:
        'आमच्या श्रेणीमध्ये प्रमुख भारतीय कृषी व अन्न उत्पादने तसेच सर्वसमावेशक आयात, निर्यात, सोर्सिंग आणि व्यापार समन्वय सेवांचा समावेश आहे.',
      portfolioTitle: 'मुख्य उत्पादन श्रेणी',
      portfolioSubtitle:
        'सद्य तपशील, पॅकेजिंग पर्याय, उपलब्धता आणि योग्य कोटेशनसाठी खालील कोणत्याही उत्पादनाची निवड करा.',
      buyerLabel: 'कोणासाठी उपयुक्त',
      servicesEyebrow: 'व्यापार क्षमता',
      servicesTitle: 'आमच्या आयात व निर्यात सेवा',
      servicesSubtitle:
        'भारतातून सोर्सिंग करणाऱ्या आंतरराष्ट्रीय खरेदीदारांना तसेच आंतरराष्ट्रीय बाजारपेठेतून उत्पादने मिळवणाऱ्या भारतीय खरेदीदारांना सहाय्य.',
      marketsTitle: 'सेवा दिल्या जाणाऱ्या व लक्ष्य बाजारपेठा',
    },
    products: [
      {
        slug: 'fresh-bananas',
        name: 'ताजी केळी (Fresh Bananas)',
        category: 'ताजी कृषी उत्पादने',
        shortDesc:
          'दर्जा आणि पॅकिंग पुष्टीच्या अधीन आंतरराष्ट्रीय आयातदार, घाऊक विक्रेते आणि सुपरमार्केट चेनसाठी सोर्सिंग.',
        buyerSegment: 'आयातदार, घाऊक विक्रेते आणि सुपरमार्केट चेन',
        detailDesc:
          'खरेदीदारांचे तपशील, गंतव्य बाजारपेठेच्या गरजा आणि निर्यात पॅकिंग पुष्टीनुसार ताज्या भारतीय केळींचा समन्वय.',
      },
      {
        slug: 'banana-chips',
        name: 'केळी चिप्स (Banana Chips)',
        category: 'मूल्यवर्धित अन्न उत्पादने',
        shortDesc:
          'वितरक, रिटेल खरेदीदार आणि घाऊक आवश्यकतेसाठी उपयुक्त तयार अन्न उत्पादन.',
        buyerSegment: 'वितरक, घाऊक विक्रेते आणि रिटेल खरेदीदार',
        detailDesc:
          'आंतरराष्ट्रीय वितरणासाठी भारतीय अन्न पुरवठादारांकडून सोर्सिंग. कट प्रकार, चव प्राधान्य आणि पॅकेजिंग चौकशीनंतर निश्चित केले जाते.',
      },
      {
        slug: 'banana-powder',
        name: 'केळी पावडर (Banana Powder)',
        category: 'निर्जलीकृत घटक',
        shortDesc:
          'अन्न उत्पादक, घटक वितरक आणि घाऊक खरेदीदारांसाठी पुरवले जाणारे कृषी अन्न घटक.',
        buyerSegment: 'अन्न उत्पादक आणि घटक वितरक',
        detailDesc:
          'अन्न प्रक्रिया आणि घाऊक व्यापारासाठी निर्जलीकृत केळी पावडरचा समन्वय. ग्रेड व पॅक आकार आवश्यकतेनुसार निश्चित केले जातात.',
      },
      {
        slug: 'turmeric-powder',
        name: 'हळद पावडर (Turmeric Powder)',
        category: 'मसाले व घटक',
        shortDesc:
          'आंतरराष्ट्रीय घाऊक, फूड सर्व्हिस आणि उत्पादन तपशिलांनुसार भारतीय मसाल्यांचा पुरवठा.',
        buyerSegment: 'मसाले आयातदार, घाऊक विक्रेते आणि अन्न उत्पादक',
        detailDesc:
          'खरेदीदाराच्या चौकशीनुसार तपशील, मेश साईझ, रंग आणि पॅकेजिंगची पुष्टी करून भारतीय पुरवठादारांकडून हळद पावडरचे सोर्सिंग.',
      },
      {
        slug: 'moringa-powder',
        name: 'मोरिंगा पावडर (Moringa Powder)',
        category: 'वनस्पतीजन्य घटक',
        shortDesc:
          'आंतरराष्ट्रीय अन्न, पोषण आणि घटक व्यापार चौकशांसाठी शेवगा पानांची पावडर.',
        buyerSegment: 'अन्न उत्पादक, आयातदार आणि घाऊक विक्रेते',
        detailDesc:
          'जागतिक B2B आवश्यकतेसाठी भारतीय पुरवठादारांकडून मोरिंगा पावडरचा समन्वय. ग्रेड, तपासणी आवश्यकता आणि पॅकेजिंग पुष्टीच्या अधीन.',
      },
    ],
    services: [
      {
        id: 'agricultural-exports',
        title: 'कृषी निर्यात (Agricultural Exports)',
        summary: 'ताज्या व प्रक्रिया केलेल्या भारतीय कृषी उत्पादनांसाठी विश्वासार्ह निर्यात समन्वय.',
        detail:
          'सोर्सिंग, पॅकिंग अपेक्षा आणि निर्यात समन्वय साधून आम्ही आंतरराष्ट्रीय खरेदीदारांना भारतीय कृषी पुरवठ्याशी जोडतो.',
      },
      {
        id: 'food-exports',
        title: 'अन्न निर्यात (Food Exports)',
        summary: 'आंतरराष्ट्रीय बाजारपेठांसाठी दर्जेदार भारतीय अन्न उत्पादने.',
        detail:
          'परदेशी घाऊक विक्रेते, वितरक, रिटेल गट आणि अन्न उत्पादकांसाठी भारतातील अन्न उत्पादने व घटकांचा पुरवठा.',
      },
      {
        id: 'global-sourcing',
        title: 'ग्लोबल सोर्सिंग (Global Sourcing)',
        summary: 'आंतरराष्ट्रीय खरेदीदारांना भारतीय उत्पादक, शेतकरी आणि पुरवठादारांशी जोडणे.',
        detail:
          'खरेदीदाराच्या आवश्यकतेनुसार विश्वासार्ह स्थानिक उत्पादक व पुरवठादार शोधून देणारा भारतातील समर्पित सोर्सिंग समन्वयक.',
      },
      {
        id: 'import-business',
        title: 'आयात व्यवसाय (Import Business)',
        summary: 'भारतीय खरेदीदारांसाठी आंतरराष्ट्रीय बाजारपेठेतून उत्पादनांचे सोर्सिंग.',
        detail:
          'जागतिक उत्पादनांच्या शोधात असलेल्या भारतीय व्यवसायांसाठी आंतरराष्ट्रीय सोर्सिंग, पुरवठादार संवाद आणि आयात समन्वय.',
      },
      {
        id: 'international-trade',
        title: 'आंतरराष्ट्रीय व्यापार (International Trade)',
        summary: 'चौकशी, कोटेशन, कागदपत्रे, लॉजिस्टिक्स आणि खरेदीदार-पुरवठादार समन्वय.',
        detail:
          'गरज मूल्यांकन, निर्यात कोटेशन्स, कागदपत्रांचा समन्वय आणि शिपिंग पाठपुराव्यापर्यंत संपूर्ण व्यावसायिक सहाय्य.',
      },
    ],
    whyChooseUs: [
      {
        title: 'भारतीय उत्पादनांच्या सोर्सिंगचे ज्ञान',
        desc: 'जळगाव जिल्हा, महाराष्ट्रातून भारतीय कृषी व अन्न पुरवठादारांशी व्यावहारिक समन्वय.',
      },
      {
        title: 'स्पर्धात्मक निर्यात कोटेशन्स',
        desc: 'तुमचे उत्पादन, प्रमाण आणि गंतव्य ठिकाणानुसार स्पष्ट व अचूक व्यावसायिक कोटेशन्स.',
      },
      {
        title: 'खरेदीदार-केंद्रित सेवा',
        desc: 'आयातदाराचे तपशील, पॅकेजिंग गरजा आणि बाजारपेठेच्या अपेक्षांनुसार तत्पर संवाद.',
      },
      {
        title: 'व्यावसायिक निर्यात समन्वय',
        desc: 'चौकशी, कोटेशन्स, निर्यात कागदपत्रे, लॉजिस्टिक्स नियोजन आणि पुरवठादार पाठपुराव्याची शिस्तबद्ध हाताळणी.',
      },
      {
        title: 'दीर्घकालीन भागीदारीप्रती वचनबद्धता',
        desc: 'फक्त एका व्यवहाराऐवजी विश्वास, पारदर्शकता आणि कायमस्वरूपी व्यावसायिक संबंधांवर भर.',
      },
    ],
    markets: [
      { name: 'UAE (युनायटेड अरब अमिराती)', region: 'मध्य पूर्व' },
      { name: 'सौदी अरेबिया', region: 'मध्य पूर्व' },
      { name: 'ओमान', region: 'मध्य पूर्व' },
      { name: 'कतार', region: 'मध्य पूर्व' },
      { name: 'कुवेत', region: 'मध्य पूर्व' },
      { name: 'USA (अमेरिका)', region: 'उत्तर अमेरिका' },
      { name: 'UK (युनायटेड किंगडम)', region: 'युनायटेड किंगडम' },
      { name: 'इतर आंतरराष्ट्रीय बाजारपेठा', region: 'जागतिक चौकशींचे स्वागत' },
    ],
    contact: {
      eyebrow: 'संपर्क साधा',
      title: 'निर्यात कोटेशनची विनंती करा',
      subtitle:
        'थेट B2B प्रतिसादासाठी खाली तुमच्या उत्पादनाच्या आवश्यकता भरा किंवा फोन, WhatsApp अथवा ईमेलद्वारे थेट संपर्क साधा.',
      directTitle: 'थेट संपर्क तपशील',
      directSubtitle: 'सावदा, जळगाव जिल्ह्यातील आमच्या व्यापार समन्वय टीमशी थेट संवाद साधा.',
      whatsappCardTitle: 'त्वरित WhatsApp चौकशी',
      whatsappCardDesc:
        'जलद समन्वयासाठी तुमचे उत्पादन, प्रमाण आणि गंतव्य ठिकाण थेट आमच्या WhatsApp वर पाठवा.',
      formTitle: 'B2B उत्पादन चौकशी फॉर्म',
      formSubtitle:
        'अचूक प्रतिसादासाठी कृपया गंतव्य ठिकाण आणि अंदाजे प्रमाण नमूद करा.',
      fields: {
        name: 'पूर्ण नाव',
        company: 'कंपनीचे नाव',
        country: 'देश',
        email: 'व्यावसायिक ईमेल',
        whatsapp: 'WhatsApp क्रमांक',
        product: 'आवश्यक उत्पादन',
        quantity: 'अपेक्षित प्रमाण',
        specifications: 'तपशील किंवा पॅकेजिंग',
        destination: 'गंतव्य बंदर / शहर',
        message: 'संदेश',
      },
      placeholders: {
        name: 'तुमचे पूर्ण नाव',
        company: 'तुमच्या कंपनीचे किंवा फर्मचे नाव',
        country: 'उदा. UAE, UK, USA',
        email: 'name@company.com',
        whatsapp: '+971 / +44 / +1 ...',
        productSelect: 'उत्पादन निवडा',
        quantity: 'उदा. 1 × 20ft कंटेनर / 5 MT',
        specifications: 'ग्रेड, पॅक आकार, घाऊक किंवा रिटेल पॅकेजिंग',
        destination: 'उदा. जेबेल अली बंदर, दुबई',
        message: 'वेळापत्रक, शिपिंग अटी किंवा अतिरिक्त माहिती',
      },
      productOtherOption: 'इतर कृषी / अन्न उत्पादन',
      optionalTag: '(ऐच्छिक)',
      submitBtn: 'चौकशी पाठवा',
      submittingBtn: 'चौकशी पाठवत आहे…',
      privacyNote:
        'तुमची माहिती फक्त तुमच्या व्यावसायिक चौकशीला प्रतिसाद देण्यासाठी वापरली जाते. तपशील, उपलब्धता, MOQ आणि पॅकेजिंग पुष्टीच्या अधीन राहतील.',
      validation: {
        required: 'हे क्षेत्र भरणे आवश्यक आहे.',
        emailInvalid: 'कृपया वैध ईमेल पत्ता प्रविष्ट करा.',
        whatsappInvalid: 'कृपया वैध फोन/WhatsApp क्रमांक प्रविष्ट करा (किमान 7 अंक).',
        formErrorSummary: 'कृपया सबमिट करण्यापूर्वी चिन्हांकित क्षेत्रे तपासा.',
      },
      successTitle: 'चौकशी यशस्वीरित्या पाठवली',
      successBody:
        'Axiom Exim शी संपर्क साधल्याबद्दल धन्यवाद. तुमची आवश्यकता पोहोचली असून आमची टीम ईमेल किंवा WhatsApp द्वारे लवकरच संपर्क साधेल.',
      errorTitle: 'आपोआप पाठवता आले नाही',
      errorBody:
        'नेटवर्क किंवा सर्व्हर त्रुटीमुळे फॉर्म सबमिट होऊ शकला नाही. कृपया खालील बटणांचा वापर करून हाच तपशील थेट WhatsApp किंवा ईमेलद्वारे पाठवा.',
      unconfiguredTitle: 'ऑनलाइन फॉर्म एंडपॉइंट कार्यान्वित होत आहे',
      unconfiguredBody:
        'तुमचा चौकशी तपशील तपासला गेला असून तयार आहे. ईमेल एंडपॉइंट जोडण्याचे काम पूर्ण होईपर्यंत, कृपया हाच तपशील खालील WhatsApp किंवा ईमेल बटणावरून त्वरित पाठवा.',
      sendViaWhatsapp: 'WhatsApp वर तपशील पाठवा',
      sendViaEmail: 'ईमेलद्वारे तपशील पाठवा',
    },
    footer: {
      aboutSnippet:
        'भारतातील कृषी उत्पादने, अन्न उत्पादने आणि दर्जेदार पुरवठादारांना आंतरराष्ट्रीय बाजारपेठांशी जोडणारी भारतीय आयात व निर्यात कंपनी.',
      quickLinks: 'महत्त्वाच्या लिंक',
      productsHeading: 'उत्पादने',
      contactHeading: 'संपर्क करा',
      marketsNote:
        'सेवा दिल्या जाणाऱ्या व लक्ष्य बाजारपेठा: UAE, सौदी अरेबिया, ओमान, कतार, कुवेत, USA, UK आणि इतर आंतरराष्ट्रीय बाजारपेठा.',
      copyright: 'Axiom Exim. सर्व हक्क राखीव.',
    },
  },
};
