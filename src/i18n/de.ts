import type ro from './ro';

const de: Partial<Record<keyof typeof ro, string>> = {
  'site.name': 'Nepsis Schweiz',
  'site.description':
    'Offizielle Website der jungen orthodoxen Christen der Bruderschaft Nepsis Schweiz, Rumänisch-Orthodoxe Metropolie von West- und Südeuropa, Rumänisch-Orthodoxe Kirche.',

  // Menü
  'nav.home': 'Startseite',
  'nav.activities': 'Veranstaltungen',
  'nav.memories': 'Erinnerungen',
  'nav.patron': 'Schutzpatron',
  'nav.members': 'Das Team',
  'nav.psaltica': 'Byzantinischer Gesang',
  'nav.newsletter': 'Newsletter',
  'nav.contact': 'Kontakt',
  'nav.menu': 'Menü',
  'nav.openMenu': 'Menü öffnen',
  'nav.closeMenu': 'Menü schliessen',
  'nav.language': 'Sprache',
  'nav.skipToContent': 'Zum Inhalt springen',

  // Startseite
  'home.heroAlt': 'Fotocollage von den Treffen von Nepsis Schweiz',
  'home.tagline': 'Junge orthodoxe Christen in der Schweiz',
  'home.ageRange': 'Nepsis Schweiz richtet sich an junge Menschen zwischen 14 und 35 Jahren.',
  'home.about.title': 'Wer sind wir?',
  'home.nextEvent': 'Nächste Veranstaltung',
  'home.events': 'Veranstaltungen',
  'home.hideDetails': 'Details ausblenden',
  'home.noUpcoming': 'Abonniere den Newsletter oder schreib uns, um in unsere WhatsApp-Gruppen aufgenommen zu werden oder unseren Social-Media-Seiten zu folgen und so über die nächsten Aktivitäten auf dem Laufenden zu bleiben.',
  'home.allActivities': 'Alle Veranstaltungen',
  'home.seeMemories': 'Unsere Erinnerungen ansehen',
  'home.contactUs': 'Schreib uns',
  'home.moreAbout': 'Möchtest du mehr darüber erfahren, wer wir sind und was wir tun?',
  'home.moreAboutLink': 'Besuch die Erinnerungsseite.',

  // Aktivitäten
  'activities.title': 'Veranstaltungen',
  'activities.description':
    'Der Veranstaltungskalender von Nepsis Schweiz: kommende Veranstaltungen und das Archiv der vergangenen.',
  'activities.intro': 'Wir freuen uns, dich bei unseren nächsten Veranstaltungen zu sehen.',
  'activities.ongoing': 'Läuft gerade',
  'activities.upcoming': 'Nächste Veranstaltung',
  'activities.past': 'Aktuelle Veranstaltungen',
  'activities.noUpcoming': 'Zurzeit ist keine neue Veranstaltung angekündigt. Wir kommunizieren häufig über unsere internen WhatsApp-Gruppen: schreib uns, um aufgenommen zu werden, oder abonniere den Newsletter.',
  'activities.permanent': 'Ständige Aktivität: Online-Unterricht in byzantinischem Gesang',
  'activities.permanentText':
    'Von Montag bis Samstag halten wir Unterricht in byzantinischem Gesang über Zoom, offen für alle jungen Menschen der Metropolie MOREOM.',
  'activities.permanentLink': 'Details auf der Seite Byzantinischer Gesang',
  'activities.register': 'Details und Anmeldung',
  'activities.moreInMemories': 'Über unsere früheren Veranstaltungen kannst du lesen auf',
  'activities.memoriesPage': 'der Erinnerungsseite',

  // Erinnerungen
  'memories.title': 'Erinnerungen',
  'memories.description':
    'Erinnerungen an die Veranstaltungen von Nepsis Schweiz, nach Jahren geordnet: Wallfahrten, Wanderungen, Vigilien, Kongresse und Treffen der jungen orthodoxen Christen in der Schweiz.',
  'memories.intro': 'Wenn du wissen möchtest, wie wir aussehen und was wir bisher unternommen haben, bist du hier genau richtig!',
  'memories.year': 'Jahr',
  'memories.onlyRo': 'Die Erinnerungen sind auf Rumänisch verfasst.',
  'memories.back': 'Zurück zu den Erinnerungen',
  'memories.readMore': 'Weiterlesen',

  // Schutzpatron
  'patron.title': 'Heiliger Johannes Cassian',
  'patron.subtitle': 'Schutzpatron der Bruderschaft Nepsis Schweiz',
  'patron.description': 'Der heilige Johannes Cassian, Schutzpatron von Nepsis Schweiz.',
  'patron.iconAlt': 'Ikone des heiligen Johannes Cassian',

  // Mitglieder
  'members.title': 'Das Team',
  'members.heading': 'Das Team von Nepsis Schweiz',
  'members.subtitle': 'Komm zu uns!',
  'members.description':
    'Der Vorstand und die Mitglieder von Nepsis Schweiz — die jungen Menschen, die die Aktivitäten der Bruderschaft organisieren.',
  'members.role.responsabil': 'Verantwortlicher für Nepsis Schweiz',
  'members.role.presedinte': 'Vorsitzender des Vorstands',
  'members.role.consiliu': 'Vorstandsmitglied',
  'members.role.coordonator': 'Koordinator / Koordinatorin',
  'members.role.webadmin': 'Web-Administrator',
  'members.parish': 'Pfarrei',
  'members.missingPhoto': 'Foto zurzeit nicht verfügbar',
  'members.more': 'Wie wir aussehen und was wir tun, siehst du auf',
  'members.morePage': 'der Erinnerungsseite',

  // Byzantinischer Gesang
  'psaltica.title': 'Gruppe für byzantinischen Gesang',
  'psaltica.description':
    'Die Gruppe für byzantinischen Gesang von Nepsis Schweiz bietet Online-Unterricht in liturgischer Musik an.',
  'psaltica.logoAlt': 'Logo der Gruppe für byzantinischen Gesang von Nepsis Schweiz',
  'psaltica.materials': 'Materialien für die Proben',
  'psaltica.testimonials': 'Zeugnisse aus dem Jahr 2020',

  // Newsletter
  'newsletter.title': 'Newsletter',
  'newsletter.description': 'Abonniere den Newsletter von Nepsis Schweiz!',
  'newsletter.heading': 'Abonniere den Newsletter',
  'newsletter.text': 'Von Zeit zu Zeit versenden wir per E-Mail Neuigkeiten über die Aktivitäten von Nepsis Schweiz. Füll das untenstehende Formular aus, um sie ebenfalls zu erhalten.',
  'newsletter.fallback': 'Falls das Formular nicht lädt, kannst du es direkt hier öffnen:',
  'newsletter.openForm': 'Anmeldeformular öffnen',

  // Kontakt
  'contact.title': 'Kontakt',
  'contact.description': 'Kontaktiere Nepsis Schweiz: E-Mail, WhatsApp-Gruppen, soziale Netzwerke und Bankverbindung.',
  'contact.writeUs': 'Schreib uns',
  'contact.emailIntro': 'Du kannst uns jederzeit schreiben an:',
  'contact.emailButton': 'Schreib uns eine E-Mail!',
  'contact.groups': 'Unsere Gruppen',
  'contact.groupsText': 'Wir tauschen uns oft in unseren internen WhatsApp-Gruppen aus. Wenn du jung bist, in der Schweiz lebst, zwischen 14 und 35 Jahre alt bist und zu diesen Gruppen hinzugefügt werden möchtest, schreib uns eine E-Mail.',
  'contact.social': 'Soziale Netzwerke',
  'contact.bank': 'Bankverbindung von Nepsis Schweiz',
  'contact.bank.holder': 'Kontoinhaber',
  'contact.useful': 'Weitere nützliche Adressen',
  'contact.useful.nepsis': 'Nepsis International',
  'contact.useful.parohii': 'Liste der rumänisch-orthodoxen Pfarreien in der Schweiz',
  'contact.useful.manastire': 'Rumänisches Kloster „Schutz der Gottesmutter“ in der Schweiz',
  'contact.useful.mitropolia': 'Rumänisch-Orthodoxe Metropolie von West- und Südeuropa',
  'contact.newsletterButton': 'Abonniere den Newsletter!',
  'contact.newsletterLink': 'Newsletter abonnieren',

  // Fusszeile
  'footer.contact': 'Kontakt',
  'footer.social': 'Du findest uns auch auf',
  'footer.useful': 'Nützliche Adressen',
  'footer.bank': 'Bankkonto',
  'footer.rights': 'Alle Rechte vorbehalten.',
  'footer.about':
    'Nepsis Schweiz — die Bruderschaft der jungen rumänisch-orthodoxen Christen in der Schweiz, unter dem Omophorion der Rumänisch-Orthodoxen Metropolie von West- und Südeuropa.',

  // Mitglied werden + MOREOM-Banner + Karussell
  'nav.join': 'Komm zu uns!',
  'home.eyebrow': 'Der Verein der Orthodoxen Jugend',
  'footer.tagline': 'Die jungen orthodoxen Christen in der Schweiz',
  'home.moreomTitle':
    'Nepsis Schweiz ist Mitglied der Nepsis-Bruderschaften der Rumänisch-Orthodoxen Metropolie von West- und Südeuropa',
  'home.moreomAlt': 'Wappen der Rumänisch-Orthodoxen Metropolie von West- und Südeuropa',
  'home.carouselTitle': 'Momente aus dem Leben der Bruderschaft',
  'carousel.label': 'Bildergalerie',
  'carousel.prev': 'Vorheriges Bild',
  'carousel.next': 'Nächstes Bild',
  'join.title': 'Komm zu uns!',
  'join.description': 'Wie du der Bruderschaft der jungen Orthodoxen Nepsis Schweiz beitreten kannst.',
  'join.cta': 'Schreib uns eine E-Mail',
  'contact.joinTitle': 'Möchtest du der Bruderschaft beitreten?',
  'contact.joinText': 'Du bist jung und möchtest Teil von Nepsis Schweiz sein? Der erste Schritt ist einfach.',
  'contact.joinLink': 'Komm zu uns!',

  // Sonstiges
  'event.date': 'Datum der Veranstaltung',
  'event.location': 'Ort',
  'event.pastNotice': 'Diese Veranstaltung hat bereits stattgefunden.',
  'notFound.title': 'Seite nicht gefunden',
  'notFound.text': 'Die gesuchte Seite existiert leider nicht (oder wurde verschoben).',
  'notFound.home': 'Zurück zur Startseite',

  // --- v10: pagina principală, calendar, galerie foto, psaltică ---
  'home.subtitle': 'die Gemeinschaft der jungen Orthodoxen in der Schweiz',
  'home.lead':
    'Wir organisieren Treffen, Wallfahrten und kulturelle wie geistliche Aktivitäten, bei denen junge Menschen einander kennenlernen und gemeinsam wachsen können.',
  'home.activities.title': 'Unsere Aktivitäten',
  'home.activities.meetings': 'Treffen und Wallfahrten',
  'home.activities.meetingsText':
    'Wallfahrten zu Klöstern, Wanderungen mit Katechese und Besuche in den rumänischen Pfarreien der Schweiz.',
  'home.activities.spiritual': 'Geistliches Leben',
  'home.activities.spiritualText':
    'Vigilien, gemeinsame Göttliche Liturgie, Gespräche und Vorträge mit Priestern und Bischöfen der Metropolie.',
  'home.activities.culture': 'Kultur und Byzantinischer Gesang',
  'home.activities.cultureText':
    'Online-Unterricht in byzantinischem Gesang, Besuche in Museen und Bibliotheken, Filmvorführungen.',
  'activities.calendarTitle': 'Veranstaltungskalender {year}',
  'activities.calendarIntro': 'Alles, was wir für dieses Jahr geplant haben, Monat für Monat.',
  'activities.calendarEmpty': 'Der Kalender dieses Jahres hat noch keine angekündigten Veranstaltungen.',
  'activities.calendarNote': 'Der Kalender füllt sich im Laufe des Jahres.',
  'activities.statusUpcoming': 'Demnächst',
  'activities.statusPast': 'Hat stattgefunden',
  'activities.statusOngoing': 'Läuft gerade',
  'activities.statusNext': 'Als Nächstes',
  'gallery.title': 'Fotogalerie',
  'gallery.description':
    'Alle Fotos aus den Erinnerungen von Nepsis Schweiz, filterbar nach Jahr und Veranstaltung.',
  'gallery.sections': 'Bereiche Erinnerungen',
  'gallery.tabEvents': 'Veranstaltungen',
  'gallery.intro':
    'Alle Fotos aus unseren Erinnerungen. Wähle ein Jahr oder eine Veranstaltung und öffne ein Foto, um es grösser zu sehen.',
  'gallery.filterYear': 'Nach Jahr filtern',
  'gallery.allYears': 'Alle Jahre',
  'gallery.event': 'Veranstaltung',
  'gallery.allEvents': 'Alle Veranstaltungen',
  'gallery.countOne': '1 Foto',
  'gallery.countMany': '{n} Fotos',
  'gallery.lightboxLabel': 'Vergrössertes Foto',
  'gallery.position': '{i} von {total}',
  'gallery.readMemory': 'Erinnerung lesen',
  'gallery.close': 'Schliessen',
  'psaltica.schedule': 'Unterrichtsplan',
  'psaltica.when': 'Wann',
  'psaltica.whenText': 'Montag bis Samstag, 20:00 Uhr (Schweizer Zeit)',
  'psaltica.where': 'Wo',
  'psaltica.whereText': 'Online, auf Zoom',
  'psaltica.duration': 'Dauer',
  'psaltica.durationText': '30 Minuten',
  'psaltica.forWhom': 'Für wen',
  'psaltica.forWhomText': 'Alle jungen Menschen der Rumänisch-Orthodoxen Metropolie von West- und Südeuropa',
  'psaltica.join': 'Willst du mitmachen?',
  'psaltica.joinText':
    'Schreib uns eine E-Mail und wir nehmen dich in die Telegram-Diskussionsgruppe auf, in der wir alles zum Unterricht mitteilen.',
  'psaltica.emailButton': 'Schreib uns eine E-Mail!',
  // --- v10: secțiunile paginii Echipa ---
  'members.intro': 'Die Menschen, die die Aktivitäten von Nepsis Schweiz organisieren.',
  'members.section.coordinators': 'Die Koordinatoren',
  'members.section.responsabil': 'Verantwortlicher',
  'members.section.alumni': 'Alumni',
  'members.role.diacon': 'Diakon',
};

export default de;
