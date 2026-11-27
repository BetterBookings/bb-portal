// Testi e dati della vecchia pagina voli (Flight_booking_detail.html su one.com),
// portati dentro il portale il 27/11/2026. Lingue: 2=IT 3=ES 4=EN 5=NL 6=FR 7=DE.
/* eslint-disable */
export const FL_LANG = {
    4: {
        htmlLang: 'en', pageTitle: 'Flight Details – Better Bookings',
        lblPrint: 'Print summary', lblLoading: 'Loading flight details…',
        lblError: 'Unable to load flight details.<br>Please try again later.',
        lblOrderNum: 'Order number:', lblItinerary: 'Itinerary',
        lblOutbound: '✈ Outbound', lblReturn: '✈ Return', lbl2ndLeg: '✈ 2nd Leg',
        lblScheduled: 'Scheduled',
        statusLabels: { '1': 'To confirm', '2': 'Confirmed', '3': 'Cancelled' },
        lblConfirmed: 'Confirmed', lblBaggage: 'Baggage',
        lblBaggageSub: 'Total baggage included for all travellers',
        lblBaggageNote: "The dimensions and weights indicated are indicative and may vary depending on the airline. Please verify baggage allowances directly on the airline's website before departure.",
        lblPassengers: 'Passengers', lblContact: 'Contact information',
        lblEmail: 'Email', lblPhone: 'Tel', lblBeforeTravel: 'Before your trip',
        beforeTravelItems: [
            'Remember to use your flight tickets in the correct order. If you skip a segment, some airlines may invalidate the rest of your journey.',
            "Regularly check your flight for any schedule changes on the airline's website.",
            'Verify all booking details, including passenger names, and update your email address.',
            'Communications are sent by email — please check your inbox and spam folder.',
            "Make sure you have read the airline's conditions regarding hand baggage and checked baggage."
        ],
        bbDisclaimer: '⚠️ Please note that Better Bookings is not responsible for any additional costs related to unplanned overnight stays, transfers in connection with airport changes, or similar situations.',
        lblDocs: 'Travel documents & visa requirements', lblDocsSubtitle: 'International travel checklist',
        docsItems: [
            'Check required documents: make sure you have passports, visas, affidavits and health documents required for your destination and any transit countries.',
            'Verify visa requirements through our partner <a href="https://simplevisa.com" target="_blank" style="color:#F15A29;font-weight:600;text-decoration:none;">Simple Visa</a>.',
            'Passport validity: many countries require your passport to be valid for at least 6 months beyond your return date.',
            'Double-check: verify document requirements with both the embassy and your airline.'
        ],
        lblFlightTo: 'Flight to', lblFlightReturn: 'Return flight',
        lblDirect: 'Direct', lblStop: '1 stop', lblOperatedBy: 'Operated by:',
        lblCheckinTitle: 'Self-service check-in', lblCheckinIntro: 'Here\'s how to check in online:',
        lblCheckinStep1_noUrl: 'Visit the official website of',
        lblCheckinStep1_withUrl: 'Visit the website of',
        lblCheckinStep2: 'Enter the reference number and the email address provided to the airline (see details below).',
        lblContactAlert: '💡 We recommend updating your contact details (email and phone number) directly on the airline\'s website to ensure you receive all flight notifications and updates.',
        lblAirlineRef: 'Airline reference number', lblEmailField: 'Email address',
        lblFooterCopy: '© 2025 Better Bookings · Made with ❤️ all around the 🌍',
        lblFooterTerms: 'Terms', lblFooterPrivacy: 'Privacy', lblFooterCare: 'Customer care',
        bagLabels: { personal: 'Personal item', cabin: 'Cabin bag', checked: 'Checked baggage',
            noPersonal: 'Personal item not included', noCabin: 'Cabin bag not included', noChecked: 'Checked baggage not included' },
        months: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
        days:   ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],
        heroFlightDetails: 'Your flight details',
        pendingTitle: 'Flight details are being confirmed',
        pendingBody: 'We are finalising your booking with the airline. The full flight itinerary will appear here as soon as your flights are confirmed. We will notify you by email.'
    },
    2: {
        htmlLang: 'it', pageTitle: 'Dettagli Volo – Better Bookings',
        lblPrint: 'Stampa riepilogo', lblLoading: 'Caricamento dettagli volo…',
        lblError: 'Impossibile caricare i dettagli del volo.<br>Riprova più tardi.',
        lblOrderNum: 'Numero ordine:', lblItinerary: 'Itinerario',
        lblOutbound: '✈ Andata', lblReturn: '✈ Ritorno', lbl2ndLeg: '✈ 2ª Tratta',
        lblScheduled: 'Programmato',
        statusLabels: { '1': 'Da confermare', '2': 'Confermato', '3': 'Cancellato' },
        lblConfirmed: 'Confermato', lblBaggage: 'Bagaglio',
        lblBaggageSub: 'Numero totale di bagagli inclusi per tutti i viaggiatori',
        lblBaggageNote: 'Le misure e i pesi indicati sono orientativi e possono variare in base alla compagnia aerea. Ti invitiamo a verificare le franchigie bagaglio direttamente sul sito della compagnia prima della partenza.',
        lblPassengers: 'Passeggeri', lblContact: 'Informazioni di contatto',
        lblEmail: 'Email', lblPhone: 'Tel', lblBeforeTravel: 'Prima del viaggio',
        beforeTravelItems: [
            "Ricordati di utilizzare i tuoi biglietti aerei nell'ordine corretto. Se salti un segmento, alcune compagnie aeree potrebbero invalidare il resto del viaggio.",
            'Controlla regolarmente il tuo volo per verificare se ci sono cambiamenti di orario sul sito web della compagnia aerea.',
            "Verifica tutti i dettagli della tua prenotazione, inclusi i nomi dei passeggeri e aggiorna l'indirizzo e-mail.",
            'Le comunicazioni avvengono tramite e-mail, pertanto ti invitiamo a controllare la posta in arrivo ed eventualmente la cartella spam.',
            'Assicurati di aver letto le condizioni della compagnia aerea per quanto riguarda il bagaglio a mano e il bagaglio registrato.'
        ],
        bbDisclaimer: '⚠️ Tieni presente che Better Bookings non è responsabile di eventuali costi aggiuntivi relativi a pernottamenti non pianificati, trasporti in relazione a cambi di aeroporto o situazioni simili.',
        lblDocs: 'Documenti di viaggio e requisiti per il visto', lblDocsSubtitle: 'Lista di controllo per i viaggi internazionali',
        docsItems: [
            'Controlla i documenti richiesti: assicurati di avere i passaporti, i visti, gli affidavit e i documenti sanitari necessari sia per la tua destinazione che per gli eventuali Paesi di transito.',
            'Verifica i requisiti del visto tramite il nostro partner <a href="https://simplevisa.com" target="_blank" style="color:#F15A29;font-weight:600;text-decoration:none;">Simple Visa</a>.',
            'Validità del passaporto: molti paesi richiedono che il passaporto sia valido per almeno 6 mesi oltre la data di ritorno.',
            "Controlla due volte: verifica i requisiti dei documenti sia con l'ambasciata che con la tua compagnia aerea."
        ],
        lblFlightTo: 'Volo verso', lblFlightReturn: 'Volo di ritorno',
        lblDirect: 'Diretto', lblStop: '1 scalo', lblOperatedBy: 'Volo operato da:',
        lblCheckinTitle: 'Check-in self-service', lblCheckinIntro: 'Ecco come fare il check-in online:',
        lblCheckinStep1_noUrl: 'Visita il sito ufficiale di',
        lblCheckinStep1_withUrl: 'Visita il sito di',
        lblCheckinStep2: "Inserisci il numero di riferimento e l'indirizzo email fornito alla compagnia aerea (vedi dettagli di seguito).",
        lblContactAlert: '💡 Ti consigliamo di aggiornare i tuoi dati di contatto (email e numero di telefono) direttamente sul sito della compagnia aerea, per ricevere tutte le notifiche e gli aggiornamenti relativi al volo.',
        lblAirlineRef: 'Numero di riferimento della compagnia aerea', lblEmailField: 'Indirizzo email',
        lblFooterCopy: '© 2025 Better Bookings · Made with ❤️ all around the 🌍',
        lblFooterTerms: 'Termini', lblFooterPrivacy: 'Privacy', lblFooterCare: 'Customer care',
        bagLabels: { personal: 'Bagaglio a mano', cabin: 'Bagaglio da cabina', checked: 'Bagaglio da stiva',
            noPersonal: 'Bagaglio a mano non incluso', noCabin: 'Bagaglio da cabina non incluso', noChecked: 'Bagaglio da stiva non incluso' },
        months: ['Gen','Feb','Mar','Apr','Mag','Giu','Lug','Ago','Set','Ott','Nov','Dic'],
        days:   ['Dom','Lun','Mar','Mer','Gio','Ven','Sab'],
        heroFlightDetails: 'I dettagli del tuo volo',
        pendingTitle: 'I dettagli del volo sono in fase di conferma',
        pendingBody: 'Stiamo finalizzando la tua prenotazione con la compagnia aerea. L\'itinerario completo del volo apparirà qui non appena i tuoi voli saranno confermati. Ti avviseremo via email.'
    },
    3: {
        htmlLang: 'es', pageTitle: 'Detalles del Vuelo – Better Bookings',
        lblPrint: 'Imprimir resumen', lblLoading: 'Cargando detalles del vuelo…',
        lblError: 'No se pueden cargar los detalles del vuelo.<br>Por favor, inténtelo más tarde.',
        lblOrderNum: 'Número de pedido:', lblItinerary: 'Itinerario',
        lblOutbound: '✈ Ida', lblReturn: '✈ Vuelta', lbl2ndLeg: '✈ 2.º Tramo',
        lblScheduled: 'Programado',
        statusLabels: { '1': 'Por confirmar', '2': 'Confirmado', '3': 'Cancelado' },
        lblConfirmed: 'Confirmado', lblBaggage: 'Equipaje',
        lblBaggageSub: 'Total de equipaje incluido para todos los viajeros',
        lblBaggageNote: 'Las medidas y pesos indicados son orientativos y pueden variar según la aerolínea. Le recomendamos verificar las franquicias de equipaje directamente en el sitio web de la aerolínea antes de la salida.',
        lblPassengers: 'Pasajeros', lblContact: 'Información de contacto',
        lblEmail: 'Email', lblPhone: 'Tel', lblBeforeTravel: 'Antes del viaje',
        beforeTravelItems: [
            'Recuerde utilizar sus billetes de avión en el orden correcto. Si omite un segmento, algunas aerolíneas podrían invalidar el resto del viaje.',
            'Compruebe regularmente su vuelo para verificar si hay cambios de horario en el sitio web de la aerolínea.',
            'Verifique todos los detalles de su reserva, incluidos los nombres de los pasajeros, y actualice la dirección de correo electrónico.',
            'Las comunicaciones se realizan por correo electrónico, por lo que le recomendamos revisar la bandeja de entrada y la carpeta de spam.',
            'Asegúrese de haber leído las condiciones de la aerolínea en lo que respecta al equipaje de mano y al equipaje facturado.'
        ],
        bbDisclaimer: '⚠️ Tenga en cuenta que Better Bookings no es responsable de los costes adicionales relacionados con pernoctaciones imprevistas, traslados por cambios de aeropuerto o situaciones similares.',
        lblDocs: 'Documentos de viaje y requisitos de visado', lblDocsSubtitle: 'Lista de verificación para viajes internacionales',
        docsItems: [
            'Compruebe los documentos necesarios: asegúrese de tener los pasaportes, visados, documentos notariales y sanitarios requeridos tanto para su destino como para los países de tránsito.',
            'Verifique los requisitos de visado a través de nuestro socio <a href="https://simplevisa.com" target="_blank" style="color:#F15A29;font-weight:600;text-decoration:none;">Simple Visa</a>.',
            'Validez del pasaporte: muchos países exigen que el pasaporte sea válido durante al menos 6 meses después de la fecha de regreso.',
            'Compruébelo dos veces: verifique los requisitos de documentación tanto con la embajada como con su aerolínea.'
        ],
        lblFlightTo: 'Vuelo a', lblFlightReturn: 'Vuelo de regreso',
        lblDirect: 'Directo', lblStop: '1 escala', lblOperatedBy: 'Vuelo operado por:',
        lblCheckinTitle: 'Check-in online', lblCheckinIntro: 'Así puede hacer el check-in online:',
        lblCheckinStep1_noUrl: 'Visite el sitio web oficial de',
        lblCheckinStep1_withUrl: 'Visite el sitio web de',
        lblCheckinStep2: 'Introduzca el número de referencia y la dirección de correo electrónico proporcionada a la aerolínea (consulte los detalles a continuación).',
        lblContactAlert: '💡 Le recomendamos actualizar sus datos de contacto (correo electrónico y número de teléfono) directamente en el sitio web de la aerolínea para recibir todas las notificaciones y actualizaciones sobre el vuelo.',
        lblAirlineRef: 'Número de referencia de la aerolínea', lblEmailField: 'Dirección de correo electrónico',
        lblFooterCopy: '© 2025 Better Bookings · Made with ❤️ all around the 🌍',
        lblFooterTerms: 'Términos', lblFooterPrivacy: 'Privacidad', lblFooterCare: 'Atención al cliente',
        bagLabels: { personal: 'Artículo personal', cabin: 'Equipaje de mano', checked: 'Equipaje facturado',
            noPersonal: 'Artículo personal no incluido', noCabin: 'Equipaje de mano no incluido', noChecked: 'Equipaje facturado no incluido' },
        months: ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'],
        days:   ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'],
        heroFlightDetails: 'Detalles de tu vuelo',
        pendingTitle: 'Los detalles del vuelo se están confirmando',
        pendingBody: 'Estamos finalizando tu reserva con la aerolínea. El itinerario completo del vuelo aparecerá aquí en cuanto tus vuelos estén confirmados. Te avisaremos por correo electrónico.'
    },
    5: {
        htmlLang: 'nl', pageTitle: 'Vluchtdetails – Better Bookings',
        lblPrint: 'Samenvatting afdrukken', lblLoading: 'Vluchtdetails laden…',
        lblError: 'Kan vluchtdetails niet laden.<br>Probeer het later opnieuw.',
        lblOrderNum: 'Ordernummer:', lblItinerary: 'Reisschema',
        lblOutbound: '✈ Heenvlucht', lblReturn: '✈ Terugvlucht', lbl2ndLeg: '✈ 2e Traject',
        lblScheduled: 'Gepland',
        statusLabels: { '1': 'Nog te bevestigen', '2': 'Bevestigd', '3': 'Geannuleerd' },
        lblConfirmed: 'Bevestigd', lblBaggage: 'Bagage',
        lblBaggageSub: 'Totaal inbegrepen bagage voor alle reizigers',
        lblBaggageNote: 'De aangegeven afmetingen en gewichten zijn indicatief en kunnen per luchtvaartmaatschappij variëren. Controleer de bagagelimieten vóór vertrek op de website van de luchtvaartmaatschappij.',
        lblPassengers: 'Passagiers', lblContact: 'Contactinformatie',
        lblEmail: 'E-mail', lblPhone: 'Tel', lblBeforeTravel: 'Vóór de reis',
        beforeTravelItems: [
            'Vergeet niet uw vliegtickets in de juiste volgorde te gebruiken. Als u een segment overslaat, kunnen sommige luchtvaartmaatschappijen de rest van uw reis ongeldig verklaren.',
            'Controleer uw vlucht regelmatig op tijdwijzigingen via de website van de luchtvaartmaatschappij.',
            'Controleer alle boekingsgegevens, inclusief passagiersnamen, en werk uw e-mailadres bij.',
            'Communicatie verloopt via e-mail — controleer uw inbox en spammap.',
            'Zorg ervoor dat u de voorwaarden van de luchtvaartmaatschappij voor handbagage en ruimbagage heeft gelezen.'
        ],
        bbDisclaimer: '⚠️ Houd er rekening mee dat Better Bookings niet verantwoordelijk is voor eventuele extra kosten in verband met ongeplande overnachtingen, transfers bij luchthavenwisselingen of vergelijkbare situaties.',
        lblDocs: 'Reisdocumenten & visumvereisten', lblDocsSubtitle: 'Checklist voor internationale reizen',
        docsItems: [
            'Controleer de benodigde documenten: zorg dat u paspoorten, visa, verklaringen en gezondheidsdocumenten heeft die vereist zijn voor uw bestemming en eventuele transitlanden.',
            'Controleer de visumvereisten via onze partner <a href="https://simplevisa.com" target="_blank" style="color:#F15A29;font-weight:600;text-decoration:none;">Simple Visa</a>.',
            'Geldigheid paspoort: veel landen vereisen dat uw paspoort nog minimaal 6 maanden geldig is na uw terugkeerdatum.',
            'Dubbelcheck: verifieer de documentvereisten zowel bij de ambassade als bij uw luchtvaartmaatschappij.'
        ],
        lblFlightTo: 'Vlucht naar', lblFlightReturn: 'Terugvlucht',
        lblDirect: 'Directe vlucht', lblStop: '1 tussenstop', lblOperatedBy: 'Vlucht uitgevoerd door:',
        lblCheckinTitle: 'Zelf inchecken', lblCheckinIntro: 'Zo checkt u online in:',
        lblCheckinStep1_noUrl: 'Bezoek de officiële website van',
        lblCheckinStep1_withUrl: 'Bezoek de website van',
        lblCheckinStep2: 'Voer het referentienummer en het e-mailadres in dat aan de luchtvaartmaatschappij is opgegeven (zie onderstaande gegevens).',
        lblContactAlert: '💡 We raden u aan uw contactgegevens (e-mailadres en telefoonnummer) rechtstreeks op de website van de luchtvaartmaatschappij bij te werken, zodat u alle vluchtupdates en meldingen ontvangt.',
        lblAirlineRef: 'Referentienummer luchtvaartmaatschappij', lblEmailField: 'E-mailadres',
        lblFooterCopy: '© 2025 Better Bookings · Made with ❤️ all around the 🌍',
        lblFooterTerms: 'Voorwaarden', lblFooterPrivacy: 'Privacy', lblFooterCare: 'Klantenservice',
        bagLabels: { personal: 'Persoonlijk item', cabin: 'Handbagage', checked: 'Ruimbagage',
            noPersonal: 'Persoonlijk item niet inbegrepen', noCabin: 'Handbagage niet inbegrepen', noChecked: 'Ruimbagage niet inbegrepen' },
        months: ['Jan','Feb','Mrt','Apr','Mei','Jun','Jul','Aug','Sep','Okt','Nov','Dec'],
        days:   ['Zo','Ma','Di','Wo','Do','Vr','Za'],
        heroFlightDetails: 'Uw vluchtdetails',
        pendingTitle: 'De vluchtdetails worden bevestigd',
        pendingBody: 'We ronden uw boeking af met de luchtvaartmaatschappij. Het volledige vluchtschema verschijnt hier zodra uw vluchten zijn bevestigd. We informeren u per e-mail.'
    },
    6: {
        htmlLang: 'fr', pageTitle: 'Détails du vol – Better Bookings',
        lblPrint: 'Imprimer le récapitulatif', lblLoading: 'Chargement des détails du vol…',
        lblError: 'Impossible de charger les détails du vol.<br>Veuillez réessayer plus tard.',
        lblOrderNum: 'Numéro de commande :', lblItinerary: 'Itinéraire',
        lblOutbound: '✈ Aller', lblReturn: '✈ Retour', lbl2ndLeg: '✈ 2e Trajet',
        lblScheduled: 'Prévu',
        statusLabels: { '1': 'À confirmer', '2': 'Confirmé', '3': 'Annulé' },
        lblConfirmed: 'Confirmé', lblBaggage: 'Bagages',
        lblBaggageSub: 'Total des bagages inclus pour tous les voyageurs',
        lblBaggageNote: 'Les dimensions et poids indiqués sont indicatifs et peuvent varier selon la compagnie aérienne. Veuillez vérifier les franchises bagages directement sur le site de la compagnie avant le départ.',
        lblPassengers: 'Passagers', lblContact: 'Informations de contact',
        lblEmail: 'E-mail', lblPhone: 'Tél', lblBeforeTravel: 'Avant votre voyage',
        beforeTravelItems: [
            "N'oubliez pas d'utiliser vos billets d'avion dans le bon ordre. Si vous sautez un segment, certaines compagnies aériennes pourraient invalider le reste de votre voyage.",
            "Vérifiez régulièrement votre vol pour tout changement d'horaire sur le site de la compagnie aérienne.",
            'Vérifiez tous les détails de votre réservation, y compris les noms des passagers, et mettez à jour votre adresse e-mail.',
            'Les communications se font par e-mail — veuillez vérifier votre boîte de réception et votre dossier spam.',
            "Assurez-vous d'avoir lu les conditions de la compagnie aérienne concernant les bagages à main et les bagages en soute."
        ],
        bbDisclaimer: "⚠️ Veuillez noter que Better Bookings n'est pas responsable des frais supplémentaires liés à des nuitées imprévues, des transferts en rapport avec des changements d'aéroport ou des situations similaires.",
        lblDocs: 'Documents de voyage & conditions de visa', lblDocsSubtitle: 'Liste de contrôle pour les voyages internationaux',
        docsItems: [
            "Vérifiez les documents requis : assurez-vous d'avoir les passeports, visas, déclarations sur l'honneur et documents sanitaires nécessaires pour votre destination et les pays de transit.",
            'Vérifiez les conditions de visa via notre partenaire <a href="https://simplevisa.com" target="_blank" style="color:#F15A29;font-weight:600;text-decoration:none;">Simple Visa</a>.',
            "Validité du passeport : de nombreux pays exigent que votre passeport soit valide au moins 6 mois après votre date de retour.",
            "Double vérification : vérifiez les exigences documentaires auprès de l'ambassade et de votre compagnie aérienne."
        ],
        lblFlightTo: 'Vol vers', lblFlightReturn: 'Vol retour',
        lblDirect: 'Direct', lblStop: '1 escale', lblOperatedBy: 'Vol opéré par :',
        lblCheckinTitle: 'Enregistrement en ligne', lblCheckinIntro: 'Voici comment vous enregistrer en ligne :',
        lblCheckinStep1_noUrl: 'Rendez-vous sur le site officiel de',
        lblCheckinStep1_withUrl: 'Rendez-vous sur le site de',
        lblCheckinStep2: "Saisissez le numéro de référence et l'adresse e-mail fournie à la compagnie aérienne (voir les détails ci-dessous).",
        lblContactAlert: "💡 Nous vous recommandons de mettre à jour vos coordonnées (e-mail et numéro de téléphone) directement sur le site de la compagnie aérienne afin de recevoir toutes les notifications et mises à jour concernant votre vol.",
        lblAirlineRef: 'Numéro de référence de la compagnie aérienne', lblEmailField: 'Adresse e-mail',
        lblFooterCopy: '© 2025 Better Bookings · Made with ❤️ all around the 🌍',
        lblFooterTerms: 'Conditions', lblFooterPrivacy: 'Confidentialité', lblFooterCare: 'Service client',
        bagLabels: { personal: 'Bagage à main', cabin: 'Bagage cabine', checked: 'Bagage en soute',
            noPersonal: 'Bagage à main non inclus', noCabin: 'Bagage cabine non inclus', noChecked: 'Bagage en soute non inclus' },
        months: ['Jan','Fév','Mar','Avr','Mai','Juin','Juil','Août','Sep','Oct','Nov','Déc'],
        days:   ['Dim','Lun','Mar','Mer','Jeu','Ven','Sam'],
        heroFlightDetails: 'Les détails de votre vol',
        pendingTitle: 'Les détails du vol sont en cours de confirmation',
        pendingBody: 'Nous finalisons votre réservation avec la compagnie aérienne. L\'itinéraire complet du vol apparaîtra ici dès que vos vols seront confirmés. Nous vous informerons par e-mail.'
    },
    7: {
        htmlLang: 'de', pageTitle: 'Flugdetails – Better Bookings',
        lblPrint: 'Zusammenfassung drucken', lblLoading: 'Flugdetails werden geladen…',
        lblError: 'Flugdetails konnten nicht geladen werden.<br>Bitte versuchen Sie es später erneut.',
        lblOrderNum: 'Bestellnummer:', lblItinerary: 'Reiseplan',
        lblOutbound: '✈ Hinflug', lblReturn: '✈ Rückflug', lbl2ndLeg: '✈ 2. Abschnitt',
        lblScheduled: 'Geplant',
        statusLabels: { '1': 'Zu bestätigen', '2': 'Bestätigt', '3': 'Storniert' },
        lblConfirmed: 'Bestätigt', lblBaggage: 'Gepäck',
        lblBaggageSub: 'Gesamtes inbegriffenes Gepäck für alle Reisenden',
        lblBaggageNote: 'Die angegebenen Maße und Gewichte sind Richtwerte und können je nach Fluggesellschaft variieren. Bitte überprüfen Sie die Gepäckfreigrenzen vor der Abreise direkt auf der Website der Fluggesellschaft.',
        lblPassengers: 'Passagiere', lblContact: 'Kontaktinformationen',
        lblEmail: 'E-Mail', lblPhone: 'Tel', lblBeforeTravel: 'Vor der Reise',
        beforeTravelItems: [
            'Denken Sie daran, Ihre Flugtickets in der richtigen Reihenfolge zu verwenden. Wenn Sie ein Segment überspringen, können einige Fluggesellschaften den Rest Ihrer Reise für ungültig erklären.',
            'Überprüfen Sie regelmäßig Ihren Flug auf Zeitplanänderungen auf der Website der Fluggesellschaft.',
            'Überprüfen Sie alle Buchungsdetails einschließlich Passagiernamen und aktualisieren Sie Ihre E-Mail-Adresse.',
            'Kommunikation erfolgt per E-Mail – bitte überprüfen Sie Ihren Posteingang und Spam-Ordner.',
            'Stellen Sie sicher, dass Sie die Bedingungen der Fluggesellschaft bezüglich Handgepäck und aufgegebenem Gepäck gelesen haben.'
        ],
        bbDisclaimer: '⚠️ Bitte beachten Sie, dass Better Bookings nicht verantwortlich ist für etwaige Mehrkosten im Zusammenhang mit ungeplanten Übernachtungen, Transfers im Zusammenhang mit Flughafenwechseln oder ähnlichen Situationen.',
        lblDocs: 'Reisedokumente & Visaanforderungen', lblDocsSubtitle: 'Checkliste für internationale Reisen',
        docsItems: [
            'Überprüfen Sie die erforderlichen Dokumente: Stellen Sie sicher, dass Sie Reisepässe, Visa, eidesstattliche Erklärungen und Gesundheitsdokumente haben, die für Ihr Reiseziel und etwaige Transitländer erforderlich sind.',
            'Überprüfen Sie die Visaanforderungen über unseren Partner <a href="https://simplevisa.com" target="_blank" style="color:#F15A29;font-weight:600;text-decoration:none;">Simple Visa</a>.',
            'Reisepassgültigkeit: Viele Länder verlangen, dass Ihr Reisepass noch mindestens 6 Monate nach Ihrer Rückkehr gültig ist.',
            'Doppelt prüfen: Überprüfen Sie die Dokumentanforderungen sowohl bei der Botschaft als auch bei Ihrer Fluggesellschaft.'
        ],
        lblFlightTo: 'Flug nach', lblFlightReturn: 'Rückflug',
        lblDirect: 'Direktflug', lblStop: '1 Zwischenstopp', lblOperatedBy: 'Flug durchgeführt von:',
        lblCheckinTitle: 'Online-Check-in', lblCheckinIntro: 'So führen Sie den Online-Check-in durch:',
        lblCheckinStep1_noUrl: 'Besuchen Sie die offizielle Website von',
        lblCheckinStep1_withUrl: 'Besuchen Sie die Website von',
        lblCheckinStep2: 'Geben Sie die Referenznummer und die bei der Fluggesellschaft hinterlegte E-Mail-Adresse ein (siehe Details unten).',
        lblContactAlert: '💡 Wir empfehlen Ihnen, Ihre Kontaktdaten (E-Mail-Adresse und Telefonnummer) direkt auf der Website der Fluggesellschaft zu aktualisieren, damit Sie alle Flugbenachrichtigungen und -updates erhalten.',
        lblAirlineRef: 'Referenznummer der Fluggesellschaft', lblEmailField: 'E-Mail-Adresse',
        lblFooterCopy: '© 2025 Better Bookings · Made with ❤️ all around the 🌍',
        lblFooterTerms: 'AGB', lblFooterPrivacy: 'Datenschutz', lblFooterCare: 'Kundendienst',
        bagLabels: { personal: 'Persönliches Gepäckstück', cabin: 'Handgepäck', checked: 'Aufgegebenes Gepäck',
            noPersonal: 'Persönliches Gepäckstück nicht inbegriffen', noCabin: 'Handgepäck nicht inbegriffen', noChecked: 'Aufgegebenes Gepäck nicht inbegriffen' },
        months: ['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'],
        days:   ['So','Mo','Di','Mi','Do','Fr','Sa'],
        heroFlightDetails: 'Ihre Flugdetails',
        pendingTitle: 'Die Flugdetails werden bestätigt',
        pendingBody: 'Wir schließen Ihre Buchung mit der Fluggesellschaft ab. Der vollständige Flugverlauf erscheint hier, sobald Ihre Flüge bestätigt sind. Wir benachrichtigen Sie per E-Mail.'
    }
};

