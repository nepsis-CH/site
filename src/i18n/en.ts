import type ro from './ro';

const en: Partial<Record<keyof typeof ro, string>> = {
  'site.name': 'Nepsis Switzerland',
  'site.description':
    'Official website of the young Orthodox Christians of the Nepsis Switzerland fellowship, Romanian Orthodox Metropolis of Western and Southern Europe, Romanian Orthodox Church.',

  // Menu
  'nav.home': 'Home',
  'nav.activities': 'Events',
  'nav.memories': 'Memories',
  'nav.patron': 'Patron Saint',
  'nav.members': 'The team',
  'nav.psaltica': 'Byzantine Chant',
  'nav.newsletter': 'Newsletter',
  'nav.contact': 'Contact',
  'nav.menu': 'Menu',
  'nav.openMenu': 'Open menu',
  'nav.closeMenu': 'Close menu',
  'nav.language': 'Language',
  'nav.skipToContent': 'Skip to content',

  // Home
  'home.heroAlt': 'Photo collage from Nepsis Switzerland gatherings',
  'home.tagline': 'Young Orthodox Christians in Switzerland',
  'home.ageRange': 'Nepsis Switzerland is for young people between 14 and 35.',
  'home.about.title': 'Who are we?',
  'home.nextEvent': 'Next Event',
  'home.events': 'Events',
  'home.hideDetails': 'Hide details',
  'home.noUpcoming':
    'Subscribe to the newsletter or write to us to be added to our WhatsApp groups or social media pages, so you stay up to date with our upcoming activities.',
  'home.allActivities': 'All events',
  'home.seeMemories': 'See our memories',
  'home.contactUs': 'Contact us',
  'home.moreAbout': 'Would you like to know more about who we are and what we do?',
  'home.moreAboutLink': 'Visit the memories page.',

  // Activities
  'activities.title': 'Events',
  'activities.description':
    'The Nepsis Switzerland events calendar: upcoming events and the archive of past ones.',
  'activities.intro': 'We warmly look forward to seeing you at our upcoming events.',
  'activities.ongoing': 'Happening Now',
  'activities.upcoming': 'Next Event',
  'activities.past': 'Recent Events',
  'activities.noUpcoming':
    'No new event is announced at the moment. We communicate often on our WhatsApp groups — write to us to be added, or subscribe to the newsletter.',
  'activities.permanent': 'Ongoing activity: online Byzantine chant lessons',
  'activities.permanentText':
    'From Monday to Saturday we hold Byzantine chant lessons on Zoom, open to all young people of the MOREOM Metropolis.',
  'activities.permanentLink': 'Details on the Byzantine Chant page',
  'activities.register': 'Details and registration',
  'activities.moreInMemories': 'You can read about our older events on',
  'activities.memoriesPage': 'the memories page',

  // Memories
  'memories.title': 'Memories',
  'memories.description':
    'Memories from Nepsis Switzerland events, grouped by year: pilgrimages, hikes, vigils, congresses and gatherings of the young Orthodox Christians in Switzerland.',
  'memories.intro': 'If you want to know what we look like and what we have done so far, this is the right place!',
  'memories.year': 'Year',
  'memories.onlyRo': 'The memories are written in Romanian.',
  'memories.back': 'Back to memories',
  'memories.readMore': 'Read more',

  // Patron Saint
  'patron.title': 'Saint John Cassian',
  'patron.subtitle': 'Patron of the Nepsis Switzerland fellowship',
  'patron.description': 'Saint John Cassian, patron of Nepsis Switzerland.',
  'patron.iconAlt': 'Icon of Saint John Cassian',

  // Members
  'members.title': 'The team',
  'members.heading': 'The Nepsis Switzerland team',
  'members.subtitle': 'Join us!',
  'members.description':
    'The council and members of Nepsis Switzerland — the young people who organise the fellowship’s activities.',
  'members.role.responsabil': 'Responsible for Nepsis Switzerland',
  'members.role.presedinte': 'President of the Council',
  'members.role.consiliu': 'Council Member',
  'members.role.coordonator': 'Coordinator',
  'members.role.webadmin': 'Web Administrator',
  'members.parish': 'Parish of',
  'members.missingPhoto': 'Photo currently unavailable',
  'members.more': 'You can see what we look like and what we do on',
  'members.morePage': 'the memories page',

  // Byzantine Chant
  'psaltica.title': 'Byzantine Chant Group',
  'psaltica.description':
    'The Nepsis Switzerland Byzantine chant group offers online liturgical music lessons.',
  'psaltica.logoAlt': 'Logo of the Nepsis Switzerland Byzantine Chant Group',
  'psaltica.materials': 'Rehearsal materials',
  'psaltica.testimonials': 'Testimonies from 2020',

  // Newsletter
  'newsletter.title': 'Newsletter',
  'newsletter.description': 'Subscribe to the Nepsis Switzerland newsletter!',
  'newsletter.heading': 'Subscribe to the newsletter',
  'newsletter.text':
    'From time to time we send out news about Nepsis Switzerland activities by e-mail. Fill in the form below to receive it too.',
  'newsletter.fallback': 'If the form does not load, you can open it directly here:',
  'newsletter.openForm': 'Open the subscription form',

  // Contact
  'contact.title': 'Contact',
  'contact.description':
    'Contact Nepsis Switzerland: e-mail, Telegram and WhatsApp groups, social media and bank details.',
  'contact.writeUs': 'Write to us',
  'contact.emailIntro': 'You can write to us at any time at:',
  'contact.emailButton': 'Send us an e-mail!',
  'contact.groups': 'Our groups',
  'contact.groupsText': 'We are often in touch on our internal WhatsApp groups. If you are young, live in Switzerland, are between 14 and 35, and would like to be added to these groups, send us an e-mail.',
  'contact.social': 'Social media',
  'contact.bank': 'Nepsis Switzerland bank account details',
  'contact.bank.holder': 'Account holder',
  'contact.useful': 'Other useful addresses',
  'contact.useful.nepsis': 'Nepsis International',
  'contact.useful.parohii': 'List of Romanian Orthodox parishes in Switzerland',
  'contact.useful.manastire': 'Romanian monastery “Protection of the Mother of God” in Switzerland',
  'contact.useful.mitropolia': 'Romanian Orthodox Metropolis of Western and Southern Europe',
  'contact.newsletterButton': 'Subscribe to the newsletter!',
  'contact.newsletterLink': 'Subscribe to the newsletter',

  // Footer
  'footer.contact': 'Contact',
  'footer.social': 'Find us also on',
  'footer.useful': 'Useful addresses',
  'footer.bank': 'Bank account',
  'footer.rights': 'All rights reserved.',
  'footer.about':
    'Nepsis Switzerland — the fellowship of young Romanian Orthodox Christians in Switzerland, under the omophorion of the Romanian Orthodox Metropolis of Western and Southern Europe.',

  // Become a member + MOREOM banner + carousel
  'nav.join': 'Join us!',
  'home.eyebrow': 'The Young Orthodox Association',
  'footer.tagline': 'The young Orthodox Christians in Switzerland',
  'home.moreomTitle':
    'Nepsis Switzerland is a member of the Nepsis fellowships of the Romanian Orthodox Metropolis of Western and Southern Europe',
  'home.moreomAlt': 'Coat of arms of the Romanian Orthodox Metropolis of Western and Southern Europe',
  'home.carouselTitle': 'Moments from the life of the fellowship',
  'carousel.label': 'Image gallery',
  'carousel.prev': 'Previous image',
  'carousel.next': 'Next image',
  'join.title': 'Join us!',
  'join.description': 'How to join the Nepsis Switzerland fellowship of young Orthodox Christians.',
  'join.cta': 'Write us an e-mail',
  'contact.joinTitle': 'Would you like to join the fellowship?',
  'contact.joinText': 'Are you young and would like to be part of Nepsis Switzerland? The first step is simple.',
  'contact.joinLink': 'Join us!',

  // Misc
  'event.date': 'Event date',
  'event.location': 'Location',
  'event.pastNotice': 'This event has already taken place.',
  'notFound.title': 'Page not found',
  'notFound.text': 'Sorry, the page you are looking for does not exist (or has been moved).',
  'notFound.home': 'Back to the home page',

  // --- v10: pagina principală, calendar, galerie foto, psaltică ---
  'home.subtitle': 'the community of young Orthodox Christians in Switzerland',
  'home.lead':
    'We organise gatherings, pilgrimages and cultural and spiritual activities where young people can get to know one another and grow together.',
  'home.activities.title': 'Our Activities',
  'home.activities.meetings': 'Gatherings and Pilgrimages',
  'home.activities.meetingsText':
    'Pilgrimages to monasteries, hikes with catechesis and visits to the Romanian parishes in Switzerland.',
  'home.activities.spiritual': 'Spiritual Life',
  'home.activities.spiritualText':
    'Vigils, the Divine Liturgy, conversations and talks with priests and bishops of the Metropolis.',
  'home.activities.culture': 'Culture and Byzantine Chant',
  'home.activities.cultureText':
    'Online Byzantine chant lessons, visits to museums and libraries, film screenings.',
  'activities.calendarTitle': 'Calendar of events {year}',
  'activities.calendarIntro': 'Everything we have planned for this year, month by month.',
  'activities.calendarEmpty': 'This year’s calendar has no announced events yet.',
  'activities.calendarNote': 'The calendar fills up as the year goes on.',
  'activities.statusUpcoming': 'Upcoming',
  'activities.statusPast': 'Took place',
  'activities.statusOngoing': 'On now',
  'activities.statusNext': 'Next',
  'gallery.title': 'Photo gallery',
  'gallery.description':
    'All the photos from the Nepsis Switzerland memories, filterable by year and event.',
  'gallery.sections': 'Memories sections',
  'gallery.tabEvents': 'Events',
  'gallery.intro':
    'All the photos from our memories. Pick a year or an event and open any photo to see it larger.',
  'gallery.filterYear': 'Filter by year',
  'gallery.allYears': 'All years',
  'gallery.event': 'Event',
  'gallery.allEvents': 'All events',
  'gallery.countOne': '1 photo',
  'gallery.countMany': '{n} photos',
  'gallery.lightboxLabel': 'Enlarged photo',
  'gallery.position': '{i} of {total}',
  'gallery.readMemory': 'Read the memory',
  'gallery.close': 'Close',
  'psaltica.schedule': 'Lesson schedule',
  'psaltica.when': 'When',
  'psaltica.whenText': 'Monday to Saturday, 8:00 pm (Swiss time)',
  'psaltica.where': 'Where',
  'psaltica.whereText': 'Online, on Zoom',
  'psaltica.duration': 'Duration',
  'psaltica.durationText': '30 minutes',
  'psaltica.forWhom': 'For whom',
  'psaltica.forWhomText': 'All young people of the Romanian Orthodox Metropolis of Western and Southern Europe',
  'psaltica.join': 'Do you want to join?',
  'psaltica.joinText':
    'Send us an e-mail and we will add you to the Telegram discussion group, where we share everything about the lessons.',
  'psaltica.emailButton': 'Send us an email !',
  // --- v10: secțiunile paginii Echipa ---
  'members.intro': 'The people who organise the Nepsis Switzerland activities.',
  'members.section.coordinators': 'The coordinators',
  'members.section.responsabil': 'Coordinator in charge',
  'members.section.alumni': 'Alumni',
  'members.role.diacon': 'Deacon',
};

export default en;