export const AIRLINE_MANAGE = {
  "aegean airlines":"https://en.aegeanair.com/plan/my-booking/","aer lingus":"https://www.aerlingus.com/support/booking-management/","aeromexico":"https://aeromexico.com/en-us/manage-your-booking","air arabia":"https://www.airarabia.com/en/Manage","air astana":"https://airastana.com/global/en-us/Manage/","air baltic":"https://www.airbaltic.com/en/manage-my-booking","air canada":"https://www.aircanada.com/ca/en/aco/home/book/manage-bookings.html","air china":"https://www.airchina.com.cn/en/info_and_services/self_services/","air dolomiti":"https://www.airdolomiti.eu/manage-flight-booking","air europa":"https://www.aireuropa.com/it/en/aea/manage-your-booking.html","air france":"https://www.airfrance.com/EG/en/local/core/engine/mmb/MmbAction.do","air india":"https://www.airindia.com/in/en/manage/booking.html","air india express":"https://www.airindiaexpress.com/manage-booking","air macau":"https://www.airmacau.com.mo/en/manage-booking","air malta":"https://www.airmalta.com/en/manage-booking","air mauritius":"https://www.airmauritius.com/manage-booking","air new zealand":"https://www.airnewzealand.com/manage-booking","air serbia":"https://www.airserbia.com/en/manage-booking","air tahiti nui":"https://www.airtahitinui.com/us-en/manage-my-booking","alaska airlines":"https://www.alaskaair.com/booking/reservation-lookup","american airlines":"https://www.aa.com/manage-reservation/viewres/ui/app/","ana":"https://www.ana.co.jp/en/jp/mybooking/","asiana airlines":"https://flyasiana.com/C/US/EN/reservation/booking/manage-reservation","austrian airlines":"https://www.austrian.com/xx/en/booking-management","avianca":"https://www.avianca.com/en/manage-your-booking/","bangkok airways":"https://www.bangkokair.com/manage-my-booking","british airways":"https://www.britishairways.com/travel/managebooking/public/en_us","brussels airlines":"https://www.brusselsairlines.com/be/en/manage-booking","bulgaria air":"https://www.air.bg/en/my-booking","cathay pacific":"https://www.cathaypacific.com/cx/en_US/manage-booking.html","cebu pacific":"https://www.cebupacificair.com/manage-booking","china airlines":"https://www.china-airlines.com/us/en/manage-booking/index","china eastern":"https://us.ceair.com/en/manage-booking.html","china southern":"https://www.csair.com/en/tourguide/booking/orders/","condor":"https://www.condor.com/us/flight-preparation/booking-overview.jsp","corsair":"https://www.flycorsair.com/en/manage-my-booking","croatia airlines":"https://www.croatiaairlines.com/Manage-booking","czech airlines":"https://www.csa.cz/en/manage-my-booking/","delta air lines":"https://www.delta.com/my-trips/search","delta":"https://www.delta.com/my-trips/search","easyjet":"https://www.easyjet.com/en/help/booking-and-check-in/managing-your-booking","egyptair":"https://www.egyptair.com/en/Pages/ManageBooking.aspx","el al":"https://www.elal.com/en/PassengersInfo/Pages/MyBooking.aspx","emirates":"https://www.emirates.com/english/manage-booking/","ethiopian airlines":"https://www.ethiopianairlines.com/aa/book/manage-booking","etihad airways":"https://www.etihad.com/en/manage","etihad":"https://www.etihad.com/en/manage","eurowings":"https://www.eurowings.com/en/my-trip/checkin.html","eva air":"https://booking.evaair.com/flyeva/eva/b2c/manage-your-trip-login.aspx","finnair":"https://www.finnair.com/en/manage","flydubai":"https://www.flydubai.com/en/manage-booking","garuda indonesia":"https://www.garuda-indonesia.com/id/en/e-services/manage-booking","gulf air":"https://www.gulfair.com/manage-booking","hainan airlines":"https://www.hainanairlines.com/US/US/Booking/Manage","hawaiian airlines":"https://www.hawaiianairlines.com/my-trips","hk express":"https://www.hkexpress.com/en-us/manage-booking/","hong kong airlines":"https://www.hongkongairlines.com/en_HK/manage-booking","iberia":"https://www.iberia.com/us/manage-my-booking/","icelandair":"https://www.icelandair.com/support/pre-flight/manage-booking/","indigo":"https://www.goindigo.in/plan-b/manage-booking.html","ita airways":"https://www.ita-airways.com/en_it/manage-my-booking.html","japan airlines":"https://www.jal.co.jp/jp/en/inter/booking/","jet2":"https://www.jet2.com/mysun","jetblue":"https://www.jetblue.com/manage-trips","jetstar":"https://www.jetstar.com/au/en/manage-booking","juneyao air":"https://global.juneyaoair.com/service/mytrip","kenya airways":"https://www.kenya-airways.com/en/manage-booking/","klm":"https://www.klm.com/trip","korean air":"https://www.koreanair.com/contents/booking/manage-booking","kuwait airways":"https://booking.kuwaitairways.com/ibe/booking/manage","latam":"https://www.latamairlines.com/us/en/manage-your-booking","lot polish airlines":"https://www.lot.com/us/en/manage-booking","lot":"https://www.lot.com/us/en/manage-booking","lufthansa":"https://www.lufthansa.com/us/en/my-bookings","luxair":"https://www.luxair.lu/en/manage-booking","malaysia airlines":"https://www.malaysiaairlines.com/my/en/plan-trip/booking-and-services.html","middle east airlines":"https://www.mea.com.lb/english/manage","norse atlantic airways":"https://www.flynorse.com/en-US/support/booking-changes","norse atlantic":"https://www.flynorse.com/en-US/support/booking-changes","norwegian":"https://www.norwegian.com/en/my-travels/","oman air":"https://www.omanair.com/gbl/en/manage-booking","pegasus airlines":"https://www.flypgs.com/en/manage-my-booking","pegasus":"https://www.flypgs.com/en/manage-my-booking","philippine airlines":"https://www.philippineairlines.com/en/manage-booking","porter airlines":"https://www.flyporter.com/en/manage-booking","qantas":"https://www.qantas.com/manage-booking/","qatar airways":"https://www.qatarairways.com/en/manage-booking.html","qatar":"https://www.qatarairways.com/en/manage-booking.html","rex airlines":"https://www.rex.com.au/Booking/MyBooking.aspx","royal air maroc":"https://www.royalairmaroc.com/int-en/manage-booking","royal brunei airlines":"https://www.flyrb.com/en/manage-booking","royal jordanian":"https://www.rj.com/en/plan-and-book/manage-booking","ryanair":"https://www.ryanair.com/gb/en/trip/manage","s7 airlines":"https://www.s7.ru/en/booking/manage/","saudia":"https://www.saudia.com/manage-booking","scandinavian airlines":"https://www.sas.se/en/travel-info/manage-booking/","sas":"https://www.sas.se/en/travel-info/manage-booking/","scoot":"https://www.flyscoot.com/en/manage-booking","shenzhen airlines":"https://www.shenzhenair.com/en/manage-booking","singapore airlines":"https://www.singaporeair.com/en_UK/us/plan-travel/your-booking/managebooking/","sky express":"https://book.skyexpress.gr/MyBooking","south african airways":"https://www.flysaa.com/manage-booking","southwest":"https://www.southwest.com/air/manage-reservation/","spirit airlines":"https://www.spirit.com/en/my-trips","srilankan airlines":"https://www.srilankan.com/en_uk/plan-and-book/manage-my-booking","sunexpress":"https://www.sunexpress.com/en/manage-booking/","swiss":"https://www.swiss.com/us/en/book-and-manage/manage-your-booking","tap air portugal":"https://www.flytap.com/en-at/manage-booking","tap":"https://www.flytap.com/en-at/manage-booking","thai airways":"https://www.thaiairways.com/en/manage_booking/index.page","transavia":"https://www.transavia.com/en-EU/my-transavia/","tui airways":"https://www.tui.co.uk/flight/amend","tui":"https://www.tui.co.uk/flight/amend","tunisair":"https://www.tunisair.com/site/publish/content/article.asp?id=678","turkish airlines":"https://www.turkishairlines.com/en-int/flights/manage-booking/","turkish":"https://www.turkishairlines.com/en-int/flights/manage-booking/","united airlines":"https://www.united.com/en/us/manageres/mytrips","united":"https://www.united.com/en/us/manageres/mytrips","uzbekistan airways":"https://www.uzairways.com/en/manage-booking","vietnam airlines":"https://www.vietnamairlines.com/us/en/bookings/manage-booking","virgin atlantic":"https://www.virginatlantic.com/mytrips","virgin australia":"https://www.virginaustralia.com/au/en/manage-booking/","vistara":"https://www.airvistara.com/in/en/manage-booking","viva aerobus":"https://www.vivaaerobus.com/en-us/my-booking","volaris":"https://cms.volaris.com/en/travel-info/manage-your-booking/","volotea":"https://www.volotea.com/en/my-bookings/",
  "vueling":"https://www.vueling.com/en/manage-your-booking",
  "vueling airlines":"https://www.vueling.com/en/manage-your-booking",
  "swiss airline":"https://www.swiss.com/us/en/book-and-manage/manage-your-booking",
  "tuifly":"https://www.tuifly.com/en/my-booking",
  "aeroitalia":"https://www.aeroitalia.com/en/manage-booking",
  "frontier airlines":"https://www.flyfrontier.com/travel/my-trips/manage-trip/",
  "frontier":"https://www.flyfrontier.com/travel/my-trips/manage-trip/",
  "viva":"https://www.vivaaerobus.com/en-us/my-booking",
  "discover airlines":"https://www.discover-airlines.com/",
  "discover":"https://www.discover-airlines.com/",
  "smart wings":"https://www.smartwings.com/en/online-check-in",
  "smartwings":"https://www.smartwings.com/en/online-check-in",
  "westjet":"https://www.westjet.com/en-ca/manage","wideroe":"https://www.wideroe.no/en/my-travel","wizz air":"https://www.wizzair.com/en-gb/help-centre/booking-information-and-services","xiamenair":"https://www.xiamenair.com/en-cn/booking/manage-booking","zipair":"https://www.zipair.net/en/manage-booking","neos air":"https://www.neosair.com/en","neos":"https://www.neosair.com/en"
};
export function getManageUrl(n){
    if(!n) return null;
    const k = n.trim().toLowerCase().replace(/\s+/g,' ');
    if(AIRLINE_MANAGE[k]) return AIRLINE_MANAGE[k];
    /* nomi lunghi dal gestionale (es. "Vueling Airlines"): riprova senza il suffisso */
    const short = k.replace(/\s+(airlines?|airways|air lines|aviation)$/,'').trim();
    return (short && AIRLINE_MANAGE[short]) || null;
}
export const ADD_BAGGAGE_T = {
    2:{t:'Ti serve più bagaglio?', d:'Aggiungi bagaglio a mano o in stiva al tuo volo in pochi clic.', b:'Aggiungi bagaglio'},
    3:{t:'¿Necesitas más equipaje?', d:'Añade equipaje de mano o facturado a tu vuelo en pocos clics.', b:'Añadir equipaje'},
    4:{t:'Need extra baggage?', d:'Add cabin or checked baggage to your flight in just a few clicks.', b:'Add baggage'},
    5:{t:'Extra bagage nodig?', d:'Voeg handbagage of ruimbagage toe aan je vlucht in een paar klikken.', b:'Bagage toevoegen'},
    6:{t:'Besoin de bagages supplémentaires ?', d:'Ajoutez un bagage cabine ou en soute à votre vol en quelques clics.', b:'Ajouter un bagage'},
    7:{t:'Mehr Gepäck nötig?', d:'Füge deinem Flug in wenigen Klicks Hand- oder Aufgabegepäck hinzu.', b:'Gepäck hinzufügen'},
};
export function parsePassengers(raw){
  if(!raw||!raw.trim()) return [];

  /* ── Mappa mesi multilingua ── */
  var MONTH_MAP = {
    /* Italiano – completo */
    'gennaio':1,'febbraio':2,'marzo':3,'aprile':4,'maggio':5,'giugno':6,
    'luglio':7,'agosto':8,'settembre':9,'ottobre':10,'novembre':11,'dicembre':12,
    /* Italiano – abbreviato */
    'gen':1,'feb':2,'mar':3,'apr':4,'mag':5,'giu':6,'lug':7,'ago':8,'set':9,'ott':10,'nov':11,'dic':12,
    /* English – full */
    'january':1,'february':2,'march':3,'april':4,'may':5,'june':6,
    'july':7,'august':8,'september':9,'october':10,'november':11,'december':12,
    /* English – abbreviated */
    'jan':1,'jun':6,'jul':7,'aug':8,'sep':9,'oct':10,'dec':12,
    /* Español – completo */
    'enero':1,'febrero':2,'marzo':3,'abril':4,'mayo':5,'junio':6,
    'julio':7,'agosto':8,'septiembre':9,'octubre':10,'noviembre':11,'diciembre':12,
    /* Español – abreviado */
    'ene':1,'abr':4,
    /* Nederlands – volledig */
    'januari':1,'februari':2,'maart':3,'mei':5,'juni':6,
    'juli':7,'augustus':8,'september':9,'oktober':10,
    /* Nederlands – afgekorte */
    'mrt':3,'okt':10,
    /* Français – complet */
    'janvier':1,'février':2,'fevrier':2,'mars':3,'avril':4,'mai':5,'juin':6,
    'juillet':7,'août':8,'aout':8,'septembre':9,'octobre':10,'novembre':11,'décembre':12,'decembre':12,
    /* Français – abrégé */
    'fév':2,'fev':2,'avr':4,'juil':7,'aoû':8,'aou':8,
    /* Deutsch – vollständig */
    'januar':1,'februar':2,'märz':3,'marz':3,'april':4,'mai':5,'juni':6,
    'juli':7,'august':8,'september':9,'oktober':10,'november':11,'dezember':12,
    /* Deutsch – abgekürzt */
    'mär':3,'dez':12
  };

  /* Normalizza token mese: lowercase, rimuove punto finale, deaccenta */
  function normMonthTok(tok){
    return tok.toLowerCase()
      .replace(/\.$/, '')
      .replace(/[áàäâã]/g,'a').replace(/[éèëê]/g,'e')
      .replace(/[íìï]/g,'i').replace(/[óòöôõ]/g,'o')
      .replace(/[úùüû]/g,'u');
  }

  /* Converte (giorno, tokenMese, anno) → "DD/MM/YYYY" o null */
  function toNumericDate(day, monthTok, year){
    var mNum = MONTH_MAP[normMonthTok(monthTok)];
    if(!mNum) return null;
    return String(day).padStart(2,'0') + '/' + String(mNum).padStart(2,'0') + '/' + String(year);
  }

  /* Cerca pattern "DD NomeMese YYYY" in una stringa libera → "DD/MM/YYYY" o null */
  function extractWrittenDate(str){
    var m = str.match(/\b(\d{1,2})\s+([A-Za-z\u00C0-\u024F]+\.?)\s+(\d{4})\b/);
    if(!m) return null;
    return toNumericDate(m[1], m[2], m[3]);
  }

  /* ── Titoli di cortesia ── */
  var FEMALE_T=['sig.ra','signora','sra.','sra','señora','mrs.','mrs','ms.','ms','miss',
                'mme.','mme','madame','mademoiselle','mlle.','mlle',
                'mevrouw','mevr.','mevr','frau','dottoressa','dott.ssa','dr.ssa','dra.','dra'];
  var MALE_T  =['sig.','sig','signor','sr.','sr','señor','mr.','mr','mister','sir',
                'monsieur','m.','dhr.','dhr','herr',
                'dottore','dott.','dott','dr.','don','prof.','prof'];
  function makeSet(arr){
    var s={};
    arr.forEach(function(t){
      var k=t.toLowerCase(); s[k]=true;
      if(k.slice(-1)==='.') s[k.slice(0,-1)]=true;
    });
    return s;
  }
  var F_SET=makeSet(FEMALE_T), M_SET=makeSet(MALE_T);
  function isTitle(tok){ var k=tok.toLowerCase(); return !!(F_SET[k]||M_SET[k]); }
  function getTG(tok){ var k=tok.toLowerCase(); return F_SET[k]?'female':M_SET[k]?'male':null; }

  var AGE_PREFIX=/^(adulte?[oa]?|bambino|infante?|adult|child|infant|enfant|nourrisson|erwachsener|erwachsene|kind|kleinkind|volwassene|ni[\xf1n]o|beb[\xe9e]|baby)\s*\d*$/i;
  function isAgePrefix(tok){ return AGE_PREFIX.test(tok.trim()); }

  /* Regex date numeriche: DD/MM/YYYY o YYYY/MM/DD con separatori / - . */
  var DATE_NUM_RE=/^\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{4}$|^\d{4}[\/\-\.]\d{1,2}[\/\-\.]\d{1,2}$/;
  function isNumericDate(tok){ return DATE_NUM_RE.test(tok); }
  function normNumDate(s){
    var m=s.match(/^(\d{4})[\/\-\.](\d{1,2})[\/\-\.](\d{1,2})$/);
    return m ? m[3].padStart(2,'0')+'/'+m[2].padStart(2,'0')+'/'+m[1] : s;
  }

  /* ── Parser di una singola riga ── */
  function parseLine(line){
    line=line.trim(); if(!line) return null;
    var dobStr='';

    /* PASSO 1 – estrai date dalle parentesi (numeriche e con mese scritto) */
    var prev='', cleaned=line;
    while(prev!==cleaned){
      prev=cleaned;
      cleaned=cleaned.replace(/\([^()]*\)/g, function(grp){
        if(!dobStr){
          /* prova data numerica */
          var dm=grp.match(/(\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{4}|\d{4}[\/\-\.]\d{1,2}[\/\-\.]\d{1,2})/);
          if(dm){ dobStr=normNumDate(dm[1]); return ''; }
          /* prova data con mese scritto dentro le parentesi */
          var wd=extractWrittenDate(grp);
          if(wd){ dobStr=wd; return ''; }
        }
        return '';
      });
    }

    /* PASSO 2 – se non trovata in parentesi, cerca nella riga (fuori parentesi) */
    if(!dobStr){
      var wd2=extractWrittenDate(cleaned);
      if(wd2){
        dobStr=wd2;
        /* rimuovi il match per non inquinare il nome */
        cleaned=cleaned.replace(/\b\d{1,2}\s+[A-Za-z\u00C0-\u024F]+\.?\s+\d{4}\b/, '').trim();
      }
    }

    /* PASSO 3 – pulizia prefissi e residui di parentesi */
    cleaned=cleaned.replace(/\b(il|le|on|am|den|el|na|Geb\.?)\b\s*/gi,'');
    cleaned=cleaned.replace(/\)/g,'').replace(/\s{2,}/g,' ').trim();
    line=cleaned;

    /* PASSO 4 – tokenizzazione */
    var tokens;
    if(/[|;]/.test(line)){
      tokens=line.split(/\s*[|;]\s*/).map(function(s){return s.trim();}).filter(Boolean);
    } else if(/\s\/\s/.test(line)){
      tokens=line.split(/\s\/\s/).map(function(s){return s.trim();}).filter(Boolean);
    } else {
      /* ultima chance: data numerica dopo doppio spazio */
      if(!dobStr){
        var m2=line.match(/^(.+?)\s{2,}(\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{4}|\d{4}[\/\-\.]\d{1,2}[\/\-\.]\d{1,2})\s*$/);
        if(m2){ dobStr=normNumDate(m2[2]); line=m2[1].trim(); }
      }
      tokens=line.split(/\s+/);
    }

    /* PASSO 5 – loop token: nome + intercettazione date residue
       incluso pattern "DD NomeMese YYYY" su tre token consecutivi */
    var nameToks=[], titleFound=false, detectedGender=null;
    for(var i=0;i<tokens.length;i++){
      var tok=tokens[i]; if(!tok) continue;

      if(isAgePrefix(tok)) continue;
      if(/^\d+$/.test(tok)&&!titleFound&&nameToks.length===0) continue;

      /* titolo di cortesia */
      if(!titleFound&&nameToks.length===0&&isTitle(tok)){
        detectedGender=getTG(tok); titleFound=true; continue;
      }

      /* data numerica singolo token */
      if(!dobStr&&isNumericDate(tok)){ dobStr=normNumDate(tok); continue; }

      /* pattern "DD NomeMese AAAA" su tre token consecutivi */
      if(!dobStr && /^\d{1,2}$/.test(tok) && i+2<tokens.length){
        var nextTok  = tokens[i+1]||'';
        var afterTok = tokens[i+2]||'';
        if(/^\d{4}$/.test(afterTok)){
          var wd3=toNumericDate(tok, nextTok, afterTok);
          if(wd3){ dobStr=wd3; i+=2; continue; }
        }
      }

      nameToks.push(tok);
    }

    var name=nameToks.join(' ').trim();
    if(!name) return null;
    return { name:name, dob:dobStr, titleGender:detectedGender };
  }

  return raw.trim().split('\n').map(parseLine).filter(Boolean);
}

