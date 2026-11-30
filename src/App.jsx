/**
 * Better Bookings — Travel Portal v4
 * Style: matches better-bookings.com homepage
 * Font:  Poppins
 * CTA:   Orange #C94518 (brand #F15A29), navy #172B57
 * BG:    White + peach tint rgb(252,227,223)
 */

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { IconSprite, Ico } from "./icons.jsx";
import { FL_LANG, ADD_BAGGAGE_T, getManageUrl, parsePassengers } from "./flightData.js";

/* ─── PALETTE ────────────────────────────────────────── */
// Brand Better Bookings (redesign B, 27/11/2026): navy #172B57 + arancione #F15A29.
// "orange" = arancione scuro del brand (#C94518) perché bottoni e testi devono
// leggersi bene su bianco; "brand" = arancione pieno per accenti/decorazioni.
const C = {
  orange:     "#C94518",
  orangeHover:"#A8390F",
  brand:      "#F15A29",
  navy:       "#172B57",
  navySoft:   "#C9D2E6",
  orangeLight:"#FFF2EE",
  peach:      "#FFF2EE",
  peachBorder:"#F8CDBE",
  teal:       "#1DBDB4",
  tealLight:  "#E6F9F8",
  dark:       "#1B2437",
  charcoal:   "#1B2437",
  mid:        "#5B6478",
  muted:      "#6B7487",
  border:     "#E4E7EE",
  white:      "#FFFFFF",
  bg:         "#F5F6F9",
  successBg:  "#E8F8EE",
  success:    "#1A7A45",
  warningBg:  "#FFF8E6",
  warning:    "#8A6200",
  dangerBg:   "#FEEEEE",
  danger:     "#C0392B",
};

/* ─── GLOBAL CSS ─────────────────────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css');
.fa-male{color:#2563eb}.fa-female{color:#db2777}.fa-child{color:#16a34a}.fa-baby{color:#ca8a04}
.bb-ico{--bb-ico-line:${C.orange};--bb-ico-fill:${C.orangeLight};display:inline-block;vertical-align:-.15em;flex:none}
.bb-ico--light{--bb-ico-line:#fff;--bb-ico-fill:rgba(255,255,255,.28)}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Poppins',sans-serif;background:${C.bg};color:${C.charcoal}}
input,select,textarea,button{font-family:'Poppins',sans-serif}
a{text-decoration:none}
.tab-bar{background:${C.white};border-bottom:1px solid ${C.border};position:sticky;top:68px;z-index:40}
@media(max-width:600px){.tab-bar{top:56px}}
.tab{padding:.9rem 1.5rem;border:none;background:none;cursor:pointer;font-family:'Poppins',sans-serif;
  font-size:.82rem;font-weight:500;color:${C.muted};border-bottom:3px solid transparent;
  transition:all .2s;white-space:nowrap}
.tab.on{color:${C.orange};border-bottom-color:${C.orange};font-weight:600}
.tab:hover:not(.on){color:${C.charcoal}}
.tab-more{position:absolute;top:0;right:0;bottom:0;width:70px;pointer-events:none;
  display:flex;align-items:center;justify-content:flex-end;padding-right:6px;
  background:linear-gradient(to right,rgba(255,255,255,0),${C.white} 55%);
  opacity:0;transition:opacity .25s}
.tab-more.show{opacity:1}
.tab-more-chev{width:28px;height:28px;border-radius:50%;background:${C.orange};
  color:#fff;font-size:1.15rem;font-weight:700;line-height:1;padding-bottom:2px;
  display:flex;align-items:center;justify-content:center;
  box-shadow:0 2px 7px rgba(201,69,24,.5);
  animation:tabNudge 1s ease-in-out infinite}
@keyframes tabNudge{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
.card{background:${C.white};border-radius:16px;border:1px solid ${C.border};overflow:hidden}
.irow{display:flex;justify-content:space-between;align-items:flex-start;
  padding:.6rem 0;border-bottom:1px solid #F5F5F5;gap:8px}
.irow:last-child{border-bottom:none}
.btn-orange{display:inline-flex;align-items:center;gap:6px;padding:10px 20px;border-radius:50px;
  background:${C.orange};color:#fff;font-family:'Poppins',sans-serif;font-size:.82rem;
  font-weight:600;border:none;cursor:pointer;text-decoration:none;transition:background .2s}
.btn-orange:hover{background:${C.orangeHover}}
.btn-outline{display:inline-flex;align-items:center;gap:6px;padding:10px 20px;border-radius:50px;
  background:#fff;color:${C.charcoal};font-family:'Poppins',sans-serif;font-size:.82rem;
  font-weight:500;border:1.5px solid ${C.border};cursor:pointer;text-decoration:none;transition:border-color .2s}
.btn-outline:hover{border-color:${C.orange};color:${C.orange}}
::-webkit-scrollbar{width:3px;height:3px}::-webkit-scrollbar-thumb{background:#DDD;border-radius:3px}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
.fade-up{animation:fadeUp .3s ease backwards}



/* ── Services & Vouchers section ─────────────────────── */
.bb-timeline{position:relative;padding-left:44px}
.bb-timeline::before{content:'';position:absolute;left:14px;top:20px;bottom:20px;width:2px;
  background:linear-gradient(to bottom,#C94518,rgba(201,69,24,.1))}
.bb-tl-day{margin-bottom:32px;position:relative}
.bb-tl-marker{position:absolute;left:-44px;top:2px;width:28px;height:28px;border-radius:50%;
  background:#C94518;color:#fff;font-size:.75rem;font-weight:700;
  display:flex;align-items:center;justify-content:center}
.bb-tl-label{font-size:1rem;font-weight:700;color:#1e293b;margin-bottom:12px}
.bb-tl-item{background:#fff;border:1px solid #e5e7eb;border-radius:12px;
  padding:14px 16px;display:flex;align-items:flex-start;gap:12px;
  margin-bottom:8px;transition:border-color .15s}
.bb-tl-item:hover{border-color:#C94518}
.bb-tl-icon{width:36px;height:36px;border-radius:8px;display:flex;align-items:center;
  justify-content:center;font-size:.95rem;flex-shrink:0}
.bb-tl-icon.hotel{background:#fff3ee;color:#C94518}
.bb-tl-icon.transfer{background:#f0fdf4;color:#16a34a}
.bb-tl-icon.experience{background:#eef6ff;color:#2563eb}
.bb-tl-icon.flight{background:#faf5ff;color:#7c3aed}
.bb-vcard{background:#fff;border:1px solid #e5e7eb;border-radius:14px;overflow:hidden;
  transition:box-shadow .15s}
.bb-vcard:hover{box-shadow:0 4px 16px rgba(0,0,0,.08)}
.bb-vgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px}
.bb-hotel-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}
.bb-hotel-card{background:#fff;border:1px solid #e5e7eb;border-radius:14px;overflow:hidden}
.bb-hotel-img{width:100%;height:160px;overflow:hidden;background:#f0f0f5;
  display:flex;align-items:center;justify-content:center;font-size:2.5rem}
.bb-hotel-img img{width:100%;height:100%;object-fit:cover;transition:transform .4s ease}
.bb-hotel-card:hover .bb-hotel-img img{transform:scale(1.04)}
@media(max-width:600px){
  .bb-timeline{padding-left:32px}
  .bb-tl-marker{left:-32px;width:22px;height:22px;font-size:.68rem}
  .bb-vgrid,.bb-hotel-grid{grid-template-columns:1fr}
}
/* ── Mobile responsive ── */
@media(max-width:600px){
  .tab{padding:.7rem .9rem;font-size:.75rem}
  .card{border-radius:12px}
  .btn-orange{padding:9px 16px;font-size:.8rem}
  .btn-outline{padding:9px 16px;font-size:.8rem}
  .irow{padding:.6rem 0}
  .irow span:last-child{font-weight:500}
}
@media(max-width:480px){
  .tab{padding:.6rem .75rem;font-size:.72rem}
}
.bb-ov{columns:2 380px;column-gap:20px;text-align:left}
.bb-ov>.card{break-inside:avoid;margin-bottom:20px;display:block}
.bb-pay{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:20px;align-items:start;text-align:left;max-width:960px;margin:0 auto}
.bb-pay-col{display:flex;flex-direction:column;gap:12px;min-width:0}
/* Bolla chat: stessa icona di BEYOND (ala su fumetto scuro), solo nel portale */
.bb-chat-opener{width:68px!important;height:68px!important;border-radius:0!important;box-shadow:none!important;
  background:transparent url(${import.meta.env.BASE_URL}wing-chat.png) center/contain no-repeat!important;
  filter:drop-shadow(0 5px 14px rgba(0,0,0,.28))}
.bb-chat-opener:hover{box-shadow:none!important}
.bb-chat-opener svg{display:none!important}
@media(max-width:760px){.bb-pay{grid-template-columns:minmax(0,1fr);gap:12px}}
/* ── Redesign B: menu in basso (telefono) e menu in alto (computer) ── */
.bb-bnav{position:fixed;left:0;right:0;bottom:0;z-index:60;background:#fff;border-top:1px solid ${C.border};
  display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);
  padding-bottom:env(safe-area-inset-bottom,0);box-shadow:0 -2px 12px rgba(23,43,87,.06)}
.bb-bnav button{height:64px;border:none;background:none;cursor:pointer;display:flex;flex-direction:column;
  align-items:center;justify-content:center;gap:3px;font-family:'Poppins',sans-serif;font-size:11px;
  font-weight:500;color:${C.mid};padding:0 2px;min-width:0}
.bb-bnav button span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bb-bnav button.on{color:${C.orange};font-weight:600}
.bb-tnav{display:flex;gap:4px}
.bb-tnav button{height:40px;padding:0 16px;border-radius:20px;border:none;background:none;cursor:pointer;
  font-family:'Poppins',sans-serif;font-size:14px;font-weight:500;color:#3B4558;white-space:nowrap}
.bb-tnav button:hover{background:${C.bg}}
.bb-tnav button.on{background:${C.orangeLight};color:${C.orange};font-weight:600}
.bb-pill{height:40px;min-width:40px;border-radius:20px;border:none;background:rgba(255,255,255,.94);
  display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:0 10px;cursor:pointer}
@media(max-width:760px){
  .bb-has-bnav{padding-bottom:calc(76px + env(safe-area-inset-bottom,0))}
  /* La bolla della chat copriva testi e importi: su telefono la chat si apre da "Aiuto" */
  .bb-chat-opener{display:none!important}
}
`;

/* ─── CONFIG ─────────────────────────────────────────── */
const API_BASE    = "https://review.better-bookings.com/api/ext/offer";
const API_SERVICES = "https://review.better-bookings.com/api/ext/services";
const API_SVCREQ   = "https://review.better-bookings.com/api/ext/service-request";
const API_CARRENTAL = "https://review.better-bookings.com/api/ext/carrental";
const API_BAGGAGE = "https://review.better-bookings.com/api/ext/baggage";
const API_TRANSFER = "https://review.better-bookings.com/api/ext/transfer";
const LANG_MAP    = { 1:"EN", 2:"IT", 3:"ES", 4:"EN", 5:"NL", 6:"FR", 7:"DE", 9:"RO" };
const STATUS_CODE = {
  "1":"conf",   // CONFIRMED
  "2":"canc",   // CANCELLED
  "3":"over",   // OVERBOOKING
  "4":"noshow", // NO SHOW
  "5":"pend",   // WAITING FOR CONFIRM
  "6":"pend",   // OFFER NOT CONFIRMED
  "7":"import", // IMPORTED
};
const PET = {
  EN:{ "1":"Pets allowed","2":"Pets not allowed","3":"Small & medium pets allowed","4":"Allowed with supplement","5":"On request","0":"Contact hotel" },
  RO:{ "1":"Animale de companie permise","2":"Animale de companie nepermise","3":"Animale de companie mici și medii permise","4":"Permise cu supliment","5":"La cerere","0":"Contactează hotelul" },
  IT:{ "1":"Animali ammessi","2":"Animali non ammessi","3":"Ammessi piccola e media taglia","4":"Ammessi con supplemento","5":"Su richiesta","0":"Contatta l'hotel" },
  ES:{ "1":"Mascotas permitidas","2":"Mascotas no permitidas","3":"Permitidas razas pequeñas y medianas","4":"Permitidas con suplemento","5":"Bajo petición","0":"Consultar hotel" },
  FR:{ "1":"Animaux acceptés","2":"Animaux non acceptés","3":"Petits et moyens animaux acceptés","4":"Acceptés avec supplément","5":"Sur demande","0":"Contacter l'hôtel" },
  DE:{ "1":"Haustiere erlaubt","2":"Keine Haustiere","3":"Kleine und mittelgroße Tiere erlaubt","4":"Mit Aufpreis erlaubt","5":"Auf Anfrage","0":"Hotel kontaktieren" },
  NL:{ "1":"Huisdieren toegestaan","2":"Geen huisdieren","3":"Kleine en middelgrote dieren toegestaan","4":"Toegestaan met toeslag","5":"Op aanvraag","0":"Contact hotel" },
};

// Local taxes labels
const TAXES = {
  EN:{ "1":"Local taxes required","2":"Local taxes not applicable (note: this may change at the destination; please check with the property)" },
  RO:{ "1":"Taxe locale obligatorii","2":"Taxe locale neaplicabile (notă: acest lucru se poate schimba la destinație; te rugăm să verifici cu unitatea de cazare)" },
  IT:{ "1":"Tassa di soggiorno richiesta","2":"Tassa di soggiorno non richiesta (si precisa che potrebbe essere soggetta a variazioni; si consiglia di verificare direttamente con la struttura)" },
  ES:{ "1":"Tasas locales requeridas","2":"Tasas locales no requeridas (nota: esto podría cambiar; consulte directamente con el alojamiento)" },
  FR:{ "1":"Taxes de séjour requises","2":"Taxes de séjour non requises (remarque : cela peut changer ; veuillez vérifier auprès de l'établissement)" },
  DE:{ "1":"Lokale Steuern erforderlich","2":"Lokale Steuern nicht erforderlich (Hinweis: Dies kann sich ändern; bitte beim Hotel nachfragen)" },
  NL:{ "1":"Lokale belastingen vereist","2":"Lokale belastingen niet vereist (opmerking: dit kan veranderen; controleer dit bij het verblijf)" },
};

// Disabled access labels
const ACCESS = {
  EN:{ "1":"Accessible","2":"Not accessible","3":"On request" },
  RO:{ "1":"Accesibil","2":"Inaccesibil","3":"La cerere" },
  IT:{ "1":"Accessibile","2":"Non accessibile","3":"Su richiesta" },
  ES:{ "1":"Accesible","2":"No accesible","3":"Bajo petición" },
  FR:{ "1":"Accessible","2":"Non accessible","3":"Sur demande" },
  DE:{ "1":"Barrierefrei","2":"Nicht barrierefrei","3":"Auf Anfrage" },
  NL:{ "1":"Toegankelijk","2":"Niet toegankelijk","3":"Op aanvraag" },
};

/* ─── TRANSLATIONS ───────────────────────────────────── */
const T = {
  EN:{
    overview:"Overview",flights:"Flights & Train",payments:"Payments",tours:"Services & Vouchers",
    checkin:"Check-in",checkout:"Check-out",nights:"nights",night:"night",
    room:"Room",board:"Included Services",ref:"Booking Ref.",hconf:"Hotel Confirmation",
    booked:"Booked on",status:"Status",conf:"Confirmed",pend:"Pending",canc:"Cancelled",over:"Overbooking",noshow:"No Show",importing:"Imported",
    days:"days to go",today:"Today!",done:"Trip completed",
    cancpol:"Cancellation Policy",taxes:"Local Taxes",deposit:"Deposit",pets:"Pets",access:"Accessibility",
    fout:"Outbound Flight",fret:"Return Flight",direct:"Direct",stop:"Stopover",
    pnr:"PNR",bag:"Baggage allowance",pbag:"Personal Item",cbag:"Cabin Bag",sbag:"Checked Bag",
    mflight:"Manage my flight",eticket:"Download E-Ticket",
    trainbk:"Train Booking",trainref:"Train Ref.",flightPending:"Your flight is being confirmed. You will receive an email when the tickets are available.",trainPending:"Your train booking is being confirmed. You will receive an email when the tickets are available.",trainStatus:"Train Status",trainManage:"Manage Train Reservation",trainDep:"Departure",trainArr:"Arrival",trainLine:"Train",trainReturn:"Return journey",cancDate:"Cancellation date",payNow:"Pay Now",
    psum:"Payment Summary",total:"Total Amount",split:"Instalment Plan",
    p1:"1st Payment",p2:"2nd Payment",p3:"3rd Payment",paid:"Paid",due:"Due",admFeeMsg:"We were unable to process the charge as per the booking conditions. Please pay the balance using the button below or by bank transfer to:\n\nAccount name: BETTER BOOKINGS LTD\nIBAN: GB67HBUK40127682816735\nSWIFT: HBUKGB4B\nAmount: {amount} (including admin fee)\nReference: {ref}\n\nPlease send proof of payment to invoices@better-bookings.com. If we do not receive confirmation within 48 hours, the booking will be automatically cancelled and cancellation fees will apply.",cancRefund:"We confirm that your booking has been cancelled. If a refund is due, it will be processed within 10 business days to the original payment method.",salesAuto:"The balance will be charged at the due date to the card used for the deposit payment. If you wish to use an alternative payment method, a 5% administrative fee applies (minimum €35.00).",salesManual:"Before the due date you will receive a reminder. You can pay at any time before the deadline by clicking the invoice link.",
    inv:"Invoices",invOne:"Invoice",dlpdf:"Download PDF",noInv:"Not yet available",invAfterCheckout:"Invoices will be available after your check-out.",
    tact:"Tours & Activities",xtra:"Additional Services",extserv:"External Services",
    shop:"Add Services",shopIntro:"Enhance your trip with these optional extras.",shopOpen:"View / Book",shopRequest:"Request",shopSending:"Sending…",shopSent:"Request sent ✓",shopErr:"Something went wrong. Please try again.",shopPreview:"Preview mode — not visible to customers.",
    guest:"Traveller Details",gname:"Name",gphone:"Phone",
    voucher:"View Hotel Voucher",dest:"About the Destination",stay:"Your Stay",hotelInfo:"Hotel Information",address:"Address",
    adults:"Adults",children:"Children",infants:"Infants",travellers:"All Travellers",
    vcc:"Payment Card",vccnum:"Card Number",vccexp:"Expires",vcccvc:"CVC",
    support:"Support & FAQ",
    helpTitle:"How can we help you?",
    helpLead:"Find answers to your questions or send us a request.",
    searchLabel:"Search FAQs",
    searchPh:"Type: date change, invoice, check-in…",
    searchBtn:"Search",
    faqTitle:"Top FAQs",
    catPayments:"Payments",
    catChanges:"Changes & cancellations",
    catDocs:"Documents & invoices",
    catFlights:"Flights",
    catHotels:"Hotels & services",
    catPrivacy:"Privacy & data",
    showAll:"Show all ({n})",
    showLess:"Show less",
    noResults:"No results. Try different words or contact us.",
    formTitle:"Send us a request",
    formName:"Full name",
    formEmail:"Email",
    formBooking:"Booking ID",
    formTopic:"Topic",
    formMsg:"Message",msgTitle:"Messages",msgUnread:"unread",msgNoMsg:"No messages yet.",
    formMsgPh:"Tell us briefly how we can help",
    formSend:"Send request",
    formOk:"Thank you! We will get back to you soon.",
    topicPayments:"Payments",
    topicChanges:"Change/cancellation",
    topicDocs:"Documents/Invoice",
    topicTravel:"Travel assistance",
    topicOther:"Other",
    channels:"Other channels",
    loading:"Loading your booking…",
    bookingPerson:"Booking contact",
    tcLabel:"Terms & Conditions",privacyLabel:"Privacy Policy",
notfound:"Booking not found.",
    errtitle:"Oops, something went wrong",errsub:"Please check the link in your confirmation email.",
    hi:"Hi",yourtrip:"Your Trip",
    voucherBtn:"View Hotel Voucher",docsBtn:"Travel Documents",
    docsNotReady:"Documents not yet available",
    docsInfoTitle:"When will you receive your documents?",
    docsInfo:`To offer you maximum transparency, here is a summary of our standard procedures:\n\n🏨 Hotel Voucher: sent approximately 7 days before departure.\n\n✈️ Flight tickets:\n• If you purchased flights through us, all information (schedules, booking codes, baggage allowance) is already available in the e-ticket in your personal area. Boarding passes must be requested directly from the airline within its indicated timeframes.\n• If you purchased flights independently, document management is handled directly with your chosen airline.\n\n🎟️ Event tickets (concerts, shows, etc.): released in digital format by the organiser, usually 3 days before the event, sometimes on the day itself. You will receive your tickets in time and can access them from your smartphone.\n\nAll communications and documents are sent by email to the address provided at booking.\n\n📌 These timelines are standard and apply to all our customers, regardless of destination or package type.`,
  },
  RO:{
    overview:"Prezentare generală",flights:"Zboruri & Tren",payments:"Plăți",tours:"Servicii & Vouchere",
    checkin:"Check-in",checkout:"Check-out",nights:"nopți",night:"noapte",
    room:"Cameră",board:"Servicii incluse",ref:"Ref. rezervare",hconf:"Confirmare hotel",
    booked:"Rezervat pe",status:"Status",conf:"Confirmată",pend:"În așteptare",canc:"Anulată",over:"Suprarezervare",noshow:"Neprezentare",importing:"Importat",
    days:"zile rămase",today:"Astăzi!",done:"Călătorie încheiată",
    cancpol:"Politica de anulare",taxes:"Taxe locale",deposit:"Avans",pets:"Animale de companie",access:"Accesibilitate",
    fout:"Zbor tur",fret:"Zbor retur",direct:"Direct",stop:"Escală",
    pnr:"PNR",bag:"Bagaj permis",pbag:"Obiect personal",cbag:"Bagaj de cabină",sbag:"Bagaj de cală",
    mflight:"Gestionează-ți zborul",eticket:"Descarcă E-Bilet",
    trainbk:"Rezervare tren",trainref:"Ref. tren",flightPending:"Zborul tău este în curs de confirmare. Vei primi un email de îndată ce biletele sunt disponibile.",trainPending:"Rezervarea ta de tren este în curs de confirmare. Vei primi un email de îndată ce biletele sunt disponibile.",trainStatus:"Status tren",trainManage:"Gestionează rezervarea de tren",trainDep:"Plecare",trainArr:"Sosire",trainLine:"Tren",trainReturn:"Călătorie retur",cancDate:"Dată anulare",payNow:"Plătește acum",
    psum:"Sumar plăți",total:"Sumă totală",split:"Plan de rate",
    p1:"Prima plată",p2:"A doua plată",p3:"A treia plată",paid:"Plătit",due:"Scadent",admFeeMsg:"Nu am putut procesa plata conform condițiilor rezervării. Te rugăm să achiți soldul folosind butonul de mai jos sau prin transfer bancar către:\n\nNume cont: BETTER BOOKINGS LTD\nIBAN: GB67HBUK40127682816735\nSWIFT: HBUKGB4B\nSumă: {amount} (inclusiv taxa administrativă)\nReferință: {ref}\n\nTe rugăm să trimiți dovada plății la invoices@better-bookings.com. Dacă nu primim confirmarea în 48 de ore, rezervarea va fi anulată automat și se vor aplica taxe de anulare.",cancRefund:"Confirmăm că rezervarea ta a fost anulată. Dacă se datorează o rambursare, aceasta va fi procesată în termen de 10 zile lucrătoare către metoda de plată inițială.",salesAuto:"Soldul va fi taxat la data scadentă pe cardul folosit pentru plata avansului. Dacă dorești să folosești o altă metodă de plată, se aplică o taxă administrativă de 5% (minimum 35,00 €).",salesManual:"Înainte de data scadentă vei primi un memento. Poți plăti oricând înainte de termen accesând link-ul facturii.",
    inv:"Facturi",invOne:"Factură",dlpdf:"Descarcă PDF",noInv:"Încă indisponibil",invAfterCheckout:"Facturile vor fi disponibile după check-out.",
    tact:"Tururi & Activități",xtra:"Servicii suplimentare",extserv:"Servicii externe",
    shop:"Adaugă servicii",shopIntro:"Îmbunătățește-ți călătoria cu aceste opțiuni suplimentare.",shopOpen:"Vizualizează / Rezervă",shopRequest:"Solicită",shopSending:"Se trimite…",shopSent:"Cerere trimisă ✓",shopErr:"A apărut o problemă. Te rugăm să încerci din nou.",shopPreview:"Mod previzualizare — nu este vizibil pentru clienți.",
    guest:"Detalii călător",gname:"Nume",gphone:"Telefon",
    voucher:"Vezi voucherul de hotel",dest:"Despre destinație",stay:"Sejurul tău",hotelInfo:"Informații hotel",address:"Adresă",
    adults:"Adulți",children:"Copii",infants:"Sugari",travellers:"Toți călătorii",
    vcc:"Card de plată",vccnum:"Număr card",vccexp:"Expiră",vcccvc:"CVC",
    support:"Asistență & Întrebări frecvente",
    helpTitle:"Cu ce te putem ajuta?",
    helpLead:"Găsește răspunsuri la întrebările tale sau trimite-ne o solicitare.",
    searchLabel:"Caută în întrebări frecvente",
    searchPh:"Scrie: schimbare dată, factură, check-in…",
    searchBtn:"Caută",
    faqTitle:"Cele mai frecvente întrebări",
    catPayments:"Plăți",
    catChanges:"Modificări & anulări",
    catDocs:"Documente & facturi",
    catFlights:"Zboruri",
    catHotels:"Hoteluri & servicii",
    catPrivacy:"Confidențialitate & date",
    showAll:"Arată tot ({n})",
    showLess:"Arată mai puțin",
    noResults:"Niciun rezultat. Încearcă alte cuvinte sau contactează-ne.",
    formTitle:"Trimite-ne o solicitare",
    formName:"Nume complet",
    formEmail:"Email",
    formBooking:"ID rezervare",
    formTopic:"Subiect",
    formMsg:"Mesaj",msgTitle:"Mesaje",msgUnread:"necitite",msgNoMsg:"Încă nu există mesaje.",
    formMsgPh:"Spune-ne pe scurt cu ce te putem ajuta",
    formSend:"Trimite solicitarea",
    formOk:"Mulțumim! Îți vom răspunde în curând.",
    topicPayments:"Plăți",
    topicChanges:"Modificare/anulare",
    topicDocs:"Documente/Factură",
    topicTravel:"Asistență călătorie",
    topicOther:"Altele",
    channels:"Alte canale",
    loading:"Se încarcă rezervarea ta…",
    bookingPerson:"Persoană de contact rezervare",
    tcLabel:"Termeni & Condiții",privacyLabel:"Politica de confidențialitate",
notfound:"Rezervarea nu a fost găsită.",
    errtitle:"Ups, a apărut o problemă",errsub:"Te rugăm să verifici link-ul din emailul de confirmare.",
    hi:"Salut",yourtrip:"Călătoria ta",
    voucherBtn:"Vezi voucherul de hotel",docsBtn:"Documente de călătorie",
    docsNotReady:"Documentele nu sunt încă disponibile",
    docsInfoTitle:"Când vei primi documentele tale?",
    docsInfo:`Pentru a-ți oferi transparență maximă, iată un rezumat al procedurilor noastre standard:\n\n🏨 Voucher de hotel: trimis cu aproximativ 7 zile înainte de plecare.\n\n✈️ Bilete de avion:\n• Dacă ai achiziționat zborurile prin noi, toate informațiile (orare, coduri de rezervare, bagaj permis) sunt deja disponibile în e-biletul din contul tău personal. Cărțile de îmbarcare trebuie solicitate direct de la compania aeriană, în intervalele de timp indicate de aceasta.\n• Dacă ai achiziționat zborurile independent, gestionarea documentelor se face direct cu compania aeriană aleasă.\n\n🎟️ Bilete pentru evenimente (concerte, spectacole etc.): emise în format digital de organizator, de obicei cu 3 zile înainte de eveniment, uneori chiar în ziua respectivă. Vei primi biletele la timp și le vei putea accesa de pe smartphone.\n\nToate comunicările și documentele sunt trimise prin email la adresa furnizată la rezervare.\n\n📌 Aceste termene sunt standard și se aplică tuturor clienților noștri, indiferent de destinație sau tipul de pachet.`,
  },
  IT:{
    overview:"Panoramica",flights:"Voli & Treno",payments:"Pagamenti",tours:"Servizi & Voucher",
    checkin:"Check-in",checkout:"Check-out",nights:"notti",night:"notte",
    room:"Camera",board:"Servizi Inclusi",ref:"Rif. Prenotazione",hconf:"Conferma Hotel",
    booked:"Prenotato il",status:"Stato",conf:"Confermata",pend:"In attesa",canc:"Cancellata",over:"Overbooking",noshow:"No Show",importing:"Importata",
    days:"giorni al viaggio",today:"Oggi!",done:"Viaggio completato",
    cancpol:"Politica di Cancellazione",taxes:"Tasse Locali",deposit:"Deposito",pets:"Animali",access:"Accessibilità",
    fout:"Volo di Andata",fret:"Volo di Ritorno",direct:"Diretto",stop:"Scalo",
    pnr:"Codice PNR",bag:"Bagaglio incluso",pbag:"Oggetto Personale",cbag:"Bagaglio Cabina",sbag:"Bagaglio Stiva",
    mflight:"Gestisci il mio volo",eticket:"Scarica E-Ticket",
    trainbk:"Prenotazione Treno",trainref:"Riferimento Treno",flightPending:"Il tuo volo è in fase di conferma. Riceverai una email quando i biglietti saranno disponibili.",trainPending:"La tua prenotazione treno è in fase di conferma. Riceverai una email quando i biglietti saranno disponibili.",trainStatus:"Stato Treno",trainManage:"Gestisci Prenotazione Treno",trainDep:"Partenza",trainArr:"Arrivo",trainLine:"Treno",trainReturn:"Viaggio di ritorno",cancDate:"Data di cancellazione",payNow:"Paga Ora",
    psum:"Riepilogo Pagamenti",total:"Importo Totale",split:"Piano Rateale",
    p1:"1° Rata",p2:"2° Rata",p3:"3° Rata",paid:"Pagato",due:"Da pagare",admFeeMsg:"Non siamo riusciti ad effettuare l'addebito come previsto dalle condizioni di prenotazione. Per effettuare il saldo utilizza il pulsante qui sotto oppure il bonifico bancario alle seguenti coordinate:\n\nIntestatario: BETTER BOOKINGS LTD\nIBAN: GB67HBUK40127682816735\nSWIFT Code: HBUKGB4B\nImporto: {amount} (importo comprensivo di spese amministrative)\nCausale: Prenotazione {ref}\n\nLe ricordiamo che per confermare la prenotazione abbiamo bisogno di copia della contabile via email a invoices@better-bookings.com. Nel caso non ricevessimo riscontro entro 48 ore, la prenotazione sarà automaticamente cancellata e le saranno addebitate le spese di cancellazione.",cancRefund:"Ti confermiamo che la tua prenotazione è stata cancellata. Qualora sia previsto il rimborso, verrà elaborato entro i prossimi 10 giorni lavorativi direttamente sul metodo di pagamento utilizzato per la prenotazione.",salesAuto:"Il saldo si effettuerà alla scadenza indicata direttamente sulla carta utilizzata per il pagamento dell'acconto. Se desidera procedere con un metodo di pagamento alternativo, il cambio comporta un supplemento amministrativo del 5% dell'importo da saldare, con un minimo di 35,00 €.",salesManual:"In prossimità della scadenza riceverà una notifica di promemoria. La rata è comunque pagabile in qualsiasi momento prima della scadenza cliccando sul link della fattura.",
    inv:"Fatture",invOne:"Fattura",dlpdf:"Scarica PDF",noInv:"Non ancora disponibile",invAfterCheckout:"Le fatture saranno disponibili dopo il check-out.",
    tact:"Tour & Attività",xtra:"Servizi Aggiuntivi",extserv:"Servizi Esterni",
    shop:"Aggiungi Servizi",shopIntro:"Arricchisci il tuo viaggio con questi extra opzionali.",shopOpen:"Vedi / Prenota",shopRequest:"Richiedi",shopSending:"Invio…",shopSent:"Richiesta inviata ✓",shopErr:"Qualcosa è andato storto. Riprova.",shopPreview:"Modalità anteprima — non visibile ai clienti.",
    guest:"Dati Viaggiatore",gname:"Nome",gphone:"Telefono",
    voucher:"Visualizza Voucher Hotel",dest:"La Destinazione",stay:"Il tuo Soggiorno",hotelInfo:"Informazioni Hotel",address:"Indirizzo",
    adults:"Adulti",children:"Bambini",infants:"Neonati",travellers:"Tutti i Viaggiatori",
    vcc:"Carta di Pagamento",vccnum:"Numero Carta",vccexp:"Scadenza",vcccvc:"CVC",
    support:"Assistenza & FAQ",
    helpTitle:"Come possiamo aiutarti?",
    helpLead:"Trova risposte o inviaci una richiesta.",
    searchLabel:"Cerca nelle FAQ",
    searchPh:"Scrivi: cambio data, fattura, check-in…",
    searchBtn:"Cerca",
    faqTitle:"FAQ principali",
    catPayments:"Pagamenti",
    catChanges:"Modifiche & cancellazioni",
    catDocs:"Documenti & fatture",
    catFlights:"Voli",
    catHotels:"Hotel & servizi",
    catPrivacy:"Privacy & dati",
    showAll:"Mostra tutto ({n})",
    showLess:"Mostra meno",
    noResults:"Nessun risultato. Prova parole diverse o contattaci.",
    formTitle:"Invia una richiesta",
    formName:"Nome e cognome",
    formEmail:"Email",
    formBooking:"ID Prenotazione",
    formTopic:"Motivo",
    formMsg:"Messaggio",msgTitle:"Messaggi",msgUnread:"non letti",msgNoMsg:"Nessun messaggio.",
    formMsgPh:"Spiega in breve come possiamo aiutarti",
    formSend:"Invia richiesta",
    formOk:"Grazie! Ti risponderemo il prima possibile.",
    topicPayments:"Pagamenti",
    topicChanges:"Modifica/cancellazione",
    topicDocs:"Documenti/Fattura",
    topicTravel:"Assistenza in viaggio",
    topicOther:"Altro",
    channels:"Altri canali",
    loading:"Caricamento prenotazione…",
    bookingPerson:"Persona che effettua la prenotazione",
    tcLabel:"Termini e Condizioni",privacyLabel:"Privacy Policy",
notfound:"Prenotazione non trovata.",
    errtitle:"Ops, qualcosa è andato storto",errsub:"Controlla il link nella tua email di conferma.",
    hi:"Ciao",yourtrip:"Il tuo Viaggio",
    voucherBtn:"Visualizza Voucher Hotel",docsBtn:"Documenti di Viaggio",
    docsNotReady:"Documenti non ancora disponibili",
    docsInfoTitle:"Quando riceverai i tuoi documenti?",
    docsInfo:"Per offrirti la massima trasparenza, desideriamo riepilogare le procedure standard:\n\n🏨 Voucher Hotel: viene inviato circa 7 giorni prima della partenza.\n\n✈️ Biglietti aerei:\n• Per chi ha acquistato il volo tramite noi, le informazioni (orari, codici di prenotazione, franchigia bagaglio) sono già disponibili nell'eticket nella tua area riservata. La carta di imbarco deve essere richiesta direttamente alla compagnia aerea nei tempi da essa indicati.\n• Per chi ha acquistato il volo in autonomia, la gestione dei documenti avviene direttamente con la compagnia aerea scelta.\n\n🎟️ Biglietti per eventi (concerti, spettacoli, ecc.): vengono rilasciati in formato digitale direttamente dall'organizzatore, solitamente 3 giorni prima dell'evento, in alcuni casi anche il giorno stesso. Riceverai i tuoi biglietti in tempo utile e potrai accedervi dal tuo smartphone.\n\nTutte le comunicazioni e i documenti vengono trasmessi via email all'indirizzo indicato in fase di prenotazione.\n\n📌 Le tempistiche sopra riportate sono standard e valide per tutti i nostri clienti, indipendentemente dalla destinazione o dal tipo di pacchetto acquistato.",
  },
  ES:{
    overview:"Resumen",flights:"Vuelos y Tren",payments:"Pagos",tours:"Servicios & Vouchers",
    checkin:"Check-in",checkout:"Check-out",nights:"noches",night:"noche",
    room:"Habitación",board:"Servicios Incluidos",ref:"Ref. Reserva",hconf:"Confirmación Hotel",
    booked:"Reservado el",status:"Estado",conf:"Confirmada",pend:"Pendiente",canc:"Cancelada",over:"Overbooking",noshow:"No Show",importing:"Importada",
    days:"días para el viaje",today:"¡Hoy!",done:"Viaje completado",
    cancpol:"Política de Cancelación",taxes:"Tasas Locales",deposit:"Depósito",pets:"Mascotas",access:"Accesibilidad",
    fout:"Vuelo de Ida",fret:"Vuelo de Vuelta",direct:"Directo",stop:"Escala",
    pnr:"PNR",bag:"Equipaje incluido",pbag:"Artículo Personal",cbag:"Equipaje de Mano",sbag:"Equipaje Facturado",
    mflight:"Gestionar mi vuelo",eticket:"Descargar E-Ticket",
    trainbk:"Reserva de Tren",trainref:"Ref. Tren",flightPending:"Tu vuelo está en proceso de confirmación. Recibirás un email cuando los billetes estén disponibles.",trainPending:"Tu reserva de tren está en proceso de confirmación. Recibirás un email cuando los billetes estén disponibles.",trainStatus:"Estado Tren",trainManage:"Gestionar Reserva de Tren",trainDep:"Salida",trainArr:"Llegada",trainLine:"Tren",trainReturn:"Viaje de regreso",cancDate:"Fecha de cancelación",payNow:"Pagar Ahora",
    psum:"Resumen de Pagos",total:"Importe Total",split:"Plan de Pago",
    p1:"1er Pago",p2:"2º Pago",p3:"3er Pago",paid:"Pagado",due:"Pendiente",admFeeMsg:"No hemos podido realizar el cargo según las condiciones de reserva. Le rogamos efectúe el pago usando el botón o mediante transferencia bancaria:\n\nTitular: BETTER BOOKINGS LTD\nIBAN: GB67HBUK40127682816735\nSWIFT: HBUKGB4B\nImporte: {amount} (incluidos gastos administrativos)\nConcepto: Reserva {ref}\n\nEnvíe el justificante a invoices@better-bookings.com. Si no recibimos confirmación en 48 horas, la reserva se cancelará automáticamente con los gastos correspondientes.",cancRefund:"Te confirmamos que tu reserva ha sido cancelada. Si corresponde un reembolso, se procesará en los próximos 10 días hábiles al método de pago original.",salesAuto:"El saldo se realizará en la fecha indicada directamente con la tarjeta utilizada para el pago del depósito. Si desea utilizar otro método de pago, el cambio conlleva un recargo administrativo del 5% del importe a abonar, con un mínimo de 35,00 €.",salesManual:"Antes del vencimiento recibirá un recordatorio. Puede pagar en cualquier momento antes del vencimiento haciendo clic en el enlace de la factura.",
    inv:"Facturas",invOne:"Factura",dlpdf:"Descargar PDF",noInv:"Aún no disponible",invAfterCheckout:"Las facturas estarán disponibles después del check-out.",
    tact:"Tours y Actividades",xtra:"Servicios Adicionales",extserv:"Servicios Externos",
    shop:"Añadir Servicios",shopIntro:"Mejora tu viaje con estos extras opcionales.",shopOpen:"Ver / Reservar",shopRequest:"Solicitar",shopSending:"Enviando…",shopSent:"Solicitud enviada ✓",shopErr:"Algo salió mal. Inténtalo de nuevo.",shopPreview:"Modo vista previa — no visible para clientes.",
    guest:"Datos del Viajero",gname:"Nombre",gphone:"Teléfono",
    voucher:"Ver Voucher Hotel",dest:"El Destino",stay:"Tu Estancia",hotelInfo:"Información Hotel",address:"Dirección",
    adults:"Adultos",children:"Niños",infants:"Bebés",travellers:"Todos los Viajeros",
    vcc:"Tarjeta de Pago",vccnum:"Número Tarjeta",vccexp:"Vence",vcccvc:"CVC",
    support:"Asistencia & FAQ",
    helpTitle:"¿Cómo podemos ayudarte?",
    helpLead:"Encuentra respuestas o envíanos una solicitud.",
    searchLabel:"Buscar en FAQ",
    searchPh:"Escribe: cambio fecha, factura, check-in…",
    searchBtn:"Buscar",
    faqTitle:"FAQs principales",
    catPayments:"Pagos",
    catChanges:"Cambios & cancelaciones",
    catDocs:"Documentos & facturas",
    catFlights:"Vuelos",
    catHotels:"Hoteles & servicios",
    catPrivacy:"Privacidad & datos",
    showAll:"Mostrar todo ({n})",
    showLess:"Mostrar menos",
    noResults:"Sin resultados. Prueba otras palabras o contáctanos.",
    formTitle:"Enviar una solicitud",
    formName:"Nombre y apellidos",
    formEmail:"Correo electrónico",
    formBooking:"ID de reserva",
    formTopic:"Motivo",
    formMsg:"Mensaje",msgTitle:"Mensajes",msgUnread:"sin leer",msgNoMsg:"Sin mensajes.",
    formMsgPh:"Cuéntanos brevemente cómo podemos ayudarte",
    formSend:"Enviar solicitud",
    formOk:"¡Gracias! Te responderemos lo antes posible.",
    topicPayments:"Pagos",
    topicChanges:"Modificación/cancelación",
    topicDocs:"Documentos/Factura",
    topicTravel:"Asistencia durante el viaje",
    topicOther:"Otro",
    channels:"Otros canales",
    loading:"Cargando reserva…",
    bookingPerson:"Persona que realiza la reserva",
    tcLabel:"Términos y Condiciones",privacyLabel:"Política de Privacidad",
notfound:"Reserva no encontrada.",
    errtitle:"Algo salió mal",errsub:"Verifica el enlace en tu email de confirmación.",
    hi:"Hola",yourtrip:"Tu Viaje",
    voucherBtn:"Ver Voucher Hotel",docsBtn:"Documentos de Viaje",
    docsNotReady:"Documentos aún no disponibles",
    docsInfoTitle:"¿Cuándo recibirás tus documentos?",
    docsInfo:"Para ofrecerte la máxima transparencia, queremos resumir los procedimientos estándar:\n\n🏨 Voucher de Hotel: se envía aproximadamente 7 días antes de la salida.\n\n✈️ Billetes de avión:\n• Si compraste el vuelo con nosotros, toda la información (horarios, códigos de reserva, franquicia de equipaje) ya está disponible en el e-ticket de tu área privada. La tarjeta de embarque debe solicitarse directamente a la aerolínea en los plazos que ella indique.\n• Si compraste el vuelo por tu cuenta, la gestión de documentos se realiza directamente con la aerolínea elegida.\n\n🎟️ Entradas para eventos (conciertos, espectáculos, etc.): se publican en formato digital directamente por el organizador, normalmente 3 días antes del evento, en algunos casos incluso el mismo día. Recibirás tus entradas a tiempo y podrás acceder a ellas desde tu smartphone.\n\nTodas las comunicaciones y documentos se envían por email a la dirección indicada en el momento de la reserva.\n\n📌 Los plazos indicados son estándar y válidos para todos nuestros clientes, independientemente del destino o tipo de paquete adquirido.",
  },
  FR:{
    overview:"Aperçu",flights:"Vols & Train",payments:"Paiements",tours:"Services & Vouchers",
    checkin:"Check-in",checkout:"Check-out",nights:"nuits",night:"nuit",
    room:"Chambre",board:"Services Inclus",ref:"Réf. Réservation",hconf:"Confirmation Hôtel",
    booked:"Réservé le",status:"Statut",conf:"Confirmée",pend:"En attente",canc:"Annulée",over:"Overbooking",noshow:"No Show",importing:"Importée",
    days:"jours avant le départ",today:"Aujourd'hui!",done:"Voyage terminé",
    cancpol:"Politique d'Annulation",taxes:"Taxes Locales",deposit:"Dépôt",pets:"Animaux",access:"Accessibilité",
    fout:"Vol Aller",fret:"Vol Retour",direct:"Direct",stop:"Escale",
    pnr:"Code PNR",bag:"Bagages inclus",pbag:"Bagage Personnel",cbag:"Bagage Cabine",sbag:"Bagage Enregistré",
    mflight:"Gérer mon vol",eticket:"Télécharger E-Ticket",
    trainbk:"Réservation Train",trainref:"Réf. Train",flightPending:"Votre vol est en cours de confirmation. Vous recevrez un email dès que les billets seront disponibles.",trainPending:"Votre réservation de train est en cours de confirmation. Vous recevrez un email dès que les billets seront disponibles.",trainStatus:"Statut Train",trainManage:"Gérer la Réservation Train",trainDep:"Départ",trainArr:"Arrivée",trainLine:"Train",trainReturn:"Voyage retour",cancDate:"Date d'annulation",payNow:"Payer Maintenant",
    psum:"Récapitulatif Paiements",total:"Montant Total",split:"Plan de Paiement",
    p1:"1er Paiement",p2:"2ème Paiement",p3:"3ème Paiement",paid:"Payé",due:"À payer",admFeeMsg:"Nous n'avons pas pu effectuer le prélèvement comme prévu dans les conditions de réservation. Veuillez régler le solde via le bouton ci-dessous ou par virement bancaire:\n\nBénéficiaire : BETTER BOOKINGS LTD\nIBAN : GB67HBUK40127682816735\nSWIFT : HBUKGB4B\nMontant : {amount} (frais administratifs inclus)\nRéférence : Réservation {ref}\n\nMerci d'envoyer la preuve de paiement à invoices@better-bookings.com. Sans confirmation sous 48h, la réservation sera annulée automatiquement avec les frais correspondants.",cancRefund:"Nous vous confirmons que votre réservation a été annulée. Si un remboursement est prévu, il sera traité dans les 10 jours ouvrables suivants sur le moyen de paiement utilisé.",salesAuto:"Le solde sera débité à l'échéance sur la carte utilisée pour le règlement de l'acompte. Si vous souhaitez utiliser un autre moyen de paiement, un supplément administratif de 5% du montant à régler sera appliqué (minimum 35,00 €).",salesManual:"Avant l'échéance, vous recevrez un rappel. Vous pouvez payer à tout moment avant l'échéance en cliquant sur le lien de la facture.",
    inv:"Factures",invOne:"Facture",dlpdf:"Télécharger PDF",noInv:"Pas encore disponible",invAfterCheckout:"Les factures seront disponibles après le check-out.",
    tact:"Tours & Activités",xtra:"Services Additionnels",extserv:"Services Externes",
    shop:"Ajouter des Services",shopIntro:"Enrichissez votre voyage avec ces extras en option.",shopOpen:"Voir / Réserver",shopRequest:"Demander",shopSending:"Envoi…",shopSent:"Demande envoyée ✓",shopErr:"Une erreur est survenue. Veuillez réessayer.",shopPreview:"Mode aperçu — non visible par les clients.",
    guest:"Données Voyageur",gname:"Nom",gphone:"Téléphone",
    voucher:"Voir Voucher Hôtel",dest:"La Destination",stay:"Votre Séjour",hotelInfo:"Informations Hôtel",address:"Adresse",
    adults:"Adultes",children:"Enfants",infants:"Nourrissons",travellers:"Tous les Voyageurs",
    vcc:"Carte de Paiement",vccnum:"Numéro de Carte",vccexp:"Expire",vcccvc:"CVC",
    support:"Assistance & FAQ",
    helpTitle:"Comment pouvons-nous vous aider ?",
    helpLead:"Trouvez des réponses ou envoyez-nous une demande.",
    searchLabel:"Rechercher dans les FAQ",
    searchPh:"Tapez : changement de date, facture, check-in…",
    searchBtn:"Rechercher",
    faqTitle:"FAQs principales",
    catPayments:"Paiements",
    catChanges:"Modifications & annulations",
    catDocs:"Documents & factures",
    catFlights:"Vols",
    catHotels:"Hôtels & services",
    catPrivacy:"Confidentialité & données",
    showAll:"Tout afficher ({n})",
    showLess:"Afficher moins",
    noResults:"Aucun résultat. Essayez d'autres mots ou contactez-nous.",
    formTitle:"Envoyer une demande",
    formName:"Nom et prénom",
    formEmail:"E-mail",
    formBooking:"ID de réservation",
    formTopic:"Motif",
    formMsg:"Message",msgTitle:"Messages",msgUnread:"non lus",msgNoMsg:"Aucun message.",
    formMsgPh:"Expliquez brièvement comment nous pouvons vous aider",
    formSend:"Envoyer la demande",
    formOk:"Merci ! Nous vous répondrons au plus vite.",
    topicPayments:"Paiements",
    topicChanges:"Modification/annulation",
    topicDocs:"Documents/Facture",
    topicTravel:"Assistance en voyage",
    topicOther:"Autre",
    channels:"Autres canaux",
    loading:"Chargement de la réservation…",
    bookingPerson:"Personne effectuant la réservation",
    tcLabel:"Conditions Générales",privacyLabel:"Politique de Confidentialité",
notfound:"Réservation introuvable.",
    errtitle:"Quelque chose s'est mal passé",errsub:"Vérifiez le lien dans votre email de confirmation.",
    hi:"Bonjour",yourtrip:"Votre Voyage",
    voucherBtn:"Voir Voucher Hôtel",docsBtn:"Documents de Voyage",
    docsNotReady:"Documents pas encore disponibles",
    docsInfoTitle:"Quand recevrez-vous vos documents?",
    docsInfo:"Pour vous offrir la plus grande transparence, voici un résumé de nos procédures standard:\n\n🏨 Voucher Hôtel: envoyé environ 7 jours avant le départ.\n\n✈️ Billets d'avion:\n• Si vous avez acheté le vol avec nous, toutes les informations sont déjà disponibles dans votre espace personnel. La carte d'embarquement doit être demandée directement à la compagnie aérienne.\n• Si vous avez acheté le vol indépendamment, la gestion des documents se fait directement avec la compagnie choisie.\n\n🎟️ Billets d'événements: publiés en format numérique par l'organisateur, généralement 3 jours avant l'événement.\n\nToutes les communications sont envoyées par email à l'adresse indiquée lors de la réservation.\n\n📌 Ces délais sont standard et valables pour tous nos clients.",
  },
  DE:{
    overview:"Übersicht",flights:"Flüge & Zug",payments:"Zahlungen",tours:"Leistungen & Voucher",
    checkin:"Check-in",checkout:"Check-out",nights:"Nächte",night:"Nacht",
    room:"Zimmer",board:"Inkludierte Leistungen",ref:"Buchungsreferenz",hconf:"Hotelbestätigung",
    booked:"Gebucht am",status:"Status",conf:"Bestätigt",pend:"Ausstehend",canc:"Storniert",over:"Overbooking",noshow:"No Show",importing:"Importiert",
    days:"Tage bis zur Reise",today:"Heute!",done:"Reise abgeschlossen",
    cancpol:"Stornierungsbedingungen",taxes:"Lokale Steuern",deposit:"Kaution",pets:"Haustiere",access:"Barrierefreiheit",
    fout:"Hinflug",fret:"Rückflug",direct:"Direkt",stop:"Zwischenstopp",
    pnr:"PNR-Code",bag:"Inkludiertes Gepäck",pbag:"Persönlicher Artikel",cbag:"Handgepäck",sbag:"Aufgegebenes Gepäck",
    mflight:"Flug verwalten",eticket:"E-Ticket herunterladen",
    trainbk:"Zugreservierung",trainref:"Zugref.",flightPending:"Ihr Flug wird gerade bestätigt. Sie erhalten eine E-Mail, sobald die Tickets verfügbar sind.",trainPending:"Ihre Zugbuchung wird gerade bestätigt. Sie erhalten eine E-Mail, sobald die Tickets verfügbar sind.",trainStatus:"Zugstatus",trainManage:"Zugbuchung verwalten",trainDep:"Abfahrt",trainArr:"Ankunft",trainLine:"Zug",trainReturn:"Rückfahrt",cancDate:"Stornierungsdatum",payNow:"Jetzt Bezahlen",
    psum:"Zahlungsübersicht",total:"Gesamtbetrag",split:"Zahlungsplan",
    p1:"1. Zahlung",p2:"2. Zahlung",p3:"3. Zahlung",paid:"Bezahlt",due:"Ausstehend",admFeeMsg:"Wir konnten die Belastung gemäß den Buchungsbedingungen nicht vornehmen. Bitte begleichen Sie den Restbetrag über den Button unten oder per Überweisung:\n\nKontoinh.: BETTER BOOKINGS LTD\nIBAN: GB67HBUK40127682816735\nSWIFT: HBUKGB4B\nBetrag: {amount} (inkl. Verwaltungsgebühr)\nVerwendungszweck: Buchung {ref}\n\nBitte senden Sie den Zahlungsbeleg an invoices@better-bookings.com. Ohne Bestätigung innerhalb von 48 Stunden wird die Buchung storniert und Stornogebühren werden erhoben.",cancRefund:"Wir bestätigen, dass Ihre Buchung storniert wurde. Sofern eine Erstattung vorgesehen ist, wird diese innerhalb von 10 Werktagen auf die ursprüngliche Zahlungsmethode bearbeitet.",salesAuto:"Der Restbetrag wird zum angegebenen Datum automatisch von der für die Anzahlung verwendeten Karte abgebucht. Bei Wahl einer alternativen Zahlungsmethode fällt eine Verwaltungsgebühr von 5% des offenen Betrags an (mindestens 35,00 €).",salesManual:"Vor dem Fälligkeitsdatum erhalten Sie eine Erinnerung. Sie können jederzeit vor Ablauf der Frist bezahlen, indem Sie auf den Rechnungslink klicken.",
    inv:"Rechnungen",invOne:"Rechnung",dlpdf:"PDF herunterladen",noInv:"Noch nicht verfügbar",invAfterCheckout:"Rechnungen sind nach dem Check-out verfügbar.",
    tact:"Touren & Aktivitäten",xtra:"Zusätzliche Leistungen",extserv:"Externe Dienste",
    shop:"Services Hinzufügen",shopIntro:"Werte deine Reise mit diesen optionalen Extras auf.",shopOpen:"Ansehen / Buchen",shopRequest:"Anfragen",shopSending:"Senden…",shopSent:"Anfrage gesendet ✓",shopErr:"Etwas ist schiefgelaufen. Bitte versuche es erneut.",shopPreview:"Vorschaumodus — für Kunden nicht sichtbar.",
    guest:"Reisendaten",gname:"Name",gphone:"Telefon",
    voucher:"Hotel-Voucher ansehen",dest:"Das Reiseziel",stay:"Ihr Aufenthalt",hotelInfo:"Hotelinformationen",address:"Adresse",
    adults:"Erwachsene",children:"Kinder",infants:"Kleinkinder",travellers:"Alle Reisenden",
    vcc:"Zahlungskarte",vccnum:"Kartennummer",vccexp:"Gültig bis",vcccvc:"CVC",
    support:"Hilfe & FAQ",
    helpTitle:"Wie können wir Ihnen helfen?",
    helpLead:"Finden Sie Antworten oder senden Sie uns eine Anfrage.",
    searchLabel:"In den FAQs suchen",
    searchPh:"Schreiben Sie: Datumsänderung, Rechnung, Check-in…",
    searchBtn:"Suchen",
    faqTitle:"Wichtigste FAQs",
    catPayments:"Zahlungen",
    catChanges:"Änderungen & Stornierungen",
    catDocs:"Dokumente & Rechnungen",
    catFlights:"Flüge",
    catHotels:"Hotels & Services",
    catPrivacy:"Datenschutz & Daten",
    showAll:"Alle anzeigen ({n})",
    showLess:"Weniger anzeigen",
    noResults:"Keine Ergebnisse. Andere Wörter versuchen oder kontaktieren Sie uns.",
    formTitle:"Anfrage senden",
    formName:"Vor- und Nachname",
    formEmail:"E-Mail",
    formBooking:"Buchungs-ID",
    formTopic:"Grund",
    formMsg:"Nachricht",msgTitle:"Nachrichten",msgUnread:"ungelesen",msgNoMsg:"Keine Nachrichten.",
    formMsgPh:"Beschreiben Sie kurz, wie wir helfen können",
    formSend:"Anfrage senden",
    formOk:"Danke! Wir melden uns so schnell wie möglich.",
    topicPayments:"Zahlungen",
    topicChanges:"Änderung/Stornierung",
    topicDocs:"Dokumente/Rechnung",
    topicTravel:"Hilfe während der Reise",
    topicOther:"Sonstiges",
    channels:"Weitere Kanäle",
    loading:"Buchung wird geladen…",
    bookingPerson:"Buchende Person",
    tcLabel:"AGB",privacyLabel:"Datenschutz",
notfound:"Buchung nicht gefunden.",
    errtitle:"Etwas ist schiefgelaufen",errsub:"Bitte prüfen Sie den Link in Ihrer Bestätigungs-E-Mail.",
    hi:"Hallo",yourtrip:"Ihre Reise",
    voucherBtn:"Hotel-Voucher ansehen",docsBtn:"Reisedokumente",
    docsNotReady:"Dokumente noch nicht verfügbar",
    docsInfoTitle:"Wann erhalten Sie Ihre Dokumente?",
    docsInfo:"Für maximale Transparenz hier eine Übersicht unserer Standardverfahren:\n\n🏨 Hotel-Voucher: wird ca. 7 Tage vor Abreise zugesandt.\n\n✈️ Flugtickets:\n• Wenn Sie den Flug über uns gebucht haben, sind alle Informationen bereits in Ihrem persönlichen Bereich verfügbar. Die Bordkarte muss direkt bei der Fluggesellschaft angefordert werden.\n• Wenn Sie den Flug selbst gebucht haben, verwalten Sie die Dokumente direkt mit Ihrer Fluggesellschaft.\n\n🎟️ Veranstaltungstickets: werden digital vom Veranstalter herausgegeben, in der Regel 3 Tage vor der Veranstaltung.\n\nAlle Mitteilungen werden per E-Mail an die bei der Buchung angegebene Adresse gesendet.\n\n📌 Diese Fristen sind Standard und gelten für alle unsere Kunden.",
  },
  NL:{
    overview:"Overzicht",flights:"Vluchten & Trein",payments:"Betalingen",tours:"Diensten & Vouchers",
    checkin:"Check-in",checkout:"Check-out",nights:"nachten",night:"nacht",
    room:"Kamer",board:"Inbegrepen Diensten",ref:"Boekingsreferentie",hconf:"Hotelbevestiging",
    booked:"Geboekt op",status:"Status",conf:"Bevestigd",pend:"In behandeling",canc:"Geannuleerd",over:"Overbooking",noshow:"No Show",importing:"Geïmporteerd",
    days:"dagen tot vertrek",today:"Vandaag!",done:"Reis voltooid",
    cancpol:"Annuleringsbeleid",taxes:"Lokale Belastingen",deposit:"Borg",pets:"Huisdieren",access:"Toegankelijkheid",
    fout:"Heenvlucht",fret:"Terugvlucht",direct:"Direct",stop:"Tussenstop",
    pnr:"PNR-code",bag:"Inbegrepen bagage",pbag:"Persoonlijk item",cbag:"Handbagage",sbag:"Ruimbagage",
    mflight:"Vlucht beheren",eticket:"E-Ticket downloaden",
    trainbk:"Treinreservering",trainref:"Treinref.",flightPending:"Uw vlucht wordt bevestigd. U ontvangt een e-mail zodra de tickets beschikbaar zijn.",trainPending:"Uw treinboeking wordt bevestigd. U ontvangt een e-mail zodra de tickets beschikbaar zijn.",trainStatus:"Treinstatus",trainManage:"Treinreservering beheren",trainDep:"Vertrek",trainArr:"Aankomst",trainLine:"Trein",trainReturn:"Terugreis",cancDate:"Annuleringsdatum",payNow:"Nu Betalen",
    psum:"Betalingsoverzicht",total:"Totaalbedrag",split:"Betalingsplan",
    p1:"1e Betaling",p2:"2e Betaling",p3:"3e Betaling",paid:"Betaald",due:"Te betalen",admFeeMsg:"Wij konden de afschrijving niet uitvoeren zoals bepaald in de boekingsvoorwaarden. Betaal het restbedrag via de knop hieronder of bankoverschrijving:\n\nBegunstigde: BETTER BOOKINGS LTD\nIBAN: GB67HBUK40127682816735\nSWIFT: HBUKGB4B\nBedrag: {amount} (inclusief administratiekosten)\nMededeling: Boeking {ref}\n\nStuur betalingsbewijs naar invoices@better-bookings.com. Bij geen bevestiging binnen 48 uur wordt de boeking automatisch geannuleerd met bijbehorende kosten.",cancRefund:"Wij bevestigen dat uw boeking is geannuleerd. Als er recht op terugbetaling is, wordt dit binnen 10 werkdagen verwerkt op de oorspronkelijke betaalmethode.",salesAuto:"Het saldo wordt op de vervaldatum automatisch afgeschreven van de kaart die voor de aanbetaling is gebruikt. Als u een alternatieve betaalmethode wilt gebruiken, wordt een administratieve toeslag van 5% van het te betalen bedrag in rekening gebracht (minimaal € 35,00).",salesManual:"Voor de vervaldatum ontvangt u een herinnering. U kunt op elk moment vóór de vervaldatum betalen door op de factuurlink te klikken.",
    inv:"Facturen",invOne:"Factuur",dlpdf:"PDF downloaden",noInv:"Nog niet beschikbaar",invAfterCheckout:"Facturen zijn beschikbaar na uw check-out.",
    tact:"Tours & Activiteiten",xtra:"Extra Diensten",extserv:"Externe Diensten",
    shop:"Diensten Toevoegen",shopIntro:"Verrijk je reis met deze optionele extra's.",shopOpen:"Bekijk / Boek",shopRequest:"Aanvragen",shopSending:"Versturen…",shopSent:"Aanvraag verzonden ✓",shopErr:"Er ging iets mis. Probeer het opnieuw.",shopPreview:"Voorbeeldmodus — niet zichtbaar voor klanten.",
    guest:"Reizigersgegevens",gname:"Naam",gphone:"Telefoon",
    voucher:"Hotelvoucher bekijken",dest:"De Bestemming",stay:"Uw Verblijf",hotelInfo:"Hotelinformatie",address:"Adres",
    adults:"Volwassenen",children:"Kinderen",infants:"Baby's",travellers:"Alle Reizigers",
    vcc:"Betaalkaart",vccnum:"Kaartnummer",vccexp:"Vervalt",vcccvc:"CVC",
    support:"Hulp & FAQ",
    helpTitle:"Hoe kunnen we u helpen?",
    helpLead:"Vind antwoorden of stuur ons een verzoek.",
    searchLabel:"Zoek in de FAQ's",
    searchPh:"Typ: datumwijziging, factuur, check-in…",
    searchBtn:"Zoeken",
    faqTitle:"Belangrijkste FAQ's",
    catPayments:"Betalingen",
    catChanges:"Wijzigingen & annuleringen",
    catDocs:"Documenten & facturen",
    catFlights:"Vluchten",
    catHotels:"Hotels & services",
    catPrivacy:"Privacy & data",
    showAll:"Alles tonen ({n})",
    showLess:"Minder tonen",
    noResults:"Geen resultaten. Andere woorden proberen of neem contact op.",
    formTitle:"Verzoek indienen",
    formName:"Voor- en achternaam",
    formEmail:"E-mail",
    formBooking:"Boekings-ID",
    formTopic:"Reden",
    formMsg:"Bericht",msgTitle:"Berichten",msgUnread:"ongelezen",msgNoMsg:"Geen berichten.",
    formMsgPh:"Leg kort uit hoe we kunnen helpen",
    formSend:"Verzoek verzenden",
    formOk:"Bedankt! We nemen zo snel mogelijk contact op.",
    topicPayments:"Betalingen",
    topicChanges:"Wijziging/annulering",
    topicDocs:"Documenten/Factuur",
    topicTravel:"Hulp tijdens de reis",
    topicOther:"Overig",
    channels:"Andere kanalen",
    loading:"Boeking wordt geladen…",
    bookingPerson:"Persoon die de boeking doet",
    tcLabel:"Algemene Voorwaarden",privacyLabel:"Privacybeleid",
notfound:"Boeking niet gevonden.",
    errtitle:"Er is iets misgegaan",errsub:"Controleer de link in uw bevestigingsmail.",
    hi:"Hallo",yourtrip:"Uw Reis",
    voucherBtn:"Hotelvoucher bekijken",docsBtn:"Reisdocumenten",
    docsNotReady:"Documenten nog niet beschikbaar",
    docsInfoTitle:"Wanneer ontvangt u uw documenten?",
    docsInfo:"Voor maximale transparantie een overzicht van onze standaardprocedures:\n\n🏨 Hotelvoucher: wordt ca. 7 dagen voor vertrek verstuurd.\n\n✈️ Vliegtickets:\n• Als u de vlucht via ons heeft geboekt, zijn alle informatie al beschikbaar in uw persoonlijke omgeving. De instapkaart moet rechtstreeks bij de luchtvaartmaatschappij worden aangevraagd.\n• Als u zelf de vlucht heeft geboekt, regelt u de documenten rechtstreeks met uw luchtvaartmaatschappij.\n\n🎟️ Evenementtickets: worden digitaal uitgegeven door de organisator, doorgaans 3 dagen voor het evenement.\n\nAlle communicatie wordt per e-mail verstuurd naar het adres dat bij de boeking is opgegeven.\n\n📌 Deze termijnen zijn standaard en gelden voor al onze klanten.",
  },
};

/* ─── HELPERS ────────────────────────────────────────── */
const msToDate = v => { if(v==null)return null; const n=typeof v==="string"?parseInt(v,10):Number(v); return isNaN(n)?new Date(v):new Date(n); };
const fmtD  = (v,l) => { const d=msToDate(v); if(!d||isNaN(d))return"–"; const loc={IT:"it-IT",ES:"es-ES",FR:"fr-FR",DE:"de-DE",NL:"nl-NL",RO:"ro-RO"}; return d.toLocaleDateString(loc[l]||"en-GB",{day:"2-digit",month:"long",year:"numeric"}); };
const fmtDs = (v,l) => { const d=msToDate(v); if(!d||isNaN(d))return"–"; const loc={IT:"it-IT",ES:"es-ES",FR:"fr-FR",DE:"de-DE",NL:"nl-NL",RO:"ro-RO"}; return d.toLocaleDateString(loc[l]||"en-GB",{day:"2-digit",month:"short",year:"numeric"}); };
const fmtT  = v => { if(!v)return"–"; const d=msToDate(v); if(!d||isNaN(d))return String(v).slice(0,5); return d.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}); };
// Booking currency (2026-11-12): Beyond RO bookings are paid in RON → amounts shown in lei, converted with the
// booking's own rate (exact RON total when given). Every other market: unchanged (EUR).
let BOOKING_CUR = null;
const fmtM  = (v, exact) => { if(v==null||v===""||isNaN(Number(v))) return "–"; if(BOOKING_CUR&&BOOKING_CUR.code==="RON"){ const r=exact!=null&&!isNaN(Number(exact))?Number(exact):Number(v)*BOOKING_CUR.fx; return (Math.round(r*100)/100).toLocaleString("ro-RO",{minimumFractionDigits:2,maximumFractionDigits:2})+" lei"; } const n=Math.round(Number(v)*100)/100; return "€ "+n.toLocaleString("it-IT",{minimumFractionDigits:2,maximumFractionDigits:2}); };
const daysTo = v => { const d=msToDate(v); if(!d)return null; const t=new Date();t.setHours(0,0,0,0);d.setHours(0,0,0,0); return Math.ceil((d-t)/864e5); };
const arr1  = v => Array.isArray(v)?v[0]||"":v||"";
const toArr = v => Array.isArray(v)?v:(v&&String(v).trim()?[v]:[]);

const getCancPolicy = (b,l) => { const m={EN:"cancPolicyEN",IT:"cancPolicyIT",ES:"cancPolicyES",FR:"cancPolicyFR",DE:"cancPolicyDE",NL:"cancPolicyNL"}; return b[m[l]]||b.cancPolicyEN||b.cancPolicyIT||b.cancPolicy||""; };
const cleanAddress = (addr) => {
  if(!addr) return "";
  // Remove GPS coordinate parts like <25.0835884,55.1421146>
  let s = addr;
  while(s.indexOf("<")>=0 && s.indexOf(">")>s.indexOf("<")){
    s = s.slice(0,s.indexOf("<")) + s.slice(s.indexOf(">")+1);
  }
  // Collapse multiple spaces and trim trailing comma
  while(s.indexOf("  ")>=0) s=s.split("  ").join(" ");
  if(s.endsWith(",")) s=s.slice(0,-1);
  return s.trim();
};


// Titolo leggibile: niente parole ripetute di fila ("TOUR TOUR" nei dati tradotti)
// e niente TUTTO MAIUSCOLO (diventa "Hotel San Camillo 3*"; sigle corte come
// "MSC" o "SPA" restano maiuscole).
const cleanTitle = s => {
  let t = String(s||"").replace(/\s+/g," ").trim();
  t = t.replace(/\b(\p{L}+)(\s+\1\b)+/giu,"$1");
  const letters = t.replace(/[^\p{L}]/gu,"");
  if(letters.length>6 && letters===letters.toUpperCase()){
    t = t.toLowerCase().replace(/(^|[\s(\-–/"'])(\p{L})/gu,(m,p,c)=>p+c.toUpperCase());
    // parole brevi minuscole (non la prima): "Lago di Como, Milano e Bernina"
    const small=/^(di|da|del|della|dei|e|ed|a|al|in|con|per|de|la|las|los|el|y|en|et|du|des|le|les|au|aux|und|der|die|das|im|am|van|het|of|the|and|to|at|on|si|cu)$/i;
    t = t.split(" ").map((w,i)=>i>0&&small.test(w)?w.toLowerCase():w).join(" ");
  }
  return t;
};
const getHotelName  = (b,l) => { const m={EN:"hotelName",IT:"hotelnameIT",ES:"hotelnameES",FR:"hotelnameFR",DE:"hotelnameDE",NL:"hotelnameNL"}; return cleanTitle(b[m[l]]||b.hotelName||""); };
const getOfferDesc  = (b,l) => {
  const m={EN:"offerDescription",IT:"offerDescription",ES:"OfferDescriptionES",FR:"OfferDescriptionFR",DE:"OfferDescriptionDE",NL:"OfferDescriptionNL"};
  // Try lang-specific → IT → ES → FR → DE → NL (first non-empty)
  return b[m[l]]||b.offerDescription
    ||b.OfferDescriptionES||b.OfferDescriptionFR
    ||b.OfferDescriptionDE||b.OfferDescriptionNL||"";
};
const getRoomType   = (b,l) => {
  const m={EN:"roomTypeENG",IT:"roomType",ES:"roomTypeES",FR:"roomTypeFR",DE:"roomTypeDE",NL:"roomTypeNL"};
  return b[m[l]]||b.roomTypeENG||b.roomType||"";
};
const getRoomType2  = (b,l) => {
  // API: roomType2=ITA, roomType2ENG=EN, roomType2ES/FR/DE/NL
  const m={EN:"roomType2ENG",IT:"roomType2",ES:"roomType2ES",FR:"roomType2FR",DE:"roomType2DE",NL:"roomType2NL"};
  return b[m[l]]||b.roomType2ENG||b.roomType2||"";
};
// Build room label: "N x RoomType"
const fmtRoom = (qty,type) => (qty&&qty>0&&type) ? `${qty} x ${type}` : type||"";
const getExtraList  = (b,l) => {
  if(!b.extra && b.extra!==undefined) return [];
  const m={EN:"extraenlist",IT:"extraitList",ES:"extraeslist",FR:"extrafrlist",DE:"extradelist",NL:"extranllist"};
  const langRaw = (b[m[l]]||"").trim();
  const mainRaw = (b.extramainlist||"").trim();
  // Use lang-specific only if it has real content (>8 chars), otherwise use extramainlist
  const raw = (langRaw.length > 8 ? langRaw : mainRaw||langRaw)
    || (b.extraenlist||"").trim()
    || (b.extraitList||"").trim();
  if(!raw) return [];
  return raw.split("\n").map(s=>s.trim()).filter(Boolean);
};
const getExtSupplierList = (b,l) => {
  if(!b.extraOtherSupplier && b.extraOtherSupplier!==undefined) return [];
  const m={EN:"extraOtherSupplierListENG",IT:"extraOtherSupplierList",ES:"extraOtherSupplierListES",FR:"extraOtherSupplierListFR",DE:"extraOtherSupplierListDE",NL:"extraOtherSupplierListNL"};
  const langRaw = (b[m[l]]||"").trim();
  const mainRaw = (b.extraotherSuppliermain||"").trim();
  // Use lang-specific only if it has real content (>8 chars), otherwise use extraotherSuppliermain
  const raw = (langRaw.length > 8 ? langRaw : mainRaw||langRaw)
    || (b.extraOtherSupplierListENG||"").trim()
    || (b.extraOtherSupplierList||"").trim();
  if(!raw) return [];
  return raw.split("\n").map(s=>s.trim()).filter(Boolean);
};
const HOTEL_FALLBACK_IMG = "https://better-bookings.com/offersonline/Images/flight_landscape.jpg";
const getHeroImage  = b => {
  if(b.hotelImage&&b.hotelImage.startsWith("http")) return b.hotelImage;
  if(b.locationimage&&b.locationimage.startsWith("http")) return b.locationimage;
  if(b.city) return `https://source.unsplash.com/featured/1400x600/?${encodeURIComponent(b.city+",travel")}`;
  return HOTEL_FALLBACK_IMG;
};
// Location description — picks language-specific field, falls back to IT
const getLocationDesc = (b,l) => {
  // API only provides locationdescriptionita — use for all languages
  return b.locationdescriptionita || "";
};

// Destination image: API field → Unsplash city fallback
const getDestImage = b => {
  if(b.locationimage && b.locationimage.startsWith("http")) return b.locationimage;
  const query = encodeURIComponent((b.city||"travel") + " " + (b.country||""));
  return `https://source.unsplash.com/featured/800x420/?${query}`;
};

// ── Traveller parser ─────────────────────────────────
// Handles all formats across IT / ES / FR / DE / NL / EN:
//  "Sig. Michele RIZZARDINI (Nato (a) il 29/12/1958)"
//  "Sig.ra Rossella DANGELO (Nato (a) il 06 luglio 1993)"
//  "Adulto 1\nSig.ra Rossella DANGELO (Nato (a) il 06/07/1993)"
//  "Sra. Natalia GARCIA (con fecha de nacimiento 24 enero 2008)"
//  "Barbara Polverini 08/09/1970"

// Title → gender map
const MALE_TITLES   = ["sig.","sr.","mr.","mr","m.","hr.","herr","monsieur","dhr.","de heer"];
const FEMALE_TITLES = ["sig.ra","sra.","mrs.","mrs","ms.","mme.","mme","frau","fr.","miss","madame","mevr.","mw."];

// Month names → number (all 6 languages, lower-cased)
const MONTH_MAP = {
  // RO
  "ianuarie":1,"februarie":2,"martie":3,"aprilie":4,"mai":5,"iunie":6,
  "iulie":7,"august":8,"septembrie":9,"octombrie":10,"noiembrie":11,"decembrie":12,
  // IT
  "gennaio":1,"febbraio":2,"marzo":3,"aprile":4,"maggio":5,"giugno":6,
  "luglio":7,"agosto":8,"settembre":9,"ottobre":10,"novembre":11,"dicembre":12,
  // ES
  "enero":1,"febrero":2,"marzo":3,"abril":4,"mayo":5,"junio":6,
  "julio":7,"agosto":8,"septiembre":9,"octubre":10,"noviembre":11,"diciembre":12,
  // FR
  "janvier":1,"fevrier":2,"février":2,"mars":3,"avril":4,"mai":5,"juin":6,
  "juillet":7,"aout":8,"août":8,"septembre":9,"octobre":10,"novembre":11,"decembre":12,"décembre":12,
  // DE
  "januar":1,"februar":2,"marz":3,"märz":3,"april":4,"mai":5,"juni":6,
  "juli":7,"august":8,"september":9,"oktober":10,"november":11,"dezember":12,
  // NL
  "januari":1,"februari":2,"maart":3,"april":4,"mei":5,"juni":6,
  "juli":7,"augustus":8,"september":9,"oktober":10,"november":11,"december":12,
  // EN
  "january":1,"february":2,"march":3,"may":5,"june":6,
  "july":7,"september":9,"october":10,"november":11,"december":12,
};

// Type-label lines to skip (standalone line = just the label, no name after it)
const TYPE_LINE = /^(adulto|bambino|neonato|adult|child|infant|ni[^a-z]|beb[eé]|enfant|nourrisson|erwachsener|kind|volwassene|baby|passeggero|passenger|viaggiatore|neonato)[ \t]*\d*$/i;

// Inline type prefix on same line as name
const TYPE_PREFIX_INLINE = /^(adulto|bambino|neonato|adult|child|infant|ni[^a-z]|beb[eé]|enfant|nourrisson|erwachsener|kind|volwassene|baby)[ \t]*\d+[ \t]+/i;

function parseDOBString(s){
  // Try numeric: DD/MM/YYYY or DD.MM.YYYY or DD-MM-YYYY
  const numM = s.match(/(\d{2})[\/.\-](\d{2})[\/.\-](\d{4})/);
  if(numM) return { d:parseInt(numM[1],10), m:parseInt(numM[2],10), y:parseInt(numM[3],10) };
  // Try text month: DD MONTHNAME YYYY (case insensitive, with optional accents)
  const txtM = s.match(/(\d{1,2})[ \t]+([a-záéíóúàèìòùâêîôûäëïöüñç]+)[ \t]+(\d{4})/i);
  if(txtM){
    const mon = MONTH_MAP[txtM[2].toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")];
    if(mon) return { d:parseInt(txtM[1],10), m:mon, y:parseInt(txtM[3],10) };
    // Try with accents kept
    const mon2 = MONTH_MAP[txtM[2].toLowerCase()];
    if(mon2) return { d:parseInt(txtM[1],10), m:mon2, y:parseInt(txtM[3],10) };
  }
  return null;
}

function extractDOB(line){
  // Try inside parentheses first (most common)
  const parenM = line.match(/\(([^)]+)\)/);
  if(parenM){
    const dob = parseDOBString(parenM[1]);
    if(dob) return dob;
  }
  // Try anywhere in line
  return parseDOBString(line);
}

function fmtDOB(dob, lang){
  if(!dob) return "";
  const months = {
    EN:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
    IT:["gen","feb","mar","apr","mag","giu","lug","ago","set","ott","nov","dic"],
    ES:["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],
    FR:["jan","fév","mar","avr","mai","juin","juil","août","sep","oct","nov","déc"],
    DE:["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],
    NL:["jan","feb","mrt","apr","mei","jun","jul","aug","sep","okt","nov","dec"],
  }[lang]||["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return String(dob.d).padStart(2,"0")+" "+months[dob.m-1]+" "+dob.y;
}

const parseTravellers = (raw, checkIn, counts) => {
  if(!raw) return [];
  const checkinDate = checkIn ? new Date(Number(checkIn)) : null;

  // Normalise: replace tabs with space, split on newline
  const lines = raw.split("\n").map(l=>l.replace(/\t/g," ").trim()).filter(Boolean);

  const result = [];

  for(const line of lines){
    // Skip standalone type-label lines ("Adulto 1", "Bambino 2", etc.)
    if(TYPE_LINE.test(line.trim())) continue;

    // Strip inline type prefix ("Adulto 1 Sig.ra ...")
    let clean = line.replace(TYPE_PREFIX_INLINE,"").trim();

    // Extract DOB
    const dob = extractDOB(clean);

    // Remove the parenthetical DOB section from the name area
    let nameArea = clean;
    const parenIdx = nameArea.indexOf("(");
    if(parenIdx >= 0) nameArea = nameArea.slice(0, parenIdx).trim();
    // Also remove any trailing numeric date
    nameArea = nameArea.replace(/\d{1,2}[\/.\-]\d{1,2}[\/.\-]\d{4}/,"").trim();

    // Split into tokens
    const tokens = nameArea.split(" ").map(t=>t.trim()).filter(Boolean);
    if(!tokens.length) continue;

    // Detect title (first token)
    const firstLower = tokens[0].toLowerCase();
    const isMale   = MALE_TITLES.includes(firstLower);
    const isFemale = FEMALE_TITLES.includes(firstLower);
    const hasTitle = isMale || isFemale;
    const nameTokens = hasTitle ? tokens.slice(1) : tokens;

    if(!nameTokens.length) continue;

    // Split name into firstName (mixed case) and lastName (ALL CAPS)
    // ALL CAPS tokens → last name; others → first name
    const firstParts = [], lastParts = [];
    for(const tok of nameTokens){
      // A token is "surname" if it's all uppercase letters (≥2 chars) or contains only uppercase
      if(tok.length >= 2 && tok === tok.toUpperCase() && /^[A-ZÁÉÍÓÚÀÈÌÒÙÂÊÎÔÛÄËÏÖÜÑÇ' -]+$/i.test(tok)){
        lastParts.push(tok);
      } else {
        firstParts.push(tok);
      }
    }

    // Fallback: if everything ended up in one group, use position split
    let firstName, lastName;
    if(lastParts.length && firstParts.length){
      firstName = firstParts.join(" ");
      lastName  = lastParts.map(t=>t.charAt(0)+t.slice(1).toLowerCase()).join(" ");
    } else {
      // No clear split: first half = first name, second half = last name
      const mid = Math.ceil(nameTokens.length/2);
      firstName = nameTokens.slice(0,mid).join(" ");
      const rawLast = nameTokens.slice(mid).join(" ");
      lastName = rawLast.charAt(0).toUpperCase()+rawLast.slice(1).toLowerCase();
    }

    // Gender
    let gender = "unknown";
    if(isMale)   gender = "male";
    if(isFemale) gender = "female";

    // Age type from DOB at check-in
    let ageType = "adult";
    if(dob && checkinDate){
      const birth = new Date(dob.y, dob.m-1, dob.d);
      const ageYears = (checkinDate - birth) / (365.25*24*3600*1000);
      if(ageYears < 2)       ageType = "infant";
      else if(ageYears < 12) ageType = "child";
    }

    if(gender === "unknown" && ageType !== "adult") gender = "child";

    result.push({ firstName, lastName, dob, gender, ageType });
  }

  // Realloca ageType in base ai conteggi autoritativi Ninox (Adults/Child/Infant)
  // quando passati e quando il totale combacia col numero di righe parsate.
  // Why: la soglia hardcoded <12 e' arbitraria — la policy "chi e' child" cambia
  // per hotel/contratto. Ninox e' la fonte di verita'. Ordiniamo per eta'
  // crescente (DOB sconosciuta in fondo) e assegniamo prima gli infant, poi i
  // child, poi gli adult fino a coprire i counts.
  if(counts && result.length){
    const ad = Math.max(0, parseInt(counts.adults,10)||0);
    const ch = Math.max(0, parseInt(counts.child,10)||0);
    const ba = Math.max(0, parseInt(counts.baby,10)||0);
    if(ad+ch+ba === result.length){
      const ageAt = (dob) => {
        if(!dob || !checkinDate) return null;
        const birth = new Date(dob.y, dob.m-1, dob.d);
        return (checkinDate - birth) / (365.25*24*3600*1000);
      };
      const indices = result.map((_,i)=>i).sort((a,b)=>{
        const aA = ageAt(result[a].dob), bA = ageAt(result[b].dob);
        if(aA == null && bA == null) return 0;
        if(aA == null) return 1;
        if(bA == null) return -1;
        return aA - bA;
      });
      indices.forEach((idx, pos) => {
        const r = result[idx];
        if(pos < ba)            r.ageType = "infant";
        else if(pos < ba+ch)    r.ageType = "child";
        else                    r.ageType = "adult";
        if(r.gender === "unknown" && r.ageType !== "adult") r.gender = "child";
      });
    }
  }

  return result;
};

const AGE_LABEL = {
  EN:{ adult:"Adult", child:"Child", infant:"Infant" },
  RO:{ adult:"Adult", child:"Copil", infant:"Bebeluș" },
  IT:{ adult:"Adulto", child:"Bambino", infant:"Neonato" },
  ES:{ adult:"Adulto", child:"Niño/a", infant:"Bebé" },
  FR:{ adult:"Adulte", child:"Enfant", infant:"Nourrisson" },
  DE:{ adult:"Erwachsener", child:"Kind", infant:"Kleinkind" },
  NL:{ adult:"Volwassene", child:"Kind", infant:"Baby" },
};

const TRAV_ICON = {
  "male-adult":   {cls:"fas fa-male",   color:"#2563eb", bg:"#eff6ff"},
  "female-adult": {cls:"fas fa-female", color:"#db2777", bg:"#fdf2f8"},
  "male-child":   {cls:"fas fa-child",  color:"#16a34a", bg:"#f0fdf4"},
  "female-child": {cls:"fas fa-child",  color:"#16a34a", bg:"#f0fdf4"},
  "male-infant":  {cls:"fas fa-baby",   color:"#ca8a04", bg:"#fefce8"},
  "female-infant":{cls:"fas fa-baby",   color:"#ca8a04", bg:"#fefce8"},
};
const travIconConf = (gender, ageType) => TRAV_ICON[`${gender}-${ageType}`]||TRAV_ICON["male-adult"];


const getSlug = () => {
  const clean = (s)=> s ? String(s).split(/[?#]/)[0].trim() : s;  // mai query/hash nello slug
  const path = window.location.pathname;
  // supports /manage/booking/SLUG or /booking/SLUG or /b/SLUG
  const m = path.match(/\/(manage\/booking|booking|portal|b)\/([^/?#]+)/);
  if(m) return clean(m[2]);
  const p = new URLSearchParams(window.location.search);
  if(p.get("slug")) return clean(p.get("slug"));
  const seg = clean(path.split("/").filter(Boolean).pop());
  return seg && seg.length > 10 ? seg : null;
};

// Legge un parametro dall'URL in modo robusto: tollera URL malformati tipo
// "?slug=XXX?preview=services" (? al posto di &) cercando anche nell'href grezzo.
const getQ = (name) => {
  const p = new URLSearchParams(window.location.search);
  if(p.get(name)!=null) return p.get(name);
  const m = (window.location.href||"").match(new RegExp("[?&]"+name+"=([^&?#]+)"));
  return m ? decodeURIComponent(m[1]) : null;
};

/* ─── UI ATOMS ───────────────────────────────────────── */
const BB_LOGO = "https://better-bookings.com/onewebmedia/Group%20292.png";

function Logo({h=30}){
  return <img src={BB_LOGO} alt="Better Bookings" style={{height:h,objectFit:"contain"}}
    onError={e=>{e.target.outerHTML=`<span style="color:${C.orange};font-size:1rem;font-weight:700;font-family:'Poppins',sans-serif">Better Bookings</span>`;}} />;
}

// Flag images from flagcdn.com
const FLAGS = {
  EN:"https://flagcdn.com/h20/gb.png",
  IT:"https://flagcdn.com/h20/it.png",
  ES:"https://flagcdn.com/h20/es.png",
  FR:"https://flagcdn.com/h20/fr.png",
  DE:"https://flagcdn.com/h20/de.png",
  NL:"https://flagcdn.com/h20/nl.png",
  RO:"https://flagcdn.com/h20/ro.png",
};

// All available portal languages (EN hidden in portal, shown in login only)
const PORTAL_LANGS = ["EN","IT","ES","FR","DE","NL","RO"];

function LangBtn({lang,setLang,showEN=false}){
  const [open,setOpen] = useState(false);
  const langs = PORTAL_LANGS; // EN always included
  return(
    <div style={{position:"relative"}}>
      {/* Current language pill — like BB website */}
      <button onClick={()=>setOpen(o=>!o)} style={{
        display:"flex",alignItems:"center",gap:6,
        padding:"5px 12px",borderRadius:50,
        border:`1.5px solid ${C.border}`,background:C.white,
        cursor:"pointer",fontFamily:"'Poppins',sans-serif",
        fontWeight:600,fontSize:12,color:C.charcoal,
        transition:"border-color .2s",
      }}>
        <img src={FLAGS[lang]} alt={lang}
          style={{height:14,borderRadius:2,objectFit:"cover"}}
          onError={e=>{e.target.src=HOTEL_FALLBACK_IMG;}}/>
        {lang}
        <span style={{fontSize:9,color:C.muted,marginLeft:1}}>{open?"▲":"▼"}</span>
      </button>
      {/* Dropdown */}
      {open&&<div style={{
        position:"absolute",right:0,top:"calc(100% + 6px)",
        background:C.white,border:`1px solid ${C.border}`,
        borderRadius:10,overflow:"hidden",zIndex:100,
        boxShadow:"0 4px 20px rgba(0,0,0,.1)",minWidth:110,
      }}>
        {langs.map(l=>(
          <button key={l} onClick={()=>{setLang(l);setOpen(false);}} style={{
            display:"flex",alignItems:"center",gap:8,width:"100%",
            padding:"9px 14px",border:"none",background:lang===l?C.orangeLight:C.white,
            cursor:"pointer",fontFamily:"'Poppins',sans-serif",
            fontWeight:lang===l?700:500,fontSize:12,
            color:lang===l?C.orange:C.charcoal,
            borderLeft:lang===l?`3px solid ${C.orange}`:"3px solid transparent",
            transition:"background .15s",
          }}>
            <img src={FLAGS[l]} alt={l}
              style={{height:13,borderRadius:2,objectFit:"cover"}}
              onError={e=>{e.target.src=HOTEL_FALLBACK_IMG;}}/>
            {l}
          </button>
        ))}
      </div>}
      {/* Click outside to close */}
      {open&&<div onClick={()=>setOpen(false)} style={{
        position:"fixed",inset:0,zIndex:99
      }}/>}
    </div>
  );
}

function StatusBadge({ok,warn,label}){
  return <span style={{display:"inline-flex",alignItems:"center",gap:5,padding:"5px 14px",
    borderRadius:50,fontSize:".75rem",fontWeight:600,
    background:warn?C.warningBg:ok?C.successBg:C.dangerBg,
    color:warn?C.warning:ok?C.success:C.danger}}>
    <span style={{width:6,height:6,borderRadius:"50%",background:warn?C.warning:ok?C.success:C.danger,display:"inline-block"}}/>
    {label}
  </span>;
}

function SectionLabel({icon,ch}){
  return <div style={{fontSize:"1rem",fontWeight:600,color:C.navy,marginBottom:".75rem",
    display:"flex",alignItems:"center",gap:8,textAlign:"left"}}>
    <span style={{fontSize:14}}>{icon}</span>{ch}
  </div>;
}

function IRow({label,val,hi}){
  return <div className="irow">
    <span style={{color:C.mid,fontSize:".83rem",flexShrink:0}}>{label}</span>
    <span style={{color:hi?C.orange:C.dark,fontWeight:hi?600:500,fontSize:".88rem",
      textAlign:"right"}}>{val||"–"}</span>
  </div>;
}

function InfoBlock({icon,label,val,bg}){
  return <div style={{background:bg||C.bg,borderRadius:12,padding:"12px 14px",
    border:`1px solid ${C.border}`,display:"flex",gap:10,alignItems:"flex-start"}}>
    <span style={{fontSize:18,lineHeight:1,marginTop:1}}>{icon}</span>
    <div>
      <div style={{fontSize:".72rem",fontWeight:600,color:C.muted,marginBottom:2}}>{label}</div>
      <div style={{fontSize:".85rem",color:C.charcoal,lineHeight:1.55}}>{val}</div>
    </div>
  </div>;
}

function LangBtnDark({lang,setLang}){
  const [open,setOpen] = useState(false);
  return(
    <div style={{position:"relative"}}>
      <button onClick={()=>setOpen(o=>!o)} style={{
        display:"flex",alignItems:"center",gap:6,
        padding:"5px 12px",borderRadius:50,
        border:"1.5px solid rgba(255,255,255,.4)",
        background:"rgba(255,255,255,.15)",
        backdropFilter:"blur(10px)",
        cursor:"pointer",fontFamily:"'Poppins',sans-serif",
        fontWeight:600,fontSize:12,color:"#FFFFFF",
        transition:"border-color .2s",
      }}>
        <img src={FLAGS[lang]} alt={lang}
          style={{height:14,borderRadius:2,objectFit:"cover"}}
          onError={e=>{e.target.style.display="none";}}/>
        {lang}
        <span style={{fontSize:9,opacity:.7,marginLeft:1}}>{open?"▲":"▼"}</span>
      </button>
      {open&&<div style={{
        position:"absolute",right:0,top:"calc(100% + 6px)",
        background:"rgba(20,20,30,.95)",backdropFilter:"blur(20px)",
        border:"1px solid rgba(255,255,255,.15)",
        borderRadius:10,overflow:"hidden",zIndex:200,
        boxShadow:"0 4px 24px rgba(0,0,0,.4)",minWidth:110,
      }}>
        {PORTAL_LANGS.map(l=>(
          <button key={l} onClick={()=>{setLang(l);setOpen(false);}} style={{
            display:"flex",alignItems:"center",gap:8,width:"100%",
            padding:"9px 14px",background:"none",border:"none",
            cursor:"pointer",fontFamily:"'Poppins',sans-serif",
            fontWeight:lang===l?700:500,fontSize:12,color:"#FFFFFF",
            borderBottom:"1px solid rgba(255,255,255,.08)",
            transition:"background .15s",
          }}>
            <img src={FLAGS[l]} alt={l} style={{height:13,borderRadius:2}}
              onError={e=>{e.target.style.display="none";}}/>
            {l}
          </button>
        ))}
      </div>}
    </div>
  );
}

const Wrap = ({ch}) => (
  <div style={{maxWidth:1100,margin:"0 auto",padding:"clamp(.75rem,3vw,2rem) clamp(.75rem,2vw,1.25rem)"}}>{ch}</div>
);
const Grid = ({ch,cols}) => (
  <div style={{display:"grid",
    gridTemplateColumns:cols||"repeat(auto-fit,minmax(min(100%,290px),1fr))",
    gap:"clamp(.875rem,2vw,1.25rem)"}}>{ch}</div>
);


/* ─── MESSAGES HELPER ────────────────────────────────── */
// Decode multiple layers of HTML entities
/* ─── MESSAGES: HTML CLEANER ────────────────────────────*/
// Decode multiple entity-encoding rounds (handles &amp;amp;amp;... chains)
function decodeEntities(s){
  if(!s) return "";
  let prev="", r=s;
  for(let i=0;i<12&&r!==prev;i++){
    prev=r;
    r=r.split("&amp;").join("&")
       .split("&lt;").join("<")
       .split("&gt;").join(">")
       .split("&quot;").join('"')
       .split("&#39;").join("'")
       .split("&nbsp;").join(" ")
       .split("&#160;").join(" ");
  }
  return r;
}

// Use DOMParser (browser) to cleanly extract readable content + preserve links
function cleanMsgHtml(raw){
  if(!raw) return "";
  const decoded = decodeEntities(raw);
  try{
    const parser = new DOMParser();
    const doc = parser.parseFromString(decoded,"text/html");
    // Remove noise entirely
    ["style","script","head","meta","link","svg","noscript"].forEach(tag=>{
      doc.querySelectorAll(tag).forEach(el=>el.remove());
    });
    // Remove hidden elements (Word mso-hide, display:none)
    doc.querySelectorAll("[style]").forEach(el=>{
      const s=el.getAttribute("style")||"";
      if(s.includes("mso-hide:all")||s.includes("display:none")||s.includes("display: none"))
        el.remove();
    });
    // Remove base64 images and decorative images without alt
    doc.querySelectorAll("img").forEach(el=>{
      const src=el.getAttribute("src")||"";
      const alt=(el.getAttribute("alt")||"").trim();
      if(src.startsWith("data:")||!alt) el.remove();
    });
    // Remove aria-hidden elements (decorative SVG icons in links)
    doc.querySelectorAll("[aria-hidden='true']").forEach(el=>el.remove());

    function extract(node){
      if(node.nodeType===3) return node.textContent.replace(/\u00a0/g," ");
      if(node.nodeType!==1) return "";
      const tag=node.tagName.toLowerCase();
      if(["style","script","svg","img","head","meta","link","noscript"].includes(tag)) return "";
      // Preserve anchor links
      if(tag==="a"){
        const href=(node.getAttribute("href")||"").trim();
        const txt=Array.from(node.childNodes).map(extract).join("").trim();
        if(!txt) return "";
        if(href&&(href.startsWith("http")||href.startsWith("mailto:")))
          return `<a href="${href}" target="_blank" rel="noopener noreferrer" style="color:#C94518;word-break:break-all">${txt}</a>`;
        return txt;
      }
      const inner=Array.from(node.childNodes).map(extract).join("");
      if(tag==="br") return "\n";
      if(tag==="hr") return "\n";
      if(tag==="li") return "\n• "+inner.trim();
      const blocks=["p","div","tr","td","th","h1","h2","h3","h4","h5","h6",
                    "table","blockquote","section","article","header","footer","main","ul","ol"];
      if(blocks.includes(tag)){
        const t=inner.trim();
        return t?"\n"+t+"\n":"";
      }
      return inner;
    }

    let result = extract(doc.body||doc.documentElement);
    // Normalize whitespace
    result = result.replace(/[ \t]+/g," ");
    while(result.includes("\n\n\n")) result=result.split("\n\n\n").join("\n\n");
    // Clean lines, deduplicate
    const lines=result.split("\n").map(l=>l.trim()).filter(l=>l.length>0);
    const seen=new Set(), out=[];
    for(const l of lines){
      const k=l.replace(/<[^>]+>/g,"").trim().toLowerCase();
      if(k.length>0&&!seen.has(k)){seen.add(k);out.push(l);}
    }
    const final=out.join("\n").trim();
    return final.length>2?final:"";
  }catch(e){
    // Fallback: strip all tags
    return decoded.split("<").map(s=>s.indexOf(">")>=0?s.slice(s.indexOf(">")+1):s).join(" ").split("  ").join(" ").trim();
  }
}

// Filter + sort messages for customer (Messagetothecustomer in {2,5,13})
function parseMessages(b){
  const msgs=b.ContentMessage||b.contentmessage||[];
  const recipients=b.Messagetothecustomer||b.messagetothecustomer||[];
  const statuses=b.Messagestatus||b.messagestatus||[];
  const dates=b.dateofmessage||b.Dateofmessage||[];
  if(!msgs.length) return [];
  // ID enum EC.TO destinati al cliente: 2=CUSTOMER, 5=FLIGHT/SERVICES, 9, 13.
  // Allineato col proxy _CUSTOMER_TO_IDS in ninox_offer.py.
  const CUST=new Set(["2","5","9","13",2,5,9,13]);
  const result=[];
  msgs.forEach((msg,i)=>{
    const r=recipients[i];
    if(!CUST.has(r)&&!CUST.has(String(r))) return;
    // Show if sent: only skip when status is EXPLICITLY "" or null (not sent yet)
    const rawSt=statuses[i]; // may be undefined if array shorter than msgs
    if(rawSt===""||rawSt===null) return; // explicitly empty = not sent yet
    const clean=cleanMsgHtml(msg);
    if(!clean||clean.length<3) return;
    result.push({idx:i,content:clean,
      status:(rawSt!==undefined&&rawSt!==null)?String(rawSt).toLowerCase().trim():"sent",
      date:dates[i]||0});
  });
  result.sort((a,b)=>Number(b.date)-Number(a.date));
  return result;
}

/* ─── MESSAGES DRAWER ────────────────────────────────── */
function MessagesDrawer({b,lang,onClose}){
  const t=T[lang]||T.EN;
  const msgs=parseMessages(b);

  // Spam note per language
  const spamNote={
    EN:"📧 Sent by email · Check your Spam folder too",
    IT:"📧 Inviato via email · Controlla anche lo Spam",
    ES:"📧 Enviado por email · Revisa también tu Spam",
    FR:"📧 Envoyé par email · Vérifiez aussi vos Spams",
    DE:"📧 Per E-Mail gesendet · Prüfen Sie auch Spam",
    NL:"📧 Verzonden per e-mail · Controleer ook Spam",
  }[lang]||"📧 Sent by email · Check your Spam folder too";

  const months={
    EN:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
    IT:["Gen","Feb","Mar","Apr","Mag","Giu","Lug","Ago","Set","Ott","Nov","Dic"],
    ES:["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"],
    FR:["Jan","Fév","Mar","Avr","Mai","Juin","Juil","Août","Sep","Oct","Nov","Déc"],
    DE:["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],
    NL:["Jan","Feb","Mrt","Apr","Mei","Jun","Jul","Aug","Sep","Okt","Nov","Dec"],
  }[lang]||["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  const fmtMsgDate=ts=>{
    if(!ts) return "";
    const d=new Date(Number(ts));
    if(isNaN(d)) return "";
    return String(d.getDate()).padStart(2,"0")+" "+months[d.getMonth()]+" "+
      d.getFullYear()+"  "+String(d.getHours()).padStart(2,"0")+":"+
      String(d.getMinutes()).padStart(2,"0");
  };

  return <>
    {/* Backdrop */}
    <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,.4)",
      zIndex:150,backdropFilter:"blur(2px)"}}/>
    {/* Drawer */}
    <div style={{position:"fixed",top:0,right:0,bottom:0,zIndex:151,
      width:"min(460px,100vw)",background:C.white,
      boxShadow:"-4px 0 32px rgba(0,0,0,.15)",
      display:"flex",flexDirection:"column",
      animation:"slideInRight .25s ease"}}>
      {/* Header */}
      <div style={{padding:"1.25rem 1.5rem",borderBottom:`1px solid ${C.border}`,
        display:"flex",alignItems:"center",justifyContent:"space-between",
        background:C.white,flexShrink:0}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <Ico name="bb-notification" size={18}/>
          <h3 style={{fontSize:"1rem",fontWeight:700,color:C.dark,margin:0}}>
            {t.msgTitle||"Messages"}
          </h3>
          {msgs.filter(m=>m.status!=="opened").length>0&&
            <span style={{background:C.orange,color:"#fff",borderRadius:50,
              padding:"2px 9px",fontSize:".7rem",fontWeight:700}}>
              {msgs.filter(m=>m.status!=="opened").length}
            </span>}
        </div>
        <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",
          fontSize:"1.1rem",color:C.muted,lineHeight:1,padding:4}}>✕</button>
      </div>

      {/* List */}
      <div style={{flex:1,overflowY:"auto",padding:"1rem"}}>
        {msgs.length===0
          ?<div style={{textAlign:"center",padding:"3rem 1rem",color:C.muted}}>
            <div style={{marginBottom:8}}><Ico name="bb-inbox" size={36} style={{opacity:.5}}/></div>
            <p style={{fontSize:".88rem"}}>{t.msgNoMsg||"No messages."}</p>
          </div>
          :msgs.map((msg,i)=>{
            const isUnread=msg.status!=="opened";
            return <div key={i} style={{
              background:isUnread?"#FFFBF5":C.bg,
              border:`1px solid ${isUnread?"#FDDCB5":C.border}`,
              borderLeft:`3px solid ${isUnread?C.orange:C.border}`,
              borderRadius:10,padding:"12px 14px",marginBottom:12,
            }}>
              {/* Meta */}
              <div style={{display:"flex",justifyContent:"space-between",
                alignItems:"center",marginBottom:8,gap:8,flexWrap:"wrap"}}>
                <span style={{fontSize:".72rem",color:C.muted}}>{fmtMsgDate(msg.date)}</span>
                {isUnread&&<span style={{background:C.orange,color:"#fff",borderRadius:50,
                  padding:"1px 9px",fontSize:".65rem",fontWeight:700,
                  letterSpacing:".04em",flexShrink:0}}>NEW</span>}
              </div>
              {/* Content — left aligned, links preserved */}
              <div style={{fontSize:".84rem",color:C.charcoal,lineHeight:1.75,
                textAlign:"left",wordBreak:"break-word"}}
                dangerouslySetInnerHTML={{__html:
                  msg.content.split("\n").join("<br/>")
                }}
              />
              {/* Spam note */}
              <div style={{marginTop:10,paddingTop:8,
                borderTop:`1px solid ${C.border}`,
                fontSize:".7rem",color:C.muted,textAlign:"left"}}>
                {spamNote}
              </div>
            </div>;
          })
        }
      </div>
    </div>
    <style>{`@keyframes slideInRight{from{transform:translateX(100%)}to{transform:translateX(0)}}`}</style>
  </>;
}

/* Bell with ring animation when unread > 0 */
function BellButton({b,onClick}){
  const msgs=parseMessages(b);
  const unread=msgs.filter(m=>m.status!=="opened").length;
  return <>
    <button onClick={onClick}
      style={{position:"relative",background:"none",border:"none",cursor:"pointer",
        padding:4,display:"flex",alignItems:"center",justifyContent:"center",
        borderRadius:8}}
      aria-label="Messages">
      <span style={{
        fontSize:"1.2rem",lineHeight:1,display:"inline-block",
        transformOrigin:"top center",
        animation:unread>0?"bellRing 2s ease-in-out infinite":undefined,
      }}><Ico name="bb-notification" size={21}/></span>
      {unread>0&&<span style={{position:"absolute",top:0,right:0,
        width:16,height:16,borderRadius:"50%",
        background:C.orange,color:"#fff",fontSize:".6rem",fontWeight:700,
        display:"flex",alignItems:"center",justifyContent:"center",
        lineHeight:1,boxShadow:"0 0 0 2px #fff"}}>
        {unread>9?"9+":unread}
      </span>}
    </button>
    {unread>0&&<style>{`
      @keyframes bellRing{
        0%,100%{transform:rotate(0deg)}
        5%{transform:rotate(18deg)}
        10%{transform:rotate(-16deg)}
        15%{transform:rotate(14deg)}
        20%{transform:rotate(-10deg)}
        25%{transform:rotate(6deg)}
        30%{transform:rotate(0deg)}
      }
    `}</style>}
  </>;
}


/* ─── LAYOUT (redesign B, 27/11/2026) ─────────────────── */
// Telefono: foto grande + menu fisso in basso. Computer: menu nell'intestazione.
function useIsMobile(bp=760){
  const get=()=>typeof window!=="undefined"&&window.innerWidth<=bp;
  const [m,setM]=useState(get);
  useEffect(()=>{
    const fn=()=>setM(get());
    window.addEventListener("resize",fn);
    return()=>window.removeEventListener("resize",fn);
  },[bp]);
  return m;
}

// Etichette corte per il menu in basso (le lunghe restano nei titoli).
const NAV_SHORT = {
  EN:{overview:"Trip",flights:"Flights",train:"Train",shop:"Extras",payments:"Payments",tours:"Vouchers",support:"Help"},
  IT:{overview:"Viaggio",flights:"Voli",train:"Treno",shop:"Extra",payments:"Pagamenti",tours:"Voucher",support:"Aiuto"},
  ES:{overview:"Viaje",flights:"Vuelos",train:"Tren",shop:"Extras",payments:"Pagos",tours:"Bonos",support:"Ayuda"},
  FR:{overview:"Voyage",flights:"Vols",train:"Train",shop:"Extras",payments:"Paiements",tours:"Bons",support:"Aide"},
  DE:{overview:"Reise",flights:"Flüge",train:"Zug",shop:"Extras",payments:"Zahlungen",tours:"Gutscheine",support:"Hilfe"},
  NL:{overview:"Reis",flights:"Vluchten",train:"Trein",shop:"Extra's",payments:"Betalingen",tours:"Vouchers",support:"Hulp"},
  RO:{overview:"Călătorie",flights:"Zboruri",train:"Tren",shop:"Extra",payments:"Plăți",tours:"Vouchere",support:"Ajutor"},
};

// Quali schede esistono per questa prenotazione (stesse regole di prima).
function getTabs(b,services){
  const btype5 = String(b.bookingtype||"1")==="5";
  const allDocsReady = String(b.Touralldocumentstatus||b.touralldocumentstatus||"")==="3";
  const hasTours = (b.extra||b.extraOtherSupplier||
    toArr(b.Tourreference).some(Boolean)||
    (b.TourListCSV&&b.TourListCSV.trim())||
    (b.Linktours&&b.Linktours.trim())) &&
    (!btype5 || allDocsReady);
  const trainOn = b.train&&String(b.trainstatus||b.trainStatus||b.TrainStatus||"")!=="3";
  const hasFlights = (b.flight||b.Airline1||trainOn)&&String(b.FlightStatus||"")!=="3";
  const onlyTrain = hasFlights && !b.flight && !b.Airline1;
  return [
    {id:"overview"},
    ...(hasFlights?[{id:"flights",icon:onlyTrain?"train":"flights",short:onlyTrain?"train":"flights"}]:[]),
    // "Aggiungi Servizi" dopo Voli (o dopo Panoramica), comunque PRIMA dei Pagamenti.
    ...((services&&services.length)?[{id:"shop"}]:[]),
    ...(String(b.salestype||b.SalesType||"")!=="2"?[{id:"payments"}]:[]),
    ...(hasTours?[{id:"tours"}]:[]),
    {id:"support"},
  ].map(x=>({icon:x.id,short:x.id,...x}));
}

const NAV_ICON_PATHS = {
  overview:<path d="M3 11l9-7 9 7v9H3z"/>,
  flights:<path d="M2 16l20-6-3-3-7 2-5-5-2 1 3 6-4 1-2-2-1 1z"/>,
  train:<><rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8 21l2-4M16 21l-2-4"/></>,
  shop:<><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></>,
  payments:<><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/></>,
  tours:<><path d="M4 7h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4z"/><path d="M14 7v12"/></>,
  support:<path d="M4 5h16v11H9l-5 4z"/>,
};
function NavIcon({name,size=22}){
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {NAV_ICON_PATHS[name]||NAV_ICON_PATHS.overview}
  </svg>;
}

function BottomNav({tabs,active,setActive,lang}){
  const s = NAV_SHORT[lang]||NAV_SHORT.EN;
  return <nav className="bb-bnav" aria-label="Menu">
    {tabs.map(tb=>(
      <button key={tb.id} className={active===tb.id?"on":""} aria-current={active===tb.id?"page":undefined}
        onClick={()=>{setActive(tb.id);window.scrollTo(0,0);}}>
        <NavIcon name={tb.icon}/>
        <span>{s[tb.short]||tb.id}</span>
      </button>
    ))}
  </nav>;
}

function TopNav({tabs,active,setActive,lang}){
  const s = NAV_SHORT[lang]||NAV_SHORT.EN;
  return <nav className="bb-tnav" aria-label="Menu">
    {tabs.map(tb=>(
      <button key={tb.id} className={active===tb.id?"on":""} aria-current={active===tb.id?"page":undefined}
        onClick={()=>setActive(tb.id)}>{s[tb.short]||tb.id}</button>
    ))}
  </nav>;
}

/* ─── HEADER (computer) ───────────────────────────────── */
function Header({b,lang,setLang,onBell,tabs,active,setActive}){
  return <header style={{background:C.white,height:68,display:"flex",alignItems:"center",
    justifyContent:"space-between",gap:16,padding:"0 clamp(1rem,3vw,3rem)",position:"sticky",top:0,zIndex:50,
    borderBottom:`1px solid ${C.border}`}}>
    <Logo h={30}/>
    <TopNav tabs={tabs} active={active} setActive={setActive} lang={lang}/>
    <div style={{display:"flex",alignItems:"center",gap:12}}>
      {onBell&&<BellButton b={b} onClick={onBell}/>}
      <LangBtn lang={lang} setLang={setLang}/>
      <div title={b.guestnamefull||""} style={{width:36,height:36,borderRadius:"50%",background:C.navy,
        display:"flex",alignItems:"center",justifyContent:"center",
        fontSize:".85rem",fontWeight:600,color:"#fff"}}>
        {b.guestnamefull?b.guestnamefull.charAt(0).toUpperCase():"?"}
      </div>
    </div>
  </header>;
}

/* ─── HERO ───────────────────────────────────────────── */
function countdownText(b,t){
  const days = daysTo(b.checkIn);
  if(days==null) return "";
  if(days<0) return t.done||"Done";
  if(days===0) return t.today;
  return `${days} ${t.days}`;
}

function Hero({b,lang,isMobile,setLang,onBell,tab,tabs}){
  const t    = T[lang]||T.EN;
  const hName= getHotelName(b,lang);
  const img  = getHeroImage(b);
  const firstName = b.guestnamefull?.split(" ")[0]||"";
  const place = [b.city,b.country].filter(x=>x&&String(x).trim()).join(", ");
  const cd = countdownText(b,t);

  // Telefono, schede diverse dalla Panoramica: fascia navy compatta col titolo della scheda.
  if(isMobile && tab!=="overview"){
    const cur = (tabs||[]).find(x=>x.id===tab);
    const title = tab==="flights"&&cur&&cur.short==="train" ? (t.trainLine||t.flights) : (t[tab]||"");
    return <header style={{background:C.navy,color:"#fff",padding:"12px 16px 18px",display:"flex",flexDirection:"column",gap:10,textAlign:"left"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8}}>
        <span style={{fontSize:13,color:C.navySoft,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
          {hName}{b.checkIn?` · ${fmtDs(b.checkIn,lang)}`:""}
        </span>
        <div style={{display:"flex",gap:8,alignItems:"center",flex:"none"}}>
          {onBell&&<span className="bb-pill"><BellButton b={b} onClick={onBell}/></span>}
          <LangBtn lang={lang} setLang={setLang}/>
        </div>
      </div>
      <h1 style={{fontSize:24,fontWeight:700,lineHeight:1.2,margin:0,color:"#fff",letterSpacing:"normal"}}>{title}</h1>
    </header>;
  }

  const H = isMobile ? 330 : 320;
  return <div style={{position:"relative",height:H,overflow:"hidden",background:C.navy}}>
    {img&&<img src={img} alt=""
      style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:"center 60%"}}
      onError={e=>{e.target.src=HOTEL_FALLBACK_IMG;}}/>}
    <div style={{position:"absolute",inset:0,background:isMobile
      ?"linear-gradient(to top,rgba(23,43,87,.94) 0%,rgba(23,43,87,.55) 38%,rgba(23,43,87,0) 65%)"
      :"linear-gradient(to right,rgba(23,43,87,.9) 0%,rgba(23,43,87,.4) 55%,rgba(23,43,87,0) 100%)"}}/>

    {isMobile&&<div style={{position:"absolute",top:12,left:16,right:16,display:"flex",
      justifyContent:"space-between",alignItems:"center",zIndex:2}}>
      <span className="bb-pill" style={{padding:"0 12px"}}><Logo h={20}/></span>
      <div style={{display:"flex",gap:8,alignItems:"center"}}>
        {onBell&&<span className="bb-pill"><BellButton b={b} onClick={onBell}/></span>}
        <LangBtn lang={lang} setLang={setLang}/>
      </div>
    </div>}

    <div style={isMobile
      ?{position:"absolute",left:16,right:16,bottom:40,color:"#fff",display:"flex",flexDirection:"column",gap:4,textAlign:"left"}
      :{position:"relative",maxWidth:1100,height:"100%",margin:"0 auto",padding:"0 clamp(1rem,3vw,2rem)",
        color:"#fff",display:"flex",flexDirection:"column",justifyContent:"center",gap:6,textAlign:"left"}}>
      <span style={{fontSize:isMobile?13:15,color:"#E3E8F3"}}>
        {t.hi} {firstName}{cd?` · ${cd}`:""}
      </span>
      <h1 style={{fontSize:isMobile?24:40,lineHeight:1.18,fontWeight:700,maxWidth:680,margin:0,
        color:"#fff",letterSpacing:"normal",textShadow:"0 1px 8px rgba(0,0,0,.25)"}}>{hName}</h1>
      {place&&<span style={{fontSize:isMobile?13:15,color:"#E3E8F3"}}>{place}</span>}
    </div>
  </div>;
}

// Riquadro date + riferimento + stato, sotto la foto (solo Panoramica).
function TripSheet({b,lang,isMobile}){
  const t  = T[lang]||T.EN;
  const sk = STATUS_CODE[String(b.bookingstatus)]||"pend";
  // somma camera 1 + camera 2 quando addroom=true
  const two = !!b.addroom;
  const ad  = (Number(b.adults)||0) + (two?(Number(b.adults2)||0):0);
  const ch  = (Number(b.child)||0)  + (two?(Number(b.child2)||0):0);
  const inf = (Number(b.baby)||0)   + (two?(Number(b.baby2)||0):0);
  const guests = [
    ad?`${ad} ${(t.adults||"").toLowerCase()}`:"",
    ch?`${ch} ${(t.children||"").toLowerCase()}`:"",
    inf?`${inf} ${(t.infants||"").toLowerCase()}`:"",
  ].filter(Boolean).join(" · ");
  const lbl = {fontSize:12,color:C.mid};
  const val = {fontSize:15,fontWeight:600,color:C.dark};
  return <div style={{position:"relative",zIndex:3,maxWidth:1100,margin:isMobile?"-24px auto 0":"-36px auto 0",
    background:isMobile?C.bg:"transparent",borderRadius:isMobile?"24px 24px 0 0":0,
    padding:isMobile?"20px 16px 4px":"0 clamp(1rem,3vw,2rem)",display:"flex",flexDirection:"column",gap:14,textAlign:"left"}}>
    <div style={{background:"#fff",borderRadius:16,boxShadow:"0 2px 14px rgba(23,43,87,.10)",
      padding:"14px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:12}}>
      <div style={{display:"flex",flexDirection:"column",minWidth:0}}>
        <span style={lbl}>{t.checkin}</span>
        <span style={val}>{fmtDs(b.checkIn,lang)}</span>
        {b.checkinTime&&<span style={lbl}>{b.checkinTime}</span>}
      </div>
      <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:3,textAlign:"center"}}>
        {b.nights?<span style={{fontSize:12,fontWeight:600,color:C.navy,background:"#EEF1F7",
          padding:"3px 10px",borderRadius:10,whiteSpace:"nowrap"}}>
          {b.nights} {b.nights===1?t.night:t.nights}</span>:null}
        {guests&&<span style={{fontSize:12,color:C.mid}}>{guests}</span>}
      </div>
      <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",textAlign:"right",minWidth:0}}>
        <span style={lbl}>{t.checkout}</span>
        <span style={val}>{fmtDs(b.checkOut,lang)}</span>
        {b.checkoutTime&&<span style={lbl}>{b.checkoutTime}</span>}
      </div>
    </div>
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,flexWrap:"wrap"}}>
      <span style={{fontSize:13,color:C.mid}}>{t.ref} <strong style={{color:C.dark}}>{b.bookingReference}</strong></span>
      <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:2}}>
        <StatusBadge ok={sk==="conf"} warn={sk==="pend"||sk==="over"||sk==="noshow"||sk==="import"} label={t[sk]||(sk==="import"?t.importing:sk)}/>
        {sk==="canc"&&b.cancellationdate&&
          <span style={{fontSize:12,color:C.mid}}>{t.cancDate||"Cancellation date"}: {fmtDs(b.cancellationdate,lang)}</span>}
      </div>
    </div>
  </div>;
}

function VoucherOfferItems({b,lang}){
  const txt = arr1(getOfferDesc(b,lang));
  if(!txt) return null;
  const stripV = (s)=>{
    let r=s;
    r=r.split("<br>").join("\n").split("<br/>").join("\n");
    r=r.split("</p>").join("\n").split("</li>").join("\n");
    r=r.split("<li>").join("• ");
    while(r.indexOf("<")>=0&&r.indexOf(">")>r.indexOf("<"))
      r=r.slice(0,r.indexOf("<"))+r.slice(r.indexOf(">")+1);
    r=r.split("&amp;").join("&").split("&nbsp;").join(" ").split("&#39;").join("'");
    return r.trim();
  };
  const plain = stripV(txt);
  const lines = plain.split("\n").map(s=>s.trim()).filter(Boolean);
  const items = lines.length>1 ? lines
    : plain.replace(/([.!?]) /g,"$1\n").split("\n").map(s=>s.trim()).filter(s=>s.length>3);
  if(items.length>1) return <ul style={{listStyle:"none",padding:0,margin:0}}>
    {items.map((s,i)=>(
      <li key={i} style={{display:"flex",gap:6,alignItems:"flex-start",
        fontSize:".82rem",fontWeight:400,lineHeight:1.5,marginBottom:2}}>
        <span style={{color:"#C94518",fontWeight:700,flexShrink:0,marginTop:1}}>•</span>
        <span>{s.startsWith("•")?s.slice(1).trim():s}</span>
      </li>
    ))}
  </ul>;
  return <div style={{fontSize:".9rem",fontWeight:400,lineHeight:1.5,whiteSpace:"pre-line"}}>{plain}</div>;
}

/* ─── VOUCHER MODAL (bookingtype=1) ──────────────────── */
const NOTE_EN = "Under no circumstances must you charge the guest for the services (including additional services) listed on this voucher. Only payment for extras to be collected from the client.<br><br>If you cannot allocate this booking please call 24/7 emergency number or email us at hello@better-bookings.com";

function VoucherModal({b,lang,onClose}){
  // Counts pax = camera 1 + camera 2 quando addroom=true (altrimenti il numero
  // di righe in Travellers Details supera adults+child+baby e parseTravellers
  // non rialloca gli ageType — tutti finiscono adult).
  const _totAd = (b.adults||0) + (b.addroom ? (b.adults2||0) : 0);
  const _totCh = (b.child||0)  + (b.addroom ? (b.child2||0)  : 0);
  const _totBa = (b.baby||0)   + (b.addroom ? (b.baby2||0)   : 0);
  const travellers = parseTravellers(b.TravellerDetails, b.checkIn, {adults:_totAd, child:_totCh, baby:_totBa});
  const hName = b.hotelName||b.hotelnameIT||"";
  const img   = getHeroImage(b);

  const statusMap = {"1":"CONFIRMED","2":"PENDING","3":"CANCELLED"};
  const status    = statusMap[String(b.bookingstatus)]||"CONFIRMED";
  const statusBg  = status==="CONFIRMED"?"#e8f7ef":status==="PENDING"?"#fff8e8":"#fdecea";
  const statusClr = status==="CONFIRMED"?"#1a7a4a":status==="PENDING"?"#b36b00":"#c0392b";

  const typeMap   = {"1":"Accommodation","2":"Transfer","3":"Experience","5":"Package"};
  const bType     = typeMap[String(b.bookingtype)]||"";

  return(
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.55)",zIndex:200,
      display:"flex",flexDirection:"column",overflowY:"auto"}}>
      {/* Toolbar */}
      <div style={{background:C.dark,padding:"10px 1.5rem",display:"flex",justifyContent:"space-between",
        alignItems:"center",flexShrink:0,position:"sticky",top:0,zIndex:201}}>
        <span style={{color:C.white,fontWeight:600,fontSize:".9rem"}}>Hotel Voucher</span>
        <div style={{display:"flex",gap:10}}>
          <button onClick={()=>{
            const el=document.getElementById("voucher-print-area");
            if(!el){return;}
            // Collect inline styles from all elements
            const styleSheets=[];
            try{
              Array.from(document.styleSheets).forEach(ss=>{
                try{
                  const rules=Array.from(ss.cssRules||[]).map(r=>r.cssText).join("\n");
                  if(rules) styleSheets.push(rules);
                }catch(e){}
              });
            }catch(e){}
            const w=window.open("","_blank","width=900,height=700");
            if(!w){return;}
            w.document.write("<!DOCTYPE html><html><head><meta charset=\"UTF-8\"/><style>"+
              "@import url(\'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap\');"+
              "body{font-family:\'Poppins\',sans-serif;background:#fff;margin:0;padding:20px;color:#1e293b;}"+
              styleSheets.join("\n")+
              "</style></head><body>"+el.innerHTML+"</body></html>");
            w.document.close();
            w.onload=function(){w.focus();w.print();};
          }} className="btn-orange" style={{padding:"6px 16px",display:"inline-flex",alignItems:"center",gap:6}}><Ico name="bb-print" size={14} light/> Print</button>
          <button onClick={onClose} style={{background:"rgba(255,255,255,.12)",border:"none",
            color:C.white,padding:"6px 14px",borderRadius:7,cursor:"pointer",fontSize:".85rem"}}>✕ Close</button>
        </div>
      </div>
      {/* Voucher content */}
      <div id="voucher-print-area" style={{maxWidth:780,margin:"20px auto",width:"100%",padding:"0 16px 40px"}}>
        {/* Card */}
        <div style={{background:C.white,borderRadius:8,overflow:"hidden",
          boxShadow:"0 8px 40px rgba(0,0,0,.18)"}}>
          {/* Header */}
          <div style={{padding:"14px 28px",display:"flex",justifyContent:"space-between",
            alignItems:"center",borderBottom:`3px solid ${C.orange}`}}>
            <img src="https://better-bookings.com/onewebmedia/Group%20292.png"
              alt="Better Bookings" style={{height:36,objectFit:"contain"}}/>
            <div style={{textAlign:"right"}}>
              <div style={{fontWeight:700,fontSize:".95rem",color:C.dark}}>{b.bookingReference}</div>
              {bType&&<div style={{fontSize:".68rem",color:C.muted,letterSpacing:"1px",
                textTransform:"uppercase",marginTop:2}}>{bType}</div>}
              <div style={{marginTop:6}}>
                <span style={{background:statusBg,color:statusClr,padding:"3px 12px",borderRadius:50,
                  fontSize:".72rem",fontWeight:700,letterSpacing:".5px"}}>● {status}</span>
              </div>
            </div>
          </div>
          {/* Hero */}
          <div style={{height:240,background:`#2c3e50 url(${img||""}) center/cover no-repeat`,
            position:"relative"}}>
            <div style={{position:"absolute",inset:0,
              background:"linear-gradient(to bottom,transparent 30%,rgba(0,0,0,.7))",
              display:"flex",flexDirection:"column",justifyContent:"flex-end",padding:"16px 28px"}}>
              <div style={{color:C.white,fontFamily:"Georgia,serif",fontSize:"1.6rem",fontWeight:700,
                textShadow:"0 2px 8px rgba(0,0,0,.5)"}}>{hName}</div>
              <div style={{color:"rgba(255,255,255,.75)",fontSize:".82rem",marginTop:4}}>
                <Ico name="bb-destination" size={13} light/> {b.city}, {b.country}
              </div>
            </div>
          </div>
          {/* Stamp */}
          <div style={{background:C.dark,color:C.white,textAlign:"center",
            padding:"8px",fontSize:".7rem",fontWeight:600,letterSpacing:"3.5px"}}>
            ✦ &nbsp; PREPAID HOTEL VOUCHER &nbsp; ✦
          </div>
          {/* Body */}
          <div style={{padding:"20px 28px"}}>
            {/* Reservation details */}
            <div style={{marginBottom:20}}>
              <div style={{display:"inline-block",background:C.orange,color:C.white,
                padding:"4px 12px",borderRadius:3,fontSize:".62rem",fontWeight:700,
                letterSpacing:"2px",textTransform:"uppercase",marginBottom:12}}>Reservation Details</div>
              <div style={{border:"1px solid #e2e2e2",borderRadius:6,overflow:"hidden"}}>
                {/* Hotel + Booking Ref — 2 cols */}
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",borderBottom:"1px solid #e2e2e2"}}>
                  {[["Hotel",hName],["Booking Reference",b.bookingReference]].map(([l,v],i)=>(
                    <div key={i} style={{padding:"9px 14px",
                      borderRight:i===0?"1px solid #e2e2e2":"none"}}>
                      <div style={{fontSize:".65rem",color:"#6b6b6b",textTransform:"uppercase",
                        letterSpacing:"1px",marginBottom:3}}>{l}</div>
                      <div style={{fontSize:".9rem",fontWeight:500}}>{v||"–"}</div>
                    </div>
                  ))}
                </div>
                {/* Room Type — full width */}
                <div style={{padding:"9px 14px",borderBottom:"1px solid #e2e2e2"}}>
                  <div style={{fontSize:".65rem",color:"#6b6b6b",textTransform:"uppercase",
                    letterSpacing:"1px",marginBottom:3}}>Room Type</div>
                  <div style={{fontSize:".9rem",fontWeight:500}}>
                    {fmtRoom(b.numberOfRooms,getRoomType(b,lang)||b.roomType)||"–"}
                  </div>
                  {getRoomType2(b,lang)&&b.numRoom2&&b.addroom&&
                    <div style={{fontSize:".9rem",fontWeight:500,marginTop:3}}>
                      {fmtRoom(b.numRoom2,getRoomType2(b,lang))}
                    </div>}
                </div>
                {/* Included Services — full width, bullet points */}
                {arr1(getOfferDesc(b,lang))&&<div style={{padding:"9px 14px",borderBottom:"1px solid #e2e2e2"}}>
                  <div style={{fontSize:".65rem",color:"#6b6b6b",textTransform:"uppercase",
                    letterSpacing:"1px",marginBottom:6}}>Included Services</div>
                  <VoucherOfferItems b={b} lang={lang}/>
                </div>}
                {/* Additional Services (HB extras, hotel-provided) — full width, bullet points.
                    Coerente con NOTE_EN: il voucher elenca i servizi (inclusi gli additional) che
                    l'hotel NON deve addebitare al cliente. Servizi esterni (altro fornitore) esclusi. */}
                {getExtraList(b,lang).length>0&&<div style={{padding:"9px 14px",borderBottom:"1px solid #e2e2e2"}}>
                  <div style={{fontSize:".65rem",color:"#6b6b6b",textTransform:"uppercase",
                    letterSpacing:"1px",marginBottom:6}}>Additional Services</div>
                  <ul style={{listStyle:"none",padding:0,margin:0}}>
                    {getExtraList(b,lang).map((x,i)=>(
                      <li key={i} style={{display:"flex",gap:6,alignItems:"flex-start",
                        fontSize:".82rem",fontWeight:400,lineHeight:1.5,marginBottom:2}}>
                        <span style={{color:"#C94518",fontWeight:700,flexShrink:0,marginTop:1}}>•</span>
                        <span>{x}</span>
                      </li>
                    ))}
                  </ul>
                </div>}
                {/* Address — full width */}
                <div style={{padding:"9px 14px"}}>
                  <div style={{fontSize:".65rem",color:"#6b6b6b",textTransform:"uppercase",
                    letterSpacing:"1px",marginBottom:3}}>Address</div>
                  <div style={{fontSize:".9rem",fontWeight:500}}>
                    {(b.hoteladdress||b.hotelAddress)?cleanAddress(b.hoteladdress||b.hotelAddress):""}
                    {(b.hoteladdress||b.hotelAddress)&&(b.city||b.country)?" – ":""}
                    {[b.city,b.country].filter(Boolean).join(", ")}
                  </div>
                </div>
              </div>
            </div>
            {/* Dates */}
            <div style={{marginBottom:20}}>
              <div style={{display:"inline-block",background:C.orange,color:C.white,
                padding:"4px 12px",borderRadius:3,fontSize:".62rem",fontWeight:700,
                letterSpacing:"2px",textTransform:"uppercase",marginBottom:12}}>Dates</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 72px 1fr",gap:4}}>
                {[{label:"Check-in",val:fmtD(b.checkIn,"EN"),accent:false},
                  {label:"Nights",val:b.nights,accent:true},
                  {label:"Check-out",val:fmtD(b.checkOut,"EN"),accent:false}
                ].map((d,i)=>(
                  <div key={i} style={{textAlign:"center",padding:"12px 8px",borderRadius:6,
                    background:d.accent?C.orange:"#f0efeb",
                    color:d.accent?C.white:C.dark}}>
                    <div style={{fontSize:".62rem",textTransform:"uppercase",letterSpacing:"1.5px",
                      marginBottom:4,opacity:d.accent?.8:.6,color:d.accent?C.white:"#6b6b6b"}}>
                      {d.label}</div>
                    <div style={{fontFamily:"Georgia,serif",fontSize:d.accent?"1.9rem":"1.1rem",
                      fontWeight:700,lineHeight:1}}>{d.val}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Travellers */}
            <div style={{marginBottom:20}}>
              <div style={{display:"inline-block",background:C.orange,color:C.white,
                padding:"4px 12px",borderRadius:3,fontSize:".62rem",fontWeight:700,
                letterSpacing:"2px",textTransform:"uppercase",marginBottom:12}}>Traveller Information</div>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:".87rem"}}>
                <thead>
                  <tr style={{background:C.dark}}>
                    {["Full Name","Date of Birth","Type"].map(h=>(
                      <th key={h} style={{padding:"8px 12px",textAlign:"left",color:C.white,
                        fontSize:".65rem",letterSpacing:"1.5px",textTransform:"uppercase",fontWeight:600}}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {travellers.length===0
                    ?<tr><td colSpan={3} style={{padding:14,color:C.muted,textAlign:"center"}}>–</td></tr>
                    :travellers.map((tr,i)=>{
                      const typeCls = tr.ageType==="child"?{bg:"#fff0e8",cl:"#a04a2a"}
                        :tr.ageType==="infant"?{bg:"#fef9e8",cl:"#a07a2a"}:{bg:"#e8f0ff",cl:"#2a4aa0"};
                      return <tr key={i} style={{background:i%2===0?C.white:"#f0efeb"}}>
                        <td style={{padding:"7px 12px",borderBottom:"1px solid #e2e2e2"}}>
                          {tr.firstName} <strong>{tr.lastName}</strong>
                        </td>
                        <td style={{padding:"7px 12px",borderBottom:"1px solid #e2e2e2"}}>{tr.dob?fmtDOB(tr.dob,lang):"–"}</td>
                        <td style={{padding:"7px 12px",borderBottom:"1px solid #e2e2e2"}}>
                          <span style={{background:typeCls.bg,color:typeCls.cl,padding:"2px 8px",
                            borderRadius:10,fontSize:".68rem",fontWeight:700,
                            textTransform:"uppercase",letterSpacing:".5px"}}>
                            {tr.ageType==="child"?"Child":tr.ageType==="infant"?"Infant":"Adult"}
                          </span>
                        </td>
                      </tr>;
                    })}
                </tbody>
              </table>
            </div>
            {/* Virtual Card — mostrata solo se PAN presente nel blob suppliervcc */}
            {b.VCCCardNumber&&<div style={{marginBottom:20}}>
              <div style={{display:"inline-block",background:C.orange,color:C.white,
                padding:"4px 12px",borderRadius:3,fontSize:".62rem",fontWeight:700,
                letterSpacing:"2px",textTransform:"uppercase",marginBottom:12}}>Virtual Card Payment</div>
              <div style={{border:"1px solid #e2e2e2",borderRadius:6,overflow:"hidden"}}>
                {/* Card number — full width */}
                <div style={{padding:"9px 14px",borderBottom:"1px solid #e2e2e2",background:"#fafafa"}}>
                  <div style={{fontSize:".65rem",color:"#6b6b6b",textTransform:"uppercase",
                    letterSpacing:"1px",marginBottom:3}}>Card Number</div>
                  <div style={{fontSize:"1rem",fontWeight:600,fontFamily:"monospace",letterSpacing:"2px"}}>
                    {String(b.VCCCardNumber).replace(/(.{4})/g,"$1 ").trim()}
                  </div>
                </div>
                {/* Expiry + CVC — 2 cols */}
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",borderBottom:"1px solid #e2e2e2"}}>
                  <div style={{padding:"9px 14px",borderRight:"1px solid #e2e2e2"}}>
                    <div style={{fontSize:".65rem",color:"#6b6b6b",textTransform:"uppercase",
                      letterSpacing:"1px",marginBottom:3}}>Expires</div>
                    <div style={{fontSize:".9rem",fontWeight:500,fontFamily:"monospace"}}>
                      {b.VCCValidThru?`${String(b.VCCValidThru).slice(0,2)}/${String(b.VCCValidThru).slice(2,4)}`:"–"}
                    </div>
                  </div>
                  <div style={{padding:"9px 14px"}}>
                    <div style={{fontSize:".65rem",color:"#6b6b6b",textTransform:"uppercase",
                      letterSpacing:"1px",marginBottom:3}}>CVC</div>
                    <div style={{fontSize:".9rem",fontWeight:500,fontFamily:"monospace"}}>{b.VCCCVC||"–"}</div>
                  </div>
                </div>
                {/* Amount + Currency — full width */}
                {b.VCCNetAmount&&<div style={{padding:"9px 14px",borderBottom:"1px solid #e2e2e2"}}>
                  <div style={{fontSize:".65rem",color:"#6b6b6b",textTransform:"uppercase",
                    letterSpacing:"1px",marginBottom:3}}>Amount Authorized</div>
                  <div style={{fontSize:"1rem",fontWeight:700,color:C.orange}}>
                    {Number(b.VCCNetAmount).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}
                    {b.VCCCurrency?` ${b.VCCCurrency}`:""}
                  </div>
                </div>}
                {/* Activation + Termination dates */}
                {(b.VCCActivationDate||b.VCCTerminateDate)&&<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",borderBottom:b.VCCHolder?"1px solid #e2e2e2":"none"}}>
                  <div style={{padding:"9px 14px",borderRight:"1px solid #e2e2e2"}}>
                    <div style={{fontSize:".65rem",color:"#6b6b6b",textTransform:"uppercase",
                      letterSpacing:"1px",marginBottom:3}}>Active From</div>
                    <div style={{fontSize:".9rem",fontWeight:500}}>{b.VCCActivationDate?fmtD(b.VCCActivationDate,"EN"):"–"}</div>
                  </div>
                  <div style={{padding:"9px 14px"}}>
                    <div style={{fontSize:".65rem",color:"#6b6b6b",textTransform:"uppercase",
                      letterSpacing:"1px",marginBottom:3}}>Valid Until</div>
                    <div style={{fontSize:".9rem",fontWeight:500}}>{b.VCCTerminateDate?fmtD(b.VCCTerminateDate,"EN"):"–"}</div>
                  </div>
                </div>}
                {/* Cardholder */}
                {b.VCCHolder&&<div style={{padding:"9px 14px"}}>
                  <div style={{fontSize:".65rem",color:"#6b6b6b",textTransform:"uppercase",
                    letterSpacing:"1px",marginBottom:3}}>Cardholder</div>
                  <div style={{fontSize:".9rem",fontWeight:500}}>{b.VCCHolder}</div>
                </div>}
              </div>
            </div>}
            {/* Note */}
            <div>
              <div style={{display:"inline-block",background:C.orange,color:C.white,
                padding:"4px 12px",borderRadius:3,fontSize:".62rem",fontWeight:700,
                letterSpacing:"2px",textTransform:"uppercase",marginBottom:12}}>Important Note to Hotelier</div>
              <div style={{background:"#fffbf0",borderLeft:"4px solid #f0c040",
                padding:"14px 16px",borderRadius:"0 6px 6px 0",fontSize:".85rem",
                lineHeight:1.75,color:"#5a4a00"}}
                dangerouslySetInnerHTML={{__html:NOTE_EN}}/>
            </div>
          </div>
          {/* Footer */}
          <div style={{background:C.dark,color:"rgba(255,255,255,.55)",padding:"14px 28px",
            display:"flex",justifyContent:"space-between",fontSize:".75rem",flexWrap:"wrap",gap:8}}>
            <div>Ref: <strong style={{color:C.white}}>{b.bookingReference}</strong></div>
            <div>Better Bookings • hello@better-bookings.com</div>
          </div>
        </div>
      </div>

    </div>
  );
}

/* ─── DOCS MODAL (bookingtype=5, no links) ───────────── */
function DocsModal({t,onClose}){
  return(
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.5)",zIndex:200,
      display:"flex",alignItems:"center",justifyContent:"center",
      padding:"env(safe-area-inset-top,1rem) 1rem env(safe-area-inset-bottom,1rem)"}}>
      <div style={{background:C.white,borderRadius:16,
        maxWidth:560,width:"100%",maxHeight:"88vh",
        overflow:"auto",boxShadow:"0 20px 60px rgba(0,0,0,.25)",
        margin:"auto"}}>
        {/* Header */}
        <div style={{padding:"1.25rem 1.5rem",borderBottom:`1px solid ${C.border}`,
          display:"flex",justifyContent:"space-between",alignItems:"center",
          position:"sticky",top:0,background:C.white,zIndex:1}}>
          <h3 style={{fontSize:"1rem",fontWeight:700,color:C.dark,display:"inline-flex",alignItems:"center",gap:7}}>
            <Ico name="bb-invoice" size={16}/> {t.docsInfoTitle}
          </h3>
          <button onClick={onClose} style={{background:"none",border:"none",
            cursor:"pointer",fontSize:"1.2rem",color:C.muted,lineHeight:1}}>✕</button>
        </div>
        {/* Body */}
        <div style={{padding:"1.5rem",textAlign:"left"}}>
          {t.docsInfo.split("\n").map((line,i)=>{
            if(!line.trim()) return <div key={i} style={{height:8}}/>;
            if(line.startsWith("📌"))
              return <div key={i} style={{marginTop:16,padding:"10px 14px",
                background:C.orangeLight,borderRadius:8,fontSize:".82rem",
                color:"#7A2A00",lineHeight:1.6,textAlign:"left"}}>{line}</div>;
            if(line.startsWith("🏨")||line.startsWith("✈️")||line.startsWith("🎟️"))
              return <div key={i} style={{fontWeight:600,fontSize:".88rem",
                color:C.dark,marginTop:10,textAlign:"left"}}>{line}</div>;
            if(line.startsWith("•"))
              return <div key={i} style={{paddingLeft:14,fontSize:".84rem",
                color:C.mid,lineHeight:1.65,marginTop:3,textAlign:"left"}}>{line}</div>;
            return <div key={i} style={{fontSize:".84rem",color:C.mid,lineHeight:1.65,textAlign:"left"}}>{line}</div>;
          })}
        </div>
        <div style={{padding:"1rem 1.5rem",borderTop:`1px solid ${C.border}`,textAlign:"left"}}>
          <button onClick={onClose} className="btn-orange">OK</button>
        </div>
      </div>
    </div>
  );
}

/* ─── DOCS BUTTON (smart — handles bookingtype) ──────── */
function DocsButton({b,lang,t}){
  const [showVoucher,setShowVoucher]=useState(false);
  const [showDocs,setShowDocs]=useState(false);
  // Never show docs if booking is cancelled
  const sk = STATUS_CODE[String(b.bookingstatus)]||"pend";
  if(sk==="canc") return null;
  const btype = String(b.bookingtype||"1");
  const docLinks = toArr(b.Traveldocumentlinks).filter(l=>l&&l.startsWith('http'));

  if(btype==="1"){
    return <>
      <button onClick={()=>setShowVoucher(true)} className="btn-orange">
        <Ico name="bb-attachment" size={15} light/> {t.voucherBtn||t.voucher}
      </button>
      {showVoucher&&<VoucherModal b={b} lang={lang} onClose={()=>setShowVoucher(false)}/>}
    </>;
  }

  // bookingtype=5
  if(docLinks.length>0){
    return <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
      {docLinks.map((link,i)=>(
        <a key={i} href={link} target="_blank" rel="noopener noreferrer" className="btn-orange">
          <Ico name="bb-attachment" size={15} light/> {t.docsBtn} {docLinks.length>1?`${i+1}`:""}
        </a>
      ))}
    </div>;
  }

  // bookingtype=5 with no links yet — show "waiting" pill + info button
  if(btype==="5"){
    return <div style={{display:"flex",flexDirection:"column",gap:10}}>
      {/* Waiting state */}
      <div style={{display:"inline-flex",alignItems:"center",gap:8,padding:"9px 16px",
        borderRadius:50,border:`1.5px dashed ${C.border}`,
        background:C.bg,color:C.muted,fontSize:".82rem",fontWeight:500}}>
        <Ico name="bb-pending" size={15}/>
        <span>{t.docsNotReady}</span>
      </div>
      {/* Info button — opens modal to explain when docs will arrive */}
      <button onClick={()=>setShowDocs(true)} style={{
        display:"inline-flex",alignItems:"center",gap:8,padding:"9px 16px",
        borderRadius:50,border:`1.5px solid ${C.orange}`,
        background:C.orangeLight,color:C.orange,
        fontSize:".82rem",fontWeight:600,cursor:"pointer",
        fontFamily:"'Poppins',sans-serif",
      }}>
        <Ico name="bb-invoice" size={15}/>
        <span>{t.docsInfoTitle||"When will you receive your documents?"}</span>
        <span style={{fontSize:".75rem",opacity:.8}}>›</span>
      </button>
      {showDocs&&<DocsModal t={t} onClose={()=>setShowDocs(false)}/>}
    </div>;
  }

  // Default fallback (other booking types without voucher/links)
  return <>
    <button onClick={()=>setShowDocs(true)} style={{
      display:"inline-flex",alignItems:"center",gap:8,padding:"10px 18px",
      borderRadius:50,border:`1.5px solid ${C.orange}`,
      background:C.orangeLight,color:C.orange,
      fontSize:".82rem",fontWeight:600,cursor:"pointer",
      fontFamily:"'Poppins',sans-serif",
    }}>
      <Ico name="bb-invoice" size={15}/>
      <span>{t.docsInfoTitle||"When will you receive your documents?"}</span>
      <span style={{fontSize:".75rem",opacity:.8}}>›</span>
    </button>
    {showDocs&&<DocsModal t={t} onClose={()=>setShowDocs(false)}/>}
  </>;
}

/* ─── DESTINATION CARD ───────────────────────────────── */
function DestinationCard({b,lang,t}){
  const [imgSrc, setImgSrc] = useState(getDestImage(b));
  const desc = getLocationDesc(b,lang);

  return <div className="card">
    <div style={{position:"relative",height:175,overflow:"hidden",background:C.peach}}>
      <img src={imgSrc} alt={b.city||""}
        style={{width:"100%",height:"100%",objectFit:"cover"}}
        onError={()=>{
          // if Unsplash also fails, show a gradient placeholder
          setImgSrc("");
        }}/>
      {!imgSrc&&<div style={{
        width:"100%",height:"100%",
        background:`linear-gradient(135deg, ${C.peach} 0%, ${C.peachBorder} 100%)`,
        display:"flex",alignItems:"center",justifyContent:"center"
      }}><Ico name="bb-destination" size={44} style={{opacity:.55}}/></div>}
      {/* city label overlay */}
      <div style={{position:"absolute",bottom:0,left:0,right:0,
        background:"linear-gradient(to top,rgba(0,0,0,.55),transparent)",
        padding:"20px 16px 10px"}}>
        <h4 style={{color:C.white,fontSize:"1rem",fontWeight:700,margin:0,
          textShadow:"0 1px 4px rgba(0,0,0,.4)"}}>
          <Ico name="bb-destination" size={13} light/> {b.city}{b.Region?`, ${b.Region}`:""}, {b.country}
        </h4>
      </div>
    </div>
    <div style={{padding:"1.1rem 1.5rem"}}>
      <SectionLabel icon={<Ico name="bb-destination" size={16}/>} ch={t.dest}/>
      {desc
        ? <p style={{fontSize:".83rem",color:C.mid,lineHeight:1.7}}>{desc}</p>
        : <p style={{fontSize:".83rem",color:C.muted,fontStyle:"italic",lineHeight:1.7}}>
            {b.city}, {b.country}
          </p>
      }
    </div>
  </div>;
}

/* ─── TRAVELLERS LIST ────────────────────────────────── */
function TravellersList({raw,checkIn,lang,t,counts}){
  const travellers = parseTravellers(raw, checkIn, counts);
  const labels = AGE_LABEL[lang]||AGE_LABEL.EN;
  if(!travellers.length) return null;

  const dobLabels = {IT:"Nato/a il",ES:"Nacido/a el",FR:"Né(e) le",DE:"Geb. am",NL:"Geb. op"};
  const dobLabel = dobLabels[lang]||"Date of birth";

  return <div style={{marginTop:4}}>
    <div style={{fontSize:".68rem",fontWeight:600,letterSpacing:".08em",
      color:C.muted,marginBottom:10}}>{t.travellers.toUpperCase()}</div>
    <div style={{display:"flex",flexDirection:"column",gap:0}}>
      {travellers.map((tr,i)=>{
        const ic = travIconConf(tr.gender, tr.ageType);
        return <div key={i} style={{
          display:"flex",alignItems:"center",gap:12,
          padding:"11px 0",
          borderBottom:i<travellers.length-1?`1px solid ${C.border}`:"none"
        }}>
          {/* FA icon avatar */}
          <div style={{
            width:34,height:34,borderRadius:"50%",
            background:ic.bg,color:ic.color,
            display:"flex",alignItems:"center",justifyContent:"center",
            flexShrink:0,fontSize:"1rem",
          }}>
            <i className={ic.cls}/>
          </div>
          {/* Name + DOB — all left aligned */}
          <div style={{flex:1,minWidth:0,textAlign:"left"}}>
            <div style={{fontSize:".88rem",fontWeight:600,color:C.dark,
              whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>
              {tr.firstName} <strong>{tr.lastName}</strong>
            </div>
            {tr.dob&&tr.dob.d&&<div style={{fontSize:".73rem",color:C.muted,marginTop:1,
              display:"flex",alignItems:"center",gap:4}}>
              <Ico name="bb-calendar" size={11}/>
              {dobLabel}: {tr.dob?fmtDOB(tr.dob,lang):"–"}
            </div>}
          </div>
          {/* Age badge */}
          <span style={{flexShrink:0,padding:"3px 10px",borderRadius:50,
            fontSize:".68rem",fontWeight:600,
            background:tr.ageType==="adult"?"#EEF2FF":tr.ageType==="child"?"#FFF7ED":"#F0FDF4",
            color:tr.ageType==="adult"?"#3730A3":tr.ageType==="child"?"#C2410C":"#166534"}}>
            {labels[tr.ageType]}
          </span>
        </div>;
      })}
    </div>
  </div>;
}


/* ─── T&C BLOCK HELPER ───────────────────────────────── */
function stripHtmlTec(s){
  if(!s) return "";
  let r=s;
  r=r.split("<br>").join("\n").split("<br/>").join("\n").split("<BR>").join("\n");
  r=r.split("</p>").join("\n").split("</P>").join("\n");
  r=r.split("</li>").join("\n").split("</LI>").join("\n");
  r=r.split("<li>").join("• ").split("<LI>").join("• ");
  while(r.indexOf("<")>=0 && r.indexOf(">")>r.indexOf("<")){
    r=r.slice(0,r.indexOf("<"))+r.slice(r.indexOf(">")+1);
  }
  r=r.split("&amp;").join("&").split("&lt;").join("<").split("&gt;").join(">");
  r=r.split("&nbsp;").join(" ").split("&#39;").join("'").split("&quot;").join('"');
  while(r.indexOf("\n\n\n")>=0) r=r.split("\n\n\n").join("\n\n");
  return r.trim();
}
function TeCBlock({b,lang,border,bg,mid}){
  // Prefer language-specific field, fall back to EN then IT
  const tec={IT:b.TeCIT,ES:b.TeCES,FR:b.TeCFR,NL:b.TeCNL,DE:b.TeCDE}[lang]
    ||b.TeCIT||"";
  if(!tec||!tec.trim()) return null;
  const tec_display = tec;
  const plain=stripHtmlTec(tec_display);

  const paras=plain.split("\n").map(s=>s.trim()).filter(Boolean);
  return <div style={{marginBottom:"1rem",padding:"12px 14px",borderRadius:10,
    background:bg,border:"1px solid "+border,textAlign:"left"}}>
    {paras.map((p,i)=>{
      const q=p.replace(/^#{1,6}\s+/,"");
      return <p key={i} style={{fontSize:".85rem",color:mid,lineHeight:1.7,
        margin:i>0?"6px 0 0":0,textAlign:"left",
        fontWeight:q.length<80&&!q.startsWith("•")?600:400}}>
        <MdInline text={q}/>
      </p>;
    })}
  </div>;
}
// Testi scritti con **grassetto** (markdown): mostra il grassetto invece degli asterischi.
function MdInline({text}){
  const parts=String(text||"").split(/\*\*/);
  if(parts.length<3) return <>{String(text||"").replace(/\*\*/g,"")}</>;
  return <>{parts.map((s,i)=>i%2?<strong key={i} style={{fontWeight:600,color:C.dark}}>{s}</strong>:s)}</>;
}

/* ─── OFFER BLOCK HELPER ─────────────────────────────── */
function OfferBlock({offer,board,orange,charcoal,muted}){
  // Strip HTML tags, decode entities, normalize line breaks
  const stripOffer = (s) => {
    if(!s) return "";
    let r = s;
    r = r.split("<br>").join("\n").split("<br/>").join("\n").split("<BR>").join("\n");
    r = r.split("</p>").join("\n").split("</li>").join("\n");
    r = r.split("<li>").join("• ").split("<LI>").join("• ");
    // Remove remaining HTML tags
    while(r.indexOf("<")>=0 && r.indexOf(">")>r.indexOf("<")){
      r = r.slice(0,r.indexOf("<"))+r.slice(r.indexOf(">")+1);
    }
    r = r.split("&amp;").join("&").split("&lt;").join("<").split("&gt;").join(">")
         .split("&nbsp;").join(" ").split("&#39;").join("'").split("&quot;").join('"');
    return r.trim();
  };
  const offerText = stripOffer(typeof offer==="string"?offer:arr1(offer));
  // Split on newlines first, then on sentence endings
  const lines = offerText.split("\n").map(s=>s.trim()).filter(s=>s.length>0);
  // If single line, try splitting on sentence endings
  const sub = offerText.replace(/([.!?]) /g,"$1\n").split("\n").map(s=>s.trim()).filter(s=>s.length>3);
  const sentences = lines.length>1 ? lines : sub;
  return <div style={{padding:".75rem 0",borderBottom:"1px solid #F5F5F5"}}>
    <div style={{fontSize:".75rem",color:muted,fontWeight:500,letterSpacing:".03em",marginBottom:8}}>{board}</div>
    {sentences.length>1
      ?<ul style={{listStyle:"none",padding:0,margin:0,display:"flex",flexDirection:"column",gap:5}}>
        {sentences.map((s,i)=>(
          <li key={i} style={{display:"flex",gap:8,alignItems:"flex-start",
            fontSize:".84rem",color:charcoal,lineHeight:1.65,textAlign:"left"}}>
            <span style={{color:s.startsWith("•")?"transparent":orange,fontWeight:700,flexShrink:0,marginTop:1}}>
              {s.startsWith("•")?"":"•"}
            </span>
            <span>{s.startsWith("•")?s.slice(1).trim():s}</span>
          </li>
        ))}
      </ul>
      :<div style={{fontSize:".84rem",color:charcoal,lineHeight:1.7,textAlign:"left",
          wordBreak:"break-word",whiteSpace:"pre-line"}}>{offerText}</div>
    }
  </div>;
}

/* ─── OVERVIEW ───────────────────────────────────────── */
function Overview({b,lang,goTab}){
  const t     = T[lang]||T.EN;
  // Prefer language-specific field, fall back to EN then IT
  const canc  = getCancPolicy(b,lang)||getCancPolicy(b,"EN")||getCancPolicy(b,"IT");
  const offer = getOfferDesc(b,lang)||getOfferDesc(b,"EN")||getOfferDesc(b,"IT");

  return <Wrap ch={<>
    <TodoBox b={b} lang={lang} goTab={goTab}/>
    <div className="bb-ov">
      {/* Stay details */}
      <div className="card" style={{padding:"1.5rem"}}>
        <SectionLabel icon={<Ico name="bb-calendar" size={14}/>} ch={t.stay}/>
        {b.SupplierBookingReference&&<IRow label={t.hconf} val={b.SupplierBookingReference}/>}
        {getRoomType(b,lang)&&<IRow label={t.room}
          val={fmtRoom(b.numberOfRooms,getRoomType(b,lang))}/>}
        {getRoomType2(b,lang)&&b.numRoom2&&b.addroom&&
          <IRow label={t.room} val={fmtRoom(b.numRoom2,getRoomType2(b,lang))}/>}
        {offer&&<OfferBlock offer={offer} board={t.board} orange={C.orange} charcoal={C.charcoal} muted={C.muted}/>}
        {getExtraList(b,lang).length>0&&<div style={{padding:".6rem 0",borderBottom:"1px solid #F5F5F5"}}>
          <div style={{fontSize:".75rem",color:C.muted,fontWeight:500,letterSpacing:".03em",marginBottom:6}}>{t.xtra||"Extra"}</div>
          <ul style={{listStyle:"none",padding:0,margin:0,display:"flex",flexDirection:"column",gap:4}}>
            {getExtraList(b,lang).map((x,i)=>(
              <li key={i} style={{display:"flex",gap:8,alignItems:"flex-start",fontSize:".83rem",color:C.charcoal,lineHeight:1.6}}>
                <span style={{color:C.orange,fontWeight:700,flexShrink:0}}>•</span><span>{x}</span>
              </li>
            ))}
          </ul>
        </div>}
        {getExtSupplierList(b,lang).length>0&&<div style={{padding:".6rem 0",borderBottom:"1px solid #F5F5F5"}}>
          <div style={{fontSize:".75rem",color:C.muted,fontWeight:500,letterSpacing:".03em",marginBottom:6}}>{t.extserv||"External Services"}</div>
          <ul style={{listStyle:"none",padding:0,margin:0,display:"flex",flexDirection:"column",gap:4}}>
            {getExtSupplierList(b,lang).map((x,i)=>(
              <li key={i} style={{display:"flex",gap:8,alignItems:"flex-start",fontSize:".83rem",color:C.charcoal,lineHeight:1.6}}>
                <span style={{color:C.orange,fontWeight:700,flexShrink:0}}>•</span><span>{x}</span>
              </li>
            ))}
          </ul>
        </div>}
        <div style={{marginTop:14}}>
          <DocsButton b={b} lang={lang} t={t}/>
        </div>
      </div>

      {/* Booking person contact — moved after stay */}
      <div className="card" style={{padding:"1.5rem"}}>
        <SectionLabel icon={<Ico name="bb-user" size={14}/>} ch={t.bookingPerson||t.guest}/>
        <div style={{display:"flex",flexDirection:"column",gap:0}}>
          <div style={{fontSize:".95rem",fontWeight:700,color:C.dark,
            marginBottom:10,paddingBottom:10,borderBottom:`1px solid ${C.border}`}}>
            {b.guestnamefull}
          </div>
          {arr1(b.guestEmail)&&<div style={{
            display:"flex",alignItems:"center",gap:10,
            padding:"9px 0",borderBottom:`1px solid #F5F5F5`}}>
            <div style={{width:30,height:30,borderRadius:"50%",
              background:"#EFF6FF",display:"flex",alignItems:"center",
              justifyContent:"center",flexShrink:0}}>
              <Ico name="bb-email" size={15} style={{"--bb-ico-line":"#2563eb","--bb-ico-fill":"#DBEAFE"}}/>
            </div>
            <span style={{fontSize:".85rem",color:C.charcoal}}>{arr1(b.guestEmail)}</span>
          </div>}
          {arr1(b.guestTelephone)&&<div style={{
            display:"flex",alignItems:"center",gap:10,
            padding:"9px 0"}}>
            <div style={{width:30,height:30,borderRadius:"50%",
              background:"#F0FDF4",display:"flex",alignItems:"center",
              justifyContent:"center",flexShrink:0}}>
              <Ico name="bb-phone" size={15} style={{"--bb-ico-line":"#16a34a","--bb-ico-fill":"#DCFCE7"}}/>
            </div>
            <span style={{fontSize:".85rem",color:C.charcoal}}>{arr1(b.guestTelephone)}</span>
          </div>}
        </div>
        {/* Parsed travellers list */}
        {b.TravellerDetails&&<div style={{marginTop:14,paddingTop:14,borderTop:`1px solid ${C.border}`}}>
          <TravellersList raw={b.TravellerDetails} checkIn={b.checkIn} lang={lang} t={t} counts={{
            adults:(b.adults||0)+(b.addroom?(b.adults2||0):0),
            child: (b.child||0) +(b.addroom?(b.child2||0):0),
            baby:  (b.baby||0)  +(b.addroom?(b.baby2||0):0),
          }}/>
        </div>}
      </div>

      {/* Hotel Info Box — checkin/out times, address, taxes, pet, access */}
      {(b.checkinTime||b.checkoutTime||b.hoteladdress||b.hotelAddress||b.Localtaxes||b.PetPolicy||b.DisableAccess)&&
      <div className="card" style={{padding:"1.5rem"}}>
        <SectionLabel icon={<Ico name="bb-hotel" size={16}/>} ch={t.hotelInfo||"Hotel Info"}/>
        {(b.hoteladdress||b.hotelAddress)&&
          <IRow label={t.address||"Address"} val={cleanAddress(b.hoteladdress||b.hotelAddress)}/>}
        {(b.DepositRequest)&&
          <InfoBlock icon={<Ico name="bb-card" size={20}/>} label={t.deposit} val={`${b.DepositRequest}${b.AmountDeposit?` (${b.AmountDeposit})`:""}`} bg={C.warningBg}/>}
        {(TAXES[lang]||TAXES.EN)[String(b.Localtaxes)]&&<InfoBlock icon={<Ico name="bb-tax" size={20}/>} label={t.taxes} val={(TAXES[lang]||TAXES.EN)[String(b.Localtaxes)]}/>}
        {(PET[lang]||PET.EN)[String(b.PetPolicy)]&&<InfoBlock icon={<Ico name="bb-pet" size={20}/>} label={t.pets} val={(PET[lang]||PET.EN)[String(b.PetPolicy)]}/>}
        {(ACCESS[lang]||ACCESS.EN)[String(b.DisableAccess)]&&<InfoBlock icon={<Ico name="bb-accessibility" size={20}/>} label={t.access} val={(ACCESS[lang]||ACCESS.EN)[String(b.DisableAccess)]}/>}
      </div>}

      {/* Cancellation policy + T&C */}
      <div className="card" style={{padding:"1.5rem"}}>
        <SectionLabel icon={<Ico name="bb-shield" size={16}/>} ch={t.cancpol}/>
        {canc&&<p style={{fontSize:".85rem",color:C.mid,lineHeight:1.7,marginBottom:"1.1rem"}}>{canc}</p>}
        <TeCBlock b={b} lang={lang} border={C.border} bg={C.bg} mid={C.mid}/>

        {/* T&C + Privacy links */}
        <div style={{marginTop:16,paddingTop:14,borderTop:`1px solid ${C.border}`,
          display:"flex",gap:10,flexWrap:"wrap"}}>
          {TC_LINKS[lang]&&<a href={TC_LINKS[lang]} target="_blank" rel="noopener noreferrer"
            style={{display:"inline-flex",alignItems:"center",gap:5,fontSize:".78rem",
              fontWeight:600,color:C.orange,textDecoration:"none",
              padding:"5px 12px",borderRadius:50,border:`1px solid ${C.peachBorder}`,
              background:C.orangeLight}}>
            <Ico name="bb-attachment" size={14}/> {t.tcLabel||"T&C"}
          </a>}
          {PRIVACY_LINKS[lang]&&<a href={PRIVACY_LINKS[lang]} target="_blank" rel="noopener noreferrer"
            style={{display:"inline-flex",alignItems:"center",gap:5,fontSize:".78rem",
              fontWeight:600,color:C.mid,textDecoration:"none",
              padding:"5px 12px",borderRadius:50,border:`1px solid ${C.border}`,
              background:C.bg}}>
            <Ico name="bb-lock" size={14}/> {t.privacyLabel||"Privacy"}
          </a>}
        </div>
      </div>

      {/* Room */}
      {b.roompicture&&<div className="card">
        <img src={b.roompicture} alt={b.roomType||""}
          style={{width:"100%",height:170,objectFit:"cover"}}/>
        <div style={{padding:"1.25rem 1.5rem"}}>
          {b.roomType&&<h4 style={{fontSize:"1rem",fontWeight:700,color:C.dark,marginBottom:6}}>{b.roomType}</h4>}
          {b.roomdescriptionita&&<p style={{fontSize:".83rem",color:C.mid,lineHeight:1.65}}>{b.roomdescriptionita}</p>}
        </div>
      </div>}
    </div>
  </>}/>;
}

/* ─── FLIGHTS ────────────────────────────────────────── */
function FCard({title,from,to,dep,arr,dur,stop,airline,alImg,pnr,b,lang,first}){
  const t=T[lang]||T.EN;
  return <div className="card" style={{padding:"1.5rem",marginBottom:"1.1rem"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1.25rem"}}>
      <SectionLabel icon={<Ico name="bb-flight" size={16}/>} ch={title}/>
      {pnr&&<div style={{background:C.orangeLight,borderRadius:50,padding:"4px 14px",
        fontSize:".72rem",color:C.orange,fontWeight:700,letterSpacing:".04em"}}>
        {t.pnr}: {pnr}
      </div>}
    </div>
    <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:"1rem"}}>
      {/* Departure */}
      <div style={{textAlign:"center",minWidth:70}}>
        <div style={{fontSize:"2rem",fontWeight:800,color:C.dark,lineHeight:1,letterSpacing:"-.02em"}}>{from}</div>
        <div style={{fontSize:"1.1rem",fontWeight:700,color:C.charcoal,marginTop:3}}>{fmtT(dep)}</div>
        <div style={{fontSize:".7rem",color:C.muted,marginTop:2}}>{fmtDs(dep,lang)}</div>
      </div>
      {/* Line */}
      <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:5}}>
        <div style={{fontSize:".68rem",color:C.muted,letterSpacing:".03em"}}>
          {dur}{stop&&stop!==false?` · ${t.stop}: ${stop}`:` · ${t.direct}`}
        </div>
        <div style={{width:"100%",display:"flex",alignItems:"center",gap:4}}>
          <div style={{flex:1,height:1.5,background:C.border,borderRadius:1}}/>
          <div style={{width:34,height:34,borderRadius:"50%",background:C.peach,
            border:`1px solid ${C.peachBorder}`,display:"flex",alignItems:"center",
            justifyContent:"center",flexShrink:0}}><Ico name="bb-flight" size={16}/></div>
          <div style={{flex:1,height:1.5,background:C.border,borderRadius:1}}/>
        </div>
        {airline&&<div style={{display:"flex",alignItems:"center",gap:5}}>
          {alImg&&<img src={alImg} alt={airline} style={{height:14,objectFit:"contain"}}
            onError={e=>{e.target.src=HOTEL_FALLBACK_IMG;}}/>}
          <span style={{fontSize:".7rem",color:C.muted}}>{airline}</span>
        </div>}
      </div>
      {/* Arrival */}
      <div style={{textAlign:"center",minWidth:70}}>
        <div style={{fontSize:"2rem",fontWeight:800,color:C.dark,lineHeight:1,letterSpacing:"-.02em"}}>{to}</div>
        <div style={{fontSize:"1.1rem",fontWeight:700,color:C.charcoal,marginTop:3}}>{fmtT(arr)}</div>
        <div style={{fontSize:".7rem",color:C.muted,marginTop:2}}>{fmtDs(arr,lang)}</div>
      </div>
    </div>
    {first&&(b.flightEticket||b.ManageFlightURL)&&
      <div style={{borderTop:`1px solid ${C.border}`,paddingTop:"1rem",display:"flex",gap:8,flexWrap:"wrap"}}>
        {b.flightEticket&&b.flightEticket!=="false"&&
          <a href={b.flightEticket} target="_blank" rel="noopener noreferrer" className="btn-orange"><Ico name="bb-download" size={14} light/> {t.eticket}</a>}
        {b.ManageFlightURL&&b.ManageFlightURL!=="false"&&
          <a href={b.ManageFlightURL} target="_blank" rel="noopener noreferrer" className="btn-outline"><Ico name="bb-external" size={14}/> {t.mflight}</a>}
      </div>}
  </div>;
}

/* ─── VOLI (grafica B): ex pagina one.com Flight_booking_detail.html ─── */
const FL_CODE = {EN:4,IT:2,ES:3,NL:5,FR:6,DE:7};
const FL_UI = {
  EN:{copy:"Copy",copied:"Copied",checkin:"Online check-in",howTo:"How to check in",bagsIncl:"Baggage included"},
  IT:{copy:"Copia",copied:"Copiato",checkin:"Check-in online",howTo:"Come fare il check-in",bagsIncl:"Bagagli inclusi"},
  ES:{copy:"Copiar",copied:"Copiado",checkin:"Check-in online",howTo:"Cómo hacer el check-in",bagsIncl:"Equipaje incluido"},
  FR:{copy:"Copier",copied:"Copié",checkin:"Enregistrement en ligne",howTo:"Comment s’enregistrer",bagsIncl:"Bagages inclus"},
  DE:{copy:"Kopieren",copied:"Kopiert",checkin:"Online Check-in",howTo:"So funktioniert der Check-in",bagsIncl:"Inklusive Gepäck"},
  NL:{copy:"Kopiëren",copied:"Gekopieerd",checkin:"Online inchecken",howTo:"Zo check je in",bagsIncl:"Inbegrepen bagage"},
  RO:{copy:"Copiază",copied:"Copiat",checkin:"Check-in online",howTo:"Cum faci check-in",bagsIncl:"Bagaje incluse"},
};
const FL_LOC = {IT:"it-IT",ES:"es-ES",FR:"fr-FR",DE:"de-DE",NL:"nl-NL",RO:"ro-RO",EN:"en-GB"};
const flD = v => { if(v==null||v==="") return null; const n=(typeof v==="string"&&/^\d+$/.test(v))?Number(v):v; const d=new Date(n); return isNaN(d)?null:d; };
// Orari del volo = ora italiana fissa per tutti (come in Be-Scape), mai il fuso del telefono.
function flRome(v){ const d=flD(v); if(!d) return null; const o={}; for(const p of new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Rome",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:false}).formatToParts(d)) if(p.type!=="literal") o[p.type]=p.value; if(o.hour==="24") o.hour="00"; return {y:+o.year,m:+o.month,d:+o.day,hh:o.hour,mm:o.minute}; }
const flTime = v => { const p=flRome(v); return p?`${p.hh}:${p.mm}`:"–"; };
const flDay = (v,lang) => { const d=flD(v); return d?d.toLocaleDateString(FL_LOC[lang]||"en-GB",{timeZone:"Europe/Rome",weekday:"short",day:"numeric",month:"short",year:"numeric"}):""; };
const flDayDiff = (a,b) => { const x=flRome(a),y=flRome(b); if(!x||!y) return 0; return Math.round((Date.UTC(y.y,y.m-1,y.d)-Date.UTC(x.y,x.m-1,x.d))/86400000); };
const flDur = v => { if(v==null||v==="") return null; const n=Number(v); if(isNaN(n)||n<=0) return null; const m=Math.round(n/60000); if(m<=0||m>1440) return null; return Math.floor(m/60)+"h "+String(m%60).padStart(2,"0")+"m"; };
const flHasStop = v => { if(!v&&v!==0) return false; const n=parseInt(v,10); if(!isNaN(n)) return n>0; return Boolean(v); };
const flAP = s => { if(!s) return null; const p=String(s).trim().split(" "); return {code:p[0]||"",name:p.slice(1).join(" ")}; };
const flLogo = url => { try{ return url?"https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url="+encodeURIComponent(new URL(url).origin)+"&size=64":null; }catch(e){ return null; } };
const FL_CARD = {background:C.white,border:"1px solid "+C.border,borderRadius:16};
const FL_H2 = {margin:"4px 0 0",fontSize:".8rem",fontWeight:600,color:C.mid,textTransform:"uppercase",letterSpacing:".06em"};

function CopyBtn({text,u}){
  const [ok,setOk]=useState(false);
  return <button onClick={()=>{ try{ navigator.clipboard.writeText(text).then(()=>{ setOk(true); setTimeout(()=>setOk(false),1500); }); }catch(e){} }}
    style={{height:36,padding:"0 14px",borderRadius:18,border:"1px solid "+C.border,background:C.white,fontFamily:"inherit",fontSize:".78rem",fontWeight:600,color:ok?C.success:C.navy,cursor:"pointer",flex:"none"}}>
    {ok?u.copied:u.copy}</button>;
}

function PlaneIco({size=18,color=C.brand}){
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 16l20-6-3-3-7 2-5-5-2 1 3 6-4 1-2-2-1 1z"/></svg>;
}

function AirlineLogo({name,url}){
  const [src,setSrc]=useState(flLogo(url));
  const box={width:40,height:40,borderRadius:12,background:"#F3F5F9",flex:"none",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden"};
  if(!src) return <span style={box}><PlaneIco/></span>;
  return <span style={box}><img src={src} alt={name} style={{width:28,height:28,objectFit:"contain"}} onError={()=>{
    let alt=null; try{ alt="https://icons.duckduckgo.com/ip3/"+new URL(url).hostname.replace("www.","")+".ico"; }catch(e){}
    setSrc(s=>s!==alt?alt:null); }}/></span>;
}

// Compagnia + check-in self-service (stessi passaggi e campi della vecchia pagina).
function AirlineCheckin({name,pnr,ft,u}){
  if(!name) return null;
  const url=getManageUrl(name);
  return <div style={{display:"flex",flexDirection:"column",gap:10}}>
    <div style={{display:"flex",alignItems:"center",gap:12}}>
      <AirlineLogo name={name} url={url}/>
      <div style={{flex:1,minWidth:0,fontSize:".85rem",color:C.mid}}>{ft.lblOperatedBy} <strong style={{color:C.dark}}>{name}</strong></div>
    </div>
    {url&&<a href={url} target="_blank" rel="noopener noreferrer" style={{height:44,borderRadius:22,background:C.orange,color:"#fff",fontSize:".88rem",fontWeight:600,display:"flex",alignItems:"center",justifyContent:"center",textDecoration:"none"}}>{u.checkin}</a>}
    <details style={{borderTop:"1px solid #EEF0F4",paddingTop:10}}>
      <summary style={{fontSize:".85rem",fontWeight:600,color:C.navy,cursor:"pointer"}}>{u.howTo}</summary>
      <div style={{display:"flex",flexDirection:"column",gap:10,marginTop:10,fontSize:".82rem",color:C.mid,lineHeight:1.6}}>
        <div>{ft.lblCheckinIntro}</div>
        <div style={{display:"flex",gap:10}}><span style={{width:22,height:22,borderRadius:11,background:C.navy,color:"#fff",fontSize:".72rem",fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flex:"none"}}>1</span>
          <span>{url?<>{ft.lblCheckinStep1_withUrl} <a href={url} target="_blank" rel="noopener noreferrer" style={{color:C.orange,fontWeight:600}}>{name}</a>.</>:`${ft.lblCheckinStep1_noUrl} ${name}.`}</span></div>
        <div style={{display:"flex",gap:10}}><span style={{width:22,height:22,borderRadius:11,background:C.navy,color:"#fff",fontSize:".72rem",fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flex:"none"}}>2</span>
          <span>{ft.lblCheckinStep2}</span></div>
        {pnr&&<div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,padding:"10px 12px",background:C.bg,borderRadius:12}}>
          <div style={{minWidth:0}}><div style={{fontSize:".72rem"}}>{ft.lblAirlineRef}</div><div style={{fontWeight:700,color:C.dark,letterSpacing:".04em"}}>{pnr}</div></div>
          <CopyBtn text={pnr} u={u}/></div>}
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,padding:"10px 12px",background:C.bg,borderRadius:12}}>
          <div style={{minWidth:0}}><div style={{fontSize:".72rem"}}>{ft.lblEmailField}</div><div style={{fontWeight:600,color:C.dark,overflowWrap:"anywhere"}}>info@better-bookings.com</div></div>
          <CopyBtn text="info@better-bookings.com" u={u}/></div>
        <div style={{padding:"10px 12px",background:C.orangeLight,borderRadius:12,color:"#7A3A12"}}>{ft.lblContactAlert}</div>
      </div>
    </details>
  </div>;
}

function FlightLeg({label,depV,arrV,dep,arr,durV,stopV,airlines,status,ft,u,lang}){
  const stop=flHasStop(stopV);
  const stopName=stop&&isNaN(parseInt(stopV,10))?String(stopV):"";
  const dur=flDur(durV);
  const plus=depV&&arrV?flDayDiff(depV,arrV):0;
  const end={fontSize:".72rem",color:C.mid,maxWidth:"100%",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"};
  return <div style={{...FL_CARD,overflow:"hidden"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,padding:"12px 16px",background:"#F8F9FC",borderBottom:"1px solid #EEF0F4"}}>
      <span style={{fontSize:".82rem",fontWeight:600,color:C.navy}}>{label}{depV?" · "+flDay(depV,lang):""}</span>
      {status&&<span style={{fontSize:".72rem",fontWeight:600,background:status.bg,color:status.color,padding:"3px 10px",borderRadius:10,whiteSpace:"nowrap"}}>{status.label}</span>}
    </div>
    <div style={{padding:16,display:"flex",alignItems:"center",gap:12}}>
      <div style={{display:"flex",flexDirection:"column",minWidth:0,flex:"0 1 34%"}}>
        <span style={{fontSize:"1.6rem",fontWeight:700,color:C.dark,lineHeight:1.1}}>{flTime(depV)}</span>
        <span style={{fontSize:".88rem",fontWeight:600,color:C.dark}}>{dep?.code||"–"}</span>
        {dep?.name&&<span style={end} title={dep.name}>{dep.name}</span>}
      </div>
      <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4,minWidth:60}}>
        {dur&&<span style={{fontSize:".72rem",color:C.mid}}>{dur}</span>}
        <div style={{width:"100%",height:2,background:"#D5DBE6",position:"relative"}}>
          {stop&&<div style={{position:"absolute",left:"50%",top:-4,width:10,height:10,marginLeft:-5,borderRadius:5,background:"#fff",border:"2px solid "+C.navy,boxSizing:"border-box"}}/>}
          <div style={{position:"absolute",right:-2,top:-4,width:10,height:10,borderRadius:5,background:C.brand}}/>
        </div>
        <span style={{fontSize:".72rem",color:C.mid,textAlign:"center"}}>{stop?ft.lblStop+(stopName?" · "+stopName:""):ft.lblDirect}</span>
      </div>
      <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",minWidth:0,flex:"0 1 34%",textAlign:"right"}}>
        <span style={{fontSize:"1.6rem",fontWeight:700,color:C.dark,lineHeight:1.1}}>{flTime(arrV)}{plus>0&&<sup style={{fontSize:".7rem",color:C.orange,marginLeft:2}}>+{plus}</sup>}</span>
        <span style={{fontSize:".88rem",fontWeight:600,color:C.dark}}>{arr?.code||"–"}</span>
        {arr?.name&&<span style={end} title={arr.name}>{arr.name}</span>}
      </div>
    </div>
    {airlines.some(a=>a.name)&&<div style={{padding:"0 16px 16px",display:"flex",flexDirection:"column",gap:16}}>
      {airlines.filter(a=>a.name).map((a,i)=><AirlineCheckin key={i} name={a.name} pnr={a.pnr} ft={ft} u={u}/>)}
    </div>}
  </div>;
}

function BagRows({b,ft}){
  const BL=ft.bagLabels;
  const norm=(v,def)=>{ if(v===true||String(v).toLowerCase()==="true") return def; if(!v||String(v).toLowerCase()==="false") return null; return String(v); };
  const rows=[
    {v:b.PersBag,q:b.PersBegQty,def:BL.personal,no:BL.noPersonal,size:"40 × 30 × 20 cm · Max 8 kg",d:"M7 7h10v13H7zM10 7V4h4v3"},
    {v:b.CabBag,q:b.CabBagQty,def:BL.cabin,no:BL.noCabin,size:"55 × 40 × 20 cm · Max 10 kg",d:"M6 7h12v13H6zM9 7V4h6v3M9 20v1M15 20v1"},
    {v:b.ChkBag,q:b.ChkBagQty,def:BL.checked,no:BL.noChecked,size:"158 cm (L+H+D) · Max 20 kg",d:"M5 6h14v14H5zM9 6V3h6v3M8 20v1.5M16 20v1.5M9 10v6M15 10v6"},
  ];
  return <div style={{display:"flex",flexDirection:"column",gap:12}}>{rows.map((r,i)=>{
    const lbl=norm(r.v,r.def); const inc=lbl!==null;
    const q=(r.q!==null&&r.q!==undefined&&r.q!=="")?r.q:"";
    return <div key={i} style={{display:"flex",gap:12,alignItems:"center"}}>
      <span style={{width:36,height:36,borderRadius:10,background:inc?"#EEF1F7":"#F5F6F9",flex:"none",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={inc?C.navy:"#A9B0BE"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={r.d}/></svg></span>
      <div style={{display:"flex",flexDirection:"column",minWidth:0}}>
        <span style={{fontSize:".88rem",fontWeight:inc?600:400,color:inc?C.dark:C.muted}}>{inc?(q!==""?`${q} x ${lbl}`:lbl):r.no}</span>
        {inc&&<span style={{fontSize:".72rem",color:C.mid}}>{r.size}</span>}
      </div>
    </div>;
  })}</div>;
}

function FlightsB({b,lang,fs,onAddBaggage}){
  const ft=FL_LANG[FL_CODE[lang]||4]||FL_LANG[4];
  const u=FL_UI[lang]||FL_UI.EN;
  const ab=ADD_BAGGAGE_T[FL_CODE[lang]||4]||ADD_BAGGAGE_T[4];
  const strip=s=>String(s||"").replace(/^✈\s*/,"");
  const isRound=!!b.Roundtrip, isOne=!!b.Oneway, isMulti=!!b.Multicity;
  const dep1=flAP(b.DepartureAirport), arr1=flAP(b.ArrivalAirport);
  let dep2=isRound?arr1:flAP(b.DepartureAirport2), arr2=isRound?dep1:flAP(b.ArrivalAirport2);
  if(!(dep2&&dep2.code)&&isRound) dep2=arr1; if(!(arr2&&arr2.code)&&isRound) arr2=dep1;
  const confirmed = fs===""||fs==="2";
  const ST={"1":{color:"#9A5B00",bg:"#FFF4DE"},"2":{color:C.success,bg:"#E8F6EE"},"3":{color:C.danger,bg:"#FDECEC"}};
  const status = fs&&ST[fs]?{...ST[fs],label:ft.statusLabels[fs]}:null;
  const hasT2=(dep2&&dep2.code)||b.DepartureTime2||b.Airline3;
  const showT2=confirmed&&!isOne&&(isRound||hasT2);
  const stop1=flHasStop(b.StopOver), stop2=flHasStop(b.StopOver2);
  const bagDefined=b.PersBag!==undefined||b.CabBag!==undefined||b.ChkBag!==undefined;
  const pax=b.TravellerDetails?parsePassengers(String(b.TravellerDetails)):[];
  const pnrs=[...new Set([b.PNR,b.PNR2,b.PNR3,b.PNR4].filter(Boolean).map(String))];
  const li={display:"flex",gap:8,alignItems:"flex-start",fontSize:".82rem",color:C.mid,lineHeight:1.6};
  const dot=<span style={{width:6,height:6,borderRadius:3,background:C.brand,flex:"none",marginTop:8}}/>;
  const acc=(title,body)=><details style={{...FL_CARD,padding:"14px 16px"}}>
    <summary style={{fontSize:".9rem",fontWeight:600,color:C.navy,cursor:"pointer"}}>{title}</summary>
    <div style={{marginTop:10,display:"flex",flexDirection:"column",gap:8}}>{body}</div></details>;

  return <>
    <div className="bb-pay-col">
      {(pnrs.length>0||b.FlightCustomerID)&&<div style={{...FL_CARD,padding:"14px 16px",display:"flex",flexDirection:"column",gap:10}}>
        {pnrs.map(p=><div key={p} style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12}}>
          <div style={{display:"flex",flexDirection:"column",minWidth:0}}>
            <span style={{fontSize:".75rem",color:C.mid}}>{ft.lblAirlineRef} (PNR)</span>
            <span style={{fontSize:"1.1rem",fontWeight:700,color:C.dark,letterSpacing:".04em"}}>{p}</span>
          </div><CopyBtn text={p} u={u}/></div>)}
        {b.FlightCustomerID&&<div style={{fontSize:".75rem",color:C.mid}}>{String(ft.lblOrderNum).replace(/:\s*$/,"")}: <strong style={{color:C.dark}}>{b.FlightCustomerID}</strong></div>}
      </div>}

      {!confirmed&&<div style={{...FL_CARD,padding:"16px",display:"flex",gap:12,alignItems:"flex-start",background:"#FFF8E6",border:"1px solid #F5D76E"}}>
        <Ico name="bb-pending" size={22} style={{flexShrink:0,"--bb-ico-line":"#B8860B","--bb-ico-fill":"#FBE3B0"}}/>
        <div><div style={{fontWeight:700,color:"#7A5800",marginBottom:4,fontSize:".9rem"}}>{ft.pendingTitle}</div>
          <p style={{fontSize:".84rem",color:"#7A5800",lineHeight:1.65,margin:0}}>{ft.pendingBody}</p></div>
      </div>}

      {confirmed&&<FlightLeg label={strip(ft.lblOutbound)} depV={b.DepartureTime} arrV={b.ArrivalTime} dep={dep1} arr={arr1}
        durV={b.duration1??b.Duration1??b.Duration} stopV={b.StopOver} status={status} ft={ft} u={u} lang={lang}
        airlines={[{name:b.Airline1,pnr:b.PNR},...(stop1&&b.Airline2?[{name:b.Airline2,pnr:b.PNR2}]:[])]}/>}
      {showT2&&<FlightLeg label={strip(isMulti?ft.lbl2ndLeg:ft.lblReturn)} depV={b.DepartureTime2} arrV={b.ArrivalTime2} dep={dep2} arr={arr2}
        durV={b.duration2??b.Duration2} stopV={b.StopOver2} status={status} ft={ft} u={u} lang={lang}
        airlines={[{name:b.Airline3,pnr:b.PNR3||b.PNR},...(stop2&&b.Airline4?[{name:b.Airline4,pnr:b.PNR4||b.PNR2||b.PNR}]:[])]}/>}

      {confirmed&&bagDefined&&<><h2 style={FL_H2}>{u.bagsIncl}</h2>
        <div style={{...FL_CARD,padding:"16px",display:"flex",flexDirection:"column",gap:12}}>
          <span style={{fontSize:".78rem",color:C.mid}}>{ft.lblBaggageSub}</span>
          <BagRows b={b} ft={ft}/>
          <p style={{margin:0,fontSize:".72rem",color:C.muted,lineHeight:1.5}}>{ft.lblBaggageNote}</p>
        </div></>}

      {confirmed&&onAddBaggage&&<div style={{background:C.orangeLight,borderRadius:16,padding:"14px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:12}}>
        <div style={{display:"flex",flexDirection:"column",minWidth:0}}>
          <span style={{fontSize:".88rem",fontWeight:600,color:C.dark}}>{ab.t}</span>
          <span style={{fontSize:".75rem",color:C.mid,lineHeight:1.5}}>{ab.d}</span></div>
        <button onClick={onAddBaggage} style={{flex:"none",height:40,padding:"0 14px",borderRadius:20,background:C.white,border:"1px solid "+C.peachBorder,color:C.orange,fontFamily:"inherit",fontSize:".82rem",fontWeight:600,cursor:"pointer"}}>{ab.b}</button>
      </div>}
    </div>

    <div className="bb-pay-col">
      {pax.length>0&&<><h2 style={FL_H2}>{ft.lblPassengers}</h2>
        <div style={{...FL_CARD,padding:"4px 16px"}}>{pax.map((p,i)=>
          <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderBottom:i<pax.length-1?"1px solid #EEF0F4":"none"}}>
            <span style={{width:34,height:34,borderRadius:17,background:"#EEF1F7",color:C.navy,fontSize:".75rem",fontWeight:700,flex:"none",display:"flex",alignItems:"center",justifyContent:"center"}}>
              {p.name.split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join("").toUpperCase()}</span>
            <div style={{display:"flex",flexDirection:"column",minWidth:0}}>
              <span style={{fontSize:".88rem",fontWeight:600,color:C.dark}}>{p.name}</span>
              {p.dob&&<span style={{fontSize:".72rem",color:C.mid}}>{p.dob}</span>}
            </div>
          </div>)}</div></>}

      {(b.guestEmail||b.guestTelephone)&&<><h2 style={FL_H2}>{ft.lblContact}</h2>
        <div style={{...FL_CARD,padding:"12px 16px",display:"flex",flexDirection:"column",gap:6,fontSize:".85rem"}}>
          {b.guestEmail&&<div style={{display:"flex",justifyContent:"space-between",gap:12}}><span style={{color:C.mid}}>{ft.lblEmail}</span><span style={{color:C.dark,fontWeight:500,overflowWrap:"anywhere",textAlign:"right"}}>{b.guestEmail}</span></div>}
          {b.guestTelephone&&<div style={{display:"flex",justifyContent:"space-between",gap:12}}><span style={{color:C.mid}}>{ft.lblPhone}</span><span style={{color:C.dark,fontWeight:500}}>{b.guestTelephone}</span></div>}
        </div></>}

      {acc(ft.lblBeforeTravel,<>
        {ft.beforeTravelItems.map((x,i)=><div key={i} style={li}>{dot}<span>{x}</span></div>)}
        <div style={{...li,fontSize:".78rem",color:C.muted,borderTop:"1px solid #EEF0F4",paddingTop:8}}>{ft.bbDisclaimer}</div>
      </>)}
      {acc(ft.lblDocs,<>
        {ft.lblDocsSubtitle&&<div style={{fontSize:".8rem",fontWeight:600,color:C.dark}}>{ft.lblDocsSubtitle}</div>}
        {ft.docsItems.map((x,i)=><div key={i} style={li}>{dot}<span dangerouslySetInnerHTML={{__html:x}}/></div>)}
      </>)}
    </div>
  </>;
}

function Flights({b,lang,onAddBaggage}){
  const t = T[lang]||T.EN;
  // FlightStatus/trainstatus arrivano da Ninox come id ("1"/"2"/"3") OPPURE
  // come caption del campo choice ("TO RELEASE"/"CONFIRMED"/"CANCELLED").
  // Normalizziamo a id: 1=da confermare, 2=confermato, 3=cancellato.
  const normStatus = s => ({"1":"1","2":"2","3":"3","TO RELEASE":"1","CONFIRMED":"2","CANCELLED":"3"})[String(s||"").trim().toUpperCase()]||"";
  const fs = normStatus(b.FlightStatus);
  // Nascondi del tutto se volo cancellato (status 3)
  if(fs==="3") return null;
  const LANG_CODE = {EN:4,IT:2,ES:3,NL:5,FR:6,DE:7};
  const langCode = LANG_CODE[lang]||4;
  const slug = getSlug()||b.slug||b.Slug||b.bookingSlug||"";
  // status 1 = pending (banner only), status 2 = confirmed (iframe)
  // Train: hide when trainstatus=3 (cancelled)
  // Cover all case variants: trainstatus (lowercase), trainStatus, TrainStatus
  const trainStatus = normStatus(b.trainstatus||b.trainStatus||b.TrainStatus);
  const hasTrain = !!b.train && trainStatus!=="3";  // trainStatus already covers all case variants

  // Helper: format timestamp to time HH:MM
  const fmtTrainTime = ts => {
    if(!ts) return "";
    const d = new Date(Number(ts));
    return String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0");
  };
  // Helper: format timestamp to date
  const fmtTrainDate = ts => {
    if(!ts) return "";
    const d = new Date(Number(ts));
    return fmtD(Number(ts), lang);
  };

  const TrainSection = () => {
    if(trainStatus==="3") return null;
    if(trainStatus==="1") return (
      <div className="card" style={{padding:"1.5rem",marginBottom:"1.25rem"}}>
        <SectionLabel icon={<Ico name="bb-train" size={16}/>} ch={t.trainbk}/>
        <div style={{display:"flex",alignItems:"flex-start",gap:12,padding:"14px 16px",
          borderRadius:10,background:"#FFF8E6",border:"1px solid #F5D76E"}}>
          <Ico name="bb-pending" size={20} style={{flexShrink:0,"--bb-ico-line":"#B8860B","--bb-ico-fill":"#FBE3B0"}}/>
          <div>
            <div style={{fontWeight:700,color:"#7A5800",marginBottom:4,fontSize:".9rem"}}>{t.trainbk}</div>
            <p style={{fontSize:".84rem",color:"#7A5800",lineHeight:1.65,margin:0}}>{t.trainPending}</p>
          </div>
        </div>
      </div>
    );

    if(trainStatus==="2") return (
      <div className="card" style={{padding:"1.5rem",marginBottom:"1.25rem"}}>
        <SectionLabel icon={<Ico name="bb-train" size={16}/>} ch={t.trainbk}/>

        {/* Operator + booking ref */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",
          flexWrap:"wrap",gap:8,marginBottom:16,paddingBottom:14,borderBottom:`1px solid ${C.border}`}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:38,height:38,borderRadius:9,background:"#f0fdf4",
              display:"flex",alignItems:"center",justifyContent:"center"}}><Ico name="bb-train" size={20} style={{"--bb-ico-line":"#16a34a","--bb-ico-fill":"#DCFCE7"}}/></div>
            <div>
              <div style={{fontSize:".7rem",color:C.muted,fontWeight:600,
                letterSpacing:".1em",textTransform:"uppercase"}}>{t.trainLine}</div>
              <div style={{fontWeight:700,color:C.dark,fontSize:".95rem"}}>
                {b.trainlines||"–"}
              </div>
            </div>
          </div>
          {b.trainbookingnumber&&
            <div style={{background:C.orangeLight,borderRadius:50,
              padding:"4px 14px",fontSize:".75rem",color:C.orange,fontWeight:700,
              letterSpacing:".04em"}}>
              {t.trainref}: {b.trainbookingnumber}
            </div>}
        </div>

        {/* Outbound journey */}
        {b.traindeparture&&<>
          <div style={{fontSize:".7rem",fontWeight:700,letterSpacing:".12em",
            textTransform:"uppercase",color:C.muted,marginBottom:10}}>
            {t.trainDep} → {t.trainArr}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr auto 1fr",
            gap:12,alignItems:"center",marginBottom:16,
            padding:"14px",background:C.bg,borderRadius:12,border:`1px solid ${C.border}`}}>
            <div style={{textAlign:"left"}}>
              <div style={{fontSize:"1.5rem",fontWeight:700,
                color:C.dark,lineHeight:1}}>{fmtTrainTime(b.traindeparture)}</div>
              <div style={{fontSize:".75rem",color:C.muted,marginTop:4}}>{fmtTrainDate(b.traindeparture)}</div>
              <div style={{fontSize:".82rem",fontWeight:600,color:C.charcoal,marginTop:3}}>
                {b.traindeparturestation||"–"}
              </div>
            </div>
            <div style={{textAlign:"center",color:C.muted}}>
              <div style={{fontSize:"1.2rem"}}>→</div>
              <div style={{fontSize:".68rem",letterSpacing:".05em",marginTop:2}}>{b.trainlines||""}</div>
            </div>
            <div style={{textAlign:"right"}}>
              <div style={{fontSize:"1.5rem",fontWeight:700,
                color:C.dark,lineHeight:1}}>{fmtTrainTime(b.trainarrival)}</div>
              <div style={{fontSize:".75rem",color:C.muted,marginTop:4}}>{fmtTrainDate(b.trainarrival)}</div>
              <div style={{fontSize:".82rem",fontWeight:600,color:C.charcoal,marginTop:3}}>
                {b.trainarrivalstation||"–"}
              </div>
            </div>
          </div>
        </>}

        {/* Return journey */}
        {b.traindeparture2&&<>
          <div style={{fontSize:".7rem",fontWeight:700,letterSpacing:".12em",
            textTransform:"uppercase",color:C.muted,marginBottom:10}}>
            {t.trainReturn}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr auto 1fr",
            gap:12,alignItems:"center",marginBottom:16,
            padding:"14px",background:C.bg,borderRadius:12,border:`1px solid ${C.border}`}}>
            <div style={{textAlign:"left"}}>
              <div style={{fontSize:"1.5rem",fontWeight:700,
                color:C.dark,lineHeight:1}}>{fmtTrainTime(b.traindeparture2)}</div>
              <div style={{fontSize:".75rem",color:C.muted,marginTop:4}}>{fmtTrainDate(b.traindeparture2)}</div>
              <div style={{fontSize:".82rem",fontWeight:600,color:C.charcoal,marginTop:3}}>
                {b.trainarrivalstation||"–"}
              </div>
            </div>
            <div style={{textAlign:"center",color:C.muted}}>
              <div style={{fontSize:"1.2rem"}}>→</div>
              <div style={{fontSize:".68rem",letterSpacing:".05em",marginTop:2}}>{b.trainlines||""}</div>
            </div>
            <div style={{textAlign:"right"}}>
              <div style={{fontSize:"1.5rem",fontWeight:700,
                color:C.dark,lineHeight:1}}>{fmtTrainTime(b.trainarrival2)}</div>
              <div style={{fontSize:".75rem",color:C.muted,marginTop:4}}>{fmtTrainDate(b.trainarrival2)}</div>
              <div style={{fontSize:".82rem",fontWeight:600,color:C.charcoal,marginTop:3}}>
                {b.traindeparturestation||"–"}
              </div>
            </div>
          </div>
        </>}

        {/* Manage link */}
        {b.trainticketlink&&b.trainticketlink!=="false"&&
          <a href={b.trainticketlink} target="_blank" rel="noopener noreferrer" className="btn-orange"
            style={{display:"inline-flex",alignItems:"center",gap:7}}>
            <Ico name="bb-train" size={15} light/> {t.trainManage}
          </a>}
      </div>
    );

    // trainStatus empty/other — show basic info if available
    return b.trainbookingnumber||b.trainticketlink ? (
      <div className="card" style={{padding:"1.5rem",marginBottom:"1.25rem"}}>
        <SectionLabel icon={<Ico name="bb-train" size={16}/>} ch={t.trainbk}/>
        {b.trainbookingnumber&&<IRow label={t.trainref} val={b.trainbookingnumber}/>}
        {b.trainticketlink&&b.trainticketlink!=="false"&&
          <div style={{marginTop:12}}>
            <a href={b.trainticketlink} target="_blank" rel="noopener noreferrer" className="btn-orange">
              <Ico name="bb-train" size={15} light/> {t.trainManage}
            </a>
          </div>}
      </div>
    ) : null;
  };

  // No flight or train → empty state
  if(!b.flight && !b.Airline1 && !hasTrain){
    return <Wrap ch={
      <div style={{textAlign:"center",padding:"3rem 1rem",color:C.mid}}>
        <div style={{marginBottom:12}}><Ico name="bb-flight" size={40} style={{opacity:.5}}/></div>
        <p style={{fontSize:".9rem"}}>{t.flights}</p>
      </div>
    }/>;
  }

  return <Wrap ch={<>
    {hasTrain&&<div style={{maxWidth:960,margin:"0 auto",textAlign:"left"}}><TrainSection/></div>}
    {(b.flight||b.Airline1)&&<div className="bb-pay"><FlightsB b={b} lang={lang} fs={fs} onAddBaggage={onAddBaggage}/></div>}
  </>}/>;
}

function AdminFeeNote({b,t,inv2}){
  // Show only when Administrationfee=true AND Paymentcompleted=false/not true
  const hasFee = String(b.Administrationfee||b.administrationfee||"").toLowerCase()==="true";
  const isPaid = String(b.Paymentcompleted).toLowerCase()==="true";
  if(!hasFee||isPaid) return null;
  const amount = b.secondpaymentwithadmfee ? fmtM(b.secondpaymentwithadmfee) : "";
  const ref = b.bookingReference||"";
  const msg = (t.admFeeMsg||"")
    .replace("{amount}", amount)
    .replace("{ref}", ref);
  const lines = msg.split("\n");
  return <div style={{marginTop:12,padding:"14px 16px",borderRadius:12,
    background:"#FFF3CD",border:"1px solid #F0C040",textAlign:"left"}}>
    <div style={{fontWeight:700,fontSize:".88rem",color:"#7A4A00",marginBottom:10,
      display:"flex",alignItems:"center",gap:6}}>
      <Ico name="bb-error" size={15} style={{"--bb-ico-line":"#B8860B","--bb-ico-fill":"#FBE3B0"}}/> {t.due||"Payment required"}
    </div>
    {/* Pay Now button */}
    {inv2&&<div style={{marginBottom:12}}>
      <a href={inv2} target="_blank" rel="noopener noreferrer"
        className="btn-orange" style={{display:"inline-flex",alignItems:"center",
          gap:6,padding:"10px 20px",fontSize:".88rem",fontWeight:700}}>
        <Ico name="bb-card" size={15} light/> {t.payNow||"Pay Now"}
      </a>
    </div>}
    {lines.map((line,i)=>{
      if(!line.trim()) return <div key={i} style={{height:5}}/>;
      // Bold lines that look like bank fields (short line with colon)
      const isBankLine = line.indexOf(":") > 0 && line.trim().length < 65;
      return <p key={i} style={{fontSize:".81rem",color:"#5A3500",lineHeight:1.65,
        margin:"1px 0",fontWeight:isBankLine?600:400}}>
        {line}
      </p>;
    })}
  </div>;
}

function SalestypeNote({b,t}){
  if(!b||!t) return null;
  // Hide when booking is cancelled
  if(STATUS_CODE[String(b.bookingstatus)]==="canc") return null;
  // Hide this note when admin fee is active and unpaid (AdminFeeNote takes priority)
  const hasFee = String(b.Administrationfee||b.administrationfee||"").toLowerCase()==="true";
  const isPaid = String(b.Paymentcompleted).toLowerCase()==="true";
  if(hasFee && !isPaid) return null;
  const st = String(b.salestype||b.SalesType||"");
  const msg = (st==="1"||st==="4") ? t.salesAuto
            : (st==="3"||st==="5") ? t.salesManual
            : null;
  if(!msg) return null;
  return <div style={{marginTop:10,padding:"12px 14px",borderRadius:10,
    background:"#F0F7FF",border:"1px solid #C7DEFA",
    fontSize:".82rem",color:"#1E4A8A",lineHeight:1.65}}>{msg}</div>;
}

function InvoiceList({b,t}){
  // Mostra ogni fattura effettivamente emessa: se il link (Xero) esiste, la
  // fattura è disponibile e dev'essere apribile dal cliente — anche quella del
  // saldo nei pagamenti rateali, indipendentemente da Payment completed. Prima
  // si nascondeva tutto tranne l'acconto finché il saldo non era pagato, il che
  // impediva al cliente di aprire/pagare la fattura del saldo. L'empty-state
  // sotto copre il caso "nessuna fattura ancora emessa".
  // Niente etichetta rata né importo: la fattura è spesso unica e totale (link
  // in INV-Link) e mostrarla come "1° Rata" con l'importo dell'acconto era
  // fuorviante. Rate e importi restano nel riepilogo pagamenti. Link duplicati
  // tra i campi vengono mostrati una volta sola.
  const links = [...new Set([b.invoice1,b.invoice2,b.invoice3].filter(Boolean))];
  const visible = links.map((inv,i)=>({inv,label:links.length>1?`${t.invOne} ${i+1}`:t.invOne}));
  if(!visible.length) return <div style={{padding:"12px 14px",borderRadius:8,
    background:C.bg,border:"1px dashed "+C.border,
    fontSize:".8rem",color:C.muted,textAlign:"left",lineHeight:1.5,
    display:"flex",alignItems:"flex-start",gap:6}}>
    <Ico name="bb-info" size={14} style={{marginTop:1,flexShrink:0}}/> <span>{t.invAfterCheckout}</span>
  </div>;
  return <>{visible.map((p,i)=>(
    <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",
      padding:"14px",background:C.bg,borderRadius:10,border:"1px solid "+C.border}}>
      <div style={{fontSize:".85rem",fontWeight:500,color:C.dark}}>{p.label}</div>
      <a href={p.inv} target="_blank" rel="noopener noreferrer" className="btn-orange"><Ico name="bb-download" size={14} light/> PDF</a>
    </div>
  ))}</>;
}

// Testi della scheda Pagamenti (nuova grafica B).
const PAY_UI = {
  EN:{rates:"Instalments",invoices:"Invoices",tripTotal:"Trip total",paidAmt:"Paid",toPay:"To pay",allPaid:"All paid",paidLbl:"Paid",dueOn:"Due on",inDays:"in {n} days",tomorrow:"tomorrow",today:"today",overdue:"overdue",otherWay:"Want to pay another way?",questions:"Questions about a payment?",writeUs:"Write to us"},
  IT:{rates:"Rate",invoices:"Fatture",tripTotal:"Totale viaggio",paidAmt:"Pagato",toPay:"Da pagare",allPaid:"Tutto pagato",paidLbl:"Pagata",dueOn:"Scade il",inDays:"tra {n} giorni",tomorrow:"domani",today:"oggi",overdue:"scaduta",otherWay:"Vuoi pagare in altro modo?",questions:"Domande su un pagamento?",writeUs:"Scrivici"},
  ES:{rates:"Plazos",invoices:"Facturas",tripTotal:"Total del viaje",paidAmt:"Pagado",toPay:"Pendiente",allPaid:"Todo pagado",paidLbl:"Pagado",dueOn:"Vence el",inDays:"en {n} días",tomorrow:"mañana",today:"hoy",overdue:"vencido",otherWay:"¿Quieres pagar de otra forma?",questions:"¿Dudas sobre un pago?",writeUs:"Escríbenos"},
  FR:{rates:"Échéances",invoices:"Factures",tripTotal:"Total du voyage",paidAmt:"Payé",toPay:"À payer",allPaid:"Tout est payé",paidLbl:"Payé",dueOn:"Échéance le",inDays:"dans {n} jours",tomorrow:"demain",today:"aujourd’hui",overdue:"en retard",otherWay:"Vous voulez payer autrement ?",questions:"Une question sur un paiement ?",writeUs:"Écrivez-nous"},
  DE:{rates:"Raten",invoices:"Rechnungen",tripTotal:"Reisepreis gesamt",paidAmt:"Bezahlt",toPay:"Offen",allPaid:"Alles bezahlt",paidLbl:"Bezahlt",dueOn:"Fällig am",inDays:"in {n} Tagen",tomorrow:"morgen",today:"heute",overdue:"überfällig",otherWay:"Lieber anders bezahlen?",questions:"Fragen zu einer Zahlung?",writeUs:"Schreiben Sie uns"},
  NL:{rates:"Termijnen",invoices:"Facturen",tripTotal:"Totaal reis",paidAmt:"Betaald",toPay:"Te betalen",allPaid:"Alles betaald",paidLbl:"Betaald",dueOn:"Vervalt op",inDays:"over {n} dagen",tomorrow:"morgen",today:"vandaag",overdue:"verlopen",otherWay:"Liever op een andere manier betalen?",questions:"Vragen over een betaling?",writeUs:"Schrijf ons"},
  RO:{rates:"Rate",invoices:"Facturi",tripTotal:"Total călătorie",paidAmt:"Plătit",toPay:"De plătit",allPaid:"Totul plătit",paidLbl:"Plătită",dueOn:"Scadentă pe",inDays:"în {n} zile",tomorrow:"mâine",today:"azi",overdue:"depășită",otherWay:"Vrei să plătești altfel?",questions:"Întrebări despre o plată?",writeUs:"Scrie-ne"},
};

const PAY_H2 = {margin:"4px 0 0",fontSize:".8rem",fontWeight:600,color:C.mid,textTransform:"uppercase",letterSpacing:".06em"};
const PAY_CARD = {background:C.white,border:"1px solid "+C.border,borderRadius:16,padding:"14px 16px"};

function dueInfo(date,u){
  const d=msToDate(date); if(!d||isNaN(d)) return null;
  const a=new Date(); a.setHours(0,0,0,0); const x=new Date(d); x.setHours(0,0,0,0);
  const n=Math.round((x-a)/86400000);
  if(n<0) return {late:true,txt:u.overdue};
  return {late:false,txt:n===0?u.today:n===1?u.tomorrow:u.inDays.replace("{n}",n)};
}

// Nota sul tipo di vendita: frase principale visibile, il resto (supplemento 5%)
// dentro "Vuoi pagare in altro modo?". Stesse regole di SalestypeNote.
function SalesNoteB({b,t,u}){
  if(STATUS_CODE[String(b.bookingstatus)]==="canc") return null;
  const st=String(b.salestype||b.SalesType||"");
  if(st==="1"||st==="4"){
    const m=t.salesAuto||""; const i=m.indexOf(". ");
    const head=i>0?m.slice(0,i+1):m, rest=i>0?m.slice(i+2):"";
    return <>
      <p style={{margin:0,fontSize:".82rem",color:C.mid,lineHeight:1.6}}>{head}</p>
      {rest&&<details style={{borderTop:"1px solid #EEF0F4",paddingTop:10}}>
        <summary style={{fontSize:".82rem",fontWeight:600,color:C.navy,cursor:"pointer"}}>{u.otherWay}</summary>
        <p style={{margin:"8px 0 0",fontSize:".82rem",color:C.mid,lineHeight:1.6}}>{rest}</p>
      </details>}
    </>;
  }
  if(st==="3"||st==="5") return <p style={{margin:0,fontSize:".82rem",color:C.mid,lineHeight:1.6}}>{t.salesManual}</p>;
  return null;
}

// Piano pagamenti condiviso da Pagamenti e dal riquadro "Da fare" (stesse regole).
function payPlan(b,t){
  const hasFee = String(b.Administrationfee||b.administrationfee||"").toLowerCase()==="true";
  const allPaid = String(b.Paymentcompleted).toLowerCase()==="true";
  const amount2 = (hasFee&&!allPaid&&b.secondpaymentwithadmfee) ? b.secondpaymentwithadmfee : b.amount2Payment;
  // Una rata "esiste" se ha importo, data O fattura emessa (stessa logica di InvoiceList).
  // `raw` conserva l'importo grezzo (senza admin fee) per il calcolo del residuo.
  const ps=[
    {n:1,label:t.p1,amount:b.amount1Payment,raw:b.amount1Payment,date:b.date1Payment,inv:b.invoice1},
    {n:2,label:t.p2,amount:amount2,raw:b.amount2Payment,date:b.date2Payment,inv:b.invoice2},
    {n:3,label:t.p3,amount:b.amount3Payment,raw:b.amount3Payment,date:b.date3Payment,inv:b.invoice3},
  ].filter(p=>p.amount||p.date||p.inv);
  // Se a una sola rata esistente manca l'importo, ricavalo dal residuo.
  const missing=ps.filter(p=>!p.amount);
  if(missing.length===1){
    const known=ps.reduce((s,p)=>s+(Number(p.raw)||0),0);
    const residual=(Number(b.sellingPrice)||0)-known;
    if(residual>0){ missing[0].amount=residual; missing[0].raw=residual; }
  }
  // 1ª rata sempre pagata; le altre solo con Paymentcompleted=true (regola invariata).
  ps.forEach((p,i)=>{ p.paid = i===0 ? true : allPaid; });
  const total=Number(b.sellingPrice)||0;
  const paidSum=allPaid?total:ps.filter(p=>p.paid).reduce((s,p)=>s+(Number(p.raw)||0),0);
  const left=Math.max(0,total-paidSum);
  const pct=total>0?Math.min(100,Math.round(paidSum/total*100)):0;
  const current=ps.find(p=>!p.paid);
  const canc=STATUS_CODE[String(b.bookingstatus)]==="canc";
  const showFee=hasFee&&!allPaid;
  const st=String(b.salestype||b.SalesType||"");
  return {hasFee,allPaid,ps,total,paidSum,left,pct,current,canc,showFee,st,hidden:st==="2"};
}

/* ─── DA FARE (riquadro in cima al Viaggio) ─── */
const TODO_UI = {
  EN:{title:"To do",balance:"Balance",autoOn:"Automatic charge on {d} to the card used for the deposit",payBy:"To pay by {d}",failed:"The automatic charge did not go through: please pay now",paidOf:"Paid {a} of {b}",seePay:"See payments",payNow:"Pay now",checkin:"Online check-in",checkinTxt:"Your flight leaves on {d}. Online check-in on the airline's website usually opens 24 to 48 hours before.",seeFlight:"Flight details"},
  IT:{title:"Da fare",balance:"Saldo",autoOn:"Addebito automatico il {d} sulla carta dell’acconto",payBy:"Da pagare entro il {d}",failed:"L’addebito automatico non è andato a buon fine: paga ora",paidOf:"Pagato {a} su {b}",seePay:"Vedi pagamenti",payNow:"Paga ora",checkin:"Check-in online",checkinTxt:"Il tuo volo parte il {d}. Il check-in online sul sito della compagnia apre di solito da 24 a 48 ore prima.",seeFlight:"Dettagli volo"},
  ES:{title:"Pendiente",balance:"Saldo",autoOn:"Cargo automático el {d} en la tarjeta del depósito",payBy:"A pagar antes del {d}",failed:"El cargo automático no se ha podido realizar: paga ahora",paidOf:"Pagado {a} de {b}",seePay:"Ver pagos",payNow:"Pagar ahora",checkin:"Check-in online",checkinTxt:"Tu vuelo sale el {d}. El check-in online en la web de la aerolínea suele abrir entre 24 y 48 horas antes.",seeFlight:"Detalles del vuelo"},
  FR:{title:"À faire",balance:"Solde",autoOn:"Prélèvement automatique le {d} sur la carte de l’acompte",payBy:"À payer avant le {d}",failed:"Le prélèvement automatique n’a pas abouti : payez maintenant",paidOf:"Payé {a} sur {b}",seePay:"Voir les paiements",payNow:"Payer maintenant",checkin:"Enregistrement en ligne",checkinTxt:"Votre vol part le {d}. L’enregistrement en ligne sur le site de la compagnie ouvre en général 24 à 48 heures avant.",seeFlight:"Détails du vol"},
  DE:{title:"Zu erledigen",balance:"Restzahlung",autoOn:"Automatische Abbuchung am {d} von der Karte der Anzahlung",payBy:"Zu zahlen bis {d}",failed:"Die automatische Abbuchung hat nicht geklappt: bitte jetzt bezahlen",paidOf:"Bezahlt {a} von {b}",seePay:"Zahlungen ansehen",payNow:"Jetzt bezahlen",checkin:"Online Check-in",checkinTxt:"Ihr Flug geht am {d}. Der Online Check-in auf der Website der Airline öffnet meist 24 bis 48 Stunden vorher.",seeFlight:"Flugdetails"},
  NL:{title:"Te doen",balance:"Restbetaling",autoOn:"Automatische afschrijving op {d} van de kaart van de aanbetaling",payBy:"Te betalen vóór {d}",failed:"De automatische afschrijving is niet gelukt: betaal nu",paidOf:"Betaald {a} van {b}",seePay:"Betalingen bekijken",payNow:"Nu betalen",checkin:"Online inchecken",checkinTxt:"Je vlucht vertrekt op {d}. Online inchecken op de site van de maatschappij opent meestal 24 tot 48 uur vooraf.",seeFlight:"Vluchtdetails"},
  RO:{title:"De făcut",balance:"Sold",autoOn:"Debitare automată pe {d} de pe cardul avansului",payBy:"De plătit până pe {d}",failed:"Debitarea automată nu a reușit: plătește acum",paidOf:"Plătit {a} din {b}",seePay:"Vezi plățile",payNow:"Plătește acum",checkin:"Check-in online",checkinTxt:"Zborul tău pleacă pe {d}. Check-in-ul online pe site-ul companiei se deschide de obicei cu 24-48 de ore înainte.",seeFlight:"Detalii zbor"},
};

function TodoBox({b,lang,goTab}){
  const t=T[lang]||T.EN;
  const u=TODO_UI[lang]||TODO_UI.EN;
  const items=[];
  // 1) saldo da pagare
  const pp=payPlan(b,t);
  if(!pp.hidden&&!pp.canc&&pp.current&&pp.total>0){
    const cur=pp.current;
    const d=cur.date?fmtDs(cur.date,lang):"";
    let sub, urgent=false;
    if(pp.showFee){ sub=u.failed; urgent=true; }
    else if(pp.st==="1"||pp.st==="4") sub=d?u.autoOn.replace("{d}",d):"";
    else sub=d?u.payBy.replace("{d}",d):"";
    items.push(<div key="pay" style={{display:"flex",flexDirection:"column",gap:8}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:12}}>
        <span style={{fontSize:".95rem",fontWeight:600}}>{u.balance} · {cur.label}</span>
        {cur.amount?<span style={{fontSize:"1.1rem",fontWeight:700,whiteSpace:"nowrap"}}>{fmtM(cur.amount)}</span>:null}
      </div>
      {sub&&<span style={{fontSize:".78rem",color:urgent?"#FFC9B5":C.navySoft,fontWeight:urgent?600:400,lineHeight:1.5}}>{sub}</span>}
      <div style={{height:8,borderRadius:4,background:"rgba(255,255,255,.18)",overflow:"hidden"}}><div style={{width:pp.pct+"%",height:8,background:C.brand}}/></div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap"}}>
        <span style={{fontSize:".75rem",color:C.navySoft}}>{u.paidOf.replace("{a}",fmtM(pp.paidSum)).replace("{b}",fmtM(pp.total))}</span>
        {pp.showFee&&b.invoice2
          ? <a href={b.invoice2} target="_blank" rel="noopener noreferrer" style={{height:36,padding:"0 14px",borderRadius:18,background:C.orange,color:"#fff",fontSize:".8rem",fontWeight:600,display:"inline-flex",alignItems:"center",textDecoration:"none"}}>{u.payNow}</a>
          : <button onClick={()=>goTab&&goTab("payments")} style={{height:36,padding:"0 14px",borderRadius:18,border:"1px solid rgba(255,255,255,.35)",background:"transparent",color:"#fff",fontFamily:"inherit",fontSize:".8rem",fontWeight:600,cursor:"pointer"}}>{u.seePay}</button>}
      </div>
    </div>);
  }
  // 2) check-in online: volo confermato che parte nei prossimi 3 giorni (andata o ritorno)
  const fsN=({"1":"1","2":"2","3":"3","TO RELEASE":"1","CONFIRMED":"2","CANCELLED":"3"})[String(b.FlightStatus||"").trim().toUpperCase()]||"";
  if((b.flight||b.Airline1)&&(fsN===""||fsN==="2")){
    const now=Date.now();
    const next=[b.DepartureTime,b.DepartureTime2].map(flD).filter(Boolean).find(d=>d.getTime()>now&&d.getTime()-now<3*86400000);
    if(next) items.push(<div key="ci" style={{display:"flex",flexDirection:"column",gap:8}}>
      <span style={{fontSize:".95rem",fontWeight:600}}>{u.checkin}</span>
      <span style={{fontSize:".78rem",color:C.navySoft,lineHeight:1.5}}>{u.checkinTxt.replace("{d}",`${flDay(next,lang)} · ${flTime(next)}`)}</span>
      <div><button onClick={()=>goTab&&goTab("flights")} style={{height:36,padding:"0 14px",borderRadius:18,border:"none",background:C.orange,color:"#fff",fontFamily:"inherit",fontSize:".8rem",fontWeight:600,cursor:"pointer"}}>{u.seeFlight}</button></div>
    </div>);
  }
  if(!items.length) return null;
  return <div style={{background:C.navy,color:"#fff",borderRadius:16,padding:"16px",display:"flex",flexDirection:"column",gap:14,textAlign:"left",marginBottom:20}}>
    <span style={{fontSize:".75rem",fontWeight:600,color:C.navySoft,textTransform:"uppercase",letterSpacing:".06em"}}>{u.title}</span>
    {items.map((x,i)=><div key={i} style={i?{borderTop:"1px solid rgba(255,255,255,.14)",paddingTop:14}:null}>{x}</div>)}
  </div>;
}

/* ─── GIÀ NEL TUO VIAGGIO (in cima a Extra) ─── */
const BOOKED_UI = {
  EN:{title:"Already in your trip",add:"You can add",voucher:"Voucher"},
  IT:{title:"Già nel tuo viaggio",add:"Puoi aggiungere",voucher:"Voucher"},
  ES:{title:"Ya en tu viaje",add:"Puedes añadir",voucher:"Bono"},
  FR:{title:"Déjà dans votre voyage",add:"Vous pouvez ajouter",voucher:"Bon"},
  DE:{title:"Schon in Ihrer Reise",add:"Sie können hinzufügen",voucher:"Gutschein"},
  NL:{title:"Al in je reis",add:"Je kunt toevoegen",voucher:"Voucher"},
  RO:{title:"Deja în călătoria ta",add:"Poți adăuga",voucher:"Voucher"},
};
// date dei servizi tour: "M/D/YYYY" o "M/D/YYYY HH:MM" (formato server Be-Scape)
function parseUsDate(s){ const m=String(s||"").match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/); if(!m) return null; return {d:new Date(+m[3],+m[1]-1,+m[2]),time:m[4]?`${m[4].padStart(2,"0")}:${m[5]}`:""}; }
function bookedItems(b,lang){
  const out=[];
  getExtraList(b,lang).forEach(x=>out.push({title:x}));
  getExtSupplierList(b,lang).forEach(x=>out.push({title:x}));
  // Tour: servizi visibili SOLO a documentazione rilasciata (stessa regola della scheda Voucher)
  // e solo se confermati (Tourstatus 1).
  const docsReady=String(b.bookingtype||"1")!=="5"||String(b.Touralldocumentstatus||b.touralldocumentstatus||"")==="3";
  const types=docsReady&&Array.isArray(b.Tourtype)?b.Tourtype:[];
  const gtx={IT:b.TourGuideTextIT,ES:b.TourGuideTextES,DE:b.TourGuideTextDE}[lang]||[];
  types.forEach((ty,i)=>{
    if(String(ty)==="1") return; // gli hotel del tour stanno già nel Viaggio
    if(String((b.Tourstatus||[])[i]||"")!=="1") return;
    const name=(gtx[i]||(b.TourGuideText||[])[i]||(b.Tourservicename||[])[i]||"").trim();
    if(!name) return;
    const pd=parseUsDate((b.TourServiceIN||[])[i]);
    const sub=pd?pd.d.toLocaleDateString(FL_LOC[lang]||"en-GB",{weekday:"short",day:"numeric",month:"short"})+(pd.time?" · "+pd.time:""):"";
    out.push({title:name,sub,link:(b.linkdirecttour||[])[i]||"",when:pd?pd.d.getTime()+(pd.time?0:0):0});
  });
  return out;
}
function BookedList({b,lang}){
  const u=BOOKED_UI[lang]||BOOKED_UI.EN;
  const items=bookedItems(b,lang);
  if(!items.length) return null;
  return <>
    <h2 style={{margin:"4px 0 0",fontSize:".8rem",fontWeight:600,color:C.mid,textTransform:"uppercase",letterSpacing:".06em"}}>{u.title}</h2>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(min(100%,400px),1fr))",gap:12}}>
      {items.map((x,i)=><div key={i} style={{background:C.white,border:"1px solid "+C.border,borderRadius:16,padding:"14px 16px",display:"flex",gap:12,alignItems:"center"}}>
        <span style={{width:44,height:44,borderRadius:12,background:"#E8F6EE",flex:"none",display:"flex",alignItems:"center",justifyContent:"center"}}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.success} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg></span>
        <div style={{flex:1,minWidth:0,display:"flex",flexDirection:"column",gap:2}}>
          <span style={{fontSize:".9rem",fontWeight:600,color:C.dark}}>{x.title}</span>
          {x.sub&&<span style={{fontSize:".75rem",color:C.mid}}>{x.sub}</span>}
        </div>
        {x.link&&<a href={x.link} target="_blank" rel="noopener noreferrer" style={{flex:"none",fontSize:".82rem",fontWeight:600,color:C.orange}}>{u.voucher}</a>}
      </div>)}
    </div>
    <h2 style={{margin:"10px 0 0",fontSize:".8rem",fontWeight:600,color:C.mid,textTransform:"uppercase",letterSpacing:".06em"}}>{u.add}</h2>
  </>;
}

function Payments({b,lang,onHelp}){
  const t=T[lang]||T.EN;
  const u=PAY_UI[lang]||PAY_UI.EN;
  // salestype=2 → hide payments section entirely
  if(String(b.salestype||b.SalesType||"")==="2") return null;
  const {allPaid,ps,total,paidSum,left,pct,current,canc,showFee,hasFee}=payPlan(b,t);

  const summary=<div style={{...PAY_CARD,padding:"18px 16px",display:"flex",flexDirection:"column",gap:10}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:12,flexWrap:"wrap"}}>
      <span style={{fontSize:".85rem",color:C.mid}}>{u.tripTotal}</span>
      <span style={{fontSize:"1.6rem",fontWeight:700,color:C.navy}}>{fmtM(b.sellingPrice, b.sellingPriceForeign)}</span>
    </div>
    {total>0&&ps.length>0&&!canc&&<>
      <div style={{height:8,borderRadius:4,background:"#E9ECF2",overflow:"hidden"}}>
        <div style={{width:pct+"%",height:8,background:allPaid?C.success:C.brand,borderRadius:4}}/>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",gap:12,fontSize:".82rem",flexWrap:"wrap"}}>
        <span style={{color:C.dark,fontWeight:500}}>{u.paidAmt} {fmtM(paidSum)}</span>
        {allPaid||left<=0
          ? <span style={{color:C.success,fontWeight:600}}>{u.allPaid}</span>
          : <span style={{color:C.mid}}>{u.toPay} {fmtM(left)}</span>}
      </div>
    </>}
    <div style={{fontSize:".72rem",color:C.muted}}>{b.bookingReference}</div>
  </div>;

  const rate=(p)=>{
    const isCur=p===current&&!canc;
    const di=!p.paid&&!canc?dueInfo(p.date,u):null;
    const circle=p.paid
      ? <span style={{width:32,height:32,borderRadius:16,background:C.success,flex:"none",display:"flex",alignItems:"center",justifyContent:"center"}}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg></span>
      : <span style={{width:32,height:32,borderRadius:16,border:"2px solid "+(isCur?C.brand:C.border),boxSizing:"border-box",flex:"none",display:"flex",alignItems:"center",justifyContent:"center",fontSize:".8rem",fontWeight:700,color:isCur?C.orange:C.mid}}>{p.n}</span>;
    const sub=p.paid
      ? <span style={{fontSize:".75rem",color:C.mid}}>{u.paidLbl}</span>
      : <span style={{fontSize:".75rem",color:(isCur||di?.late)?C.orange:C.mid,fontWeight:isCur?600:400}}>
          {p.date?`${u.dueOn} ${fmtDs(p.date,lang)}`:t.due}{di?" · "+di.txt:""}</span>;
    return <div key={p.n} style={{...PAY_CARD,border:isCur?"2px solid "+C.brand:PAY_CARD.border,display:"flex",flexDirection:"column",gap:12}}>
      <div style={{display:"flex",gap:12,alignItems:"center"}}>
        {circle}
        <div style={{flex:1,minWidth:0,display:"flex",flexDirection:"column"}}>
          <span style={{fontSize:".92rem",fontWeight:600,color:C.dark}}>{p.label}</span>{sub}
        </div>
        {p.amount?<span style={{fontSize:".92rem",fontWeight:600,color:C.dark,whiteSpace:"nowrap"}}>{fmtM(p.amount)}</span>:null}
      </div>
      {isCur&&(showFee
        ? <AdminFeeNote b={b} t={t} inv2={b.invoice2}/>
        : <SalesNoteB b={b} t={t} u={u}/>)}
    </div>;
  };

  const docIcon=<span style={{width:44,height:44,borderRadius:12,background:"#EEF1F7",flex:"none",display:"flex",alignItems:"center",justifyContent:"center"}}>
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={C.navy} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/></svg></span>;
  const links=[...new Set([b.invoice1,b.invoice2,b.invoice3].filter(Boolean))];
  const invoices=!links.length
    ? <div style={{...PAY_CARD,display:"flex",gap:12,alignItems:"center"}}>
        {docIcon}<span style={{fontSize:".85rem",color:C.mid,lineHeight:1.5}}>{t.invAfterCheckout}</span></div>
    : links.map((inv,i)=><a key={i} href={inv} target="_blank" rel="noopener noreferrer"
        style={{...PAY_CARD,display:"flex",gap:12,alignItems:"center",textDecoration:"none"}}>
        {docIcon}
        <span style={{flex:1,fontSize:".92rem",fontWeight:600,color:C.dark}}>{links.length>1?`${t.invOne} ${i+1}`:t.invOne}</span>
        <span style={{fontSize:".82rem",fontWeight:600,color:C.orange,display:"flex",alignItems:"center",gap:4}}>PDF
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg></span>
      </a>);

  return <Wrap ch={<div className="bb-pay">
    <div className="bb-pay-col">
      {canc&&t.cancRefund&&<div style={{display:"flex",gap:10,padding:"14px",borderRadius:14,background:"#FEEEEE",border:"1px solid #F5C6C6"}}>
        <Ico name="bb-error" size={18} style={{flexShrink:0,"--bb-ico-line":"#C0392B","--bb-ico-fill":"#FAD4D4"}}/>
        <p style={{fontSize:".85rem",color:"#C0392B",lineHeight:1.65,margin:0}}>{t.cancRefund}</p>
      </div>}
      {summary}
      {ps.length>0&&<><h2 style={PAY_H2}>{u.rates}</h2>{ps.map(rate)}</>}
    </div>
    <div className="bb-pay-col">
      <h2 style={PAY_H2}>{u.invoices}</h2>
      {invoices}
      {onHelp&&<div style={{...PAY_CARD,display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,marginTop:8}}>
        <span style={{fontSize:".88rem",color:C.dark}}>{u.questions}</span>
        <button onClick={onHelp} style={{height:40,padding:"0 16px",borderRadius:20,border:"1px solid "+C.border,background:C.white,color:C.navy,fontFamily:"inherit",fontSize:".82rem",fontWeight:600,cursor:"pointer",flex:"none"}}>{u.writeUs}</button>
      </div>}
    </div>
  </div>}/>;
}

/* ─── TOURS ──────────────────────────────────────────── */

/* ─── LOADING / ERROR ────────────────────────────────── */
function Loading({lang}){
  const t=T[lang]||T.EN;
  return <div style={{minHeight:"100vh",background:C.white,display:"flex",flexDirection:"column",
    alignItems:"center",justifyContent:"center"}}>
    <Logo h={32}/>
    <div style={{marginTop:28,width:36,height:36,border:`3px solid ${C.peach}`,
      borderTopColor:C.orange,borderRadius:"50%",animation:"spin .8s linear infinite"}}/>
    <p style={{color:C.muted,fontSize:".85rem",marginTop:16}}>{t.loading}</p>
  </div>;
}

function Err({lang,msg}){
  const t=T[lang]||T.EN;
  return <div style={{minHeight:"100vh",background:C.white,display:"flex",flexDirection:"column",
    alignItems:"center",justifyContent:"center",padding:"2rem",textAlign:"center"}}>
    <Logo h={32}/>
    <div style={{width:64,height:64,borderRadius:"50%",background:C.peach,
      display:"flex",alignItems:"center",justifyContent:"center",
      margin:"24px 0 16px"}}><Ico name="bb-search" size={28}/></div>
    <h2 style={{fontSize:"1.4rem",fontWeight:800,color:C.dark,marginBottom:8}}>{t.errtitle}</h2>
    <p style={{color:C.mid,fontSize:".88rem",marginBottom:6}}>{msg||t.notfound}</p>
    <p style={{color:C.muted,fontSize:".78rem"}}>{t.errsub}</p>
  </div>;
}

/* ─── LOGIN PAGE ─────────────────────────────────────── */
// URL of the PHP lookup file on your server
const LOOKUP_URL = "https://review.better-bookings.com/api/ext/lookup";

// Login also shows EN
const LOGIN_T = {
  EN:{
    title:"Find your booking",
    sub:"Enter your booking reference and email address to access your travel portal.",
    refLabel:"Booking Reference",refPlaceholder:"e.g. BB-2025-2073",
    emailLabel:"Email Address",emailPlaceholder:"email@example.com",
    btn:"Access my booking",
    searching:"Searching…",
    errNotFound:"Booking not found. Please check your reference and email.",
    errServer:"Connection error. Please try again.",
    divider:"or",
    helpText:"You can also use the direct link sent in your confirmation email.",
  },
  RO:{
    title:"Găsește-ți rezervarea",
    sub:"Introdu numărul de rezervare și adresa de email pentru a accesa portalul tău de călătorie.",
    refLabel:"Număr de rezervare",refPlaceholder:"ex. BB-2025-2073",
    emailLabel:"Adresă de email",emailPlaceholder:"email@example.com",
    btn:"Accesează rezervarea mea",
    searching:"Se caută…",
    errNotFound:"Rezervarea nu a fost găsită. Te rugăm să verifici numărul de rezervare și adresa de email.",
    errServer:"Eroare de conexiune. Te rugăm să încerci din nou.",
    divider:"sau",
    helpText:"Poți folosi și linkul direct trimis în emailul tău de confirmare.",
  },
  IT:{
    title:"Trova la tua prenotazione",
    sub:"Inserisci il riferimento prenotazione e la tua email per accedere al portale.",
    refLabel:"Riferimento Prenotazione",refPlaceholder:"es. BB-2025-2073",
    emailLabel:"Indirizzo Email",emailPlaceholder:"email@esempio.com",
    btn:"Accedi alla mia prenotazione",
    searching:"Ricerca in corso…",
    errNotFound:"Prenotazione non trovata. Verifica il riferimento e l'email.",
    errServer:"Errore di connessione. Riprova.",
    divider:"oppure",
    helpText:"Puoi anche usare il link diretto ricevuto nell'email di conferma.",
  },
  ES:{
    title:"Encuentra tu reserva",
    sub:"Introduce la referencia de reserva y tu email para acceder al portal.",
    refLabel:"Referencia de Reserva",refPlaceholder:"ej. BB-2025-2073",
    emailLabel:"Correo Electrónico",emailPlaceholder:"email@ejemplo.com",
    btn:"Acceder a mi reserva",
    searching:"Buscando…",
    errNotFound:"Reserva no encontrada. Verifica la referencia y el email.",
    errServer:"Error de conexión. Inténtalo de nuevo.",
    divider:"o",
    helpText:"También puedes usar el enlace directo enviado en tu email de confirmación.",
  },
  FR:{
    title:"Retrouvez votre réservation",
    sub:"Entrez votre référence de réservation et votre email pour accéder à votre espace.",
    refLabel:"Référence de Réservation",refPlaceholder:"ex. BB-2025-2073",
    emailLabel:"Adresse Email",emailPlaceholder:"email@exemple.com",
    btn:"Accéder à ma réservation",
    searching:"Recherche en cours…",
    errNotFound:"Réservation introuvable. Vérifiez la référence et l'email.",
    errServer:"Erreur de connexion. Veuillez réessayer.",
    divider:"ou",
    helpText:"Vous pouvez aussi utiliser le lien direct envoyé dans votre email de confirmation.",
  },
  DE:{
    title:"Ihre Buchung finden",
    sub:"Geben Sie Ihre Buchungsreferenz und E-Mail-Adresse ein, um auf Ihr Portal zuzugreifen.",
    refLabel:"Buchungsreferenz",refPlaceholder:"z.B. BB-2025-2073",
    emailLabel:"E-Mail-Adresse",emailPlaceholder:"email@beispiel.de",
    btn:"Auf meine Buchung zugreifen",
    searching:"Suche läuft…",
    errNotFound:"Buchung nicht gefunden. Bitte Referenz und E-Mail prüfen.",
    errServer:"Verbindungsfehler. Bitte erneut versuchen.",
    divider:"oder",
    helpText:"Sie können auch den direkten Link aus Ihrer Bestätigungs-E-Mail verwenden.",
  },
  NL:{
    title:"Uw boeking vinden",
    sub:"Voer uw boekingsreferentie en e-mailadres in om toegang te krijgen tot uw portaal.",
    refLabel:"Boekingsreferentie",refPlaceholder:"bijv. BB-2025-2073",
    emailLabel:"E-mailadres",emailPlaceholder:"email@voorbeeld.nl",
    btn:"Toegang",searching:"Zoeken...",
    errNotFound:"Boeking niet gevonden. Controleer uw gegevens.",
    errServer:"Verbindingsfout. Probeer het opnieuw.",
    helpText:"Heeft u problemen? Neem contact op via hello@better-bookings.com"
  },
};

function LoginPage({lang,setLang,onFound}){
  const t = LOGIN_T[lang]||LOGIN_T.EN;
  const [ref,setRef]     = useState("");
  const [email,setEmail] = useState("");
  const [loading,setLoading] = useState(false);
  const [err,setErr]     = useState("");
  const [slide,setSlide] = useState(0);
  const [fade,setFade]   = useState(true);

  /* ── Slideshow images (Unsplash free travel) ── */
  const SLIDES = [
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80", // beach
    "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&q=80", // lake mountains
    "https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=1600&q=80", // tropical pool
    "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1600&q=80", // city sunset
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1600&q=80", // mountain lake
    "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1600&q=80", // waterfall forest
  ];

  useEffect(()=>{
    const timer = setInterval(()=>{
      setFade(false);
      setTimeout(()=>{
        setSlide(s=>(s+1)%SLIDES.length);
        setFade(true);
      }, 700);
    }, 4500);
    return ()=>clearInterval(timer);
  },[]);

  const handleSubmit = async () => {
    if(!ref.trim()||!email.trim()) return;
    setLoading(true); setErr("");
    try {
      const res = await fetch(
        `${LOOKUP_URL}?ref=${encodeURIComponent(ref.trim().toUpperCase())}&email=${encodeURIComponent(email.trim().toLowerCase())}`
      );
      const data = await res.json();
      if(data.found && data.slug){
        // Redirect via query param: funziona cross-env (GitHub Pages, one.com /manage/, Railway)
        // senza richiedere SPA path fallback (GitHub Pages e' statico → /manage/booking/<x> = 404).
        window.location.search = `?slug=${encodeURIComponent(data.slug)}`;
      } else { setErr(t.errNotFound); }
    } catch(e){ setErr(t.errServer); }
    finally { setLoading(false); }
  };

  const onKey = e => { if(e.key==="Enter") handleSubmit(); };

  const canSubmit = ref.trim()&&email.trim()&&!loading;

  return(
    <div style={{minHeight:"100vh",width:"100%",position:"relative",
      fontFamily:"'Poppins',sans-serif"}}>

      {/* ── Full-screen background slideshow ── */}
      {SLIDES.map((src,i)=>(
        <div key={i} style={{
          position:"fixed",inset:0,zIndex:0,
          backgroundImage:`url(${src})`,
          backgroundSize:"cover",backgroundPosition:"center",
          transition:"opacity .7s ease-in-out",
          opacity: i===slide&&fade ? 1 : 0,
        }}/>
      ))}

      {/* ── Dark overlay ── */}
      <div style={{position:"fixed",inset:0,zIndex:1,
        background:"linear-gradient(to bottom, rgba(0,0,0,.45) 0%, rgba(0,0,0,.6) 100%)"}}/>

      {/* ── Top bar ── */}
      <div style={{position:"relative",zIndex:30,display:"flex",
        alignItems:"center",justifyContent:"space-between",
        padding:"1rem 2rem",height:64}}>
        <img src="https://better-bookings.com/onewebmedia/Group%20292.png"
          alt="Better Bookings"
          style={{height:28,filter:"brightness(0) invert(1)"}}/>
        <LangBtnDark lang={lang} setLang={setLang}/>
      </div>

      {/* ── Centered content ── */}
      <div style={{position:"relative",zIndex:10,
        minHeight:"calc(100vh - 64px)",
        display:"flex",flexDirection:"column",
        alignItems:"center",justifyContent:"center",
        padding:"1rem 1.25rem 3rem"}}>

        {/* Headline above form */}
        <div style={{textAlign:"center",marginBottom:"1.75rem",maxWidth:480}}>
          <h1 style={{color:"#FFFFFF",fontSize:"clamp(1.5rem,4vw,2.2rem)",
            fontWeight:800,lineHeight:1.2,marginBottom:10,
            textShadow:"0 2px 16px rgba(0,0,0,.5)"}}>
            {lang==="IT"?"La tua prenotazione, sempre con te":
             lang==="ES"?"Tu reserva, siempre contigo":
             lang==="FR"?"Votre réservation, toujours avec vous":
             lang==="DE"?"Ihre Buchung, immer dabei":
             lang==="RO"?"Rezervarea ta, mereu cu tine":lang==="NL"?"Uw boeking, altijd bij u":
             "Your booking, always with you"}
          </h1>
          <p style={{color:"rgba(255,255,255,.8)",fontSize:"clamp(.85rem,2.5vw,1rem)",
            lineHeight:1.6,textShadow:"0 1px 8px rgba(0,0,0,.4)"}}>
            {t.sub}
          </p>
        </div>

        {/* Glass form card */}
        <div style={{
          width:"100%",maxWidth:420,
          background:"rgba(255,255,255,.12)",
          backdropFilter:"blur(22px)",WebkitBackdropFilter:"blur(22px)",
          border:"1px solid rgba(255,255,255,.25)",
          borderRadius:20,
          padding:"clamp(1.25rem,4vw,2rem)",
          boxShadow:"0 8px 48px rgba(0,0,0,.3)",
        }}>

          {/* Booking ref */}
          <div style={{marginBottom:14}}>
            <label style={{display:"block",fontSize:".72rem",fontWeight:700,
              color:"rgba(255,255,255,.9)",marginBottom:6,letterSpacing:".06em"}}>
              {t.refLabel.toUpperCase()}
            </label>
            <input
              value={ref}
              onChange={e=>setRef(e.target.value.toUpperCase())}
              onKeyDown={onKey}
              placeholder={t.refPlaceholder}
              style={{width:"100%",boxSizing:"border-box",
                padding:"12px 16px",borderRadius:10,
                border:"1.5px solid rgba(255,255,255,.3)",
                background:"rgba(255,255,255,.15)",
                color:"#FFFFFF",fontFamily:"'Poppins',sans-serif",
                fontSize:".92rem",fontWeight:600,letterSpacing:".05em",
                outline:"none",
                WebkitTextFillColor:"#FFFFFF",
              }}
            />
          </div>

          {/* Email */}
          <div style={{marginBottom:20}}>
            <label style={{display:"block",fontSize:".72rem",fontWeight:700,
              color:"rgba(255,255,255,.9)",marginBottom:6,letterSpacing:".06em"}}>
              {t.emailLabel.toUpperCase()}
            </label>
            <input
              type="email"
              value={email}
              onChange={e=>setEmail(e.target.value)}
              onKeyDown={onKey}
              placeholder={t.emailPlaceholder}
              style={{width:"100%",boxSizing:"border-box",
                padding:"12px 16px",borderRadius:10,
                border:"1.5px solid rgba(255,255,255,.3)",
                background:"rgba(255,255,255,.15)",
                color:"#FFFFFF",fontFamily:"'Poppins',sans-serif",
                fontSize:".92rem",outline:"none",
                WebkitTextFillColor:"#FFFFFF",
              }}
            />
          </div>

          {/* Error */}
          {err&&<div style={{background:"rgba(220,38,38,.15)",
            border:"1px solid rgba(220,38,38,.5)",borderRadius:8,
            padding:"10px 14px",fontSize:".82rem",color:"#FFCDD2",
            marginBottom:14,lineHeight:1.5,display:"flex",gap:8,alignItems:"flex-start"}}>
            <Ico name="bb-error" size={15} style={{flexShrink:0,marginTop:1,"--bb-ico-line":"#FFCDD2","--bb-ico-fill":"rgba(255,255,255,.18)"}}/><span>{err}</span>
          </div>}

          {/* CTA */}
          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            style={{
              width:"100%",padding:"14px",borderRadius:10,
              background:canSubmit?C.orange:"rgba(255,255,255,.2)",
              color:"#FFFFFF",border:"none",
              cursor:canSubmit?"pointer":"not-allowed",
              fontFamily:"'Poppins',sans-serif",fontSize:".95rem",
              fontWeight:700,letterSpacing:".02em",
              transition:"background .2s, transform .1s",
              display:"flex",alignItems:"center",justifyContent:"center",gap:8,
              boxShadow:canSubmit?"0 4px 20px rgba(201,69,24,.4)":"none",
            }}>
            {loading
              ?<><span style={{width:16,height:16,border:"2px solid rgba(255,255,255,.4)",
                  borderTopColor:"#fff",borderRadius:"50%",display:"inline-block",
                  animation:"spin .7s linear infinite"}}/> {t.searching}</>
              :<><span>→</span>{t.btn}</>}
          </button>

          {/* Dots */}
          <div style={{display:"flex",justifyContent:"center",gap:7,marginTop:18}}>
            {SLIDES.map((_,i)=>(
              <div key={i} onClick={()=>{setFade(false);setTimeout(()=>{setSlide(i);setFade(true);},300);}}
                style={{width:i===slide?20:7,height:7,borderRadius:4,cursor:"pointer",
                  background:i===slide?"#C94518":"rgba(255,255,255,.4)",
                  transition:"all .35s ease"}}/>
            ))}
          </div>
        </div>

        {/* Help text */}
        <p style={{textAlign:"center",fontSize:".76rem",
          color:"rgba(255,255,255,.55)",marginTop:18,lineHeight:1.6}}>
          {t.helpText}
        </p>
      </div>

      {/* ── Footer ── */}
      <div style={{position:"relative",zIndex:10,textAlign:"center",
        padding:".75rem",fontSize:".68rem",
        color:"rgba(255,255,255,.35)"}}>
        © {new Date().getFullYear()} Better Bookings · hello@better-bookings.com
      </div>
    </div>
  );
}

/* ─── FAQ DATA ───────────────────────────────────────── */
const FAQ_DATA = {
  EN:[
    {cat:"payments",q:"Which payment methods do you accept?",a:"Card, bank transfer and PayPal."},
    {cat:"payments",q:"When do I pay?",a:"Deposit immediately and balance within 45 days before departure, unless stated otherwise."},
    {cat:"payments",q:"What is included in the price?",a:"What is shown under 'Included in the price' in the offer/confirmation. Not‑included items (e.g. local taxes, city tax, resort fee, extra baggage, transfers, fuel surcharges) are specified in the offer."},
    {cat:"docs",q:"What do I receive after booking?",a:"Booking confirmation immediately via email/account. Hotel voucher ~7 days before departure. Flights purchased with us: e‑ticket includes times, PNR and baggage allowance (check‑in with the airline). Event tickets: digital from the organiser usually 3 days before (sometimes same day)."},
    {cat:"docs",q:"When do I receive my final documents?",a:"Hotel voucher ~7 days before departure. Flights: data are in your e‑ticket; check‑in and boarding passes with the airline. Events: digital tickets usually 3 days before (sometimes same day)."},
    {cat:"docs",q:"Which travel documents do I need?",a:"Depends on destination. In general a valid ID; some countries require a passport with remaining validity and/or a visa. Travellers must check entry requirements."},
    {cat:"changes",q:"What are the cancellation policies?",a:"They vary by product and supplier (hotel‑only / package with flights / events). You'll always find them in the offer and in your confirmation."},
    {cat:"changes",q:"How do I request a change?",a:"Write to us. Changes may involve fees set by suppliers; flight changes almost always have airline change fees."},
    {cat:"flights",q:"Is baggage included?",a:"Depends on fare. Some include only a cabin bag or small personal item; additional baggage can be purchased."},
    {cat:"flights",q:"Check‑in and boarding passes",a:"Done directly with the airline using the codes in your e‑ticket."},
    {cat:"flights",q:"Delays/cancellations and schedule changes",a:"Schedules may change by airline/authority decision. Airline policies and legal protections apply."},
    {cat:"hotel",q:"Is the room type guaranteed?",a:"As stated in your order confirmation. In case of overbooking, re‑accommodation to a similar or superior room/property, or cancellation with refund per policy."},
    {cat:"hotel",q:"Check‑in/out, deposits, city taxes",a:"Times and info are in your confirmation. Some properties require security deposits and local city taxes to be paid on site."},
    {cat:"hotel",q:"Special requests (cot, intolerances, accessibility)",a:"Write to us: we'll forward your request to the supplier. Confirmation depends on availability."},
    {cat:"privacy",q:"Which data do you collect?",a:"Only what is necessary to deliver the booked services and to comply with legal obligations."},
    {cat:"privacy",q:"With whom do you share my data?",a:"With involved suppliers (airlines, hotels, insurers, etc.) solely for booking‑related purposes."},
    {cat:"privacy",q:"How do I exercise my privacy rights?",a:"Write to dpo@better-bookings.com. Average response time: 3 days."},
  ],
  RO:[
    {cat:"payments",q:"Ce metode de plată acceptați?",a:"Card, transfer bancar și PayPal."},
    {cat:"payments",q:"Când plătesc?",a:"Avansul imediat, iar restul de plată în maximum 45 de zile înainte de plecare, dacă nu se specifică altfel."},
    {cat:"payments",q:"Ce este inclus în preț?",a:"Tot ce apare la secțiunea 'Inclus în preț' din ofertă/confirmare. Costurile neincluse (de exemplu taxe locale, taxă de oraș, taxă de stațiune, bagaj suplimentar, transferuri, suprataxe de combustibil) sunt menționate în ofertă."},
    {cat:"docs",q:"Ce primesc după rezervare?",a:"Confirmarea rezervării imediat, prin email/cont. Voucherul de cazare cu aproximativ 7 zile înainte de plecare. Pentru zborurile cumpărate la noi: biletul electronic (e‑ticket) cu orele de zbor, codul PNR și bagajul inclus (check‑in-ul se face direct cu compania aeriană). Pentru bilete la evenimente: biletele digitale de la organizator, de obicei cu 3 zile înainte (uneori chiar în aceeași zi)."},
    {cat:"docs",q:"Când primesc documentele finale de călătorie?",a:"Voucherul de cazare cu aproximativ 7 zile înainte de plecare. Pentru zboruri: datele se regăsesc în biletul electronic; check-in-ul și cardurile de îmbarcare se obțin direct de la compania aeriană. Pentru evenimente: biletele digitale, de obicei cu 3 zile înainte (uneori chiar în aceeași zi)."},
    {cat:"docs",q:"De ce documente de călătorie am nevoie?",a:"Depinde de destinație. În general este nevoie de un act de identitate valabil; unele țări solicită pașaport cu valabilitate rămasă și/sau viză. Te rugăm să verifici condițiile de intrare pentru destinația ta."},
    {cat:"changes",q:"Care sunt politicile de anulare?",a:"Diferă în funcție de produs și furnizor (doar cazare / pachet cu zbor / evenimente). Le găsești întotdeauna în ofertă și în confirmarea rezervării."},
    {cat:"changes",q:"Cum solicit o modificare?",a:"Scrie-ne. Modificările pot implica taxe stabilite de furnizori; modificările de zbor au aproape întotdeauna taxe de schimbare percepute de compania aeriană."},
    {cat:"flights",q:"Este bagajul inclus?",a:"Depinde de tipul de tarif. Unele tarife includ doar un bagaj de cabină sau un obiect personal mic; bagajul suplimentar poate fi achiziționat separat."},
    {cat:"flights",q:"Check-in și carduri de îmbarcare",a:"Se realizează direct cu compania aeriană, folosind codurile din biletul tău electronic."},
    {cat:"flights",q:"Întârzieri/anulări și modificări de orar",a:"Orarele pot fi modificate prin decizia companiei aeriene/autorităților. Se aplică politicile companiei aeriene și protecțiile legale în vigoare."},
    {cat:"hotel",q:"Este garantat tipul de cameră?",a:"Da, conform celor menționate în confirmarea comenzii tale. În caz de suprarezervare (overbooking), vei fi realocat într-o cameră/unitate similară sau superioară, sau rezervarea va fi anulată cu rambursare, conform politicii aplicabile."},
    {cat:"hotel",q:"Check-in/check-out, garanții, taxe de oraș",a:"Orele și informațiile se regăsesc în confirmarea rezervării. Unele unități de cazare solicită garanții și taxe locale de oraș, de plătit la fața locului."},
    {cat:"hotel",q:"Cereri speciale (pătuț, intoleranțe, accesibilitate)",a:"Scrie-ne: vom transmite cererea ta furnizorului. Confirmarea depinde de disponibilitate."},
    {cat:"privacy",q:"Ce date colectați?",a:"Doar datele necesare pentru livrarea serviciilor rezervate și pentru respectarea obligațiilor legale."},
    {cat:"privacy",q:"Cu cine sunt partajate datele mele?",a:"Cu furnizorii implicați (companii aeriene, hoteluri, asigurători etc.), exclusiv în scopuri legate de rezervare."},
    {cat:"privacy",q:"Cum îmi exercit drepturile privind confidențialitatea?",a:"Scrie-ne la dpo@better-bookings.com. Timp mediu de răspuns: 3 zile."},
  ],
  IT:[
    {cat:"payments",q:"Quali metodi di pagamento accettate?",a:"Carta, bonifico e PayPal."},
    {cat:"payments",q:"Quando si paga?",a:"Acconto subito e saldo entro 45 giorni dalla partenza, salvo diversa indicazione."},
    {cat:"payments",q:"Cosa è incluso nel prezzo?",a:"Quanto indicato nella sezione 'Incluso nel prezzo' dell'offerta/conferma. Eventuali voci non incluse (tasse locali, city tax, resort fee, bagagli extra, trasferimenti, adeguamenti carburante) sono specificate in offerta."},
    {cat:"docs",q:"Cosa ricevo dopo la prenotazione?",a:"Conferma di prenotazione subito via email/area personale. Voucher hotel ~7 giorni prima della partenza. Voli acquistati con noi: e‑ticket con orari, PNR e franchigia bagaglio (check‑in con la compagnia). Biglietti eventi: digitali dall'organizzatore in genere 3 giorni prima (a volte il giorno stesso)."},
    {cat:"docs",q:"Quando ricevo i documenti finali?",a:"Voucher hotel ~7 giorni prima. Voli: dati nell'e‑ticket; check‑in e carte d'imbarco con la compagnia aerea. Eventi: biglietti digitali in genere 3 giorni prima (talvolta il giorno stesso)."},
    {cat:"docs",q:"Quali documenti servono?",a:"Dipende dalla destinazione. In generale documento d'identità valido; alcuni paesi richiedono passaporto con validità residua e/o visto. Il viaggiatore verifica i requisiti."},
    {cat:"changes",q:"Quali sono le politiche di cancellazione?",a:"Variano per tipologia e fornitore (solo hotel / pacchetto con volo / eventi). Trovi sempre le condizioni in offerta e nella conferma."},
    {cat:"changes",q:"Come richiedo una modifica?",a:"Scrivici. Le modifiche possono prevedere supplementi applicati dai fornitori; per i voli quasi sempre sono previsti costi di cambio."},
    {cat:"flights",q:"Bagagli inclusi?",a:"Dipende dalla tariffa. Alcune includono solo bagaglio a mano o zainetto; i bagagli aggiuntivi sono acquistabili a pagamento."},
    {cat:"flights",q:"Check‑in e carte d'imbarco",a:"Si effettuano direttamente con la compagnia aerea usando i codici presenti nel tuo e‑ticket."},
    {cat:"flights",q:"Ritardi/cancellazioni e cambi volo",a:"Gli operativi possono variare per decisione della compagnia/autorità. Si applicano le policy della compagnia e le tutele di legge."},
    {cat:"hotel",q:"La tipologia di camera è garantita?",a:"È quella riportata nella conferma d'ordine. In caso di overbooking, riprotezione su struttura/camera simile o superiore, oppure cancellazione con rimborso secondo policy."},
    {cat:"hotel",q:"Check‑in/out, cauzioni, tasse di soggiorno",a:"Trovi orari e info in conferma. Alcune strutture richiedono depositi cauzionali e il pagamento in loco della tassa di soggiorno."},
    {cat:"hotel",q:"Richieste speciali (culla, intolleranze, accessibilità)",a:"Scrivici: trasmetteremo la richiesta al fornitore. La confermabilità dipende dalla disponibilità."},
    {cat:"privacy",q:"Quali dati raccogliete?",a:"Solo quelli necessari a erogare i servizi prenotati e per gli adempimenti legali."},
    {cat:"privacy",q:"Con chi condividete i miei dati?",a:"Con i fornitori coinvolti (compagnie aeree, hotel, assicurazioni, ecc.) esclusivamente per finalità legate alla prenotazione."},
    {cat:"privacy",q:"Come esercito i miei diritti privacy?",a:"Scrivi a dpo@better-bookings.com. Tempo medio di risposta: 3 giorni."},
  ],
  ES:[
    {cat:"payments",q:"¿Qué métodos de pago aceptáis?",a:"Tarjeta, transferencia bancaria y PayPal."},
    {cat:"payments",q:"¿Cuándo pago?",a:"Anticipo inmediato y saldo hasta 45 días antes de la salida, salvo indicación distinta."},
    {cat:"payments",q:"¿Qué incluye el precio?",a:"Lo indicado en 'Incluido en el precio' de la oferta/confirmación. Lo no incluido (tasas locales, city tax, resort fee, equipaje extra, traslados, recargos de combustible) se especifica en la oferta."},
    {cat:"docs",q:"¿Qué recibo tras reservar?",a:"Confirmación de reserva inmediata. Bono de hotel ~7 días antes. Vuelos con nosotros: e‑ticket con horarios, PNR y franquicia de equipaje. Entradas de eventos: digitales del organizador normalmente 3 días antes."},
    {cat:"docs",q:"¿Cuándo recibo la documentación final?",a:"Bono de hotel ~7 días antes. Vuelos: datos en el e‑ticket; check‑in y tarjetas de embarque con la aerolínea. Eventos: entradas digitales generalmente 3 días antes."},
    {cat:"docs",q:"¿Qué documentos necesito?",a:"Depende del destino. En general, un documento válido; algunos países requieren pasaporte con validez residual y/o visado. El viajero verifica requisitos."},
    {cat:"changes",q:"¿Cuáles son las políticas de cancelación?",a:"Cambian según producto y proveedor. Siempre las verás en la oferta y en tu confirmación."},
    {cat:"changes",q:"¿Cómo pido un cambio?",a:"Escríbenos. Los cambios pueden conllevar suplementos; en vuelos casi siempre hay cargos de cambio."},
    {cat:"flights",q:"¿Equipaje incluido?",a:"Depende de la tarifa. Algunas incluyen solo bolso personal o cabina; equipaje adicional se compra aparte."},
    {cat:"flights",q:"Check‑in y tarjetas de embarque",a:"Se hacen directamente con la aerolínea usando los códigos del e‑ticket."},
    {cat:"flights",q:"Retrasos/cancelaciones y cambios de horario",a:"Los horarios pueden variar por decisión de la aerolínea/autoridades. Aplican las políticas de la aerolínea y la normativa vigente."},
    {cat:"hotel",q:"¿Se garantiza el tipo de habitación?",a:"El indicado en tu confirmación. En overbooking: reubicación similar o superior, o cancelación con reembolso según política."},
    {cat:"hotel",q:"Check‑in/out, depósitos, tasas locales",a:"Horarios e info en la confirmación. Algunos alojamientos piden depósito y el pago in situ de la tasa turística."},
    {cat:"hotel",q:"Peticiones especiales (cuna, intolerancias, accesibilidad)",a:"Escríbenos: trasladaremos la petición al proveedor. La confirmación depende de la disponibilidad."},
    {cat:"privacy",q:"¿Qué datos recogéis?",a:"Solo los necesarios para prestar los servicios reservados y cumplir obligaciones legales."},
    {cat:"privacy",q:"¿Con quién compartís mis datos?",a:"Con los proveedores implicados exclusivamente para los fines relacionados con la reserva."},
    {cat:"privacy",q:"¿Cómo ejerzo mis derechos de privacidad?",a:"Escribe a dpo@better-bookings.com. Tiempo medio de respuesta: 3 días."},
  ],
  FR:[
    {cat:"payments",q:"Quels moyens de paiement acceptez-vous?",a:"Carte, virement et PayPal."},
    {cat:"payments",q:"Quand dois-je payer?",a:"Acompte immédiat et solde 45 jours avant le départ, sauf indication contraire."},
    {cat:"payments",q:"Qu'est-ce qui est inclus dans le prix?",a:"Ce qui est indiqué dans 'Inclus dans le prix' de l'offre/confirmation. Les éléments non inclus sont précisés dans l'offre."},
    {cat:"docs",q:"Que reçois-je après la réservation?",a:"Confirmation immédiate. Bon hôtel ~7 jours avant. Vols chez nous: e‑ticket avec horaires, PNR et franchise. Billets d'événements: numériques de l'organisateur généralement 3 jours avant."},
    {cat:"docs",q:"Quand recevrai-je les documents finaux?",a:"Bon hôtel ~7 jours avant. Vols: données dans l'e‑ticket; enregistrement et cartes d'embarquement avec la compagnie. Événements: billets numériques généralement 3 jours avant."},
    {cat:"docs",q:"Quels documents sont nécessaires?",a:"Selon la destination. En général une pièce d'identité valide; certains pays exigent un passeport et/ou un visa. Le voyageur vérifie les exigences d'entrée."},
    {cat:"changes",q:"Quelles sont les politiques d'annulation?",a:"Elles varient selon le produit et le fournisseur. Elles sont toujours indiquées dans l'offre et la confirmation."},
    {cat:"changes",q:"Comment demander une modification?",a:"Écrivez-nous. Des frais peuvent s'appliquer selon les fournisseurs; pour les vols, des frais de changement sont presque toujours requis."},
    {cat:"flights",q:"Bagages inclus?",a:"Selon le tarif. Certains incluent seulement un bagage cabine; les bagages supplémentaires sont payants."},
    {cat:"flights",q:"Enregistrement et cartes d'embarquement",a:"Directement avec la compagnie aérienne en utilisant les codes de votre e‑ticket."},
    {cat:"flights",q:"Retards/annulations et changements d'horaires",a:"Les horaires peuvent évoluer. Les politiques officielles et la loi s'appliquent."},
    {cat:"hotel",q:"Le type de chambre est-il garanti?",a:"Comme indiqué dans votre confirmation. En cas de surbooking: relogement similaire ou supérieur, ou annulation avec remboursement."},
    {cat:"hotel",q:"Check-in/out, cautions, taxe de séjour",a:"Horaires et infos dans votre confirmation. Certains établissements exigent un dépôt et le paiement de la taxe de séjour sur place."},
    {cat:"hotel",q:"Demandes spéciales (lit bébé, intolérances, accessibilité)",a:"Écrivez-nous: nous transmettrons au fournisseur. La confirmation dépend des disponibilités."},
    {cat:"privacy",q:"Quelles données collectez-vous?",a:"Uniquement celles nécessaires à la prestation des services et aux obligations légales."},
    {cat:"privacy",q:"Avec qui partagez-vous mes données?",a:"Avec les fournisseurs concernés exclusivement pour les besoins liés à la réservation."},
    {cat:"privacy",q:"Comment exercer mes droits RGPD?",a:"Écrivez à dpo@better-bookings.com. Délai moyen: 3 jours."},
  ],
  DE:[
    {cat:"payments",q:"Welche Zahlungsmethoden akzeptiert ihr?",a:"Karte, Überweisung und PayPal."},
    {cat:"payments",q:"Wann zahle ich?",a:"Anzahlung sofort, Restzahlung bis 45 Tage vor Abreise, sofern nicht anders angegeben."},
    {cat:"payments",q:"Was ist im Preis enthalten?",a:"Alles, was unter 'Im Preis enthalten' aufgeführt ist. Nicht enthaltene Positionen sind im Angebot angegeben."},
    {cat:"docs",q:"Was erhalte ich nach der Buchung?",a:"Buchungsbestätigung sofort. Hotelvoucher ~7 Tage vor Abreise. Flüge über uns: E‑Ticket mit Zeiten, PNR und Freigepäck. Eventtickets: digital vom Veranstalter meist 3 Tage vorher."},
    {cat:"docs",q:"Wann erhalte ich die endgültigen Unterlagen?",a:"Hotelvoucher ~7 Tage vorher. Flüge: Daten im E‑Ticket; Check‑in und Bordkarten bei der Airline. Events: digitale Tickets meist 3 Tage vorher."},
    {cat:"docs",q:"Welche Reisedokumente brauche ich?",a:"Abhängig vom Reiseziel. In der Regel ein gültiges Ausweisdokument; manche Länder verlangen Reisepass und/oder Visum."},
    {cat:"changes",q:"Wie sind die Stornobedingungen?",a:"Je nach Produkt und Anbieter unterschiedlich. Sie stehen immer im Angebot und in der Bestätigung."},
    {cat:"changes",q:"Wie fordere ich eine Änderung an?",a:"Schreiben Sie uns. Änderungen können Gebühren verursachen; bei Flügen fallen fast immer Airline-Änderungsgebühren an."},
    {cat:"flights",q:"Ist Gepäck inklusive?",a:"Abhängig vom Tarif. Manche beinhalten nur Kabinengepäck; zusätzliches Gepäck ist kostenpflichtig."},
    {cat:"flights",q:"Check‑in und Bordkarten",a:"Erfolgen direkt bei der Fluggesellschaft mit den Codes aus dem E‑Ticket."},
    {cat:"flights",q:"Verspätungen/Annullierungen und Flugplanänderungen",a:"Flugzeiten können sich ändern. Es gelten die Airline‑Regeln und gesetzlichen Ansprüche."},
    {cat:"hotel",q:"Ist der Zimmertyp garantiert?",a:"Wie in Ihrer Auftragsbestätigung. Bei Überbuchung: Umbuchung in ähnliches oder besseres Zimmer, oder Stornierung mit Erstattung."},
    {cat:"hotel",q:"Check‑in/out, Kautionen, Kurtaxen",a:"Zeiten und Infos stehen in der Bestätigung. Manche Unterkünfte verlangen Kautionen und Kurtaxe vor Ort."},
    {cat:"hotel",q:"Sonderwünsche (Babybett, Unverträglichkeiten, Barrierefreiheit)",a:"Schreiben Sie uns: Wir leiten den Wunsch an den Anbieter weiter."},
    {cat:"privacy",q:"Welche Daten erhebt ihr?",a:"Nur die zur Leistungserbringung und zur Erfüllung gesetzlicher Pflichten notwendigen Daten."},
    {cat:"privacy",q:"Mit wem teilt ihr meine Daten?",a:"Mit beteiligten Anbietern ausschließlich für buchungsbezogene Zwecke."},
    {cat:"privacy",q:"Wie übe ich meine Datenschutzrechte aus?",a:"Schreiben Sie an dpo@better-bookings.com. Durchschnittliche Antwortzeit: 3 Tage."},
  ],
  NL:[
    {cat:"payments",q:"Welke betaalmethoden accepteren jullie?",a:"Kaart, overschrijving en PayPal."},
    {cat:"payments",q:"Wanneer betaal ik?",a:"Aanbetaling meteen en saldo tot 45 dagen voor vertrek, tenzij anders vermeld."},
    {cat:"payments",q:"Wat is inbegrepen in de prijs?",a:"Wat vermeld staat onder 'Inbegrepen in de prijs'. Niet-inbegrepen items worden in de aanbieding vermeld."},
    {cat:"docs",q:"Wat ontvang ik na de boeking?",a:"Boekingsbevestiging direct. Hotelvoucher ~7 dagen voor vertrek. Vluchten via ons: e‑ticket met tijden, PNR en bagagevrijdom. Eventtickets: digitaal van de organisator meestal 3 dagen vooraf."},
    {cat:"docs",q:"Wanneer ontvang ik de definitieve documenten?",a:"Hotelvoucher ~7 dagen vooraf. Vluchten: gegevens in het e‑ticket; inchecken en boardingpassen bij de airline. Events: digitale tickets meestal 3 dagen vooraf."},
    {cat:"docs",q:"Welke reisdocumenten heb ik nodig?",a:"Afhankelijk van bestemming. In het algemeen een geldig identiteitsdocument; sommige landen vereisen paspoort en/of visum."},
    {cat:"changes",q:"Wat zijn de annuleringsvoorwaarden?",a:"Verschillen per product en leverancier. Je vindt ze altijd in de aanbieding en in je bevestiging."},
    {cat:"changes",q:"Hoe vraag ik een wijziging aan?",a:"Schrijf ons. Wijzigingen kunnen toeslagen meebrengen; voor vluchten zijn airline-wijzigingskosten bijna altijd van toepassing."},
    {cat:"flights",q:"Is bagage inbegrepen?",a:"Afhankelijk van het tarief. Sommige bevatten alleen handbagage; extra bagage is betalend."},
    {cat:"flights",q:"Inchecken en instapkaarten",a:"Rechtstreeks bij de luchtvaartmaatschappij met de codes in je e‑ticket."},
    {cat:"flights",q:"Vertragingen/annuleringen en schemawijzigingen",a:"Schema's kunnen wijzigen. Airline-beleid en wettelijke bescherming zijn van toepassing."},
    {cat:"hotel",q:"Wordt het kamertype gegarandeerd?",a:"Zoals vermeld in je orderbevestiging. Bij overboeking: herboeking naar vergelijkbare kamer, of annulering met terugbetaling."},
    {cat:"hotel",q:"Check-in/out, borg, toeristenbelasting",a:"Tijden en info staan in de bevestiging. Sommige accommodaties vragen een borg en lokale toeristenbelasting ter plaatse."},
    {cat:"hotel",q:"Speciale wensen (babybed, intoleranties, toegankelijkheid)",a:"Schrijf ons: we sturen het verzoek door naar de leverancier."},
    {cat:"privacy",q:"Welke gegevens verzamelen jullie?",a:"Alleen wat nodig is om de geboekte diensten te leveren en aan wettelijke verplichtingen te voldoen."},
    {cat:"privacy",q:"Met wie delen jullie mijn gegevens?",a:"Met betrokken leveranciers uitsluitend voor boekingsdoeleinden."},
    {cat:"privacy",q:"Hoe oefen ik mijn privacyrechten uit?",a:"Schrijf naar dpo@better-bookings.com. Gemiddelde reactietijd: 3 dagen."},
  ],
};

/* ─── SUPPORT TAB ────────────────────────────────────── */
// Testi della scheda Aiuto (nuova grafica B).
const HELP_UI = {
  EN:{chat:"Chat with Bettie",chatSub:"Answers right away, even at night",topics:"Topics",write:"Send a written request",prefilled:"Name, email and booking reference are already filled in.",another:"Send another request"},
  IT:{chat:"Chatta con Bettie",chatSub:"Risponde subito, anche di notte",topics:"Argomenti",write:"Invia una richiesta scritta",prefilled:"Nome, email e riferimento sono già compilati.",another:"Invia un’altra richiesta"},
  ES:{chat:"Chatea con Bettie",chatSub:"Responde al momento, incluso de noche",topics:"Temas",write:"Enviar una solicitud por escrito",prefilled:"Nombre, email y referencia ya están rellenados.",another:"Enviar otra solicitud"},
  FR:{chat:"Discuter avec Bettie",chatSub:"Répond tout de suite, même la nuit",topics:"Sujets",write:"Envoyer une demande écrite",prefilled:"Nom, e-mail et référence sont déjà remplis.",another:"Envoyer une autre demande"},
  DE:{chat:"Mit Bettie chatten",chatSub:"Antwortet sofort, auch nachts",topics:"Themen",write:"Schriftliche Anfrage senden",prefilled:"Name, E-Mail und Buchungsnummer sind schon ausgefüllt.",another:"Weitere Anfrage senden"},
  NL:{chat:"Chat met Bettie",chatSub:"Antwoordt direct, ook ’s nachts",topics:"Onderwerpen",write:"Schriftelijk verzoek sturen",prefilled:"Naam, e-mail en boekingsnummer zijn al ingevuld.",another:"Nog een verzoek sturen"},
  RO:{chat:"Vorbește cu Bettie",chatSub:"Răspunde imediat, chiar și noaptea",topics:"Subiecte",write:"Trimite o cerere scrisă",prefilled:"Numele, emailul și referința sunt deja completate.",another:"Trimite o altă cerere"},
};

function Support({b,lang}){
  const t = T[lang]||T.EN;
  const [query,setQuery]   = useState("");
  const [activeCat,setActiveCat] = useState("");
  const [openIdx,setOpenIdx]     = useState(null);
  const [showAll,setShowAll]     = useState(false);
  const [formSent,setFormSent]   = useState(false);
  const [sending,setSending]     = useState(false);
  const [form,setForm]           = useState({name:b.guestnamefull||"",email:arr1(b.guestEmail)||"",booking:b.bookingReference||"",topic:"payments",msg:""});

  const normalize = s => { if(!s) return ""; const n=s.normalize("NFD"); let r=""; for(let i=0;i<n.length;i++){const c=n.charCodeAt(i); if(c<0x0300||c>0x036f) r+=n[i];} return r.toLowerCase(); };
  const faqs = FAQ_DATA[lang]||FAQ_DATA.EN;

  const filtered = faqs.filter(f=>{
    const matchCat = !activeCat || f.cat===activeCat;
    const matchQ   = !query || normalize(f.q).includes(normalize(query)) || normalize(f.a).includes(normalize(query));
    return matchCat && matchQ;
  });

  const MAX = 6;
  const visible = (showAll||query||activeCat) ? filtered : filtered.slice(0,MAX);

  const cats = [
    {id:"payments",icon:<Ico name="bb-card" size={16}/>,label:t.catPayments},
    {id:"changes", icon:<Ico name="bb-edit" size={16}/>,label:t.catChanges},
    {id:"docs",    icon:<Ico name="bb-attachment" size={16}/>,label:t.catDocs},
    {id:"flights", icon:<Ico name="bb-flight" size={16}/>,label:t.catFlights},
    {id:"hotel",   icon:<Ico name="bb-hotel" size={16}/>,label:t.catHotels},
    {id:"privacy", icon:<Ico name="bb-lock" size={16}/>,label:t.catPrivacy},
  ];

  const topics = [
    {v:"payments",l:t.topicPayments},{v:"changes",l:t.topicChanges},
    {v:"docs",l:t.topicDocs},{v:"travel",l:t.topicTravel},{v:"other",l:t.topicOther},
  ];

  const handleSubmit = async e => {
    e.preventDefault();
    setSending(true);
    try {
      const fd = new FormData();
      fd.append("name", form.name);
      fd.append("email", form.email);
      fd.append("booking", form.booking);
      fd.append("topic", form.topic);
      fd.append("message", form.msg);
      await fetch("/manage/api/form-proxy.php",{
        method:"POST",body:fd,headers:{Accept:"application/json"}
      });
      setFormSent(true);
      setForm(f=>({...f,msg:"",topic:"payments"}));
    } catch(err){ console.error(err); }
    setSending(false);
  };

  const inp = {
    width:"100%",padding:"10px 14px",borderRadius:9,
    border:`1px solid ${C.border}`,fontFamily:"'Poppins',sans-serif",
    fontSize:".85rem",outline:"none",color:C.dark,background:C.white,
  };

  const hu = HELP_UI[lang]||HELP_UI.EN;
  const [wOpen,setWOpen] = useState(false);
  const H2 = {margin:"10px 0 0",fontSize:".8rem",fontWeight:600,color:C.mid,textTransform:"uppercase",letterSpacing:".06em"};
  const CARD = {background:C.white,border:"1px solid "+C.border,borderRadius:16};
  const chip = on => ({height:40,padding:"0 14px",borderRadius:20,border:"1px solid "+(on?C.peachBorder:C.border),background:on?C.orangeLight:C.white,color:on?C.orange:C.navy,fontFamily:"inherit",fontSize:".8rem",fontWeight:on?600:500,cursor:"pointer",display:"inline-flex",alignItems:"center",gap:6});
  const chan = {height:48,borderRadius:14,background:C.white,border:"1px solid "+C.border,color:C.navy,fontSize:".88rem",fontWeight:600,display:"flex",alignItems:"center",justifyContent:"center",gap:8,textDecoration:"none"};

  return <Wrap ch={<div style={{maxWidth:720,margin:"0 auto",textAlign:"left",display:"flex",flexDirection:"column",gap:12}}>
    <button onClick={()=>{ if(window.BBChat&&window.BBChat.open) window.BBChat.open(); }}
      style={{background:C.orange,color:"#fff",border:"none",borderRadius:16,padding:16,display:"flex",gap:12,alignItems:"center",cursor:"pointer",fontFamily:"inherit",textAlign:"left"}}>
      <img src={`${import.meta.env.BASE_URL}wing-chat.png`} alt="" width="48" height="48" style={{flex:"none",objectFit:"contain",display:"block"}}/>
      <span style={{flex:1,display:"flex",flexDirection:"column"}}>
        <span style={{fontSize:".95rem",fontWeight:600}}>{hu.chat}</span>
        <span style={{fontSize:".75rem",color:"#FFE3D9"}}>{hu.chatSub}</span></span>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>
    </button>

    <div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:8}}>
      <a href="https://wa.me/447868261509" target="_blank" rel="noopener noreferrer" style={chan}><Ico name="bb-whatsapp" size={18}/>WhatsApp</a>
      <a href="mailto:hello@better-bookings.com" style={chan}><Ico name="bb-email" size={18}/>Email</a>
    </div>

    <label style={{display:"flex",alignItems:"center",gap:8,height:48,background:C.white,border:"1px solid "+C.border,borderRadius:24,padding:"0 16px",marginTop:8}}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.mid} strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
      <input type="search" value={query} aria-label={t.searchPh} placeholder={t.searchPh}
        onChange={e=>{setQuery(e.target.value);setShowAll(true);setOpenIdx(null);}}
        style={{flex:1,minWidth:0,border:"none",outline:"none",fontFamily:"inherit",fontSize:".88rem",color:C.dark,background:"transparent"}}/>
    </label>

    <h2 style={H2}>{hu.topics}</h2>
    <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
      {cats.map(c=><button key={c.id} style={chip(activeCat===c.id)}
        onClick={()=>{setActiveCat(activeCat===c.id?"":c.id);setShowAll(true);setOpenIdx(null);}}>{c.label}</button>)}
    </div>

    <h2 style={H2}>{t.faqTitle}</h2>
    {visible.length===0
      ? <div style={{...CARD,padding:"14px 16px",fontSize:".85rem",color:C.mid}}>{t.noResults}</div>
      : <div style={{...CARD,padding:"0 16px"}}>{visible.map((f,i)=>
          <div key={i} style={{borderBottom:i<visible.length-1?"1px solid #EEF0F4":"none"}}>
            <button onClick={()=>setOpenIdx(openIdx===i?null:i)} aria-expanded={openIdx===i}
              style={{width:"100%",display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,padding:"14px 0",border:"none",background:"none",cursor:"pointer",fontFamily:"inherit",fontSize:".88rem",fontWeight:600,color:C.dark,textAlign:"left"}}>
              <span>{f.q}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.mid} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{flex:"none",transition:"transform .2s",transform:openIdx===i?"rotate(180deg)":"none"}}><path d="M6 9l6 6 6-6"/></svg>
            </button>
            {openIdx===i&&<div style={{padding:"0 0 14px",fontSize:".84rem",color:C.mid,lineHeight:1.7}}>{f.a}</div>}
          </div>)}</div>}
    {!query&&!activeCat&&filtered.length>MAX&&
      <button onClick={()=>setShowAll(s=>!s)} style={{alignSelf:"center",border:"none",background:"none",cursor:"pointer",fontFamily:"inherit",fontSize:".88rem",fontWeight:600,color:C.orange,padding:"6px 10px"}}>
        {showAll?t.showLess:(t.showAll||"Show all").replace("{n}", filtered.length-MAX)}</button>}

    <details open={wOpen} onToggle={e=>setWOpen(e.currentTarget.open)} style={{...CARD,padding:"14px 16px",marginTop:8}}>
      <summary style={{fontSize:".95rem",fontWeight:600,color:C.navy,cursor:"pointer"}}>{hu.write}</summary>
      {formSent
        ? <div style={{padding:"1.25rem 0 .5rem",textAlign:"center"}}>
            <div style={{marginBottom:10}}><Ico name="bb-check" size={36} style={{"--bb-ico-line":C.success,"--bb-ico-fill":C.successBg}}/></div>
            <p style={{fontWeight:600,color:C.dark,margin:"0 0 12px"}}>{t.formOk}</p>
            <button onClick={()=>setFormSent(false)} style={{height:40,padding:"0 16px",borderRadius:20,border:"1px solid "+C.border,background:C.white,color:C.navy,fontFamily:"inherit",fontSize:".82rem",fontWeight:600,cursor:"pointer"}}>{hu.another}</button>
          </div>
        : <form onSubmit={handleSubmit} style={{marginTop:10}}>
            <p style={{margin:"0 0 12px",fontSize:".8rem",color:C.mid}}>{hu.prefilled}</p>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:10,marginBottom:10}}>
              <label><div style={{fontSize:".72rem",color:C.muted,marginBottom:4}}>{t.formName}</div>
                <input style={inp} required value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))}/></label>
              <label><div style={{fontSize:".72rem",color:C.muted,marginBottom:4}}>{t.formEmail}</div>
                <input style={inp} type="email" required value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))}/></label>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:10,marginBottom:10}}>
              <label><div style={{fontSize:".72rem",color:C.muted,marginBottom:4}}>{t.formBooking}</div>
                <input style={inp} value={form.booking} onChange={e=>setForm(f=>({...f,booking:e.target.value}))}/></label>
              <label><div style={{fontSize:".72rem",color:C.muted,marginBottom:4}}>{t.formTopic}</div>
                <select style={inp} value={form.topic} onChange={e=>setForm(f=>({...f,topic:e.target.value}))}>
                  {topics.map(tp=><option key={tp.v} value={tp.v}>{tp.l}</option>)}</select></label>
            </div>
            <label style={{display:"block",marginBottom:14}}><div style={{fontSize:".72rem",color:C.muted,marginBottom:4}}>{t.formMsg}</div>
              <textarea style={{...inp,minHeight:130,resize:"vertical"}} required placeholder={t.formMsgPh} value={form.msg}
                onChange={e=>setForm(f=>({...f,msg:e.target.value}))}/></label>
            <button type="submit" disabled={sending} style={{width:"100%",height:48,borderRadius:24,border:"none",background:C.orange,color:"#fff",fontFamily:"inherit",fontSize:".9rem",fontWeight:600,cursor:sending?"default":"pointer",opacity:sending?.6:1}}>
              {sending?"…":t.formSend}</button>
          </form>}
    </details>
  </div>}/>;
}



/* ─── T&C + PRIVACY LINKS PER LANGUAGE ──────────────── */
const TC_LINKS = {
  EN:"https://better-bookings.com/general/tos/T%26C_EN.pdf",
  IT:"https://better-bookings.com/general/tos/T%26C_IT.pdf",
  ES:"https://better-bookings.com/general/tos/T%26C_ES.pdf",
  FR:"https://better-bookings.com/general/tos/T%26C_FR.pdf",
  DE:"https://better-bookings.com/general/tos/T%26C_DE.pdf",
  NL:"https://better-bookings.com/general/tos/T%26C_NL.pdf",
  RO:"https://better-bookings.ro/termeni.html",
};
const PRIVACY_LINKS = {
  EN:"https://better-bookings.com/general/privacy/PRIVACY_EN.pdf",
  IT:"https://better-bookings.com/general/privacy/PRIVACY_IT.pdf",
  ES:"https://better-bookings.com/general/privacy/PRIVACY_ES.pdf",
  FR:"https://better-bookings.com/general/privacy/PRIVACY_FR.pdf",
  DE:"https://better-bookings.com/general/privacy/PRIVACY_DE.pdf",
  NL:"https://better-bookings.com/general/privacy/PRIVACY_NL.pdf",
  RO:"https://better-bookings.ro/privacy.html",
};

/* ─── APP ────────────────────────────────────────────── */
/* ─── ADD SERVICES (self-service upsell) ─────────────── */
/* Schede servite da GET /api/ext/services/{slug}. Due tipi:
   - affiliate: bottone che apre il partner (card.url) in nuova tab
   - request  : bottone che invia una richiesta al team via POST /api/ext/service-request
   Visibilità controllata lato server (SERVICES_ENABLED / ?preview=services). */
// Stringhe locali per la card noleggio auto live (Tinoleggio)
const CART = {
  EN:{loading:"Checking live availability…",none:"No live availability right now — request a quote below.",cars:"Available cars",book:"Request",sent:"Requested ✓"},
  RO:{loading:"Verificăm disponibilitatea în timp real…",none:"Nu există disponibilitate în timp real chiar acum — solicită o ofertă mai jos.",cars:"Mașini disponibile",book:"Solicită",sent:"Solicitat ✓"},
  IT:{loading:"Verifico la disponibilità…",none:"Nessuna disponibilità live al momento — richiedi un preventivo qui sotto.",cars:"Auto disponibili",book:"Richiedi",sent:"Richiesta inviata ✓"},
  ES:{loading:"Comprobando disponibilidad…",none:"Sin disponibilidad en directo ahora — solicita presupuesto abajo.",cars:"Coches disponibles",book:"Solicitar",sent:"Solicitado ✓"},
  FR:{loading:"Vérification des disponibilités…",none:"Pas de disponibilité en direct — demandez un devis ci-dessous.",cars:"Voitures disponibles",book:"Demander",sent:"Demande envoyée ✓"},
  NL:{loading:"Beschikbaarheid controleren…",none:"Geen live beschikbaarheid — vraag hieronder een offerte aan.",cars:"Beschikbare auto's",book:"Aanvragen",sent:"Aangevraagd ✓"},
  DE:{loading:"Verfügbarkeit wird geprüft…",none:"Keine Live-Verfügbarkeit — unten Angebot anfordern.",cars:"Verfügbare Autos",book:"Anfragen",sent:"Angefragt ✓"},
};

// Card noleggio auto: carica le auto reali da /api/ext/carrental e per ognuna
// invia una richiesta al team (onRequest(note)). Override anteprima: &car=BRI nell'URL.
function LiveCars({lang,onRequest,fallback}){
  const tr = CART[lang]||CART.EN;
  const [state,setState] = useState("loading");   // loading|ok|none|err
  const [cars,setCars]   = useState([]);
  const [sent,setSent]   = useState({});          // { [index]: "sending"|"sent"|"error" }
  useEffect(()=>{
    const p = new URLSearchParams(window.location.search);
    const qs = new URLSearchParams({lang});
    const cityOverride = p.get("car");            // anteprima: forza una città test (es. BRI)
    if(cityOverride) qs.set("city",cityOverride);
    fetch(`${API_CARRENTAL}/${getSlug()}?${qs.toString()}`)
      .then(r=>r.ok?r.json():{cars:[]})
      .then(d=>{ const l=Array.isArray(d?.cars)?d.cars:[]; setCars(l); setState(l.length?"ok":"none"); })
      .catch(()=>setState("err"));
  },[lang]);

  async function reqCar(i,car){
    setSent(s=>({...s,[i]:"sending"}));
    try{ await onRequest(`${car.name} — ${Number(car.price).toFixed(2)} ${car.currency||""} (${car.supplier||""})`); setSent(s=>({...s,[i]:"sent"})); }
    catch{ setSent(s=>({...s,[i]:"error"})); }
  }

  if(state==="loading") return <div style={{color:"#5b6470",fontSize:14,padding:"6px 0"}}>{tr.loading}</div>;
  if(state!=="ok") return fallback;   // niente auto live → ricade sul bottone "Richiedi"

  return <div>
    <div style={{fontSize:13,fontWeight:700,color:"#1f2730",margin:"2px 0 8px"}}>{tr.cars}</div>
    <div style={{display:"flex",flexDirection:"column",gap:8}}>
      {cars.slice(0,6).map((car,i)=>{
        const ss=sent[i];
        return <div key={i} style={{display:"flex",alignItems:"center",gap:10,
          border:"1px solid #eef0f3",borderRadius:10,padding:"8px 10px"}}>
          {car.image&&<img src={car.image} alt="" style={{width:54,height:36,objectFit:"contain"}}/>}
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontSize:14,fontWeight:600,color:"#1f2730",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{car.name}</div>
            <div style={{fontSize:12,color:"#5b6470"}}>{car.supplier}{car.onRequest?" · on request":""}</div>
          </div>
          <div style={{fontSize:15,fontWeight:700,color:"#1f2730",whiteSpace:"nowrap"}}>{Number(car.price).toFixed(0)} {car.currency}</div>
          {ss==="sent"
            ? <span style={{fontSize:12,fontWeight:600,color:"#13794a",whiteSpace:"nowrap"}}>{tr.sent}</span>
            : <button onClick={()=>reqCar(i,car)} disabled={ss==="sending"}
                style={{background:"#F15A29",color:"#fff",border:"none",padding:"7px 12px",
                  borderRadius:8,fontWeight:600,fontSize:13,cursor:ss==="sending"?"default":"pointer",opacity:ss==="sending"?.7:1,whiteSpace:"nowrap"}}>
                {tr.book}
              </button>}
        </div>;
      })}
    </div>
  </div>;
}

/* ─── CAR RENTAL FUNNEL (Tinoleggio) ─────────────────── */
const FUEL = {
  fullfull:{EN:"Full to full (return full)",RO:"Plin la plin (returnare plin)",IT:"Pieno/pieno (riconsegna col pieno)",ES:"Lleno/lleno (devolución con depósito lleno)",FR:"Plein/plein (restitution avec le plein)",NL:"Vol/vol (vol terugbrengen)",DE:"Voll/voll (voll zurückgeben)"},
  emptyempty:{EN:"Empty to empty",RO:"Gol la gol",IT:"Vuoto/vuoto",ES:"Vacío/vacío",FR:"Vide/vide",NL:"Leeg/leeg",DE:"Leer/leer"},
  fullempty:{EN:"Full, return empty",RO:"Plin, returnare gol",IT:"Pieno, riconsegna vuoto",ES:"Lleno, devolución vacío",FR:"Plein, restitution à vide",NL:"Vol, leeg terugbrengen",DE:"Voll, leer zurückgeben"},
  fullemptyrefund:{EN:"Full, unused fuel refunded",RO:"Plin, combustibilul nefolosit se rambursează",IT:"Pieno, carburante non usato rimborsato",ES:"Lleno, combustible no usado reembolsado",FR:"Plein, carburant non utilisé remboursé",NL:"Vol, ongebruikte brandstof terugbetaald",DE:"Voll, nicht genutzter Kraftstoff erstattet"},
  fullemptyfree:{EN:"Full, return empty (free)",RO:"Plin, returnare gol (gratuit)",IT:"Pieno, riconsegna vuoto (gratis)",ES:"Lleno, devolución vacío (gratis)",FR:"Plein, restitution à vide (gratuit)",NL:"Vol, leeg terugbrengen (gratis)",DE:"Voll, leer zurückgeben (gratis)"},
  halfhalf:{EN:"Half to half",RO:"Jumătate la jumătate",IT:"Metà/metà",ES:"Mitad/mitad",FR:"Moitié/moitié",NL:"Half/half",DE:"Halb/halb"},
  samelevel:{EN:"Same level",RO:"Același nivel",IT:"Stesso livello",ES:"Mismo nivel",FR:"Même niveau",NL:"Zelfde niveau",DE:"Gleicher Stand"},
  unknown:{EN:"Not specified",RO:"Nespecificat",IT:"Non specificato",ES:"No especificado",FR:"Non spécifié",NL:"Niet gespecificeerd",DE:"Nicht angegeben"},
};
function fuelLabel(p,lang){ const m=FUEL[p]; return m?(m[lang]||m.EN):(p||"—"); }
function dtLocal(ms,defH){ if(!ms) return ""; const d=new Date(ms); const z=n=>String(n).padStart(2,"0"); const hh=defH!=null?z(defH):z(d.getHours()); const mm=defH!=null?"00":z(d.getMinutes()); return `${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}T${hh}:${mm}`; }

const CF = {
  EN:{open:"Search & book a car",title:"Car rental",pickup:"Pick-up location",dropoff:"Drop-off location",same:"Drop-off same as pick-up",from:"Pick-up date & time",to:"Drop-off date & time",age:"Driver age",res:"Country of residence (ISO)",search:"Search cars",searching:"Searching…",results:"Available cars",none:"No cars available for these dates / location.",total:"Total",deposit:"Security deposit",fuel:"Fuel policy",mileage:"Mileage",unlimited:"Unlimited km",limited:"km included",extraKm:"Extra km",excess:"Insurance excess (CDW / theft)",cancel:"Cancellation policy",included:"What's included",extras:"Optional extras",onreq:"On request — confirmed by supplier",driver:"Driver details",fn:"First name",ln:"Last name",email:"Email",phone:"Phone",bdate:"Date of birth",bcountry:"Country of birth (ISO)",rcity:"City of residence",rcountry:"Country of residence (ISO)",raddr:"Address",cont:"Continue",back:"Back",toDriver:"Continue to driver details",toPay:"Continue to payment",payTitle:"Payment",payNote:"💳 Online card payment is being activated. Your car and details are saved — once enabled you'll pay securely here and the booking is confirmed instantly.",payBtn:"Pay & confirm booking",doneTitle:"Booking confirmed!",doneMsg:"You'll receive the confirmation details by email.",ref:"Booking reference",voucher:"View voucher",close:"Done",payErr:"Payment could not be completed. Please try again.",bookErr:"Payment taken but the booking is still pending — our team will confirm it shortly.",driverSel:"Main driver",choose:"— choose —",yrs:"yrs",freeCancel:"Free cancellation until",cancelFee:"Cancellation fee from",nonref:"Non-refundable",reqFields:"Please select the driver and fill email, phone and date of birth."},
  RO:{open:"Caută & rezervă o mașină",title:"Închiriere auto",pickup:"Locație preluare",dropoff:"Locație predare",same:"Predare în același loc ca preluarea",from:"Data & ora preluării",to:"Data & ora predării",age:"Vârsta șoferului",res:"Țara de reședință (ISO)",search:"Caută mașini",searching:"Se caută…",results:"Mașini disponibile",none:"Nu sunt mașini disponibile pentru aceste date / locație.",total:"Total",deposit:"Depozit de garanție",fuel:"Politică combustibil",mileage:"Kilometraj",unlimited:"Km nelimitați",limited:"km incluși",extraKm:"Km suplimentari",excess:"Franșiză asigurare (CDW / furt)",cancel:"Politică de anulare",included:"Ce este inclus",extras:"Opțiuni suplimentare",onreq:"La cerere — confirmată de furnizor",driver:"Detalii șofer",fn:"Prenume",ln:"Nume",email:"Email",phone:"Telefon",bdate:"Data nașterii",bcountry:"Țara de naștere (ISO)",rcity:"Orașul de reședință",rcountry:"Țara de reședință (ISO)",raddr:"Adresă",cont:"Continuă",back:"Înapoi",toDriver:"Continuă la detaliile șoferului",toPay:"Continuă la plată",payTitle:"Plată",payNote:"💳 Plata online cu cardul este în curs de activare. Mașina și datele tale sunt salvate — odată activată, vei plăti în siguranță aici, iar rezervarea este confirmată instant.",payBtn:"Plătește & confirmă rezervarea",doneTitle:"Rezervare confirmată!",doneMsg:"Vei primi detaliile de confirmare pe email.",ref:"Număr de rezervare",voucher:"Vezi voucherul",close:"Gata",payErr:"Plata nu a putut fi finalizată. Te rugăm să încerci din nou.",bookErr:"Plata a fost efectuată, dar rezervarea este încă în așteptare — echipa noastră o va confirma în curând.",driverSel:"Șofer principal",choose:"— alege —",yrs:"ani",freeCancel:"Anulare gratuită până la",cancelFee:"Taxă de anulare de la",nonref:"Nerambursabil",reqFields:"Te rugăm să selectezi șoferul și să completezi emailul, telefonul și data nașterii."},
  IT:{open:"Cerca e prenota un'auto",title:"Noleggio auto",pickup:"Luogo di ritiro",dropoff:"Luogo di riconsegna",same:"Riconsegna nello stesso luogo",from:"Data e ora ritiro",to:"Data e ora riconsegna",age:"Età conducente",res:"Paese di residenza (ISO)",search:"Cerca auto",searching:"Ricerca…",results:"Auto disponibili",none:"Nessuna auto disponibile per queste date / luogo.",total:"Totale",deposit:"Cauzione",fuel:"Politica carburante",mileage:"Chilometraggio",unlimited:"Km illimitati",limited:"km inclusi",extraKm:"Km extra",excess:"Franchigia (danni / furto)",cancel:"Politica di cancellazione",included:"Cosa è incluso",extras:"Extra opzionali",onreq:"Su richiesta — confermata dal fornitore",driver:"Dati conducente",fn:"Nome",ln:"Cognome",email:"Email",phone:"Telefono",bdate:"Data di nascita",bcountry:"Paese di nascita (ISO)",rcity:"Città di residenza",rcountry:"Paese di residenza (ISO)",raddr:"Indirizzo",cont:"Continua",back:"Indietro",toDriver:"Continua ai dati conducente",toPay:"Continua al pagamento",payTitle:"Pagamento",payNote:"💳 Il pagamento online con carta è in fase di attivazione. L'auto e i tuoi dati sono salvati — una volta attivo pagherai in sicurezza qui e la prenotazione sarà confermata subito.",payBtn:"Paga e conferma prenotazione",doneTitle:"Prenotazione confermata!",doneMsg:"Riceverai i dettagli della conferma via email.",ref:"Riferimento prenotazione",voucher:"Vedi voucher",close:"Fatto",payErr:"Pagamento non riuscito. Riprova.",bookErr:"Pagamento effettuato ma la prenotazione è in attesa — il nostro team la confermerà a breve.",driverSel:"Conducente principale",choose:"— scegli —",yrs:"anni",freeCancel:"Cancellazione gratuita fino al",cancelFee:"Penale di cancellazione da",nonref:"Non rimborsabile",reqFields:"Seleziona il conducente e inserisci email, telefono e data di nascita."},
  ES:{open:"Buscar y reservar un coche",title:"Alquiler de coche",pickup:"Lugar de recogida",dropoff:"Lugar de devolución",same:"Devolución en el mismo lugar",from:"Fecha y hora de recogida",to:"Fecha y hora de devolución",age:"Edad del conductor",res:"País de residencia (ISO)",search:"Buscar coches",searching:"Buscando…",results:"Coches disponibles",none:"No hay coches disponibles para estas fechas / lugar.",total:"Total",deposit:"Fianza",fuel:"Política de combustible",mileage:"Kilometraje",unlimited:"Km ilimitados",limited:"km incluidos",extraKm:"Km extra",excess:"Franquicia (daños / robo)",cancel:"Política de cancelación",included:"Qué está incluido",extras:"Extras opcionales",onreq:"Bajo petición — confirmado por el proveedor",driver:"Datos del conductor",fn:"Nombre",ln:"Apellido",email:"Email",phone:"Teléfono",bdate:"Fecha de nacimiento",bcountry:"País de nacimiento (ISO)",rcity:"Ciudad de residencia",rcountry:"País de residencia (ISO)",raddr:"Dirección",cont:"Continuar",back:"Atrás",toDriver:"Continuar a datos del conductor",toPay:"Continuar al pago",payTitle:"Pago",payNote:"💳 El pago online con tarjeta se está activando. Tu coche y tus datos están guardados — una vez activo pagarás de forma segura aquí y la reserva se confirmará al instante.",payBtn:"Pagar y confirmar reserva",doneTitle:"¡Reserva confirmada!",doneMsg:"Recibirás los detalles de la confirmación por email.",ref:"Referencia de reserva",voucher:"Ver voucher",close:"Hecho",payErr:"No se pudo completar el pago. Inténtalo de nuevo.",bookErr:"Pago realizado pero la reserva sigue pendiente — nuestro equipo la confirmará en breve.",driverSel:"Conductor principal",choose:"— elegir —",yrs:"años",freeCancel:"Cancelación gratuita hasta",cancelFee:"Penalización de cancelación desde",nonref:"No reembolsable",reqFields:"Selecciona el conductor e introduce email, teléfono y fecha de nacimiento."},
  FR:{open:"Rechercher et réserver une voiture",title:"Location de voiture",pickup:"Lieu de prise en charge",dropoff:"Lieu de restitution",same:"Restitution au même endroit",from:"Date et heure de prise en charge",to:"Date et heure de restitution",age:"Âge du conducteur",res:"Pays de résidence (ISO)",search:"Rechercher des voitures",searching:"Recherche…",results:"Voitures disponibles",none:"Aucune voiture disponible pour ces dates / ce lieu.",total:"Total",deposit:"Caution",fuel:"Politique carburant",mileage:"Kilométrage",unlimited:"Km illimités",limited:"km inclus",extraKm:"Km supplémentaires",excess:"Franchise (dommages / vol)",cancel:"Politique d'annulation",included:"Ce qui est inclus",extras:"Options",onreq:"Sur demande — confirmé par le fournisseur",driver:"Coordonnées du conducteur",fn:"Prénom",ln:"Nom",email:"Email",phone:"Téléphone",bdate:"Date de naissance",bcountry:"Pays de naissance (ISO)",rcity:"Ville de résidence",rcountry:"Pays de résidence (ISO)",raddr:"Adresse",cont:"Continuer",back:"Retour",toDriver:"Continuer vers le conducteur",toPay:"Continuer vers le paiement",payTitle:"Paiement",payNote:"💳 Le paiement en ligne par carte est en cours d'activation. Votre voiture et vos données sont enregistrées — une fois activé, vous paierez en toute sécurité ici et la réservation sera confirmée instantanément.",payBtn:"Payer et confirmer la réservation",doneTitle:"Réservation confirmée !",doneMsg:"Vous recevrez les détails de confirmation par email.",ref:"Référence de réservation",voucher:"Voir le bon",close:"Terminé",payErr:"Le paiement n'a pas pu aboutir. Veuillez réessayer.",bookErr:"Paiement effectué mais la réservation est en attente — notre équipe la confirmera sous peu.",driverSel:"Conducteur principal",choose:"— choisir —",yrs:"ans",freeCancel:"Annulation gratuite jusqu'au",cancelFee:"Frais d'annulation à partir de",nonref:"Non remboursable",reqFields:"Sélectionnez le conducteur et saisissez email, téléphone et date de naissance."},
  NL:{open:"Zoek en boek een auto",title:"Autohuur",pickup:"Ophaallocatie",dropoff:"Inleverlocatie",same:"Inleveren op dezelfde locatie",from:"Ophaaldatum en -tijd",to:"Inleverdatum en -tijd",age:"Leeftijd bestuurder",res:"Land van verblijf (ISO)",search:"Zoek auto's",searching:"Zoeken…",results:"Beschikbare auto's",none:"Geen auto's beschikbaar voor deze data / locatie.",total:"Totaal",deposit:"Borg",fuel:"Brandstofbeleid",mileage:"Kilometrage",unlimited:"Onbeperkt km",limited:"km inbegrepen",extraKm:"Extra km",excess:"Eigen risico (schade / diefstal)",cancel:"Annuleringsbeleid",included:"Wat is inbegrepen",extras:"Optionele extra's",onreq:"Op aanvraag — bevestigd door leverancier",driver:"Gegevens bestuurder",fn:"Voornaam",ln:"Achternaam",email:"E-mail",phone:"Telefoon",bdate:"Geboortedatum",bcountry:"Geboorteland (ISO)",rcity:"Woonplaats",rcountry:"Land van verblijf (ISO)",raddr:"Adres",cont:"Doorgaan",back:"Terug",toDriver:"Door naar bestuurder",toPay:"Door naar betaling",payTitle:"Betaling",payNote:"💳 Online betalen met kaart wordt geactiveerd. Je auto en gegevens zijn opgeslagen — zodra actief betaal je hier veilig en wordt de boeking direct bevestigd.",payBtn:"Betalen en boeking bevestigen",doneTitle:"Boeking bevestigd!",doneMsg:"Je ontvangt de bevestigingsgegevens per e-mail.",ref:"Boekingsreferentie",voucher:"Bekijk voucher",close:"Klaar",payErr:"Betaling kon niet worden voltooid. Probeer opnieuw.",bookErr:"Betaling ontvangen maar de boeking is nog in behandeling — ons team bevestigt deze binnenkort.",driverSel:"Hoofdbestuurder",choose:"— kies —",yrs:"jaar",freeCancel:"Gratis annuleren tot",cancelFee:"Annuleringskosten vanaf",nonref:"Niet-restitueerbaar",reqFields:"Selecteer de bestuurder en vul e-mail, telefoon en geboortedatum in."},
  DE:{open:"Auto suchen und buchen",title:"Mietwagen",pickup:"Abholort",dropoff:"Rückgabeort",same:"Rückgabe am selben Ort",from:"Abholdatum und -zeit",to:"Rückgabedatum und -zeit",age:"Alter des Fahrers",res:"Wohnsitzland (ISO)",search:"Autos suchen",searching:"Suche…",results:"Verfügbare Autos",none:"Keine Autos für diese Daten / diesen Ort verfügbar.",total:"Gesamt",deposit:"Kaution",fuel:"Tankregelung",mileage:"Kilometer",unlimited:"Unbegrenzte km",limited:"km inklusive",extraKm:"Zusätzliche km",excess:"Selbstbeteiligung (Schaden / Diebstahl)",cancel:"Stornobedingungen",included:"Was ist inbegriffen",extras:"Optionale Extras",onreq:"Auf Anfrage — vom Anbieter bestätigt",driver:"Fahrerdaten",fn:"Vorname",ln:"Nachname",email:"E-Mail",phone:"Telefon",bdate:"Geburtsdatum",bcountry:"Geburtsland (ISO)",rcity:"Wohnort",rcountry:"Wohnsitzland (ISO)",raddr:"Adresse",cont:"Weiter",back:"Zurück",toDriver:"Weiter zu Fahrerdaten",toPay:"Weiter zur Zahlung",payTitle:"Zahlung",payNote:"💳 Die Online-Kartenzahlung wird aktiviert. Ihr Auto und Ihre Daten sind gespeichert — sobald aktiv, zahlen Sie hier sicher und die Buchung wird sofort bestätigt.",payBtn:"Bezahlen und Buchung bestätigen",doneTitle:"Buchung bestätigt!",doneMsg:"Sie erhalten die Bestätigungsdetails per E-Mail.",ref:"Buchungsreferenz",voucher:"Gutschein ansehen",close:"Fertig",payErr:"Zahlung konnte nicht abgeschlossen werden. Bitte erneut versuchen.",bookErr:"Zahlung erfolgt, aber die Buchung ist noch ausstehend — unser Team bestätigt sie in Kürze.",driverSel:"Hauptfahrer",choose:"— wählen —",yrs:"Jahre",freeCancel:"Kostenlose Stornierung bis",cancelFee:"Stornogebühr ab",nonref:"Nicht erstattbar",reqFields:"Bitte Fahrer auswählen und E-Mail, Telefon und Geburtsdatum eingeben."},
};
const CFX = {
  EN:{dateErr:"Drop-off must be after pick-up, and dates can't be in the past.",all:"All",auto:"Automatic",manual:"Manual",expired:"This quote is no longer available — please search again.",seats:"seats",bags:"bags",backResults:"Back to results",zeroExc:"Zero excess",gearbox:"Gearbox",debitCard:"Debit card",step:{search:"Search",results:"Results",detail:"Details",driver:"Driver",payment:"Payment"}},
  RO:{dateErr:"Data de returnare trebuie să fie după cea de preluare, iar datele nu pot fi în trecut.",all:"Toate",auto:"Automată",manual:"Manuală",expired:"Această ofertă nu mai este disponibilă — te rugăm să cauți din nou.",seats:"locuri",bags:"bagaje",backResults:"Înapoi la rezultate",zeroExc:"Fără franșiză",gearbox:"Cutie de viteze",debitCard:"Card de debit",step:{search:"Căutare",results:"Rezultate",detail:"Detalii",driver:"Șofer",payment:"Plată"}},
  IT:{dateErr:"La riconsegna dev'essere dopo il ritiro e le date non possono essere nel passato.",all:"Tutti",auto:"Automatico",manual:"Manuale",expired:"Questa quotazione non è più disponibile — cerca di nuovo.",seats:"posti",bags:"bagagli",backResults:"Torna ai risultati",zeroExc:"Franchigia azzerata",gearbox:"Cambio",debitCard:"Carta di debito",step:{search:"Ricerca",results:"Risultati",detail:"Dettaglio",driver:"Conducente",payment:"Pagamento"}},
  ES:{dateErr:"La devolución debe ser posterior a la recogida y las fechas no pueden ser pasadas.",all:"Todos",auto:"Automático",manual:"Manual",expired:"Esta cotización ya no está disponible — busca de nuevo.",seats:"plazas",bags:"maletas",backResults:"Volver a resultados",zeroExc:"Franquicia cero",gearbox:"Cambio",debitCard:"Tarjeta de débito",step:{search:"Búsqueda",results:"Resultados",detail:"Detalles",driver:"Conductor",payment:"Pago"}},
  FR:{dateErr:"La restitution doit être après la prise en charge et les dates ne peuvent pas être passées.",all:"Tous",auto:"Automatique",manual:"Manuelle",expired:"Cette offre n'est plus disponible — veuillez rechercher à nouveau.",seats:"places",bags:"bagages",backResults:"Retour aux résultats",zeroExc:"Sans franchise",gearbox:"Boîte",debitCard:"Carte de débit",step:{search:"Recherche",results:"Résultats",detail:"Détails",driver:"Conducteur",payment:"Paiement"}},
  NL:{dateErr:"Inleveren moet na ophalen zijn en data mogen niet in het verleden liggen.",all:"Alle",auto:"Automaat",manual:"Handgeschakeld",expired:"Deze offerte is niet meer beschikbaar — zoek opnieuw.",seats:"stoelen",bags:"koffers",backResults:"Terug naar resultaten",zeroExc:"Geen eigen risico",gearbox:"Transmissie",debitCard:"Debetkaart",step:{search:"Zoeken",results:"Resultaten",detail:"Details",driver:"Bestuurder",payment:"Betaling"}},
  DE:{dateErr:"Rückgabe muss nach Abholung liegen, Daten dürfen nicht in der Vergangenheit sein.",all:"Alle",auto:"Automatik",manual:"Schaltgetriebe",expired:"Dieses Angebot ist nicht mehr verfügbar — bitte erneut suchen.",seats:"Sitze",bags:"Gepäck",backResults:"Zurück zu den Ergebnissen",zeroExc:"Ohne Selbstbeteiligung",gearbox:"Getriebe",debitCard:"Debitkarte",step:{search:"Suche",results:"Ergebnisse",detail:"Details",driver:"Fahrer",payment:"Zahlung"}},
};

// Lista paesi (ISO 3166-1 alpha-2) per i combo — set comune ai mercati BB.
const COUNTRIES = [
  ["IT","Italia / Italy"],["FR","France"],["ES","España / Spain"],["DE","Deutschland / Germany"],
  ["NL","Nederland / Netherlands"],["BE","Belgique / Belgium"],["GB","United Kingdom"],["IE","Ireland"],
  ["PT","Portugal"],["CH","Schweiz / Switzerland"],["AT","Österreich / Austria"],["LU","Luxembourg"],
  ["DK","Danmark / Denmark"],["SE","Sverige / Sweden"],["NO","Norge / Norway"],["FI","Suomi / Finland"],
  ["PL","Polska / Poland"],["CZ","Czechia"],["SK","Slovakia"],["HU","Hungary"],["RO","România / Romania"],
  ["BG","Bulgaria"],["GR","Ελλάδα / Greece"],["HR","Hrvatska / Croatia"],["SI","Slovenia"],["EE","Estonia"],
  ["LV","Latvia"],["LT","Lithuania"],["MT","Malta"],["CY","Cyprus"],["IS","Iceland"],
  ["US","United States"],["CA","Canada"],["AU","Australia"],["NZ","New Zealand"],["BR","Brazil"],
  ["AR","Argentina"],["MX","Mexico"],["JP","Japan"],["CN","China"],["IN","India"],["AE","UAE"],
  ["MA","Morocco"],["TR","Türkiye / Turkey"],["RU","Russia"],["ZA","South Africa"],
];

const cfInp={width:"100%",padding:"9px 11px",border:"1px solid #d7dce2",borderRadius:9,fontSize:14,boxSizing:"border-box",background:"#fff",color:"#1f2730",fontFamily:"'Poppins',sans-serif"};
const cfLbl={fontSize:12,fontWeight:600,color:"#5b6470",margin:"0 0 4px",display:"block"};

function AirportPicker({value,onPick,placeholder}){
  const [q,setQ]=useState(value||"");
  const [sugg,setSugg]=useState([]);
  const [open,setOpen]=useState(false);
  useEffect(()=>{ setQ(value||""); },[value]);
  function onChange(v){
    setQ(v); onPick(null,v); setOpen(true);
    if(!v||v.length<2){ setSugg([]); return; }
    fetch(`${API_CARRENTAL}/airports?q=${encodeURIComponent(v)}`).then(r=>r.json())
      .then(d=>setSugg((d.airports||[]).slice(0,8))).catch(()=>setSugg([]));
  }
  return <div style={{position:"relative"}}>
    <input value={q} placeholder={placeholder} onChange={e=>onChange(e.target.value)} onFocus={()=>setOpen(true)} style={cfInp}/>
    {open&&sugg.length>0&&<div style={{position:"absolute",zIndex:5,top:"100%",left:0,right:0,background:"#fff",
      border:"1px solid #d7dce2",borderRadius:9,marginTop:4,maxHeight:220,overflowY:"auto",boxShadow:"0 6px 18px rgba(0,0,0,.10)"}}>
      {sugg.map(a=><div key={a.id} onClick={()=>{onPick(a.id,a.name);setQ(a.name);setOpen(false);}}
        style={{padding:"8px 11px",fontSize:13,cursor:"pointer",borderBottom:"1px solid #f1f3f6"}}>
        {a.iata?`✈ ${a.iata} · `:""}{a.name}</div>)}
    </div>}
  </div>;
}

// Carica Stripe.js una sola volta e risolve con window.Stripe
function loadStripeJs(){
  return new Promise((res)=>{
    if(window.Stripe) return res(window.Stripe);
    const ex=document.getElementById("stripe-js");
    if(ex){ ex.addEventListener("load",()=>res(window.Stripe)); return; }
    const s=document.createElement("script");
    s.id="stripe-js"; s.src="https://js.stripe.com/v3/";
    s.onload=()=>res(window.Stripe); s.onerror=()=>res(null);
    document.body.appendChild(s);
  });
}

function CarRentalFlow({b,lang,onClose}){
  const cf = CF[lang]||CF.EN;
  // Modalità STAFF (prenota a netto come BB): ?staff=<chiave> nell'URL, validata dal server.
  const staffKey=(getQ("staff")||"").trim(); const staffMode=!!staffKey;
  const SFX={EN:{badge:"Staff · net",pay:"Book as Better Bookings",note:"Net price, no charge — the supplier invoices Better Bookings. Registered on the booking; no customer email.",net:"NET"},
             IT:{badge:"Staff · netto",pay:"Prenota come Better Bookings",note:"Prezzo netto, nessun addebito — il fornitore fattura Better Bookings. Registrato sulla prenotazione, senza email al cliente.",net:"NETTO"}};
  const sfx=SFX[lang]||SFX.EN;
  const carNet=(c)=> staffMode&&c&&c.priceNet!=null?c.priceNet:(c&&c.price);
  const cfx = CFX[lang]||CFX.EN;
  const money=(m)=> m&&m.amount!=null ? `${Number(m.amount).toFixed(2)} ${m.currency||""}` : "—";
  const carOverride = new URLSearchParams(window.location.search).get("car")||"";
  // residenza: paese ospite se noto, altrimenti presunzione dalla lingua della prenotazione
  const langCC = ({IT:"IT",ES:"ES",FR:"FR",NL:"NL",DE:"DE",EN:"GB"})[lang] || "";
  const defCC = b.customerCountry || langCC || "IT";

  const [pickupId,setPickupId]=useState(""); const [pickupLabel,setPickupLabel]=useState("");
  const [sameDrop,setSameDrop]=useState(true);
  const [dropId,setDropId]=useState(""); const [dropLabel,setDropLabel]=useState("");
  // ritiro = arrivo del volo (ARRIVAL 1), riconsegna = partenza del ritorno (DEPARTURE 2),
  // con l'ORARIO reale del volo. Solo in assenza di volo si usa check-in/out hotel con
  // orario di default 10:00 (le date hotel non hanno un orario significativo).
  const [pDate,setPDate]=useState((b.Arrival1?dtLocal(b.Arrival1):dtLocal(b.checkIn,10))||"");
  const [dDate,setDDate]=useState((b.departure2?dtLocal(b.departure2):dtLocal(b.checkOut,10))||"");
  const [residence,setResidence]=useState(defCC);

  const [step,setStep]=useState("search");
  const [busy,setBusy]=useState(false);
  const [cars,setCars]=useState([]);
  const [sel,setSel]=useState(null); const [detail,setDetail]=useState(null);
  const [extras,setExtras]=useState({});   // { [code]: {name, price} } extra selezionati
  const [searchErr,setSearchErr]=useState("");   // validazione date
  const [detailErr,setDetailErr]=useState(false); // quotazione scaduta/non disponibile
  const [filterTx,setFilterTx]=useState("");     // filtro cambio: ""|automatic|manual
  const [filterZeroExc,setFilterZeroExc]=useState(false); // filtro franchigia azzerata
  const [filterDebit,setFilterDebit]=useState(false);     // filtro carta di debito accettata

  // Conducente = SOLO viaggiatori ADULTI dalla sezione "Tutti i Viaggiatori".
  const _ad=(b.adults||0)+(b.addroom?(b.adults2||0):0);
  const _ch=(b.child||0)+(b.addroom?(b.child2||0):0);
  const _ba=(b.baby||0)+(b.addroom?(b.baby2||0):0);
  const _allTrav = parseTravellers(b.TravellerDetails, b.checkIn, {adults:_ad,child:_ch,baby:_ba});
  const adults = _allTrav.filter(t=>t.ageType==="adult");
  // Pax = persone reali (tutte occupano un posto in auto). La lista viaggiatori
  // parsata è la fonte autoritativa: spesso i contatori numerici (Adults/Child/
  // Infant) sono vuoti mentre i nomi stanno nel testo "Travellers Details".
  // Prendo il massimo tra lista parsata e somma contatori → filtro posti corretto.
  const paxCount = Math.max(_allTrav.length, _ad+_ch+_ba);
  const dobToStr=(dob)=> dob?`${dob.y}-${String(dob.m).padStart(2,"0")}-${String(dob.d).padStart(2,"0")}`:"";
  const dobToAge=(dob)=>{ if(!dob) return null; const bd=new Date(dob.y,dob.m-1,dob.d); const a=Math.floor((Date.now()-bd)/(365.25*864e5)); return (a>0&&a<120)?a:null; };

  const [driverIdx,setDriverIdx]=useState(-1);
  const [age,setAge]=useState("30");
  const [driver,setDriver]=useState({name:"",surname:"",birth_country:defCC,residence_city:"",
    residence_country:defCC,residence_address:b.bookerAddress||"",
    email:(b.guestEmail&&b.guestEmail[0])||"",phone:(b.guestTelephone&&b.guestTelephone[0])||"",birth_date:""});

  function selectDriver(idx){
    setDriverIdx(idx);
    const tr=adults[idx];
    if(!tr) return;
    const a=dobToAge(tr.dob); if(a) setAge(String(a));
    setDriver(d=>({...d,name:tr.firstName||"",surname:tr.lastName||"",birth_date:dobToStr(tr.dob)||d.birth_date}));
  }
  // preseleziona il primo adulto come conducente
  useEffect(()=>{ if(adults.length) selectDriver(0); },[]);

  // codice IATA da un campo aeroporto "IATA Nome" (es. "SKG Thessaloniki" → "SKG")
  const iataOf=(s)=> String(s||"").trim().split(/\s+/)[0].toUpperCase();
  useEffect(()=>{
    // i campi aeroporto sono "IATA Nome": la ricerca vuole il solo codice IATA o il
    // solo nome → provo prima il codice, poi i fallback.
    const resolveAirport = async (raw, cityFallback)=>{
      if(!raw) return null;
      const tries = [...new Set([iataOf(raw), raw, cityFallback].filter(Boolean))];
      for(const q of tries){
        try{
          const d=await fetch(`${API_CARRENTAL}/airports?q=${encodeURIComponent(q)}`).then(r=>r.json());
          const a=(d.airports||[])[0];
          if(a) return a;
        }catch{}
      }
      return null;
    };
    (async()=>{
      // ritiro = aeroporto di arrivo del volo (ARRIVAL 1) o override/destinazione
      const pickRaw = carOverride || b.ArrivalAirport || b.destination || b.city || "";
      const pa = await resolveAirport(pickRaw, b.city);
      if(pa){ setPickupId(pa.id); setPickupLabel(pa.name); }
      // Volo MULTITRATTA: riparte da un aeroporto diverso (FROM 2 = b.DepartureAirport2)
      // da quello di arrivo → riconsegna in un luogo diverso. Disattivo "stesso luogo" e
      // pre-imposto l'aeroporto di ripartenza. (Salto in anteprima &car=, città forzata.)
      if(!carOverride){
        const depRaw = b.DepartureAirport2 || "";
        if(depRaw && iataOf(depRaw) && iataOf(depRaw)!==iataOf(pickRaw)){
          const da = await resolveAirport(depRaw, null);
          if(da){ setSameDrop(false); setDropId(da.id); setDropLabel(da.name); }
        }
      }
    })();
  },[]);

  async function runSearch(){
    if(!pickupId||!pDate||!dDate){ return; }
    // validazione date: riconsegna dopo ritiro, niente passato (margine 1 min)
    const now=Date.now(); const tp=new Date(pDate).getTime(), td=new Date(dDate).getTime();
    if(!(td>tp) || tp < now-60000){ setSearchErr(cfx.dateErr); return; }
    setSearchErr(""); setFilterTx(""); setFilterZeroExc(false); setFilterDebit(false);
    setBusy(true);
    try{
      const r=await fetch(`${API_CARRENTAL}/search`,{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({pickup_id:pickupId,dropoff_id:sameDrop?pickupId:dropId,
          pickup_date:pDate+":00",dropoff_date:dDate+":00",age,residence,lang,category:"CAR",
          pax:paxCount})});
      const d=await r.json(); setCars(Array.isArray(d.cars)?d.cars:[]);
    }catch{ setCars([]); } finally{ setBusy(false); setStep("results"); }
  }
  async function openDetail(car){
    setSel(car); setDetail(null); setDetailErr(false); setStep("detail"); setBusy(true);
    try{
      const r=await fetch(`${API_CARRENTAL}/quote/${encodeURIComponent(car.id)}?lang=${lang}`);
      if(!r.ok){ setDetailErr(true); }
      else setDetail(await r.json());
    }catch{ setDetailErr(true); } finally{ setBusy(false); }
  }
  function gotoPay(){
    const d=driver;
    if(!d.name||!d.surname||!d.email||!d.phone||!d.birth_date){ alert(cf.reqFields); return; }
    setStep("payment");
  }

  // ── Pagamento Stripe ──
  const [pi,setPi]=useState(null);          // {client_secret, publishable_key, payment_intent_id, amount, currency}
  const [payErr,setPayErr]=useState("");
  const [paying,setPaying]=useState(false);
  const [confirmed,setConfirmed]=useState(null);
  const stripeRef=useRef(null); const elementsRef=useRef(null);

  useEffect(()=>{
    if(step!=="payment"||pi||!sel||staffMode) return;
    let dead=false;
    (async()=>{
      setPayErr("");
      try{
        const codes=Object.keys(extras);
        const r=await fetch(`${API_CARRENTAL}/payment-intent`,{method:"POST",headers:{"Content-Type":"application/json"},
          body:JSON.stringify({slug:getSlug(),quote_id:sel.id,extras:codes,lang})});
        if(!r.ok) throw new Error("init");
        const d=await r.json(); if(dead) return; setPi(d);
        const SF=await loadStripeJs(); if(dead||!SF) return;
        const stripe=SF(d.publishable_key); stripeRef.current=stripe;
        const elements=stripe.elements({clientSecret:d.client_secret}); elementsRef.current=elements;
        const el=elements.create("payment");
        setTimeout(()=>{ if(!dead&&document.getElementById("bb-pay-el")) el.mount("#bb-pay-el"); },30);
      }catch(e){ if(!dead) setPayErr(cf.payErr); }
    })();
    return ()=>{dead=true;};
  },[step]);

  async function payAndBook(){
    if(!stripeRef.current||!elementsRef.current||!pi) return;
    setPaying(true); setPayErr("");
    try{
      const {error,paymentIntent}=await stripeRef.current.confirmPayment({elements:elementsRef.current,redirect:"if_required"});
      if(error){ setPayErr(error.message||cf.payErr); setPaying(false); return; }
      if(!paymentIntent||(paymentIntent.status!=="requires_capture"&&paymentIntent.status!=="succeeded")){ setPayErr(cf.payErr); setPaying(false); return; }
      const codes=Object.keys(extras);
      const arrival=b.flight?{transportation_code:1,number:""}:{};
      const r=await fetch(`${API_CARRENTAL}/book`,{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({payment_intent_id:pi.payment_intent_id,quote_id:sel.id,customer:driver,extras:codes,arrival,lang,
          slug:getSlug(),car_name:sel.name,pickup_date:pDate+":00",dropoff_date:dDate+":00",booking_ref:b.bookingReference})});
      if(!r.ok) throw new Error("book");
      const d=await r.json(); setConfirmed(d); setStep("done");
    }catch(e){ setPayErr(cf.bookErr); }
    finally{ setPaying(false); }
  }
  // prenotazione staff a netto: niente Stripe, chiama /staff-book con la chiave
  async function staffBook(){
    setPaying(true); setPayErr("");
    try{
      const codes=Object.keys(extras);
      const arrival=b.flight?{transportation_code:1,number:""}:{};
      const r=await fetch(`${API_CARRENTAL}/staff-book`,{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({staffKey,quote_id:sel.id,customer:driver,extras:codes,arrival,lang,
          slug:getSlug(),car_name:sel.name,pickup_date:pDate+":00",dropoff_date:dDate+":00",booking_ref:b.bookingReference})});
      if(!r.ok) throw new Error("book");
      const d=await r.json(); setConfirmed(d); setStep("done");
    }catch(e){ setPayErr(cf.bookErr); } finally{ setPaying(false); }
  }

  const isMobile = typeof window!=="undefined" && window.matchMedia && window.matchMedia("(max-width:600px)").matches;
  // blocca lo scroll della pagina sotto mentre il modale è aperto
  useEffect(()=>{
    const prev=document.body.style.overflow; document.body.style.overflow="hidden";
    // nascondi il pulsante chat (copre i bottoni del modale a piena pagina su mobile)
    const op=document.querySelector(".bb-chat-opener"); const opd=op?op.style.display:"";
    if(op) op.style.display="none";
    return ()=>{document.body.style.overflow=prev; if(op) op.style.display=opd;};
  },[]);
  const overlay={position:"fixed",inset:0,background:"rgba(20,26,33,.55)",zIndex:9999,
    display:"flex",alignItems:isMobile?"stretch":"flex-start",justifyContent:"center",
    padding:isMobile?0:"4vh 12px",overflowY:isMobile?"hidden":"auto"};
  const sheet={background:"#fff",color:"#1f2730",borderRadius:isMobile?0:16,maxWidth:isMobile?"100%":560,width:"100%",
    boxShadow:"0 20px 60px rgba(0,0,0,.3)",display:"flex",flexDirection:"column",
    height:isMobile?"100%":"auto",maxHeight:isMobile?"100%":"92vh"};
  const head={display:"flex",alignItems:"center",gap:10,padding:"14px 18px",borderBottom:"1px solid #eef0f3",flexShrink:0};
  const body={padding:"16px 18px",overflowY:"auto",flex:1,minHeight:0,WebkitOverflowScrolling:"touch"};
  const foot={display:"flex",gap:10,padding:"12px 18px",borderTop:"1px solid #eef0f3",flexShrink:0};
  const primary={flex:1,background:"#F15A29",color:"#fff",border:"none",padding:"11px",borderRadius:10,fontWeight:700,fontSize:14,cursor:"pointer"};
  const ghost={background:"#eef1f5",color:"#1f2730",border:"none",padding:"11px 16px",borderRadius:10,fontWeight:600,fontSize:14,cursor:"pointer"};
  const chip=(active)=>({border:"1px solid "+(active?"#F15A29":"#d7dce2"),background:active?"#FFF2F0":"#fff",
    color:active?"#F15A29":"#5b6470",borderRadius:20,padding:"7px 13px",fontSize:12,fontWeight:600,cursor:"pointer",
    fontFamily:"'Poppins',sans-serif",whiteSpace:"nowrap"});
  const steps=["search","results","detail","driver","payment"];
  const row=(k,v)=> <div style={{display:"flex",justifyContent:"space-between",gap:12,fontSize:13,padding:"5px 0",borderBottom:"1px solid #f4f6f8"}}><span style={{color:"#5b6470"}}>{k}</span><span style={{fontWeight:600,color:"#1f2730",textAlign:"right"}}>{v}</span></div>;

  return createPortal(<div style={overlay} onClick={onClose}>
    <div style={sheet} onClick={e=>e.stopPropagation()}>
      <div style={head}>
        <Ico name="bb-car" size={22}/>
        <div style={{flex:1,fontSize:16,fontWeight:700,color:"#1f2730",display:"flex",alignItems:"center",gap:7}}>{cf.title}{staffMode&&<span style={{fontSize:10,fontWeight:800,color:"#fff",background:"#1e5aa8",borderRadius:6,padding:"2px 7px",letterSpacing:.3,textTransform:"uppercase"}}>{sfx.badge}</span>}</div>
        {step!=="done"&&<div style={{fontSize:12,color:"#5b6470",fontWeight:600,whiteSpace:"nowrap"}}>{cfx.step[step]} · {steps.indexOf(step)+1}/{steps.length}</div>}
        <button onClick={onClose} style={{background:"none",border:"none",fontSize:22,cursor:"pointer",color:"#5b6470",lineHeight:1}}>×</button>
      </div>

      {step==="search"&&<>
        <div style={body}>
          <label style={cfLbl}>{cf.pickup}</label>
          <AirportPicker value={pickupLabel} placeholder="✈ IATA / città…" onPick={(id,label)=>{setPickupId(id||"");setPickupLabel(label||"");}}/>
          <label style={{...cfLbl,marginTop:6,display:"flex",alignItems:"center",gap:6,fontWeight:500}}>
            <input type="checkbox" checked={sameDrop} onChange={e=>setSameDrop(e.target.checked)}/> {cf.same}
          </label>
          {!sameDrop&&<><label style={cfLbl}>{cf.dropoff}</label>
            <AirportPicker value={dropLabel} placeholder="✈ IATA / città…" onPick={(id,label)=>{setDropId(id||"");setDropLabel(label||"");}}/></>}
          <div style={{display:"flex",flexDirection:isMobile?"column":"row",gap:10,marginTop:10}}>
            <div style={{flex:1,minWidth:0}}><label style={cfLbl}>{cf.from}</label><input type="datetime-local" value={pDate} onChange={e=>setPDate(e.target.value)} style={cfInp}/></div>
            <div style={{flex:1,minWidth:0}}><label style={cfLbl}>{cf.to}</label><input type="datetime-local" value={dDate} onChange={e=>setDDate(e.target.value)} style={cfInp}/></div>
          </div>
          {adults.length>0&&<div style={{marginTop:10}}>
            <label style={cfLbl}>{cf.driverSel}</label>
            <select value={driverIdx} onChange={e=>selectDriver(Number(e.target.value))} style={cfInp}>
              <option value={-1} disabled>{cf.choose}</option>
              {adults.map((tr,i)=><option key={i} value={i}>{tr.firstName} {tr.lastName}{dobToAge(tr.dob)?` · ${dobToAge(tr.dob)} ${cf.yrs}`:""}</option>)}
            </select>
          </div>}
          <div style={{marginTop:10}}>
            <label style={cfLbl}>{cf.res}</label>
            <select value={residence} onChange={e=>setResidence(e.target.value)} style={cfInp}>
              {COUNTRIES.map(([c,n])=><option key={c} value={c}>{n}</option>)}
            </select>
          </div>
        </div>
        {searchErr&&<div style={{padding:"0 18px",color:"#c0392b",fontSize:12,fontWeight:600}}>{searchErr}</div>}
        <div style={foot}><button onClick={runSearch} disabled={!pickupId||busy} style={{...primary,opacity:(!pickupId||busy)?.6:1}}>{busy?cf.searching:cf.search}</button></div>
      </>}

      {step==="results"&&<>
        <div style={body}>
          {busy&&<div style={{color:"#5b6470",fontSize:14}}>{cf.searching}</div>}
          {!busy&&cars.length===0&&<div style={{color:"#5b6470",fontSize:14}}>{cf.none}</div>}
          {!busy&&cars.length>0&&(cars.some(c=>c.transmission)||cars.some(c=>c.zeroExcess)||cars.some(c=>c.debitCard))&&
            <div style={{display:"flex",gap:8,marginBottom:12,flexWrap:"wrap",alignItems:"center"}}>
            {cars.some(c=>c.transmission)&&
              <select value={filterTx} onChange={e=>setFilterTx(e.target.value)} style={chip(!!filterTx)}>
                <option value="">⚙ {cfx.gearbox}</option>
                <option value="automatic">⚙ {cfx.auto}</option>
                <option value="manual">⚙ {cfx.manual}</option>
              </select>}
            {cars.some(c=>c.zeroExcess)&&
              <button onClick={()=>setFilterZeroExc(v=>!v)} style={chip(filterZeroExc)}>🛡 {cfx.zeroExc}</button>}
            {cars.some(c=>c.debitCard)&&
              <button onClick={()=>setFilterDebit(v=>!v)} style={chip(filterDebit)}>💳 {cfx.debitCard}</button>}
          </div>}
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {cars.filter(c=>(!filterTx||String(c.transmission||"").toLowerCase()===filterTx)&&(!filterZeroExc||c.zeroExcess)&&(!filterDebit||c.debitCard)).map((car,i)=>
              <div key={i} onClick={()=>openDetail(car)} style={{display:"flex",alignItems:"center",gap:10,
                border:"1px solid #eef0f3",borderRadius:10,padding:"9px 11px",cursor:"pointer"}}>
              {car.image&&<img src={car.image} alt="" style={{width:58,height:38,objectFit:"contain"}}/>}
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:14,fontWeight:600,color:"#1f2730"}}>{car.name}</div>
                <div style={{display:"flex",alignItems:"center",gap:6,fontSize:12,color:"#5b6470"}}>
                  {car.supplierLogo&&<img src={car.supplierLogo} alt="" style={{height:14,maxWidth:54,objectFit:"contain"}}/>}
                  <span>{car.supplier}{car.onRequest?" · "+cf.onreq:""}</span>
                </div>
                <div style={{display:"flex",gap:9,marginTop:3,fontSize:11,color:"#5b6470",flexWrap:"wrap"}}>
                  {car.transmission&&<span>⚙ {String(car.transmission).toLowerCase()==="automatic"?cfx.auto:cfx.manual}</span>}
                  {car.seats&&<span>👤 {car.seats} {cfx.seats}</span>}
                  {car.baggage&&<span>🧳 {car.baggage}</span>}
                  {String(car.aircon).toLowerCase()==="true"&&<span>❄ A/C</span>}
                  {car.zeroExcess&&<span style={{color:"#13794a",fontWeight:600}}>🛡 {cfx.zeroExc}</span>}
                </div>
              </div>
              <div style={{fontSize:16,fontWeight:700,color:staffMode?"#1e5aa8":"#1f2730",whiteSpace:"nowrap"}}>{Number(carNet(car)).toFixed(0)} {car.currency}{staffMode?<span style={{fontSize:9,fontWeight:800,display:"block",textAlign:"right"}}>{sfx.net}</span>:null}</div>
            </div>)}
          </div>
        </div>
        <div style={foot}><button onClick={()=>setStep("search")} style={ghost}>{cf.back}</button></div>
      </>}

      {step==="detail"&&<>
        <div style={body}>
          {busy&&<div style={{color:"#5b6470",fontSize:14}}>{cf.searching}</div>}
          {detailErr&&<div style={{background:"#fff7e6",border:"1px solid #ffd591",color:"#874d00",borderRadius:10,
            padding:"12px 14px",fontSize:13,marginBottom:12}}>⚠️ {cfx.expired}
            <div style={{marginTop:10}}><button onClick={()=>setStep("search")} style={{...primary,padding:"8px 16px"}}>{cfx.backResults}</button></div></div>}
          {sel&&!detailErr&&<div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
            {sel.image&&<img src={sel.image} alt="" style={{width:84,height:54,objectFit:"contain"}}/>}
            <div style={{flex:1}}>
              <div style={{fontSize:17,fontWeight:700,color:"#1f2730"}}>{sel.name}</div>
              <div style={{display:"flex",alignItems:"center",gap:6,fontSize:12,color:"#5b6470"}}>
                {sel.supplierLogo&&<img src={sel.supplierLogo} alt="" style={{height:15,maxWidth:60,objectFit:"contain"}}/>}
                <span>{sel.supplier}{sel.onRequest?" · "+cf.onreq:""}</span>
              </div>
              {sel.zeroExcess&&<div style={{fontSize:11,color:"#13794a",fontWeight:600,marginTop:2}}>🛡 {cfx.zeroExc}</div>}
            </div>
            <div style={{fontSize:20,fontWeight:800,color:staffMode?"#1e5aa8":"#F15A29"}}>{Number(carNet(sel)).toFixed(0)} {sel.currency}{staffMode?` ${sfx.net}`:""}</div>
          </div>}
          {detail&&<div>
            {row(cf.total, money(detail.rate.total))}
            {detail.rate.deposit&&detail.rate.deposit.amount!=null&&row(cf.deposit, money(detail.rate.deposit))}
            {row(cf.fuel, fuelLabel(detail.rate.fuelPolicy,lang))}
            {row(cf.mileage, detail.rate.distance.unlimited?cf.unlimited:`${detail.rate.distance.quantity||0} ${detail.rate.distance.unit||"km"} ${cf.limited}`)}
            {detail.rate.distance.extraKmPrice&&detail.rate.distance.extraKmPrice.amount!=null&&row(cf.extraKm, money(detail.rate.distance.extraKmPrice))}
            {detail.rate.excessCDW&&detail.rate.excessCDW.amount!=null&&row(cf.excess, money(detail.rate.excessCDW))}
            {detail.rate.cancellation&&detail.rate.cancellation.length>0&&(()=>{
              const cp=detail.rate.cancellation;
              const free=cp.find(c=>(!c.amount||Number(c.amount)===0)&&c.to);
              const fees=cp.filter(c=>c.amount&&Number(c.amount)>0);
              let txt;
              if(free) txt=`✓ ${cf.freeCancel} ${free.to.slice(0,10)}`;
              else if(fees.length){ const m=fees.reduce((a,b)=>Number(a.amount)<Number(b.amount)?a:b); txt=`${cf.cancelFee} ${money({amount:m.amount,currency:m.currency})}`; }
              else txt=cf.nonref;
              return row(cf.cancel, txt);
            })()}
            {detail.rate.fees&&detail.rate.fees.filter(f=>f.included).length>0&&<div style={{marginTop:10}}>
              <div style={{fontSize:13,fontWeight:700,color:"#1f2730",marginBottom:4}}>{cf.included}</div>
              {detail.rate.fees.filter(f=>f.included).map((f,i)=><div key={i} style={{fontSize:12,color:"#13794a"}}>✓ {f.name}</div>)}
            </div>}
            {(()=>{
              const opt=[...detail.equipments,...detail.services].filter(e=>!e.included&&e.code&&e.name);
              return opt.length>0&&<div style={{marginTop:12}}>
                <div style={{fontSize:13,fontWeight:700,color:"#1f2730",marginBottom:6}}>{cf.extras}</div>
                {opt.map((e,i)=>{const on=!!extras[e.code]; return <label key={e.code||i}
                  style={{display:"flex",alignItems:"center",gap:9,fontSize:13,color:"#3a4654",padding:"5px 0",cursor:"pointer"}}>
                  <input type="checkbox" checked={on} onChange={ev=>setExtras(x=>{const n={...x}; if(ev.target.checked)n[e.code]={name:e.name,price:e.price}; else delete n[e.code]; return n;})}/>
                  <span style={{flex:1}}>{e.name}</span>
                  <span style={{fontWeight:600,color:"#1f2730"}}>{e.price&&e.price.amount!=null?money(e.price):"—"}</span>
                </label>;})}
              </div>;
            })()}
            {(()=>{
              const et=Object.values(extras).reduce((s,e)=>s+(e.price&&e.price.amount?Number(e.price.amount):0),0);
              if(!et) return null;
              const base=detail.rate.total&&detail.rate.total.amount?Number(detail.rate.total.amount):0;
              const cur=(detail.rate.total&&detail.rate.total.currency)||"";
              return <div style={{marginTop:10,paddingTop:8,borderTop:"2px solid #eef0f3",display:"flex",
                justifyContent:"space-between",fontWeight:800,fontSize:15,color:"#F15A29"}}>
                <span>{cf.total}</span><span>{(base+et).toFixed(2)} {cur}</span></div>;
            })()}
          </div>}
        </div>
        <div style={foot}><button onClick={()=>setStep("results")} style={ghost}>{cf.back}</button>
          <button onClick={()=>setStep("driver")} disabled={!detail} style={{...primary,opacity:detail?1:.6}}>{cf.toDriver}</button></div>
      </>}

      {step==="driver"&&<>
        <div style={body}>
          <div style={{fontSize:15,fontWeight:700,color:"#1f2730",marginBottom:10}}>{cf.driver}</div>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            <div style={{display:"flex",gap:8}}>
              <div style={{flex:1}}><label style={cfLbl}>{cf.fn}</label><input value={driver.name} onChange={e=>setDriver(d=>({...d,name:e.target.value}))} style={cfInp}/></div>
              <div style={{flex:1}}><label style={cfLbl}>{cf.ln}</label><input value={driver.surname} onChange={e=>setDriver(d=>({...d,surname:e.target.value}))} style={cfInp}/></div>
            </div>
            <div><label style={cfLbl}>{cf.email}</label><input type="email" value={driver.email} onChange={e=>setDriver(d=>({...d,email:e.target.value}))} style={cfInp}/></div>
            <div style={{display:"flex",gap:8}}>
              <div style={{flex:1}}><label style={cfLbl}>{cf.phone}</label><input value={driver.phone} onChange={e=>setDriver(d=>({...d,phone:e.target.value}))} style={cfInp}/></div>
              <div style={{flex:1}}><label style={cfLbl}>{cf.bdate}</label><input type="date" value={driver.birth_date} onChange={e=>setDriver(d=>({...d,birth_date:e.target.value}))} style={cfInp}/></div>
            </div>
            <div style={{display:"flex",gap:8}}>
              <div style={{flex:1}}><label style={cfLbl}>{cf.bcountry}</label>
                <select value={driver.birth_country} onChange={e=>setDriver(d=>({...d,birth_country:e.target.value}))} style={cfInp}>
                  {COUNTRIES.map(([c,n])=><option key={c} value={c}>{n}</option>)}</select></div>
              <div style={{flex:1}}><label style={cfLbl}>{cf.rcountry}</label>
                <select value={driver.residence_country} onChange={e=>setDriver(d=>({...d,residence_country:e.target.value}))} style={cfInp}>
                  {COUNTRIES.map(([c,n])=><option key={c} value={c}>{n}</option>)}</select></div>
            </div>
            <div><label style={cfLbl}>{cf.rcity}</label><input value={driver.residence_city} onChange={e=>setDriver(d=>({...d,residence_city:e.target.value}))} style={cfInp}/></div>
            <div><label style={cfLbl}>{cf.raddr}</label><input value={driver.residence_address} onChange={e=>setDriver(d=>({...d,residence_address:e.target.value}))} style={cfInp}/></div>
          </div>
        </div>
        <div style={foot}><button onClick={()=>setStep("detail")} style={ghost}>{cf.back}</button>
          <button onClick={gotoPay} style={primary}>{cf.toPay}</button></div>
      </>}

      {step==="payment"&&<>
        <div style={body}>
          <div style={{fontSize:15,fontWeight:700,color:"#1f2730",marginBottom:10}}>{cf.payTitle}</div>
          {sel&&<div style={{marginBottom:14}}>
            {row(sel.name, `${Number(carNet(sel)).toFixed(0)} ${sel.currency}`)}
            {Object.values(extras).map((e,i)=><div key={i}>{row("+ "+e.name, e.price&&e.price.amount!=null?money(e.price):"")}</div>)}
            {driver.name&&row(cf.driverSel, `${driver.name} ${driver.surname}`)}
            <div style={{display:"flex",justifyContent:"space-between",fontWeight:800,fontSize:16,color:staffMode?"#1e5aa8":"#1f2730",paddingTop:8,borderTop:"2px solid #eef0f3",marginTop:6}}>
              <span>{staffMode?sfx.net:cf.total}</span><span>{staffMode?`${Number(carNet(sel)).toFixed(2)} ${sel.currency}`:(pi?`${Number(pi.amount).toFixed(2)} ${pi.currency}`:"…")}</span></div>
          </div>}
          {staffMode
            ? <div style={{fontSize:13,color:"#1e5aa8",background:"#eef4fc",border:"1px solid #cfe0f5",borderRadius:10,padding:"12px 14px",lineHeight:1.5}}>🧑‍💼 {sfx.note}</div>
            : <>{!pi&&!payErr&&<div style={{color:"#5b6470",fontSize:14}}>{cf.searching}</div>}<div id="bb-pay-el"/></>}
          {payErr&&<div style={{color:"#c0392b",fontSize:13,marginTop:10,fontWeight:600}}>{payErr}</div>}
        </div>
        <div style={foot}><button onClick={()=>setStep("driver")} disabled={paying} style={ghost}>{cf.back}</button>
          {staffMode
            ? <button onClick={staffBook} disabled={paying} style={{...primary,background:"#1e5aa8",opacity:paying?.6:1}}>{paying?cf.searching:sfx.pay}</button>
            : <button onClick={payAndBook} disabled={!pi||paying} style={{...primary,opacity:(!pi||paying)?.6:1}}>{paying?cf.searching:cf.payBtn}</button>}</div>
      </>}

      {step==="done"&&<>
        <div style={body}>
          <div style={{textAlign:"center",padding:"14px 0"}}>
            <Ico name="bb-check" size={44} style={{"--bb-ico-line":"#13794a","--bb-ico-fill":"#d6f0e2"}}/>
            <div style={{fontSize:19,fontWeight:800,color:"#1f2730",margin:"10px 0 6px"}}>{cf.doneTitle}</div>
            <div style={{fontSize:14,color:"#5b6470"}}>{cf.doneMsg}</div>
            {confirmed&&confirmed.booking&&confirmed.booking.id&&<div style={{marginTop:14,fontSize:14,color:"#1f2730"}}>{cf.ref}: <b>{confirmed.booking.id}</b></div>}
            {confirmed&&confirmed.booking&&confirmed.booking.voucher_url&&<div style={{marginTop:14}}>
              <a href={confirmed.booking.voucher_url} target="_blank" rel="noopener noreferrer"
                style={{display:"inline-block",background:"#F15A29",color:"#fff",textDecoration:"none",padding:"10px 18px",borderRadius:10,fontWeight:700,fontSize:14}}>{cf.voucher}</a></div>}
          </div>
        </div>
        <div style={foot}><button onClick={onClose} style={primary}>{cf.close}</button></div>
      </>}
    </div>
  </div>, document.body);
}

// ═══════════════════ BAGAGLIO EXTRA (semi-automatico) ═══════════════════
const BF = {
  EN:{open:"Add baggage",title:"Extra baggage",none:"None",total:"Total",toPay:"Continue to payment",pay:"Pay & request baggage",payTitle:"Payment",doneTitle:"Request received!",doneMsg:"We're adding your baggage to your flight. You'll receive a confirmation email shortly.",close:"Done",pick:"Choose baggage per passenger and flight",noflight:"Extra baggage is available only for bookings with a flight.",cutoff:"Extra baggage can no longer be added: less than 24 hours to departure. You can still add it directly on the airline's website.",payErr:"Payment could not be completed. Please try again.",bookErr:"Payment authorized but the request is still pending — our team will confirm shortly.",hold:"You'll be charged only once the baggage is confirmed.",airline:"Airline",outbound:"Outbound",ret:"Return",included:"Already included",cabin:"cabin bag",checked:"checked bag",personal:"personal item",retDiff:"Different baggage for the return",wholeTrip:"Outbound & return",loading:"Loading airline baggage prices…",weightNote:"The weights shown are indicative and may vary by airline. For exact allowances, always check your booking on the airline's website."},
  RO:{open:"Adaugă bagaj",title:"Bagaj suplimentar",none:"Niciunul",total:"Total",toPay:"Continuă spre plată",pay:"Plătește și solicită bagajul",payTitle:"Plată",doneTitle:"Cerere primită!",doneMsg:"Adăugăm bagajul tău la zbor. Vei primi în scurt timp un e-mail de confirmare.",close:"Gata",pick:"Alege bagajul pentru fiecare pasager și zbor",noflight:"Bagajul suplimentar este disponibil doar pentru rezervările cu zbor.",cutoff:"Bagajul suplimentar nu mai poate fi adăugat: mai sunt sub 24 de ore până la plecare. Îl poți adăuga în continuare direct pe site-ul companiei aeriene.",payErr:"Plata nu a putut fi finalizată. Te rugăm să încerci din nou.",bookErr:"Plata a fost autorizată, dar cererea este încă în așteptare — echipa noastră o va confirma în curând.",hold:"Vei fi taxat doar după ce bagajul este confirmat.",airline:"Companie aeriană",outbound:"Dus",ret:"Întors",included:"Deja inclus",cabin:"bagaj de cabină",checked:"bagaj de cală",personal:"obiect personal",retDiff:"Bagaj diferit pentru retur",wholeTrip:"Dus și întors",loading:"Se încarcă prețurile pentru bagaje ale companiei aeriene…",weightNote:"Greutățile afișate sunt orientative și pot varia în funcție de compania aeriană. Pentru limitele exacte, verifică mereu rezervarea ta pe site-ul companiei aeriene."},
  IT:{open:"Aggiungi bagaglio",title:"Bagaglio extra",none:"Nessuno",total:"Totale",toPay:"Continua al pagamento",pay:"Paga e richiedi il bagaglio",payTitle:"Pagamento",doneTitle:"Richiesta ricevuta!",doneMsg:"Stiamo aggiungendo il bagaglio al tuo volo. Riceverai a breve un'email di conferma.",close:"Fatto",pick:"Scegli il bagaglio per ogni passeggero e volo",noflight:"Il bagaglio extra è disponibile solo per prenotazioni con volo.",cutoff:"Il bagaglio extra non è più aggiungibile: mancano meno di 24 ore alla partenza. Puoi aggiungerlo direttamente sul sito della compagnia aerea.",payErr:"Pagamento non riuscito. Riprova.",bookErr:"Pagamento autorizzato ma la richiesta è in attesa — il team confermerà a breve.",hold:"L'addebito avverrà solo a bagaglio confermato.",airline:"Compagnia",outbound:"Andata",ret:"Ritorno",included:"Già inclusi",cabin:"bagaglio a mano",checked:"bagaglio in stiva",personal:"oggetto personale",retDiff:"Bagagli diversi al ritorno",wholeTrip:"Andata e ritorno",loading:"Carichiamo le tariffe bagagli delle compagnie…",weightNote:"I pesi indicati sono indicativi e possono variare in base alla compagnia. Per le franchigie esatte, verifica sempre la tua prenotazione sul sito della compagnia aerea."},
  ES:{open:"Añadir equipaje",title:"Equipaje extra",none:"Ninguno",total:"Total",toPay:"Continuar al pago",pay:"Pagar y solicitar equipaje",payTitle:"Pago",doneTitle:"¡Solicitud recibida!",doneMsg:"Estamos añadiendo tu equipaje al vuelo. Recibirás un email de confirmación en breve.",close:"Hecho",pick:"Elige el equipaje por pasajero y vuelo",noflight:"El equipaje extra está disponible solo para reservas con vuelo.",cutoff:"El equipaje extra ya no se puede añadir: faltan menos de 24 horas para la salida. Puedes añadirlo directamente en el sitio web de la aerolínea.",payErr:"No se pudo completar el pago. Inténtalo de nuevo.",bookErr:"Pago autorizado pero la solicitud sigue pendiente — nuestro equipo confirmará en breve.",hold:"Solo se te cobrará cuando el equipaje esté confirmado.",airline:"Aerolínea",outbound:"Ida",ret:"Vuelta",included:"Ya incluidos",cabin:"equipaje de mano",checked:"equipaje facturado",personal:"objeto personal",retDiff:"Equipaje diferente a la vuelta",wholeTrip:"Ida y vuelta",loading:"Cargando las tarifas de equipaje de las aerolíneas…",weightNote:"Los pesos indicados son orientativos y pueden variar según la aerolínea. Para las franquicias exactas, consulta siempre tu reserva en el sitio web de la aerolínea."},
  FR:{open:"Ajouter un bagage",title:"Bagage supplémentaire",none:"Aucun",total:"Total",toPay:"Continuer vers le paiement",pay:"Payer et demander le bagage",payTitle:"Paiement",doneTitle:"Demande reçue !",doneMsg:"Nous ajoutons votre bagage à votre vol. Vous recevrez un email de confirmation sous peu.",close:"Terminé",pick:"Choisissez le bagage par passager et par vol",noflight:"Le bagage supplémentaire est disponible uniquement pour les réservations avec vol.",cutoff:"Le bagage supplémentaire ne peut plus être ajouté : moins de 24 heures avant le départ. Vous pouvez l'ajouter directement sur le site de la compagnie aérienne.",payErr:"Le paiement n'a pas pu aboutir. Veuillez réessayer.",bookErr:"Paiement autorisé mais la demande est en attente — notre équipe confirmera sous peu.",hold:"Vous ne serez débité qu'une fois le bagage confirmé.",airline:"Compagnie",outbound:"Aller",ret:"Retour",included:"Déjà inclus",cabin:"bagage cabine",checked:"bagage en soute",personal:"objet personnel",retDiff:"Bagages différents au retour",wholeTrip:"Aller-retour",loading:"Chargement des tarifs bagages des compagnies…",weightNote:"Les poids indiqués sont indicatifs et peuvent varier selon la compagnie. Pour les franchises exactes, vérifiez toujours votre réservation sur le site de la compagnie aérienne."},
  NL:{open:"Bagage toevoegen",title:"Extra bagage",none:"Geen",total:"Totaal",toPay:"Door naar betaling",pay:"Betalen en bagage aanvragen",payTitle:"Betaling",doneTitle:"Aanvraag ontvangen!",doneMsg:"We voegen je bagage toe aan je vlucht. Je ontvangt binnenkort een bevestigingsmail.",close:"Klaar",pick:"Kies bagage per passagier en vlucht",noflight:"Extra bagage is alleen beschikbaar voor boekingen met een vlucht.",cutoff:"Extra bagage kan niet meer worden toegevoegd: minder dan 24 uur tot vertrek. Je kunt het rechtstreeks op de website van de luchtvaartmaatschappij toevoegen.",payErr:"Betaling kon niet worden voltooid. Probeer opnieuw.",bookErr:"Betaling geautoriseerd maar de aanvraag is in behandeling — ons team bevestigt binnenkort.",hold:"Je wordt pas belast zodra de bagage is bevestigd.",airline:"Maatschappij",outbound:"Heen",ret:"Terug",included:"Al inbegrepen",cabin:"handbagage",checked:"ruimbagage",personal:"persoonlijk item",retDiff:"Andere bagage voor terugreis",wholeTrip:"Heen & terug",loading:"Bagagetarieven van de maatschappijen laden…",weightNote:"De vermelde gewichten zijn indicatief en kunnen per maatschappij verschillen. Controleer voor de exacte limieten altijd je boeking op de website van de luchtvaartmaatschappij."},
  DE:{open:"Gepäck hinzufügen",title:"Zusätzliches Gepäck",none:"Keins",total:"Gesamt",toPay:"Weiter zur Zahlung",pay:"Bezahlen & Gepäck anfragen",payTitle:"Zahlung",doneTitle:"Anfrage erhalten!",doneMsg:"Wir fügen Ihr Gepäck zu Ihrem Flug hinzu. Sie erhalten in Kürze eine Bestätigungs-E-Mail.",close:"Fertig",pick:"Wählen Sie das Gepäck pro Passagier und Flug",noflight:"Zusätzliches Gepäck ist nur für Buchungen mit Flug verfügbar.",cutoff:"Zusätzliches Gepäck kann nicht mehr hinzugefügt werden: weniger als 24 Stunden bis zum Abflug. Sie können es direkt auf der Website der Fluggesellschaft hinzufügen.",payErr:"Zahlung konnte nicht abgeschlossen werden. Bitte erneut versuchen.",bookErr:"Zahlung autorisiert, aber die Anfrage ist noch offen — unser Team bestätigt in Kürze.",hold:"Die Belastung erfolgt erst, wenn das Gepäck bestätigt ist.",airline:"Fluggesellschaft",outbound:"Hinflug",ret:"Rückflug",included:"Bereits enthalten",cabin:"Handgepäck",checked:"Aufgabegepäck",personal:"persönlicher Gegenstand",retDiff:"Anderes Gepäck für Rückflug",wholeTrip:"Hin- & Rückflug",loading:"Gepäckpreise der Fluggesellschaften werden geladen…",weightNote:"Die angegebenen Gewichte sind Richtwerte und können je nach Fluggesellschaft variieren. Prüfen Sie die genauen Freigepäckmengen immer in Ihrer Buchung auf der Website der Fluggesellschaft."},
};

function BaggageFlow({b,lang,onClose}){
  const bf = BF[lang]||BF.EN;
  const isMobile = typeof window!=="undefined" && window.matchMedia && window.matchMedia("(max-width:600px)").matches;
  useEffect(()=>{
    const prev=document.body.style.overflow; document.body.style.overflow="hidden";
    const op=document.querySelector(".bb-chat-opener"); const opd=op?op.style.display:"";
    if(op) op.style.display="none";
    return ()=>{document.body.style.overflow=prev; if(op) op.style.display=opd;};
  },[]);
  const [opts,setOpts]=useState(null);
  const [loading,setLoading]=useState(true);
  const [sel,setSel]=useState({});       // {paxIdx:{legKey:{typeCode:qty}}} (legKey: "trip"|"out"|"ret")
  const [retDiff,setRetDiff]=useState({}); // {paxIdx: bool} → ritorno con bagagli diversi
  const [step,setStep]=useState("select");
  const slugRef = useRef(getSlug());  // catturato all'apertura: stabile anche se l'URL cambia dopo
  useEffect(()=>{
    let dead=false;
    fetch(`${API_BAGGAGE}/${slugRef.current}?lang=${lang}`).then(r=>r.json()).then(d=>{
      if(!dead){ setOpts(d); setLoading(false); }
    }).catch(()=>{ if(!dead){ setOpts({configured:false,flight:false,types:[],passengers:[]}); setLoading(false); } });
    return ()=>{dead=true;};
  },[]);
  const legs = (opts&&opts.legs)||[];
  const included = (opts&&opts.included)||{};
  const iata=(s)=>String(s||"").trim().split(/\s+/)[0];
  // passeggeri da TravellerDetails (TUTTI, neonati esclusi) — stessa fonte del noleggio
  const _ad=(b.adults||0)+(b.addroom?(b.adults2||0):0);
  const _ch=(b.child||0)+(b.addroom?(b.child2||0):0);
  const _ba=(b.baby||0)+(b.addroom?(b.baby2||0):0);
  const _paxRaw = parseTravellers(b.TravellerDetails, b.checkIn, {adults:_ad,child:_ch,baby:_ba}).filter(t=>t.ageType!=="infant");
  // Fallback: se la prenotazione non ha i dettagli passeggeri (TravellerDetails vuoto),
  // genero i passeggeri dai CONTEGGI (adulti/bambini) così le opzioni bagaglio compaiono.
  const _ageL = AGE_LABEL[lang]||AGE_LABEL.EN;
  const passengers = _paxRaw.length ? _paxRaw : (()=>{
    const out=[];
    for(let i=0;i<_ad;i++) out.push(i===0&&(b.guestname||b.guestSurname)
      ? {firstName:b.guestname||"",lastName:b.guestSurname||"",ageType:"adult"}
      : {firstName:`${_ageL.adult} ${i+1}`,lastName:"",ageType:"adult"});
    for(let i=0;i<_ch;i++) out.push({firstName:`${_ageL.child} ${i+1}`,lastName:"",ageType:"child"});
    if(!out.length) out.push({firstName:`${_ageL.adult} 1`,lastName:"",ageType:"adult"});
    return out;
  })();
  const pname=(p)=>`${p.firstName||""} ${p.lastName||""}`.trim();
  const legPrice=(legKey,code)=>{ const lg=legs.find(l=>l.key===legKey); return (((lg&&lg.types)||[]).find(t=>t.code===code)||{}).price||0; };
  const hasReturn = legs.some(l=>l.key==="ret");
  // "trip" = andata e ritorno insieme: tipi = unione delle tratte, prezzo = somma delle tratte che lo offrono
  const TYPE_ORD=["cabin","checked_20","checked_23","checked_32"];
  const tripTypes = (()=>{
    // "Andata e ritorno": solo i tipi validi su TUTTE le tratte (un bagaglio dev'essere
    // valido su tutto il viaggio); prezzo = somma delle tratte. I tipi validi su una
    // sola direzione restano disponibili con "Bagagli diversi al ritorno".
    if(!legs.length) return [];
    const codes=TYPE_ORD.filter(code=> legs.every(l=>(l.types||[]).some(t=>t.code===code)));
    return codes.map(code=>({code, label:(legs.flatMap(l=>l.types||[]).find(t=>t.code===code)||{}).label, price:legs.reduce((s,l)=>s+legPrice(l.key,code),0)}));
  })();
  const tripLegsFor=(code)=> legs.filter(l=>(l.types||[]).some(t=>t.code===code)).map(l=>l.key);
  // sel: { paxIdx: { legKey: { typeCode: qty } } } — legKey: "trip" | "out" | "ret"
  const qof=(pi,lk,code)=> (((sel[pi]||{})[lk]||{})[code])||0;
  const setQ=(pi,lk,code,delta)=> setSel(s=>{ const cur=(((s[pi]||{})[lk]||{})[code])||0; const nv=Math.max(0,Math.min(9,cur+delta));
    return {...s,[pi]:{...(s[pi]||{}),[lk]:{...((s[pi]||{})[lk]||{}),[code]:nv}}}; });
  const selections=[];
  passengers.forEach((p,pi)=>{
    if(retDiff[pi]&&hasReturn){
      legs.forEach(lg=> (lg.types||[]).forEach(t=>{ const q=qof(pi,lg.key,t.code); if(q>0) selections.push({passenger:pname(p),leg:lg.key,type:t.code,qty:q}); }));
    } else {
      tripTypes.forEach(t=>{ const q=qof(pi,"trip",t.code); if(q>0) tripLegsFor(t.code).forEach(lk=> selections.push({passenger:pname(p),leg:lk,type:t.code,qty:q})); });
    }
  });
  const total = selections.reduce((s,x)=>s+legPrice(x.leg,x.type)*x.qty,0);
  const incLine = [included.cabin&&`${included.cabin}× ${bf.cabin}`, included.checked&&`${included.checked}× ${bf.checked}`, included.personal&&`${included.personal}× ${bf.personal}`].filter(Boolean).join(", ");
  const stepBtn={width:26,height:26,borderRadius:7,border:"1px solid #d7dce2",background:"#fff",color:"#1f2730",fontSize:16,fontWeight:700,cursor:"pointer",lineHeight:1};
  const typeRows=(pi,lk,types)=> (types||[]).map(t=>{ const q=qof(pi,lk,t.code); return (
    <div key={t.code} style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,padding:"3px 0"}}>
      <span style={{fontSize:13,color:"#1f2730"}}>{t.label} · <strong>{Number(t.price).toFixed(2)} €</strong></span>
      <div style={{display:"flex",alignItems:"center",gap:8}}>
        <button onClick={()=>setQ(pi,lk,t.code,-1)} disabled={q<=0} style={{...stepBtn,opacity:q<=0?.4:1}}>−</button>
        <span style={{minWidth:14,textAlign:"center",fontWeight:700,fontSize:14}}>{q}</span>
        <button onClick={()=>setQ(pi,lk,t.code,1)} style={stepBtn}>+</button>
      </div>
    </div>); });
  const legHeader=(lg)=> <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap",fontSize:12,fontWeight:600,color:"#5b6470",marginBottom:6}}>
    {(lg.airlineLogos||[]).slice(0,2).map((lo,k)=><img key={k} src={lo} alt="" style={{height:13,maxWidth:44,objectFit:"contain"}}/>)}
    <span>{lg.key==="out"?bf.outbound:bf.ret}{lg.from&&lg.to?` · ${iata(lg.from)}→${iata(lg.to)}`:""}{(lg.airlines||[]).length?` · ${lg.airlines.join(" + ")}`:""}</span>
  </div>;

  const [pi,setPi]=useState(null);
  const [payErr,setPayErr]=useState("");
  const [paying,setPaying]=useState(false);
  const stripeRef=useRef(null); const elementsRef=useRef(null);
  useEffect(()=>{
    if(step!=="payment"||pi) return;
    let dead=false;
    (async()=>{
      setPayErr("");
      try{
        const r=await fetch(`${API_BAGGAGE}/payment-intent`,{method:"POST",headers:{"Content-Type":"application/json"},
          body:JSON.stringify({slug:slugRef.current,selections,lang})});
        if(!r.ok) throw new Error("init");
        const d=await r.json(); if(dead) return; setPi(d);
        const SF=await loadStripeJs(); if(dead||!SF) return;
        const stripe=SF(d.publishable_key); stripeRef.current=stripe;
        const elements=stripe.elements({clientSecret:d.client_secret}); elementsRef.current=elements;
        const el=elements.create("payment");
        setTimeout(()=>{ if(!dead&&document.getElementById("bb-bag-pay-el")) el.mount("#bb-bag-pay-el"); },30);
      }catch(e){ if(!dead) setPayErr(bf.payErr); }
    })();
    return ()=>{dead=true;};
  },[step]);
  async function payAndBook(){
    if(!stripeRef.current||!elementsRef.current||!pi) return;
    setPaying(true); setPayErr("");
    try{
      const {error,paymentIntent}=await stripeRef.current.confirmPayment({elements:elementsRef.current,redirect:"if_required"});
      if(error){ setPayErr(error.message||bf.payErr); setPaying(false); return; }
      if(!paymentIntent||(paymentIntent.status!=="requires_capture"&&paymentIntent.status!=="succeeded")){ setPayErr(bf.payErr); setPaying(false); return; }
      const r=await fetch(`${API_BAGGAGE}/book`,{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({slug:slugRef.current,payment_intent_id:pi.payment_intent_id,selections,lang})});
      if(!r.ok) throw new Error("book");
      setStep("done");
    }catch(e){ setPayErr(bf.bookErr); }
    finally{ setPaying(false); }
  }

  const overlay={position:"fixed",inset:0,background:"rgba(15,20,30,.55)",zIndex:9999,display:"flex",justifyContent:"center",
    alignItems:isMobile?"stretch":"flex-start",padding:isMobile?0:"4vh 12px",overflowY:isMobile?"hidden":"auto"};
  const sheet={background:"#fff",color:"#1f2730",borderRadius:isMobile?0:16,maxWidth:isMobile?"100%":520,width:"100%",
    boxShadow:"0 20px 60px rgba(0,0,0,.3)",display:"flex",flexDirection:"column",height:isMobile?"100%":"auto",maxHeight:isMobile?"100%":"92vh"};
  const head={display:"flex",alignItems:"center",gap:10,padding:"14px 18px",borderBottom:"1px solid #eef0f3",flexShrink:0};
  const body={padding:"16px 18px",overflowY:"auto",flex:1,minHeight:0,WebkitOverflowScrolling:"touch"};
  const foot={display:"flex",gap:10,padding:"12px 18px",borderTop:"1px solid #eef0f3",flexShrink:0};
  const primary={flex:1,background:"#F15A29",color:"#fff",border:"none",padding:"11px",borderRadius:10,fontWeight:700,fontSize:14,cursor:"pointer"};
  const ghost={background:"#eef1f5",color:"#1f2730",border:"none",padding:"11px 16px",borderRadius:10,fontWeight:600,fontSize:14,cursor:"pointer"};
  const money=(v)=>`${Number(v).toFixed(2)} €`;

  return createPortal(<div style={overlay} onClick={onClose}>
    <div style={sheet} onClick={e=>e.stopPropagation()}>
      <div style={head}>
        <span style={{fontSize:22}}>🧳</span>
        <div style={{flex:1,fontSize:16,fontWeight:700}}>{bf.title}</div>
        <button onClick={onClose} style={{background:"none",border:"none",fontSize:22,cursor:"pointer",color:"#5b6470",lineHeight:1}}>×</button>
      </div>

      {step==="select"&&<>
        <div style={body}>
          {loading&&<div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:10,padding:"34px 10px",color:"#5b6470",fontSize:14,textAlign:"center"}}>
            <div style={{width:26,height:26,border:"3px solid #eef0f3",borderTopColor:"#F15A29",borderRadius:"50%",animation:"spin .8s linear infinite"}}/>
            <span>🧳 {bf.loading}</span>
          </div>}
          {!loading&&opts&&opts.flight&&opts.available===false&&<div style={{color:"#874d00",fontSize:14,background:"#fff7e6",border:"1px solid #ffe3ad",borderRadius:8,padding:"10px 12px",lineHeight:1.45}}>⏱️ {bf.cutoff}</div>}
          {!loading&&(!opts||!opts.flight||(!legs.length&&opts.available!==false))&&<div style={{color:"#5b6470",fontSize:14}}>{bf.noflight}</div>}
          {!loading&&opts&&opts.flight&&legs.length>0&&<>
            {incLine&&<div style={{background:"#eef6ff",borderRadius:10,padding:"8px 12px",fontSize:12,color:"#1f4e79",marginBottom:12}}>ℹ️ {bf.included}: {incLine}</div>}
            <p style={{fontSize:13,color:"#5b6470",margin:"0 0 12px"}}>{bf.pick}</p>
            {passengers.map((p,pi)=>
              <div key={pi} style={{marginBottom:14,paddingBottom:10,borderBottom:"1px solid #eef0f3"}}>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,marginBottom:8,flexWrap:"wrap"}}>
                  <div style={{fontWeight:700,fontSize:14,color:"#1f2730"}}>{pname(p)}</div>
                  {hasReturn&&<label style={{display:"flex",alignItems:"center",gap:5,fontSize:11,color:"#5b6470",cursor:"pointer"}}>
                    <input type="checkbox" checked={!!retDiff[pi]} onChange={e=>setRetDiff(s=>({...s,[pi]:e.target.checked}))}/> {bf.retDiff}
                  </label>}
                </div>
                {(!hasReturn||!retDiff[pi])
                  ? <div style={{background:"#f8f9fb",borderRadius:10,padding:"8px 10px"}}>
                      {hasReturn&&<div style={{fontSize:12,fontWeight:600,color:"#5b6470",marginBottom:6}}>✈ {bf.wholeTrip}</div>}
                      {!hasReturn&&legHeader(legs[0]||{})}
                      {typeRows(pi,"trip",tripTypes)}
                    </div>
                  : legs.map(lg=>
                      <div key={lg.key} style={{marginBottom:10,background:"#f8f9fb",borderRadius:10,padding:"8px 10px"}}>
                        {legHeader(lg)}
                        {typeRows(pi,lg.key,lg.types)}
                      </div>)}
              </div>)}
            <div style={{marginTop:6,paddingTop:10,borderTop:"2px solid #eef0f3",display:"flex",justifyContent:"space-between",fontWeight:800,fontSize:16,color:"#F15A29"}}>
              <span>{bf.total}</span><span>{money(total)}</span>
            </div>
            <p style={{fontSize:11,color:"#5b6470",marginTop:8}}>{bf.hold}</p>
            <div style={{fontSize:11,color:"#874d00",background:"#fff7e6",border:"1px solid #ffe3ad",borderRadius:8,padding:"8px 10px",marginTop:8,lineHeight:1.45}}>ℹ️ {bf.weightNote}</div>
          </>}
        </div>
        <div style={foot}><button onClick={()=>setStep("payment")} disabled={total<=0} style={{...primary,opacity:total>0?1:.5}}>{bf.toPay}</button></div>
      </>}

      {step==="payment"&&<>
        <div style={body}>
          <div style={{fontWeight:700,fontSize:15,marginBottom:6}}>{bf.payTitle}</div>
          <div style={{display:"flex",justifyContent:"space-between",fontWeight:800,fontSize:16,color:"#F15A29",marginBottom:12}}>
            <span>{bf.total}</span><span>{money(pi?pi.amount:total)}</span>
          </div>
          <div id="bb-bag-pay-el"/>
          {payErr&&<div style={{color:"#c0392b",fontSize:13,marginTop:10}}>{payErr}</div>}
        </div>
        <div style={foot}>
          <button onClick={()=>setStep("select")} style={ghost}>{(CF[lang]||CF.EN).back}</button>
          <button onClick={payAndBook} disabled={paying||!pi} style={{...primary,opacity:(paying||!pi)?.6:1}}>{paying?"…":bf.pay}</button>
        </div>
      </>}

      {step==="done"&&<>
        <div style={body}><div style={{textAlign:"center",padding:"20px 6px"}}>
          <div style={{fontSize:40}}>✅</div>
          <div style={{fontSize:18,fontWeight:700,margin:"8px 0 6px"}}>{bf.doneTitle}</div>
          <p style={{fontSize:13,color:"#5b6470"}}>{bf.doneMsg}</p>
        </div></div>
        <div style={foot}><button onClick={onClose} style={primary}>{bf.close}</button></div>
      </>}
    </div>
  </div>, document.body);
}

// ═══════════════════ TRANSFER AEROPORTO (World Transfer) ═══════════════════
const TF = {
  EN:{open:"Book transfer",title:"Airport transfer",loading:"Loading your trip…",
    tripType:"What do you need?",tripRound:"Round trip",tripOut:"One way",tripRet:"One way (return)",
    tripRoundD:"Airport ⇄ stay",tripOutD:"To your stay",tripRetD:"To the airport",
    legOut:"Outbound",legRet:"Return",from:"Pick-up",to:"Drop-off",change:"change",set:"Set",
    searchLoc:"Search airport, hotel or address…",secAirports:"Airports",secPlaces:"Places",
    noFound:"No results — keep typing",bFlight:"from your flight",bBooking:"from your booking",bConfirmed:"confirmed",bEnter:"to set",
    addrReview:"Check this address is correct — search again to change it.",addrConfirm:"I have verified this address is correct",
    chooseAcc:"Which accommodation?",accSuggested:"suggested",otherLoc:"Search another place",
    when:"Pick-up date & time",retHint:"Your flight departs at {t} — pick-up suggested 3h earlier.",
    pax:"Passengers",flightNum:"Flight number",flightHint:"Pre-filled from your flight — please check it.",flightOpt:"optional",
    flightReq:"required",flightWhy:"The driver tracks this flight to adjust your pick-up if it's delayed. It's required by the transfer company.",needFlight:"Please enter your flight number to continue.",
    flightSection:"Your flight",netLabel:"NET",staffPay:"Book as Better Bookings",staffNote:"Net price, no charge — the supplier invoices Better Bookings. Registered on the booking; no customer email.",staffBadge:"Staff · net",flightSel:"Select your flight",flyingTo:"Flying to",flyingFrom:"Flying from",depAirport:"Departure airport",arrAirport:"Arrival airport",airlineOpt:"Airline (optional)",airlinePh:"e.g. Ryanair",flightSearchBtn:"Search flights",flightsFound:"flight(s) found",flightNoneFound:"No flights found — try another airport or enter the number manually.",flightManualExp:"Or enter flight number manually",foSearchPh:"Search airport…",
    next:"Continue",back:"Back",searchBtn:"See prices",searching:"Searching…",
    dateErr:"Please choose a valid date and time.",needLoc:"Please set pick-up and drop-off.",needVerify:"Please verify the address.",
    airportOff:"Transfers from this airport can't be booked online yet. Contact us and we'll arrange it for you.",
    needAirport:"One side must be an airport — pick it from the Airports list.",
    none:"No transfers available for this route.",seats:"seats",freeCancel:"Free cancellation until",select:"Select",
    perLegOut:"Outbound",perLegRet:"Return",vehTitle:"Choose your vehicle",orSimilar:"or similar",
    paxTitle:"Passenger details",ttl:"Title",first:"First name",last:"Last name",email:"Email",
    areaCode:"Area code",phone:"Phone",
    toPay:"Continue to payment",pay:"Pay & book",
    hold:"You'll be charged now; free cancellation applies as shown.",total:"Total",totalRound:"Total round trip",
    doneTitle:"Transfer booked!",doneMsg:"Your transfer is confirmed. Driver details and meeting point will appear in your reserved area before pick-up.",close:"Done",
    payErr:"Payment could not be completed. Please try again.",bookErr:"Payment done but booking is finalising — our team will confirm shortly.",
    previewOff:"Preview mode — payment is disabled for now. The flow is fully functional; real payments start at go-live."},
  RO:{open:"Rezervă transfer",title:"Transfer aeroport",loading:"Se încarcă călătoria ta…",
    tripType:"De ce ai nevoie?",tripRound:"Dus-întors",tripOut:"Doar dus",tripRet:"Doar dus (retur)",
    tripRoundD:"Aeroport ⇄ cazare",tripOutD:"Spre cazarea ta",tripRetD:"Spre aeroport",
    legOut:"Tur",legRet:"Retur",from:"Preluare",to:"Destinație",change:"schimbă",set:"Setează",
    searchLoc:"Caută aeroport, hotel sau adresă…",secAirports:"Aeroporturi",secPlaces:"Locații",
    noFound:"Niciun rezultat — continuă să scrii",bFlight:"din zborul tău",bBooking:"din rezervarea ta",bConfirmed:"confirmat",bEnter:"de setat",
    addrReview:"Verifică dacă această adresă este corectă — caută din nou pentru a o schimba.",addrConfirm:"Am verificat că această adresă este corectă",
    chooseAcc:"Ce cazare?",accSuggested:"sugerată",otherLoc:"Caută altă locație",
    when:"Data și ora preluării",retHint:"Zborul tău decolează la {t} — preluare recomandată cu 3h mai devreme.",
    pax:"Pasageri",flightNum:"Numărul zborului",flightHint:"Precompletat din zborul tău — te rugăm să verifici.",flightOpt:"opțional",
    flightReq:"obligatoriu",flightWhy:"Șoferul urmărește acest zbor pentru a ajusta preluarea dacă întârzie. Este obligatoriu conform companiei de transfer.",needFlight:"Te rugăm să introduci numărul zborului pentru a continua.",
    flightSection:"Zborul tău",netLabel:"NET",staffPay:"Rezervă ca Better Bookings",staffNote:"Preț net, fără taxă — furnizorul facturează către Better Bookings. Înregistrat pe rezervare; fără email de client.",staffBadge:"Staff · net",flightSel:"Selectează zborul",flyingTo:"Zbor spre",flyingFrom:"Zbor din",depAirport:"Aeroport de plecare",arrAirport:"Aeroport de sosire",airlineOpt:"Companie aeriană (opțional)",airlinePh:"ex. Ryanair",flightSearchBtn:"Caută zboruri",flightsFound:"zbor(uri) găsite",flightNoneFound:"Niciun zbor găsit — încearcă alt aeroport sau introdu numărul manual.",flightManualExp:"Sau introdu numărul zborului manual",foSearchPh:"Caută aeroport…",
    next:"Continuă",back:"Înapoi",searchBtn:"Vezi prețurile",searching:"Se caută…",
    dateErr:"Te rugăm să alegi o dată și oră valide.",needLoc:"Te rugăm să setezi preluarea și destinația.",needVerify:"Te rugăm să verifici adresa.",
    airportOff:"Transferurile de la acest aeroport nu pot fi încă rezervate online. Contactează-ne și ne ocupăm noi.",
    needAirport:"Una dintre locații trebuie să fie un aeroport — alege-l din lista de Aeroporturi.",
    none:"Nu sunt transferuri disponibile pentru această rută.",seats:"locuri",freeCancel:"Anulare gratuită până la",select:"Selectează",
    perLegOut:"Tur",perLegRet:"Retur",vehTitle:"Alege vehiculul",orSimilar:"sau similar",
    paxTitle:"Detalii pasageri",ttl:"Titlu",first:"Prenume",last:"Nume",email:"Email",
    areaCode:"Prefix",phone:"Telefon",
    toPay:"Continuă spre plată",pay:"Plătește și rezervă",
    hold:"Vei fi taxat acum; se aplică anulare gratuită conform celor afișate.",total:"Total",totalRound:"Total dus-întors",
    doneTitle:"Transfer rezervat!",doneMsg:"Transferul tău este confirmat. Detaliile șoferului și punctul de întâlnire vor apărea în contul tău înainte de preluare.",close:"Gata",
    payErr:"Plata nu a putut fi finalizată. Te rugăm să încerci din nou.",bookErr:"Plata a fost efectuată, dar rezervarea este în curs de finalizare — echipa noastră o va confirma în curând.",
    previewOff:"Mod previzualizare — plata este dezactivată momentan. Fluxul este complet funcțional; plățile reale încep la lansare."},
  IT:{open:"Prenota transfer",title:"Transfer",loading:"Carico il tuo viaggio…",
    tripType:"Cosa ti serve?",tripRound:"Andata e ritorno",tripOut:"Solo andata",tripRet:"Solo ritorno",
    tripRoundD:"Aeroporto ⇄ struttura",tripOutD:"Verso la struttura",tripRetD:"Verso l'aeroporto",
    legOut:"Andata",legRet:"Ritorno",from:"Ritiro",to:"Destinazione",change:"modifica",set:"Imposta",
    searchLoc:"Cerca aeroporto, hotel o indirizzo…",secAirports:"Aeroporti",secPlaces:"Luoghi",
    noFound:"Nessun risultato — continua a scrivere",bFlight:"dal tuo volo",bBooking:"dalla prenotazione",bConfirmed:"confermato",bEnter:"da impostare",
    addrReview:"Controlla che l'indirizzo sia corretto — cerca di nuovo per cambiarlo.",addrConfirm:"Ho verificato che questo indirizzo è corretto",
    chooseAcc:"Quale struttura?",accSuggested:"suggerita",otherLoc:"Cerca un altro luogo",
    when:"Data e ora del ritiro",retHint:"Il volo parte alle {t} — ritiro consigliato 3h prima.",
    pax:"Passeggeri",flightNum:"Numero volo",flightHint:"Precompilato dal tuo volo — verificalo.",flightOpt:"opzionale",
    flightReq:"obbligatorio",flightWhy:"L'autista monitora questo volo per adattare il ritiro in caso di ritardo. È richiesto dalla società di transfer.",needFlight:"Inserisci il numero del volo per continuare.",
    flightSection:"Il tuo volo",netLabel:"NETTO",staffPay:"Prenota come Better Bookings",staffNote:"Prezzo netto, nessun addebito — il fornitore fattura Better Bookings. Registrato sulla prenotazione, senza email al cliente.",staffBadge:"Staff · netto",flightSel:"Seleziona il tuo volo",flyingTo:"Volo verso",flyingFrom:"Volo da",depAirport:"Aeroporto di partenza",arrAirport:"Aeroporto di arrivo",airlineOpt:"Compagnia (opzionale)",airlinePh:"es. Ryanair",flightSearchBtn:"Cerca voli",flightsFound:"voli trovati",flightNoneFound:"Nessun volo trovato — prova un altro aeroporto o inserisci il numero manualmente.",flightManualExp:"Oppure inserisci il numero volo manualmente",foSearchPh:"Cerca aeroporto…",
    next:"Continua",back:"Indietro",searchBtn:"Vedi i prezzi",searching:"Cerco…",
    dateErr:"Scegli una data e un'ora valide.",needLoc:"Imposta ritiro e destinazione.",needVerify:"Verifica l'indirizzo.",
    airportOff:"I transfer da questo aeroporto non sono ancora prenotabili online. Contattaci e lo organizziamo noi.",
    needAirport:"Un lato deve essere un aeroporto — sceglilo dalla sezione Aeroporti.",
    none:"Nessun transfer disponibile per questa tratta.",seats:"posti",freeCancel:"Cancellazione gratuita fino al",select:"Scegli",
    perLegOut:"Andata",perLegRet:"Ritorno",vehTitle:"Scegli il veicolo",orSimilar:"o simile",
    paxTitle:"Dati del passeggero",ttl:"Titolo",first:"Nome",last:"Cognome",email:"Email",
    areaCode:"Prefisso",phone:"Telefono",
    toPay:"Continua al pagamento",pay:"Paga e prenota",
    hold:"L'addebito avviene ora; vale la cancellazione gratuita indicata.",total:"Totale",totalRound:"Totale andata e ritorno",
    doneTitle:"Transfer prenotato!",doneMsg:"Il tuo transfer è confermato. I dettagli dell'autista e il punto d'incontro appariranno nella tua area riservata prima del ritiro.",close:"Fatto",
    payErr:"Pagamento non riuscito. Riprova.",bookErr:"Pagamento effettuato ma la prenotazione è in finalizzazione — il team confermerà a breve.",
    previewOff:"Modalità anteprima — il pagamento è disattivato per ora. Il flusso è completo; i pagamenti reali si attivano al go-live."},
  ES:{open:"Reservar traslado",title:"Traslado aeropuerto",loading:"Cargando tu viaje…",
    tripType:"¿Qué necesitas?",tripRound:"Ida y vuelta",tripOut:"Solo ida",tripRet:"Solo vuelta",
    tripRoundD:"Aeropuerto ⇄ alojamiento",tripOutD:"Hacia tu alojamiento",tripRetD:"Hacia el aeropuerto",
    legOut:"Ida",legRet:"Vuelta",from:"Recogida",to:"Destino",change:"cambiar",set:"Establecer",
    searchLoc:"Busca aeropuerto, hotel o dirección…",secAirports:"Aeropuertos",secPlaces:"Lugares",
    noFound:"Sin resultados — sigue escribiendo",bFlight:"de tu vuelo",bBooking:"de tu reserva",bConfirmed:"confirmado",bEnter:"por indicar",
    addrReview:"Comprueba que esta dirección es correcta — busca de nuevo para cambiarla.",addrConfirm:"He verificado que esta dirección es correcta",
    chooseAcc:"¿Qué alojamiento?",accSuggested:"sugerido",otherLoc:"Buscar otro lugar",
    when:"Fecha y hora de recogida",retHint:"Tu vuelo sale a las {t} — recogida sugerida 3h antes.",
    pax:"Pasajeros",flightNum:"Número de vuelo",flightHint:"Precargado de tu vuelo — verifícalo.",flightOpt:"opcional",
    flightReq:"obligatorio",flightWhy:"El conductor sigue este vuelo para ajustar tu recogida en caso de retraso. Lo exige la empresa de traslados.",needFlight:"Introduce tu número de vuelo para continuar.",
    flightSection:"Tu vuelo",netLabel:"NETO",staffPay:"Reservar como Better Bookings",staffNote:"Precio neto, sin cargo — el proveedor factura a Better Bookings. Registrado en la reserva, sin email al cliente.",staffBadge:"Staff · neto",flightSel:"Selecciona tu vuelo",flyingTo:"Vuelo hacia",flyingFrom:"Vuelo desde",depAirport:"Aeropuerto de salida",arrAirport:"Aeropuerto de llegada",airlineOpt:"Aerolínea (opcional)",airlinePh:"p. ej. Ryanair",flightSearchBtn:"Buscar vuelos",flightsFound:"vuelo(s) encontrados",flightNoneFound:"No se han encontrado vuelos — prueba otro aeropuerto o introduce el número manualmente.",flightManualExp:"O introduce el número de vuelo manualmente",foSearchPh:"Buscar aeropuerto…",
    next:"Continuar",back:"Atrás",searchBtn:"Ver precios",searching:"Buscando…",
    dateErr:"Elige una fecha y hora válidas.",needLoc:"Indica recogida y destino.",needVerify:"Verifica la dirección.",
    airportOff:"Los traslados desde este aeropuerto aún no se pueden reservar online. Contáctanos y lo organizamos nosotros.",
    needAirport:"Un lado debe ser un aeropuerto — elígelo de la lista de Aeropuertos.",
    none:"No hay traslados disponibles para esta ruta.",seats:"plazas",freeCancel:"Cancelación gratuita hasta",select:"Elegir",
    perLegOut:"Ida",perLegRet:"Vuelta",vehTitle:"Elige tu vehículo",orSimilar:"o similar",
    paxTitle:"Datos del pasajero",ttl:"Tratamiento",first:"Nombre",last:"Apellido",email:"Email",
    areaCode:"Prefijo",phone:"Teléfono",
    toPay:"Continuar al pago",pay:"Pagar y reservar",
    hold:"El cargo se realiza ahora; se aplica la cancelación gratuita indicada.",total:"Total",totalRound:"Total ida y vuelta",
    doneTitle:"¡Traslado reservado!",doneMsg:"Tu traslado está confirmado. Los datos del conductor y el punto de encuentro aparecerán en tu área reservada antes de la recogida.",close:"Hecho",
    payErr:"No se pudo completar el pago. Inténtalo de nuevo.",bookErr:"Pago realizado pero la reserva se está finalizando — nuestro equipo confirmará en breve.",
    previewOff:"Modo vista previa — el pago está desactivado por ahora. El flujo es totalmente funcional; los pagos reales empiezan al lanzamiento."},
  FR:{open:"Réserver un transfert",title:"Transfert aéroport",loading:"Chargement de votre voyage…",
    tripType:"De quoi avez-vous besoin ?",tripRound:"Aller-retour",tripOut:"Aller simple",tripRet:"Aller simple (retour)",
    tripRoundD:"Aéroport ⇄ hébergement",tripOutD:"Vers votre hébergement",tripRetD:"Vers l'aéroport",
    legOut:"Aller",legRet:"Retour",from:"Prise en charge",to:"Destination",change:"modifier",set:"Définir",
    searchLoc:"Rechercher aéroport, hôtel ou adresse…",secAirports:"Aéroports",secPlaces:"Lieux",
    noFound:"Aucun résultat — continuez à saisir",bFlight:"de votre vol",bBooking:"de votre réservation",bConfirmed:"confirmé",bEnter:"à définir",
    addrReview:"Vérifiez que cette adresse est correcte — recherchez à nouveau pour la modifier.",addrConfirm:"J'ai vérifié que cette adresse est correcte",
    chooseAcc:"Quel hébergement ?",accSuggested:"suggéré",otherLoc:"Rechercher un autre lieu",
    when:"Date et heure de prise en charge",retHint:"Votre vol part à {t} — prise en charge conseillée 3h avant.",
    pax:"Passagers",flightNum:"Numéro de vol",flightHint:"Pré-rempli depuis votre vol — vérifiez-le.",flightOpt:"facultatif",
    flightReq:"obligatoire",flightWhy:"Le chauffeur suit ce vol pour adapter votre prise en charge en cas de retard. C'est exigé par la société de transfert.",needFlight:"Saisissez votre numéro de vol pour continuer.",
    flightSection:"Votre vol",netLabel:"NET",staffPay:"Réserver en tant que Better Bookings",staffNote:"Prix net, aucun débit — le fournisseur facture Better Bookings. Enregistré sur la réservation, sans email au client.",staffBadge:"Staff · net",flightSel:"Sélectionnez votre vol",flyingTo:"Vol vers",flyingFrom:"Vol depuis",depAirport:"Aéroport de départ",arrAirport:"Aéroport d'arrivée",airlineOpt:"Compagnie (facultatif)",airlinePh:"ex. Ryanair",flightSearchBtn:"Rechercher des vols",flightsFound:"vol(s) trouvés",flightNoneFound:"Aucun vol trouvé — essayez un autre aéroport ou saisissez le numéro manuellement.",flightManualExp:"Ou saisissez le numéro de vol manuellement",foSearchPh:"Rechercher un aéroport…",
    next:"Continuer",back:"Retour",searchBtn:"Voir les prix",searching:"Recherche…",
    dateErr:"Choisissez une date et une heure valides.",needLoc:"Indiquez la prise en charge et la destination.",needVerify:"Vérifiez l'adresse.",
    airportOff:"Les transferts depuis cet aéroport ne sont pas encore réservables en ligne. Contactez-nous et nous l'organisons pour vous.",
    needAirport:"Un côté doit être un aéroport — choisissez-le dans la liste des Aéroports.",
    none:"Aucun transfert disponible pour cet itinéraire.",seats:"places",freeCancel:"Annulation gratuite jusqu'au",select:"Choisir",
    perLegOut:"Aller",perLegRet:"Retour",vehTitle:"Choisissez votre véhicule",orSimilar:"ou similaire",
    paxTitle:"Coordonnées du passager",ttl:"Civilité",first:"Prénom",last:"Nom",email:"Email",
    areaCode:"Indicatif",phone:"Téléphone",
    toPay:"Continuer vers le paiement",pay:"Payer et réserver",
    hold:"Le débit a lieu maintenant ; l'annulation gratuite indiquée s'applique.",total:"Total",totalRound:"Total aller-retour",
    doneTitle:"Transfert réservé !",doneMsg:"Votre transfert est confirmé. Les détails du chauffeur et le point de rencontre apparaîtront dans votre espace réservé avant la prise en charge.",close:"Terminé",
    payErr:"Le paiement n'a pas pu aboutir. Veuillez réessayer.",bookErr:"Paiement effectué mais la réservation est en cours de finalisation — notre équipe confirmera sous peu.",
    previewOff:"Mode aperçu — le paiement est désactivé pour l'instant. Le parcours est entièrement fonctionnel ; les paiements réels démarrent au lancement."},
  NL:{open:"Transfer boeken",title:"Luchthaventransfer",loading:"Je reis laden…",
    tripType:"Wat heb je nodig?",tripRound:"Heen en terug",tripOut:"Enkele reis",tripRet:"Enkele reis (terug)",
    tripRoundD:"Luchthaven ⇄ verblijf",tripOutD:"Naar je verblijf",tripRetD:"Naar de luchthaven",
    legOut:"Heen",legRet:"Terug",from:"Ophalen",to:"Bestemming",change:"wijzigen",set:"Instellen",
    searchLoc:"Zoek luchthaven, hotel of adres…",secAirports:"Luchthavens",secPlaces:"Plaatsen",
    noFound:"Geen resultaten — blijf typen",bFlight:"van je vlucht",bBooking:"van je boeking",bConfirmed:"bevestigd",bEnter:"in te stellen",
    addrReview:"Controleer of dit adres klopt — zoek opnieuw om het te wijzigen.",addrConfirm:"Ik heb bevestigd dat dit adres correct is",
    chooseAcc:"Welke accommodatie?",accSuggested:"voorgesteld",otherLoc:"Zoek een andere plaats",
    when:"Ophaaldatum en -tijd",retHint:"Je vlucht vertrekt om {t} — ophalen aanbevolen 3u eerder.",
    pax:"Passagiers",flightNum:"Vluchtnummer",flightHint:"Vooraf ingevuld vanaf je vlucht — controleer het.",flightOpt:"optioneel",
    flightReq:"verplicht",flightWhy:"De chauffeur volgt deze vlucht om je ophaaltijd aan te passen bij vertraging. Het is vereist door het transferbedrijf.",needFlight:"Voer je vluchtnummer in om door te gaan.",
    flightSection:"Je vlucht",netLabel:"NETTO",staffPay:"Boeken als Better Bookings",staffNote:"Nettoprijs, geen afschrijving — de leverancier factureert Better Bookings. Geregistreerd op de boeking, zonder e-mail aan de klant.",staffBadge:"Staff · netto",flightSel:"Selecteer je vlucht",flyingTo:"Vlucht naar",flyingFrom:"Vlucht vanaf",depAirport:"Vertrekluchthaven",arrAirport:"Aankomstluchthaven",airlineOpt:"Luchtvaartmaatschappij (optioneel)",airlinePh:"bijv. Ryanair",flightSearchBtn:"Zoek vluchten",flightsFound:"vlucht(en) gevonden",flightNoneFound:"Geen vluchten gevonden — probeer een andere luchthaven of voer het nummer handmatig in.",flightManualExp:"Of voer het vluchtnummer handmatig in",foSearchPh:"Zoek luchthaven…",
    next:"Doorgaan",back:"Terug",searchBtn:"Bekijk prijzen",searching:"Zoeken…",
    dateErr:"Kies een geldige datum en tijd.",needLoc:"Stel ophalen en bestemming in.",needVerify:"Verifieer het adres.",
    airportOff:"Transfers vanaf deze luchthaven zijn nog niet online te boeken. Neem contact met ons op, dan regelen wij het.",
    needAirport:"Eén kant moet een luchthaven zijn — kies deze uit de lijst met Luchthavens.",
    none:"Geen transfers beschikbaar voor deze route.",seats:"zitplaatsen",freeCancel:"Gratis annuleren tot",select:"Kies",
    perLegOut:"Heen",perLegRet:"Terug",vehTitle:"Kies je voertuig",orSimilar:"of vergelijkbaar",
    paxTitle:"Passagiersgegevens",ttl:"Aanhef",first:"Voornaam",last:"Achternaam",email:"E-mail",
    areaCode:"Netnummer",phone:"Telefoon",
    toPay:"Door naar betaling",pay:"Betalen en boeken",
    hold:"Het bedrag wordt nu afgeschreven; de getoonde gratis annulering geldt.",total:"Totaal",totalRound:"Totaal heen en terug",
    doneTitle:"Transfer geboekt!",doneMsg:"Je transfer is bevestigd. Chauffeursgegevens en het ontmoetingspunt verschijnen vóór het ophalen in je gereserveerde gedeelte.",close:"Klaar",
    payErr:"Betaling kon niet worden voltooid. Probeer opnieuw.",bookErr:"Betaling gedaan maar de boeking wordt afgerond — ons team bevestigt binnenkort.",
    previewOff:"Voorbeeldmodus — betaling is nu uitgeschakeld. De flow werkt volledig; echte betalingen starten bij livegang."},
  DE:{open:"Transfer buchen",title:"Flughafentransfer",loading:"Ihre Reise wird geladen…",
    tripType:"Was benötigen Sie?",tripRound:"Hin- und Rückfahrt",tripOut:"Nur Hinfahrt",tripRet:"Nur Rückfahrt",
    tripRoundD:"Flughafen ⇄ Unterkunft",tripOutD:"Zur Unterkunft",tripRetD:"Zum Flughafen",
    legOut:"Hinfahrt",legRet:"Rückfahrt",from:"Abholung",to:"Ziel",change:"ändern",set:"Festlegen",
    searchLoc:"Flughafen, Hotel oder Adresse suchen…",secAirports:"Flughäfen",secPlaces:"Orte",
    noFound:"Keine Ergebnisse — weiter tippen",bFlight:"von Ihrem Flug",bBooking:"von Ihrer Buchung",bConfirmed:"bestätigt",bEnter:"festzulegen",
    addrReview:"Prüfen Sie, ob diese Adresse korrekt ist — erneut suchen zum Ändern.",addrConfirm:"Ich habe bestätigt, dass diese Adresse korrekt ist",
    chooseAcc:"Welche Unterkunft?",accSuggested:"vorgeschlagen",otherLoc:"Anderen Ort suchen",
    when:"Datum und Uhrzeit der Abholung",retHint:"Ihr Flug startet um {t} — Abholung 3 Std. früher empfohlen.",
    pax:"Passagiere",flightNum:"Flugnummer",flightHint:"Aus Ihrem Flug vorausgefüllt — bitte prüfen.",flightOpt:"optional",
    flightReq:"erforderlich",flightWhy:"Der Fahrer verfolgt diesen Flug, um Ihre Abholung bei Verspätung anzupassen. Vom Transferunternehmen verlangt.",needFlight:"Bitte geben Sie Ihre Flugnummer ein, um fortzufahren.",
    flightSection:"Ihr Flug",netLabel:"NETTO",staffPay:"Als Better Bookings buchen",staffNote:"Nettopreis, keine Abbuchung — der Anbieter stellt Better Bookings in Rechnung. Auf der Buchung erfasst, ohne Kunden-E-Mail.",staffBadge:"Staff · netto",flightSel:"Wählen Sie Ihren Flug",flyingTo:"Flug nach",flyingFrom:"Flug von",depAirport:"Abflughafen",arrAirport:"Ankunftsflughafen",airlineOpt:"Fluggesellschaft (optional)",airlinePh:"z. B. Ryanair",flightSearchBtn:"Flüge suchen",flightsFound:"Flug/Flüge gefunden",flightNoneFound:"Keine Flüge gefunden — versuchen Sie einen anderen Flughafen oder geben Sie die Nummer manuell ein.",flightManualExp:"Oder Flugnummer manuell eingeben",foSearchPh:"Flughafen suchen…",
    next:"Weiter",back:"Zurück",searchBtn:"Preise ansehen",searching:"Suche…",
    dateErr:"Bitte wählen Sie ein gültiges Datum und eine gültige Uhrzeit.",needLoc:"Bitte Abholung und Ziel angeben.",needVerify:"Bitte Adresse überprüfen.",
    airportOff:"Transfers ab diesem Flughafen sind noch nicht online buchbar. Kontaktieren Sie uns, wir organisieren das für Sie.",
    needAirport:"Eine Seite muss ein Flughafen sein — wählen Sie ihn aus der Flughafen-Liste.",
    none:"Keine Transfers für diese Strecke verfügbar.",seats:"Sitzplätze",freeCancel:"Kostenlose Stornierung bis",select:"Wählen",
    perLegOut:"Hinfahrt",perLegRet:"Rückfahrt",vehTitle:"Wählen Sie Ihr Fahrzeug",orSimilar:"oder ähnlich",
    paxTitle:"Passagierdaten",ttl:"Anrede",first:"Vorname",last:"Nachname",email:"E-Mail",
    areaCode:"Vorwahl",phone:"Telefon",
    toPay:"Weiter zur Zahlung",pay:"Bezahlen und buchen",
    hold:"Die Abbuchung erfolgt jetzt; die angezeigte kostenlose Stornierung gilt.",total:"Gesamt",totalRound:"Gesamt Hin- und Rückfahrt",
    doneTitle:"Transfer gebucht!",doneMsg:"Ihr Transfer ist bestätigt. Fahrerdaten und Treffpunkt erscheinen vor der Abholung in Ihrem reservierten Bereich.",close:"Fertig",
    payErr:"Zahlung konnte nicht abgeschlossen werden. Bitte erneut versuchen.",bookErr:"Zahlung erfolgt, aber die Buchung wird abgeschlossen — unser Team bestätigt in Kürze.",
    previewOff:"Vorschaumodus — Zahlung ist derzeit deaktiviert. Der Ablauf ist voll funktionsfähig; echte Zahlungen starten beim Go-live."},
};

function TransferFlow({b,lang,onClose}){
  const tf = TF[lang]||TF.EN;
  const isMobile = typeof window!=="undefined" && window.matchMedia && window.matchMedia("(max-width:600px)").matches;
  useEffect(()=>{
    const prev=document.body.style.overflow; document.body.style.overflow="hidden";
    const op=document.querySelector(".bb-chat-opener"); const opd=op?op.style.display:"";
    if(op) op.style.display="none";
    return ()=>{document.body.style.overflow=prev; if(op) op.style.display=opd;};
  },[]);
  const slugRef = useRef(getSlug());
  const [ctx,setCtx]=useState(null);
  const [loading,setLoading]=useState(true);
  const [step,setStep]=useState("trip");
  const [tripType,setTripType]=useState("roundtrip");   // roundtrip | outbound | return
  const [bookingType,setBookingType]=useState("standard");
  const [accs,setAccs]=useState([]);                    // accommodations (0/1 standard, N tour)
  // punti generici per tratta: {kind:"airport"|"place", iata,label,address,lat,lon,fromNinox,verified,acc}
  const [outP,setOutP]=useState(null); const [outD,setOutD]=useState(null);   // andata: ritiro/destinazione
  const [retP,setRetP]=useState(null); const [retD,setRetD]=useState(null);   // ritorno: ritiro/destinazione
  const [whenOut,setWhenOut]=useState(""); const [whenRet,setWhenRet]=useState("");
  const [flightTimeRet,setFlightTimeRet]=useState("");
  const [flightOut,setFlightOut]=useState(""); const [flightRet,setFlightRet]=useState("");
  const [autoOut,setAutoOut]=useState(false); const [autoRet,setAutoRet]=useState(false);
  // selettore volo interattivo (fallback quando l'auto-lookup non basta)
  const [flightCand,setFlightCand]=useState({outbound:[],return:[]});     // candidati per direzione
  const [flightOther,setFlightOther]=useState({outbound:null,return:null}); // {iata,label} altro aeroporto
  const [flightAirline,setFlightAirline]=useState({outbound:"",return:""});
  const [flightPickOpen,setFlightPickOpen]=useState(null);   // "outbound"|"return"|null → forza il picker su un chip confermato
  const [flightSearching,setFlightSearching]=useState(null); // dir in corso di ricerca
  const [foOpen,setFoOpen]=useState(null); const [foQ,setFoQ]=useState(""); const [foRes,setFoRes]=useState([]); // ricerca "altro aeroporto"
  const [pax,setPax]=useState(1);
  const [locOpen,setLocOpen]=useState(null); const [locQ,setLocQ]=useState("");  // ricerca location unificata
  const [locAir,setLocAir]=useState([]); const [locPlc,setLocPlc]=useState([]);
  const [options,setOptions]=useState([]); const [searching,setSearching]=useState(false); const [searchErr,setSearchErr]=useState("");
  const [sel,setSel]=useState(null);
  const [imgFail,setImgFail]=useState({});   // fallback SVG se manca l'immagine reale del veicolo

  const _ad=(b.adults||0)+(b.addroom?(b.adults2||0):0);
  const _ch=(b.child||0)+(b.addroom?(b.child2||0):0);
  const _ba=(b.baby||0)+(b.addroom?(b.baby2||0):0);
  const adults=parseTravellers(b.TravellerDetails,b.checkIn,{adults:_ad,child:_ch,baby:_ba}).filter(t=>t.ageType==="adult");
  const lead=adults[0]||{};
  // WT ESIGE un prefisso internazionale non vuoto → lo precompilo dal numero Ninox se lo
  // porta ('+NN'/'00NN'), altrimenti default per lingua. Numero locale = solo cifre.
  const [passenger,setPassenger]=useState(()=>{
    const raw=String((b.guestTelephone&&b.guestTelephone[0])||"").trim();
    const DIAL={IT:"+39",FR:"+33",NL:"+31",DE:"+49",ES:"+34",EN:"+44"};
    const CODES=["351","352","353","354","356","358","359","380","385","386","387","389","420","421","971","972","20","27","30","31","32","33","34","36","39","40","41","43","44","45","46","47","48","49","90","1","7"];
    const digits=raw.replace(/[^\d]/g,""); let area="",num=digits;
    if(raw.startsWith("+")||digits.startsWith("00")){
      const d=digits.startsWith("00")?digits.slice(2):digits;
      const c=CODES.find(x=>d.startsWith(x)&&d.length>x.length);
      if(c){ area="+"+c; num=d.slice(c.length); }
    }
    if(!area) area=DIAL[lang]||"+39";
    return {title:"MR",firstName:lead.firstName||b.guestname||"",lastName:lead.lastName||b.guestSurname||"",
      email:(b.guestEmail&&b.guestEmail[0])||"",areaCode:area,phone:num};
  });

  const money=(v)=> v!=null?`${Number(v).toFixed(2)} €`:"—";
  const fmtDT=(iso)=>{ const s=String(iso||""); return s.length>=16?`${s.slice(8,10)}/${s.slice(5,7)}/${s.slice(0,4)} ${s.slice(11,16)}`:s.slice(0,10); };
  const fmtHM=(s)=> String(s||"").slice(11,16);
  const fmtFree=(min,pickIso)=>{ if(!min||!pickIso) return ""; const d=new Date(String(pickIso).slice(0,19)); d.setMinutes(d.getMinutes()-min); const z=n=>String(n).padStart(2,"0"); return `${z(d.getDate())}/${z(d.getMonth()+1)} ${z(d.getHours())}:${z(d.getMinutes())}`; };
  const minusHours=(s,h)=>{ if(!s) return ""; const d=new Date(s); if(isNaN(d.getTime())) return s; d.setHours(d.getHours()-h); const z=n=>String(n).padStart(2,"0"); return `${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}T${z(d.getHours())}:${z(d.getMinutes())}`; };

  const legList = tripType==="roundtrip"?["outbound","return"]:tripType==="return"?["return"]:["outbound"];

  // ── punti (aeroporto / luogo) ──
  const airToPoint=(a)=> (a&&a.iata)?{kind:"airport",iata:a.iata,label:a.label||a.iata,fromNinox:true,verified:true}:null;
  // accommodation → punto: address + coordinate GEOCODIFICATE lato server (SerpAPI, stesso
  // provider della ricerca manuale) → prezzo corretto anche da prefill. Auto-verificato.
  const accToPoint=(ac)=> ac?{kind:"place",label:ac.name||ac.address||"",address:ac.address||ac.name||"",lat:(ac.lat!=null?ac.lat:null),lon:(ac.lon!=null?ac.lon:null),fromNinox:true,verified:true,acc:ac}:null;
  const resToPoint=(r,kind)=> kind==="airport"
    ? {kind:"airport",iata:r.iata,label:r.label||r.iata,fromNinox:false,verified:true}
    : {kind:"place",label:r.label,address:r.address||r.label,lat:r.lat,lon:r.lon,fromNinox:false,verified:true};
  // pickup/dropoff verso WT: aeroporto={iata}; luogo={address (+coord se le abbiamo)}.
  // WT geocodifica l'address da solo → per gli hotel Ninox mandiamo solo l'indirizzo.
  const pointLoc=(p)=>{ if(!p) return null;
    if(p.kind==="airport") return p.iata?{iata:p.iata}:null;
    const addr=(p.address||p.label||"").trim(); if(!addr) return null;
    const o={address:addr}; if(p.lat!=null&&p.lon!=null){ o.lat=p.lat; o.lon=p.lon; } return o; };
  const pointReady=(p)=> !!pointLoc(p);

  const matchAcc=(list,ms,mode)=>{
    if(!list||!list.length) return null;
    if(list.length===1) return list[0];
    const t=ms?new Date(ms):null; const key=mode==="out"?"checkOut":"checkIn";
    if(!t||isNaN(t.getTime())) return mode==="out"?list[list.length-1]:list[0];
    let best=null,bd=Infinity;
    for(const a of list){ if(!a[key])continue; const d=new Date(a[key]); if(isNaN(d.getTime()))continue; const diff=Math.abs(d.getTime()-t.getTime()); if(diff<bd){bd=diff;best=a;} }
    return best||(mode==="out"?list[list.length-1]:list[0]);
  };
  const accSuggest=(dir)=> matchAcc(accs, ctx&&(dir==="outbound"?ctx.arrivalTime:ctx.departureTime), dir==="outbound"?"in":"out");

  useEffect(()=>{
    let dead=false;
    fetch(`${API_TRANSFER}/${slugRef.current}?lang=${lang}`).then(r=>r.json()).then(d=>{
      if(dead) return; const c=d.context||{}; setCtx(c);
      const arr=c.arrivalAirport||{}, dep=c.departureAirport||{};
      const list=Array.isArray(c.accommodations)?c.accommodations:[];
      setBookingType(c.bookingType||"standard"); setAccs(list);
      setOutP(airToPoint(arr)); setRetD(airToPoint(dep));
      const accIn=matchAcc(list,c.arrivalTime,"in"), accOut=matchAcc(list,c.departureTime,"out");
      setOutD(accToPoint(accIn)); setRetP(accToPoint(accOut));
      // Se manca l'orario del volo (booking senza volo → aeroporto da identificare a mano),
      // ripiega sulla DATA della prenotazione (check-in andata / check-out ritorno) così la
      // ricerca voli ha comunque una data e non esce in silenzio.
      const _inDate=accIn&&accIn.checkIn?String(accIn.checkIn).slice(0,10):"";
      const _outDate=accOut&&accOut.checkOut?String(accOut.checkOut).slice(0,10):"";
      setWhenOut(dtLocal(c.arrivalTime)||(_inDate?_inDate+"T12:00":""));
      const depL=dtLocal(c.departureTime)||""; setFlightTimeRet(depL);
      setWhenRet(depL?minusHours(depL,3):(_outDate?_outDate+"T09:00":""));
      setPax(c.pax||1);
      setTripType((c.hasArrivalAirport&&c.hasDepartureAirport)?"roundtrip":(c.hasArrivalAirport?"outbound":(c.hasDepartureAirport?"return":"roundtrip")));
      setLoading(false);
    }).catch(()=>{ if(!dead) setLoading(false); });
    ["outbound","return"].forEach(dir=>{
      fetch(`${API_TRANSFER}/flight-lookup`,{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({slug:slugRef.current,direction:dir})}).then(r=>r.json()).then(d=>{
        if(dead||!d) return;
        if(Array.isArray(d.candidates)) setFlightCand(s=>({...s,[dir]:d.candidates}));
        if(d.otherAirport&&d.otherAirport.iata) setFlightOther(s=>({...s,[dir]:d.otherAirport}));
        if(d.route&&d.route.airline) setFlightAirline(s=>({...s,[dir]:d.route.airline}));
        // auto-fill SOLO se univoco (d.ok); ambiguo/no-match → il picker mostra i candidati
        if(d.ok&&d.flightNumber){ if(dir==="outbound"){setFlightOut(d.flightNumber);setAutoOut(true);} else {setFlightRet(d.flightNumber);setAutoRet(true);} }
      }).catch(()=>{});
    });
    return ()=>{dead=true;};
  },[]);

  // ricerca unificata: aeroporti + luoghi in un solo box
  useEffect(()=>{
    const q=locQ.trim();
    if(!locOpen||q.length<2){ setLocAir([]); setLocPlc([]); return; }
    const t=setTimeout(()=>{
      fetch(`${API_TRANSFER}/locations?q=${encodeURIComponent(q)}&lang=${String(lang).toLowerCase()}`).then(r=>r.json()).then(d=>{
        setLocAir(Array.isArray(d.airports)?d.airports:[]); setLocPlc(Array.isArray(d.places)?d.places:[]);
      }).catch(()=>{setLocAir([]);setLocPlc([]);});
    },300);
    return ()=>clearTimeout(t);
  },[locQ,locOpen]);

  // ricerca "altro aeroporto" del selettore volo (solo aeroporti)
  useEffect(()=>{
    const q=foQ.trim();
    if(!foOpen||q.length<2){ setFoRes([]); return; }
    const t=setTimeout(()=>{
      fetch(`${API_TRANSFER}/locations?q=${encodeURIComponent(q)}&lang=${String(lang).toLowerCase()}`).then(r=>r.json())
        .then(d=>setFoRes(Array.isArray(d.airports)?d.airports:[])).catch(()=>setFoRes([]));
    },250);
    return ()=>clearTimeout(t);
  },[foQ,foOpen]);

  // tornando a tratta/tipo viaggio invalida la quotazione
  useEffect(()=>{ if(step==="trip"||step.indexOf("leg-")===0){ setOptions([]); setSel(null); setSearchErr(""); } },[step]);

  const openSearch=(fid)=>{ setLocOpen(fid); setLocQ(""); setLocAir([]); setLocPlc([]); };
  const chooseLoc=(setter,r,kind)=>{ setter(resToPoint(r,kind)); setLocOpen(null); setLocQ(""); setLocAir([]); setLocPlc([]); };

  const legPick=(dir)=> dir==="outbound"?outP:retP;
  const legDrop=(dir)=> dir==="outbound"?outD:retD;
  const legWhen=(dir)=> dir==="outbound"?whenOut:whenRet;
  const legFlightTime=(dir)=> dir==="outbound"?(whenOut?whenOut+":00":null):((flightTimeRet||whenRet)?((flightTimeRet||whenRet)+":00"):null);
  const legHasAirport=(dir)=>{ const p=legPick(dir),d=legDrop(dir); return !!((p&&p.kind==="airport")||(d&&d.kind==="airport")); };
  const flightVal=(dir)=> ((dir==="outbound"?flightOut:flightRet)||"").trim();
  // World Transfer richiede SEMPRE il numero volo per le tratte con aeroporto (tutte, data
  // la regola ≥1 aeroporto). Senza, /booking risponde 400 "flightNumber is required".
  const legReady=(dir)=> !!(pointReady(legPick(dir))&&pointReady(legDrop(dir))&&legWhen(dir)&&legHasAirport(dir)&&flightVal(dir));
  const legRouteLbl=(dir)=> `${(legPick(dir)&&legPick(dir).label)||"—"} → ${(legDrop(dir)&&legDrop(dir).label)||"—"}`;

  const buildLegs=(withFlight)=> legList.map(dir=>{
    const p=legPick(dir), d=legDrop(dir);
    const o={pickup:pointLoc(p),dropoff:pointLoc(d),pickupDateTime:legWhen(dir)+":00",direction:dir,
      pickupLabel:(p&&p.label)||"",dropoffLabel:(d&&d.label)||""};
    if(withFlight){ o.flightNumber=(dir==="outbound"?flightOut:flightRet)||""; const ft=legFlightTime(dir); if(ft) o.flightTimeOfArrival=ft; }
    return o;
  });

  async function runSearch(){
    setSearchErr(""); setSearching(true); setOptions([]);
    try{
      const r=await fetch(`${API_TRANSFER}/search`,{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({legs:buildLegs(false),pax,lang})});
      const d=await r.json(); const list=Array.isArray(d.options)?d.options:[];
      setOptions(list);
      if(!list.length){
        // WT 403 "IATA location is not enabled for this agency" = aeroporto non attivo sul
        // nostro account World Transfer: messaggio chiaro, non l'errore tecnico. Il dettaglio
        // tecnico resta visibile solo in modalità staff.
        const err=String(d.error||"");
        if(/IATA location is not enabled/i.test(err)) setSearchErr(tf.airportOff+(staffMode?` [${err}]`:""));
        else setSearchErr(err&&staffMode?`${tf.none} [${err}]`:tf.none);
      }
    }catch{ setSearchErr(tf.none); } finally{ setSearching(false); }
  }
  useEffect(()=>{ if(step==="vehicle"&&!options.length&&!searching&&!searchErr) runSearch(); },[step]);

  // Modalità STAFF (prenota a netto come BB): attiva con ?staff=<chiave> nell'URL. La
  // chiave è validata dal server; qui abilita netto + niente Stripe + niente email.
  const staffKey=(getQ("staff")||"").trim(); const staffMode=!!staffKey;
  const optPrice=(o)=> staffMode&&o&&o.totalNet!=null?o.totalNet:(o&&o.totalPrice);
  const legPrice=(lg)=> staffMode&&lg&&lg.priceNet!=null?lg.priceNet:(lg&&lg.price);
  const [pi,setPi]=useState(null); const [payErr,setPayErr]=useState(""); const [paying,setPaying]=useState(false); const [previewOff,setPreviewOff]=useState(false);
  const stripeRef=useRef(null); const elementsRef=useRef(null);
  const piBody=()=>({slug:slugRef.current,legs:buildLegs(true),pax,quoteKey:sel&&sel.key,
    vehicleClass:sel&&sel.vehicleClass,vehicleType:sel&&sel.vehicleCategory,lang});
  useEffect(()=>{
    if(step!=="payment"||pi||previewOff||staffMode) return;
    let dead=false;
    (async()=>{
      setPayErr("");
      try{
        const r=await fetch(`${API_TRANSFER}/payment-intent`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(piBody())});
        if(r.status===503){ if(!dead) setPreviewOff(true); return; }
        if(!r.ok) throw new Error("init");
        const d=await r.json(); if(dead) return; setPi(d);
        const SF=await loadStripeJs(); if(dead||!SF) return;
        const stripe=SF(d.publishable_key); stripeRef.current=stripe;
        const elements=stripe.elements({clientSecret:d.client_secret}); elementsRef.current=elements;
        const el=elements.create("payment");
        setTimeout(()=>{ if(!dead&&document.getElementById("bb-tr-pay-el")) el.mount("#bb-tr-pay-el"); },30);
      }catch(e){ if(!dead) setPayErr(tf.payErr); }
    })();
    return ()=>{dead=true;};
  },[step]);
  async function payAndBook(){
    if(!stripeRef.current||!elementsRef.current||!pi) return;
    setPaying(true); setPayErr("");
    try{
      const {error,paymentIntent}=await stripeRef.current.confirmPayment({elements:elementsRef.current,redirect:"if_required"});
      if(error){ setPayErr(error.message||tf.payErr); setPaying(false); return; }
      if(!paymentIntent||(paymentIntent.status!=="requires_capture"&&paymentIntent.status!=="succeeded")){ setPayErr(tf.payErr); setPaying(false); return; }
      const r=await fetch(`${API_TRANSFER}/book`,{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({...piBody(),payment_intent_id:pi.payment_intent_id,passenger,bb_ref:b.bookingReference||""})});
      if(!r.ok) throw new Error("book");
      setStep("done");
    }catch(e){ setPayErr(tf.bookErr); } finally{ setPaying(false); }
  }
  // prenotazione staff a netto: niente Stripe, chiama /staff-book con la chiave
  async function staffBook(){
    setPaying(true); setPayErr("");
    try{
      const r=await fetch(`${API_TRANSFER}/staff-book`,{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({...piBody(),staffKey,passenger,bb_ref:b.bookingReference||""})});
      if(!r.ok) throw new Error("book");
      setStep("done");
    }catch(e){ setPayErr(tf.bookErr); } finally{ setPaying(false); }
  }

  const paxValid = passenger.firstName&&passenger.lastName&&passenger.email&&passenger.areaCode&&passenger.phone;
  const vehName=(o)=> (o.vehicleCategory==="VAN"?"Van":o.vehicleCategory==="LIMO"?"Limousine":(o.vehicleCategory||"Transfer"))+(o.classLabel?` · ${o.classLabel}`:"");
  const lug=(o)=>{ const m=o.maxLuggage; if(!Array.isArray(m)) return null; let s=0; for(const x of m){ if(String(x.size||"").toLowerCase()!=="small") s+=(x.quantity||0); } if(!s) s=m.reduce((a,x)=>a+(x.quantity||0),0); return s||null; };
  // Immagine reale del veicolo (fornita da Luigi in public/vehicles/): sedan / van / executive.
  // Mappata su categoria (VAN/LIMO) e classe (BU/FC = executive). Se il file manca → fallback SVG.
  const vehKey=(o)=> o.vehicleCategory==="VAN"?"van":(o.vehicleClass==="BU"||o.vehicleClass==="FC")?"executive":"sedan";
  const vehImg=(o)=> `${import.meta.env.BASE_URL}vehicles/${vehKey(o)}.png`;
  const vehMedia=(o,i)=> imgFail[vehKey(o)]
    ? vehSvg(o,i)
    : <img src={vehImg(o)} alt={vehName(o)} width="62" height="40" style={{objectFit:"contain",display:"block"}} onError={()=>setImgFail(p=>({...p,[vehKey(o)]:true}))}/>;
  // L'API WT non fornisce immagini veicolo → illustrazioni SVG on-brand (berlina/van)
  // con gradiente carrozzeria, ombra a terra, cerchi in lega e fari; tonalità premium
  // (più scura) per Business/First. Inline, nessun asset esterno. id gradienti per-indice.
  const wheel3=(cx)=><g><circle cx={cx} cy="30.5" r="6.6" fill="#232a34"/><circle cx={cx} cy="30.5" r="3.4" fill="#cfd7e1"/><circle cx={cx} cy="30.5" r="1.3" fill="#8b94a1"/></g>;
  const vehSvg=(o,i)=>{
    const van=o.vehicleCategory==="VAN";
    const dark=o.vehicleClass==="BU"||o.vehicleClass==="FC";
    const top=dark?"#9aa4b3":"#eef2f7";
    const b=dark?"#6b7686":"#c4cedb";
    const gb=`vb${i}`, gg=`vg${i}`;
    const defs=<defs>
      <linearGradient id={gb} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top}/><stop offset="1" stopColor={b}/></linearGradient>
      <linearGradient id={gg} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dfeaf5"/><stop offset="1" stopColor="#b4c5d9"/></linearGradient>
    </defs>;
    if(van) return <svg width="62" height="34" viewBox="0 0 72 40" aria-hidden="true">
      {defs}
      <ellipse cx="36" cy="35.5" rx="31" ry="3.2" fill="#0b1c33" opacity="0.10"/>
      <path d="M4 30 L4 15 C4 12.5 6 11 8.5 11 L47 11 C50.5 11 53.5 12.6 55.8 15.4 L66 25 C68 26.6 69 28 69 30 C69 30.4 68.6 30.7 68 30.7 L5 30.7 C4.4 30.7 4 30.3 4 30 Z" fill={`url(#${gb})`}/>
      <rect x="9" y="14.6" width="10" height="6.6" rx="1.3" fill={`url(#${gg})`}/>
      <rect x="21" y="14.6" width="10" height="6.6" rx="1.3" fill={`url(#${gg})`}/>
      <rect x="33" y="14.6" width="12" height="6.6" rx="1.3" fill={`url(#${gg})`}/>
      <path d="M47.5 14.6 L50.5 14.6 C52 14.6 53.2 15.2 54.2 16.4 L58.4 20.6 L47.5 20.6 Z" fill={`url(#${gg})`}/>
      <rect x="66" y="24" width="3" height="2.6" rx="1" fill="#ffd79a"/>
      <rect x="4.2" y="24" width="2.6" height="2.6" rx="1" fill="#e8635a"/>
      {wheel3(20)}{wheel3(53)}
    </svg>;
    return <svg width="62" height="34" viewBox="0 0 72 40" aria-hidden="true">
      {defs}
      <ellipse cx="36" cy="35.5" rx="31" ry="3.2" fill="#0b1c33" opacity="0.10"/>
      <path d="M4 29 C4 25.4 6 24.2 9 23.7 L20 21 C24 14 29 11 35 11 L44 11 C50 11 55 14 58 20 L65 22 C68 22.6 69 24 69 27 L69 29 C69 30 68.2 30.7 67 30.7 L6 30.7 C4.8 30.7 4 30 4 29 Z" fill={`url(#${gb})`}/>
      <path d="M23 20.5 L27.5 13.8 C28.2 12.8 29.2 12.4 30.4 12.4 L43.5 12.4 C45.4 12.4 46.9 13.2 47.9 15 L50.5 20.5 Z" fill={`url(#${gg})`}/>
      <rect x="35.9" y="12.4" width="1.5" height="8.1" fill={b} opacity="0.55"/>
      <path d="M35 21.2 L35 30" stroke={b} strokeWidth="0.8" opacity="0.45"/>
      <rect x="66" y="23.4" width="3" height="2.6" rx="1" fill="#ffd79a"/>
      <rect x="4.3" y="24.2" width="2.6" height="2.6" rx="1" fill="#e8635a"/>
      {wheel3(22)}{wheel3(52)}
    </svg>;
  };

  // wizard: sequenza dei passi in base al tipo viaggio
  const flow=["trip",...legList.map(d=>"leg-"+d),"vehicle","passenger","payment"];
  const stepIdx=flow.indexOf(step);
  const goNext=()=>{ if(stepIdx>=0&&stepIdx<flow.length-1) setStep(flow[stepIdx+1]); };
  const goBack=()=>{ if(stepIdx>0) setStep(flow[stepIdx-1]); };

  const overlay={position:"fixed",inset:0,background:"rgba(15,20,30,.55)",zIndex:9999,display:"flex",justifyContent:"center",alignItems:isMobile?"stretch":"flex-start",padding:isMobile?0:"4vh 12px",overflowY:isMobile?"hidden":"auto"};
  const sheet={background:"#fff",color:"#1f2730",colorScheme:"light",borderRadius:isMobile?0:16,maxWidth:isMobile?"100%":540,width:"100%",boxShadow:"0 20px 60px rgba(0,0,0,.3)",display:"flex",flexDirection:"column",height:isMobile?"100%":"auto",maxHeight:isMobile?"100%":"92vh"};
  const head={display:"flex",alignItems:"center",gap:10,padding:"14px 18px",borderBottom:"1px solid #eef0f3",flexShrink:0};
  const body={padding:"16px 18px",overflowY:"auto",flex:1,minHeight:0,WebkitOverflowScrolling:"touch"};
  const foot={display:"flex",gap:10,padding:"12px 18px",borderTop:"1px solid #eef0f3",flexShrink:0};
  const primary={flex:1,background:"#F15A29",color:"#fff",border:"none",padding:"11px",borderRadius:10,fontWeight:700,fontSize:14,cursor:"pointer"};
  const ghost={background:"#eef1f5",color:"#1f2730",border:"none",padding:"11px 16px",borderRadius:10,fontWeight:600,fontSize:14,cursor:"pointer"};
  const inp={width:"100%",padding:"10px 11px",border:"1px solid #d7dce2",borderRadius:9,fontSize:16,color:"#1f2730",background:"#fff",WebkitTextFillColor:"#1f2730",colorScheme:"light",fontFamily:"inherit",boxSizing:"border-box"};
  const lbl={fontSize:12,fontWeight:700,color:"#3f4a5f",margin:"0 0 5px",textTransform:"uppercase",letterSpacing:.4};
  const linkBtn={background:"none",border:"none",color:"#F15A29",fontSize:12,fontWeight:600,cursor:"pointer",padding:0};
  const dd={position:"absolute",left:0,right:0,zIndex:6,background:"#fff",border:"1px solid #d7dce2",borderRadius:10,boxShadow:"0 8px 24px rgba(0,0,0,.12)",marginTop:4,maxHeight:240,overflowY:"auto"};
  const ddItem=(i,n)=>({padding:"9px 12px",cursor:"pointer",borderBottom:i<n-1?"1px solid #f2f4f7":"none"});
  const ddHead={padding:"6px 12px",fontSize:10,fontWeight:700,color:"#5b6470",textTransform:"uppercase",letterSpacing:.4,background:"#f7f9fc"};

  const Badge=({kind})=>{ const green=kind!=="enter";
    const txt = kind==="flight"?tf.bFlight:kind==="booking"?tf.bBooking:kind==="confirmed"?tf.bConfirmed:tf.bEnter;
    return <span style={{fontSize:10,fontWeight:700,color:green?"#1e874b":"#8a5a00",background:green?"#e8f6ef":"#fff5e0",borderRadius:6,padding:"2px 7px",whiteSpace:"nowrap"}}>{green?"✓ ":"⚠ "}{txt}</span>; };

  // box di ricerca unificato (aeroporti + luoghi)
  const searchBox=(setter)=>(
    <div style={{position:"relative"}}>
      <input autoFocus value={locQ} placeholder={tf.searchLoc} onChange={e=>setLocQ(e.target.value)} style={inp}/>
      {(locAir.length>0||locPlc.length>0)&&
        <div style={dd}>
          {locAir.length>0&&<div style={ddHead}>{tf.secAirports}</div>}
          {locAir.map((r,i)=><div key={"a"+i} onClick={()=>chooseLoc(setter,r,"airport")} style={ddItem(i,locAir.length)}><div style={{fontSize:14,fontWeight:600,color:"#1f2730"}}>✈ {r.label}</div>{r.sublabel&&<div style={{fontSize:11,color:"#5b6470"}}>{r.sublabel}</div>}</div>)}
          {locPlc.length>0&&<div style={ddHead}>{tf.secPlaces}</div>}
          {locPlc.map((r,i)=><div key={"p"+i} onClick={()=>chooseLoc(setter,r,"place")} style={ddItem(i,locPlc.length)}><div style={{fontSize:14,fontWeight:600,color:"#1f2730"}}>📍 {r.label}</div>{r.sublabel&&<div style={{fontSize:11,color:"#5b6470"}}>{r.sublabel}</div>}</div>)}
        </div>}
      {locQ.trim().length>=2&&!locAir.length&&!locPlc.length&&<div style={{fontSize:11,color:"#5b6470",marginTop:4}}>{tf.noFound}</div>}
    </div>);

  // campo "punto" generico: mostra il valore + "modifica" via ricerca. Nessun flag manuale:
  // ciò che il cliente cerca+seleziona è già verificato; l'hotel Ninox è auto-verificato.
  const pointField=(fid,point,setter,role)=>(
    <div style={{marginBottom:12}}>
      <div style={lbl}>{role}</div>
      {locOpen===fid
        ? searchBox(setter)
        : (point&&pointLoc(point)
          ? <div style={{background:"#f7fafd",border:"1px solid #e6eef7",borderRadius:10,padding:"10px 12px"}}>
              <div style={{display:"flex",justifyContent:"space-between",gap:8,alignItems:"flex-start"}}>
                <div style={{minWidth:0}}>
                  <div style={{fontSize:15,fontWeight:700,color:"#1f2730"}}>{point.kind==="airport"?"✈":"📍"} {point.label}</div>
                  {point.kind==="place"&&point.address&&point.address!==point.label&&<div style={{fontSize:13,color:"#5b6470",marginTop:3}}>{point.address}</div>}
                  <div style={{marginTop:5}}>{point.kind==="airport"?<Badge kind={point.fromNinox?"flight":"confirmed"}/>:<Badge kind={point.fromNinox?"booking":"confirmed"}/>}</div>
                </div>
                <button onClick={()=>openSearch(fid)} style={linkBtn}>{tf.change}</button>
              </div>
            </div>
          : <button onClick={()=>openSearch(fid)} style={{width:"100%",textAlign:"left",background:"#fff5e0",color:"#8a5a00",border:"1px solid #ffe3ad",borderRadius:9,padding:"11px",fontWeight:600,fontSize:13,cursor:"pointer"}}>⚠ {tf.set} — {tf.searchLoc}</button>)}
    </div>);

  // campo accommodation: selettore per tour multi-hotel, altrimenti pointField
  const accField=(dir)=>{
    const isOut=dir==="outbound";
    const point=isOut?outD:retP; const setter=isOut?setOutD:setRetP;
    const fid=isOut?"out-acc":"ret-acc"; const role=isOut?tf.to:tf.from;
    if(bookingType==="tour"&&accs.length>1){
      const sug=accSuggest(dir);
      return <div style={{marginBottom:12,position:"relative"}}>
        <div style={lbl}>{role} · {tf.chooseAcc}</div>
        {accs.map((ac,i)=>{
          const active=point&&point.acc&&(point.acc.name===ac.name&&point.acc.address===ac.address);
          return <div key={i} onClick={()=>setter(accToPoint(ac))}
            style={{border:"1px solid "+(active?"#F15A29":"#e6e9ee"),background:active?"#FFF7F4":"#fff",borderRadius:10,padding:"9px 11px",marginBottom:6,cursor:"pointer"}}>
            <div style={{fontSize:13,fontWeight:700,color:"#1f2730"}}>📍 {ac.name||ac.address}{ac===sug&&<span style={{marginLeft:6,fontSize:10,fontWeight:700,color:"#1e874b",background:"#e8f6ef",borderRadius:6,padding:"1px 6px"}}>{tf.accSuggested}</span>}</div>
            {(ac.address||ac.checkIn)&&<div style={{fontSize:11,color:"#5b6470",marginTop:1}}>{ac.address}{ac.checkIn?` · ${ac.checkIn}${ac.checkOut?" → "+ac.checkOut:""}`:""}</div>}
          </div>;
        })}
        {locOpen===fid?searchBox(setter):<button onClick={()=>openSearch(fid)} style={linkBtn}>+ {tf.otherLoc}</button>}
      </div>;
    }
    return pointField(fid,point,setter,role);
  };

  // ── Selettore volo interattivo ────────────────────────────────────────────
  // L'auto-lookup (SerpAPI) precompila quando trova UN volo univoco; altrimenti il
  // cliente sceglie dai candidati (aeroporto noto fisso + altro aeroporto ricercabile +
  // compagnia opz) o inserisce il numero a mano. WT esige il numero → obbligatorio.
  const flightDate=(dir)=>{
    const w=(legWhen(dir)||"").slice(0,10); if(w) return w;
    const ac=dir==="outbound"?legDrop("outbound"):legPick("return");   // l'accommodation della tratta
    const d=ac&&ac.acc&&(dir==="outbound"?ac.acc.checkIn:ac.acc.checkOut);
    return d?String(d).slice(0,10):"";
  };
  const flightKnownAirport=(dir)=>{ const p=legPick(dir),d=legDrop(dir); return (p&&p.kind==="airport")?p:((d&&d.kind==="airport")?d:null); };
  const flightSearch=async(dir)=>{
    const known=flightKnownAirport(dir), other=flightOther[dir], date=flightDate(dir);
    if(!known||!known.iata||!other||!other.iata||!date) return;
    const isOut=dir==="outbound";
    const departureIata=isOut?other.iata:known.iata, arrivalIata=isOut?known.iata:other.iata;
    setFlightSearching(dir);
    try{
      const r=await fetch(`${API_TRANSFER}/flight-search`,{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({departureIata,arrivalIata,date,airline:flightAirline[dir]||"",anchor:isOut?"arrival":"departure"})});
      const d=await r.json();
      setFlightCand(s=>({...s,[dir]:Array.isArray(d.candidates)?d.candidates:[]}));
    }catch{ setFlightCand(s=>({...s,[dir]:[]})); } finally{ setFlightSearching(null); }
  };
  const pickFlight=(dir,c)=>{
    const fn=(typeof c==="string")?c:(c&&c.flightNumber);
    (dir==="outbound"?setFlightOut:setFlightRet)(fn||"");
    (dir==="outbound"?setAutoOut:setAutoRet)(false);
    // aggiorna l'orario di ritiro dal volo scelto: andata = orario di ARRIVO del volo;
    // ritorno = partenza del volo −3h (ritiro consigliato).
    if(c&&typeof c==="object"){
      const date=flightDate(dir);
      if(dir==="outbound"&&c.arrTime&&date){ setWhenOut(date+"T"+c.arrTime); }
      else if(dir==="return"&&c.depTime&&date){ const dep=date+"T"+c.depTime; setFlightTimeRet(dep); setWhenRet(minusHours(dep,3)); }
    }
    setFlightPickOpen(null);
  };
  const chooseOtherAir=(dir,r)=>{ setFlightOther(s=>({...s,[dir]:{iata:r.iata,label:r.label}})); setFoOpen(null); setFoQ(""); setFoRes([]); };

  const flightField=(dir)=>{
    const isOut=dir==="outbound"; const val=isOut?flightOut:flightRet;
    const known=flightKnownAirport(dir), other=flightOther[dir];
    const cands=flightCand[dir]||[]; const busy=flightSearching===dir; const fid="fo-"+dir;
    // chip confermato: numero presente e non sto editando
    if(val&&flightPickOpen!==dir) return <div style={{marginBottom:10,display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,background:"#f0f7f2",border:"1px solid #cfe7d8",borderRadius:9,padding:"9px 11px"}}>
      <span style={{fontSize:13,color:"#1f2730"}}>✈ <strong>{tf.flightNum}: {val}</strong></span>
      <button onClick={()=>setFlightPickOpen(dir)} style={linkBtn}>{tf.change}</button>
    </div>;
    return <div style={{marginBottom:10,border:"1px solid #e6eef7",borderRadius:11,padding:"11px 12px",background:"#fbfdff"}}>
      <div style={{marginBottom:8,position:"relative"}}>
        <div style={lbl}>{isOut?tf.depAirport:tf.arrAirport} <span style={{textTransform:"none",fontWeight:400,color:"#c0392b"}}>({tf.flightReq})</span></div>
        {foOpen===fid
          ? <div style={{position:"relative"}}>
              <input autoFocus value={foQ} placeholder={tf.foSearchPh} onChange={e=>setFoQ(e.target.value)} style={inp}/>
              {foRes.length>0&&<div style={dd}>{foRes.map((r,i)=><div key={i} onClick={()=>chooseOtherAir(dir,r)} style={ddItem(i,foRes.length)}><div style={{fontSize:14,fontWeight:600,color:"#1f2730"}}>✈ {r.label}</div>{r.sublabel&&<div style={{fontSize:11,color:"#5b6470"}}>{r.sublabel}</div>}</div>)}</div>}
            </div>
          : other
            ? <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,background:"#fff",border:"1px solid #d7dce2",borderRadius:9,padding:"9px 11px"}}>
                <span style={{fontSize:14,fontWeight:600,color:"#1f2730",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>✈ {other.label}</span>
                <button onClick={()=>{setFoOpen(fid);setFoQ("");setFoRes([]);}} style={linkBtn}>{tf.change}</button>
              </div>
            : <button onClick={()=>{setFoOpen(fid);setFoQ("");setFoRes([]);}} style={{width:"100%",textAlign:"left",background:"#fff",color:"#F15A29",border:"1.5px dashed #F5B08F",borderRadius:9,padding:"12px",fontWeight:600,fontSize:14,cursor:"pointer"}}>🔍 {tf.foSearchPh}</button>}
      </div>
      <div style={{marginBottom:8}}>
        <div style={lbl}>{tf.airlineOpt}</div>
        <input value={flightAirline[dir]||""} onChange={e=>setFlightAirline(s=>({...s,[dir]:e.target.value}))} placeholder={tf.airlinePh} style={inp}/>
      </div>
      <button onClick={()=>flightSearch(dir)} disabled={busy||!other} style={{...primary,opacity:(busy||!other)?.6:1,marginBottom:10}}>{busy?"…":tf.flightSearchBtn}</button>
      {cands.length>0
        ? <div style={{marginBottom:4}}>
            <div style={{fontSize:12.5,color:"#5b6470",marginBottom:7}}>{cands.length} {tf.flightsFound}</div>
            {cands.slice(0,8).map((c,i)=><div key={i} onClick={()=>pickFlight(dir,c)} style={{border:"1px solid "+(val===c.flightNumber?"#F15A29":"#e6e9ee"),background:val===c.flightNumber?"#FFF7F4":"#fff",borderRadius:9,padding:"10px 11px",marginBottom:7,cursor:"pointer",display:"flex",alignItems:"center",gap:9}}>
              <div style={{minWidth:70}}><div style={{fontSize:12,fontWeight:600,color:"#5b6470",lineHeight:1.2,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.airline}</div><div style={{fontSize:14,fontWeight:800,color:"#1f2730"}}>{c.flightNumber}</div></div>
              <div style={{fontSize:14.5,fontWeight:700,color:"#1f2730"}}>{c.depTime||"—"}</div>
              <div style={{flex:1,textAlign:"center",color:"#c7ccd4"}}>→</div>
              <div style={{fontSize:14.5,fontWeight:700,color:"#1f2730"}}>{c.arrTime||"—"}</div>
            </div>)}
          </div>
        : (!busy&&<div style={{fontSize:12.5,color:"#5b6470",marginBottom:6}}>{tf.flightNoneFound}</div>)}
      <details>
        <summary style={{fontSize:12,color:"#F15A29",cursor:"pointer",fontWeight:600}}>{tf.flightManualExp}</summary>
        <input value={val} onChange={e=>{ (isOut?setFlightOut:setFlightRet)(e.target.value.toUpperCase()); (isOut?setAutoOut:setAutoRet)(false); }} placeholder="LH114" style={{...inp,textTransform:"uppercase",marginTop:6}}/>
      </details>
    </div>;
  };

  const tripChip=(val,label,desc)=>(
    <div onClick={()=>setTripType(val)} style={{flex:1,padding:"12px 8px",borderRadius:11,border:"1.5px solid "+(tripType===val?"#F15A29":"#d7dce2"),background:tripType===val?"#FFF2F0":"#fff",cursor:"pointer",textAlign:"center"}}>
      <div style={{fontWeight:700,fontSize:13,color:tripType===val?"#F15A29":"#1f2730"}}>{label}</div>
      <div style={{fontSize:12,color:"#5b6470",marginTop:3}}>{desc}</div>
    </div>);

  const legStep=(dir)=>{
    const isOut=dir==="outbound"; const ready=legReady(dir);
    return <>
      <div style={body}>
        <div style={{fontSize:11,fontWeight:800,color:"#F15A29",textTransform:"uppercase",letterSpacing:.4,marginBottom:12}}>{isOut?tf.legOut:tf.legRet}</div>
        {/* 1 & 2 — le due estremità del transfer */}
        {isOut
          ? <>{pointField("out-pick",outP,setOutP,tf.arrAirport)}{accField("outbound")}</>
          : <>{accField("return")}{pointField("ret-drop",retD,setRetD,tf.depAirport)}</>}
        {/* 3 — il volo (spiegato): serve a identificarlo e a calcolare l'orario */}
        {legHasAirport(dir)&&<div style={{marginTop:2}}>
          <div style={{fontSize:14,fontWeight:800,color:"#1f2730",marginBottom:4}}>✈ {tf.flightSection}</div>
          <div style={{fontSize:12.5,color:"#5b6470",margin:"0 0 9px",lineHeight:1.5}}>{tf.flightWhy}</div>
          {flightField(dir)}
        </div>}
        {/* 4 — orario di ritiro (auto dal volo, modificabile) */}
        <div style={{marginTop:6,marginBottom:4}}>
          <div style={lbl}>{tf.when}</div>
          <input type="datetime-local" value={isOut?whenOut:whenRet} onChange={e=>{const v=e.target.value; if(isOut)setWhenOut(v);else setWhenRet(v);}} style={inp}/>
          {!isOut&&flightTimeRet&&<div style={{fontSize:12.5,color:"#5b6470",marginTop:5}}>{tf.retHint.replace("{t}",fmtHM(flightTimeRet))}</div>}
        </div>
        {!ready&&<p style={{fontSize:12,color:"#8a5a00",margin:"2px 0 0"}}>{!(pointReady(legPick(dir))&&pointReady(legDrop(dir)))?tf.needLoc:!legHasAirport(dir)?tf.needAirport:!legWhen(dir)?tf.dateErr:tf.needFlight}</p>}
      </div>
      <div style={foot}>
        <button onClick={goBack} style={ghost}>‹ {tf.back}</button>
        <button onClick={goNext} disabled={!ready} style={{...primary,opacity:ready?1:.5}}>{tf.next}</button>
      </div>
    </>;
  };

  const showProg = !loading && step!=="done" && stepIdx>=0;

  return createPortal(<div style={overlay} onClick={onClose}>
    <div style={sheet} onClick={e=>e.stopPropagation()}>
      <div style={head}>
        <span style={{fontSize:22}}>🚐</span>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontSize:16,fontWeight:700,display:"flex",alignItems:"center",gap:7}}>{tf.title}{staffMode&&<span style={{fontSize:10,fontWeight:800,color:"#fff",background:"#1e5aa8",borderRadius:6,padding:"2px 7px",letterSpacing:.3,textTransform:"uppercase"}}>{tf.staffBadge}</span>}</div>
          {showProg&&<div style={{fontSize:11,color:"#5b6470"}}>{stepIdx+1}/{flow.length}</div>}
        </div>
        <button onClick={onClose} style={{background:"none",border:"none",fontSize:22,cursor:"pointer",color:"#5b6470",lineHeight:1}}>×</button>
      </div>

      {loading&&<div style={body}><div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:10,padding:"34px 10px",color:"#5b6470",fontSize:14}}>
        <div style={{width:26,height:26,border:"3px solid #eef0f3",borderTopColor:"#F15A29",borderRadius:"50%",animation:"spin .8s linear infinite"}}/><span>{tf.loading}</span></div></div>}

      {!loading&&step==="trip"&&<>
        <div style={body}>
          <p style={{...lbl,marginBottom:8}}>{tf.tripType}</p>
          <div style={{display:"flex",gap:8,marginBottom:16}}>
            {tripChip("roundtrip",tf.tripRound,tf.tripRoundD)}
            {tripChip("outbound",tf.tripOut,tf.tripOutD)}
            {tripChip("return",tf.tripRet,tf.tripRetD)}
          </div>
          <div style={{width:130}}><p style={lbl}>{tf.pax}</p><input type="number" min={1} max={16} value={pax} onChange={e=>setPax(Math.max(1,parseInt(e.target.value||"1",10)))} style={inp}/></div>
        </div>
        <div style={foot}><button onClick={goNext} style={primary}>{tf.next}</button></div>
      </>}

      {!loading&&step==="leg-outbound"&&legStep("outbound")}
      {!loading&&step==="leg-return"&&legStep("return")}

      {!loading&&step==="vehicle"&&<>
        <div style={body}>
          <p style={{fontSize:14,fontWeight:700,margin:"0 0 8px"}}>{tf.vehTitle}</p>
          <div style={{fontSize:12,color:"#5b6470",marginBottom:12}}>
            {legList.map((d,i)=><div key={i}>{legList.length>1?`${d==="outbound"?tf.perLegOut:tf.perLegRet}: `:""}{legRouteLbl(d)} · {fmtDT(legWhen(d)+":00")}</div>)}
          </div>
          {searching&&<div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:10,padding:"24px 10px",color:"#5b6470",fontSize:13}}>
            <div style={{width:24,height:24,border:"3px solid #eef0f3",borderTopColor:"#F15A29",borderRadius:"50%",animation:"spin .8s linear infinite"}}/><span>{tf.searching}</span></div>}
          {!searching&&options.map((o,i)=>{
            const rt=(o.legs||[]).length>1;
            return <div key={i} onClick={()=>{setSel(o);goNext();}} style={{border:"1px solid #eef0f3",borderRadius:12,padding:"12px 14px",marginBottom:10,cursor:"pointer",display:"flex",justifyContent:"space-between",gap:10,alignItems:"flex-start"}}>
              <div style={{minWidth:0,display:"flex",gap:11,alignItems:"flex-start"}}>
                <span style={{flexShrink:0,marginTop:1}}>{vehMedia(o,i)}</span>
                <div style={{minWidth:0}}>
                <div style={{fontWeight:700,fontSize:14,color:"#1f2730"}}>{vehName(o)}</div>
                <div style={{fontSize:12,color:"#5b6470",marginTop:2}}>{o.seatsCapacity?`👤 ${o.seatsCapacity} ${tf.seats}`:""}{lug(o)?` · 🧳 ${lug(o)}`:""}{o.legs&&o.legs[0]&&o.legs[0].durationMin?` · ${o.legs[0].durationMin} min`:""}</div>
                {o.vehicleDescription&&<div style={{fontSize:12.5,color:"#5b6470",marginTop:2}}>{o.vehicleDescription} · {tf.orSimilar}</div>}
                {rt
                  ? <div style={{marginTop:5,fontSize:12.5,color:"#5b6470",lineHeight:1.5}}>
                      {o.legs.map((lg,j)=><div key={j}>{lg.direction==="outbound"?tf.perLegOut:tf.perLegRet}: <strong style={{color:"#1f2730"}}>{money(legPrice(lg))}</strong>{lg.freeCancelUntilMin&&lg.pickupDateTime?` · ✓ ${fmtFree(lg.freeCancelUntilMin,lg.pickupDateTime)}`:""}</div>)}
                    </div>
                  : (o.legs&&o.legs[0]&&o.legs[0].freeCancelUntilMin&&o.legs[0].pickupDateTime?<div style={{fontSize:12,fontWeight:600,color:"#1e874b",marginTop:3}}>✓ {tf.freeCancel} {fmtFree(o.legs[0].freeCancelUntilMin,o.legs[0].pickupDateTime)}</div>:null)}
                </div>
              </div>
              <div style={{textAlign:"right",flexShrink:0}}>
                {rt&&<div style={{fontSize:11.5,color:"#5b6470",marginBottom:1}}>{tf.totalRound}</div>}
                <div style={{fontWeight:800,fontSize:16,color:staffMode?"#1e5aa8":"#F15A29"}}>{money(optPrice(o))}{staffMode?<span style={{fontSize:9,fontWeight:700,display:"block",letterSpacing:.3}}>{tf.netLabel}</span>:null}</div>
                <button style={{...primary,flex:"none",padding:"6px 14px",marginTop:4,fontSize:12}}>{tf.select}</button>
              </div>
            </div>;
          })}
          {!searching&&searchErr&&<p style={{color:"#c0392b",fontSize:12,margin:"6px 0 0"}}>{searchErr}</p>}
        </div>
        <div style={foot}><button onClick={goBack} style={ghost}>‹ {tf.back}</button></div>
      </>}

      {!loading&&step==="passenger"&&sel&&<>
        <div style={body}>
          <div style={{background:"#f8f9fb",borderRadius:10,padding:"10px 12px",marginBottom:14,fontSize:12,color:"#5b6470"}}>
            <div><strong style={{color:"#1f2730"}}>{vehName(sel)}</strong> · {money(optPrice(sel))}{staffMode?` · ${tf.netLabel}`:""}</div>
            {(sel.legs||[]).map((lg,i)=><div key={i} style={{marginTop:2}}>{(sel.legs||[]).length>1?`${lg.direction==="outbound"?tf.perLegOut:tf.perLegRet}: `:""}{legRouteLbl(lg.direction)} · {fmtDT(lg.pickupDateTime)}</div>)}
          </div>
          <p style={{fontSize:14,fontWeight:700,margin:"0 0 10px"}}>{tf.paxTitle}</p>
          <div style={{display:"flex",gap:8,marginBottom:10}}>
            <div style={{width:88}}><p style={lbl}>{tf.ttl}</p><select value={passenger.title} onChange={e=>setPassenger({...passenger,title:e.target.value})} style={inp}><option>MR</option><option>MRS</option><option>MS</option></select></div>
            <div style={{flex:1}}><p style={lbl}>{tf.first} *</p><input value={passenger.firstName} onChange={e=>setPassenger({...passenger,firstName:e.target.value})} style={inp}/></div>
            <div style={{flex:1}}><p style={lbl}>{tf.last} *</p><input value={passenger.lastName} onChange={e=>setPassenger({...passenger,lastName:e.target.value})} style={inp}/></div>
          </div>
          <div style={{marginBottom:10}}><p style={lbl}>{tf.email} *</p><input value={passenger.email} onChange={e=>setPassenger({...passenger,email:e.target.value})} style={inp}/></div>
          <div style={{display:"flex",gap:8}}>
            <div style={{width:96}}><p style={lbl}>{tf.areaCode} *</p><input value={passenger.areaCode} onChange={e=>setPassenger({...passenger,areaCode:e.target.value})} placeholder="+39" style={inp}/></div>
            <div style={{flex:1}}><p style={lbl}>{tf.phone} *</p><input value={passenger.phone} onChange={e=>setPassenger({...passenger,phone:e.target.value})} style={inp}/></div>
          </div>
        </div>
        <div style={foot}>
          <button onClick={goBack} style={ghost}>‹ {tf.back}</button>
          <button onClick={()=>{ if(paxValid) setStep("payment"); }} disabled={!paxValid} style={{...primary,opacity:paxValid?1:.5}}>{tf.toPay}</button>
        </div>
      </>}

      {!loading&&step==="payment"&&sel&&<>
        <div style={body}>
          <div style={{display:"flex",justifyContent:"space-between",fontWeight:800,fontSize:16,color:staffMode?"#1e5aa8":"#F15A29",marginBottom:12}}><span>{staffMode?tf.netLabel:(legList.length>1?tf.totalRound:tf.total)}</span><span>{money(staffMode?optPrice(sel):(pi?pi.amount:sel.totalPrice))}</span></div>
          {staffMode
            ? <div style={{fontSize:13,color:"#1e5aa8",background:"#eef4fc",border:"1px solid #cfe0f5",borderRadius:10,padding:"12px 14px",lineHeight:1.5}}>🧑‍💼 {tf.staffNote}</div>
            : previewOff
              ? <div style={{fontSize:13,color:"#874d00",background:"#fff7e6",border:"1px solid #ffe3ad",borderRadius:10,padding:"12px 14px",lineHeight:1.5}}>🔒 {tf.previewOff}</div>
              : <><div id="bb-tr-pay-el"/><p style={{fontSize:12.5,color:"#5b6470",marginTop:10}}>{tf.hold}</p></>}
          {payErr&&<p style={{color:"#c0392b",fontSize:12,marginTop:8}}>{payErr}</p>}
        </div>
        <div style={foot}>
          <button onClick={goBack} style={ghost}>‹ {tf.back}</button>
          {staffMode
            ? <button onClick={staffBook} disabled={paying} style={{...primary,background:"#1e5aa8",opacity:paying?.6:1}}>{paying?"…":tf.staffPay}</button>
            : (!previewOff&&<button onClick={payAndBook} disabled={paying||!pi} style={{...primary,opacity:(paying||!pi)?.6:1}}>{paying?"…":tf.pay}</button>)}
        </div>
      </>}

      {!loading&&step==="done"&&<>
        <div style={body}><div style={{textAlign:"center",padding:"24px 10px"}}>
          <div style={{fontSize:40}}>✅</div>
          <div style={{fontSize:18,fontWeight:700,margin:"8px 0 6px"}}>{tf.doneTitle}</div>
          <p style={{fontSize:13,color:"#5b6470"}}>{tf.doneMsg}</p>
        </div></div>
        <div style={foot}><button onClick={onClose} style={primary}>{tf.close}</button></div>
      </>}
    </div>
  </div>, document.body);
}

function Shop({b,lang,services}){
  const t = T[lang]||T.EN;
  const [status,setStatus] = useState({});   // { [serviceId]: "sending"|"sent"|"error" }
  const [flow,setFlow] = useState(null);     // null | "carrental" | "baggage"
  const isPreview = getQ("preview")==="services";
  // deep-link: ?service=baggage|carrental apre direttamente il funnel (es. dalla pagina volo)
  useEffect(()=>{
    const s=getQ("service");
    if(s==="baggage"||s==="carrental"||s==="transfer"){
      setFlow(s);
      // tolto dall'indirizzo: aperto una volta, non si riapre a ogni ritorno su Extra
      try{ const q=new URLSearchParams(location.search); q.delete("service"); history.replaceState(null,"","?"+q.toString()); }catch(e){}
    }
  },[]);
  const pick = (o)=> (o&&(o[lang]||o.EN))||"";

  async function submit(card,note){
    setStatus(s=>({...s,[card.id]:"sending"}));
    try{
      const r = await fetch(API_SVCREQ,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({slug:getSlug(),serviceId:card.id,lang,note:note||undefined}),
      });
      if(!r.ok) throw new Error(`HTTP ${r.status}`);
      setStatus(s=>({...s,[card.id]:"sent"}));
    }catch(e){
      console.error(e);
      setStatus(s=>({...s,[card.id]:"error"}));
      throw e;
    }
  }

  const hasBooked=bookedItems(b,lang).length>0;
  if((!services||!services.length)&&!hasBooked) return null;

  const arrow=<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>;
  const round={width:44,height:44,borderRadius:22,background:C.orange,border:"none",flex:"none",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",textDecoration:"none"};
  return <Wrap ch={<div style={{maxWidth:960,margin:"0 auto",textAlign:"left",display:"flex",flexDirection:"column",gap:12}}>
    {isPreview&&<div style={{background:"#fff7e6",border:"1px solid #ffd591",color:"#874d00",
      borderRadius:12,padding:"8px 12px",fontSize:13,fontWeight:600,
      display:"flex",alignItems:"center",gap:7}}>
      <Ico name="bb-eye" size={15} style={{"--bb-ico-line":"#874d00","--bb-ico-fill":"#ffe3ad"}}/> {t.shopPreview}
    </div>}
    <BookedList b={b} lang={lang}/>
    <p style={{color:C.mid,fontSize:".88rem",margin:"0 2px"}}>{t.shopIntro}</p>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(min(100%,400px),1fr))",gap:12}}>
      {(services||[]).map(card=>{
        const st = status[card.id];
        const title=pick(card.title);
        let action;
        if(card.type==="affiliate")
          action=<a href={pick(card.url)||"#"} target="_blank" rel="noopener noreferrer" aria-label={`${t.shopOpen}: ${title}`} style={round}>{arrow}</a>;
        else if(card.live){
          const lbl=card.live==="baggage"?(BF[lang]||BF.EN).open:card.live==="transfer"?(TF[lang]||TF.EN).open:(CF[lang]||CF.EN).open;
          action=<button onClick={()=>setFlow(card.live)} aria-label={lbl} title={lbl} style={round}>{arrow}</button>;
        }
        else if(st==="sent")
          action=<span style={{flex:"none",fontSize:".75rem",fontWeight:600,color:C.success,background:"#E8F6EE",padding:"6px 10px",borderRadius:12}}>{t.shopSent}</span>;
        else
          action=<button onClick={()=>submit(card).catch(()=>{})} disabled={st==="sending"}
            style={{flex:"none",height:40,padding:"0 16px",borderRadius:20,border:"none",background:st==="error"?C.danger:C.orange,color:"#fff",fontFamily:"inherit",fontSize:".82rem",fontWeight:600,cursor:st==="sending"?"default":"pointer",opacity:st==="sending"?.7:1}}>
            {st==="sending"?t.shopSending:t.shopRequest}</button>;
        return <div key={card.id} style={{background:C.white,border:"1px solid "+C.border,borderRadius:16,padding:"14px 16px",display:"flex",gap:12,alignItems:"center"}}>
          <span style={{width:44,height:44,borderRadius:12,background:C.orangeLight,flex:"none",display:"flex",alignItems:"center",justifyContent:"center"}}>
            {String(card.icon||"").startsWith("bb-")?<Ico name={card.icon} size={24}/>:<span style={{fontSize:22,lineHeight:1}}>{card.icon}</span>}
          </span>
          <div style={{flex:1,minWidth:0,display:"flex",flexDirection:"column",gap:2}}>
            <span style={{fontSize:".92rem",fontWeight:600,color:C.dark}}>{title}</span>
            <span style={{fontSize:".75rem",color:C.mid,lineHeight:1.5}}>{pick(card.subtitle)}</span>
            {st==="error"&&<span style={{fontSize:".72rem",color:C.danger}}>{t.shopErr}</span>}
          </div>
          {action}
        </div>;
      })}
    </div>
    {flow==="carrental"&&<CarRentalFlow b={b} lang={lang} onClose={()=>setFlow(null)}/>}
    {flow==="baggage"&&<BaggageFlow b={b} lang={lang} onClose={()=>setFlow(null)}/>}
    {flow==="transfer"&&<TransferFlow b={b} lang={lang} onClose={()=>setFlow(null)}/>}
  </div>}/>;
}

export default function App(){
  const [booking,setBooking]=useState(null);
  const [state,setState]=useState("loading");
  const [errMsg,setErrMsg]=useState("");
  const [lang,setLang]=useState("EN");
  const [tab,setTab]=useState("overview");
  const [showMessages,setShowMessages]=useState(false);
  const [services,setServices]=useState([]);
  const isMobile=useIsMobile();

  // Sincronizza il widget Bettie con la lingua del portal (lowercase)
  useEffect(()=>{
    const code = (lang||"en").toLowerCase();
    document.documentElement.setAttribute("lang", code);
    if(window.BBChat && typeof window.BBChat.setLang === "function"){
      window.BBChat.setLang(code);
    }
  }, [lang]);

  useEffect(()=>{
    const slug=getSlug();
    // No slug in URL → show login page
    if(!slug){ setState("login"); return; }
    fetch(`${API_BASE}/${slug}`)
      .then(r=>{ if(!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then(data=>{
        if(!data?.bookingReference){ setState("error"); setErrMsg("Booking not found."); return; }
        BOOKING_CUR = data.currency==="RON"&&Number(data.fxRate)>0 ? { code:"RON", fx:Number(data.fxRate) } : null;
        setBooking(data);
        const l=LANG_MAP[data.customerlanguage]||"EN";
        setLang(T[l]?l:"EN");
        // ?tab=flights (link "eTicket" generato da Be-Scape): apre direttamente quella scheda, se esiste
        const qt=getQ("tab");
        if(qt){ try{ if(getTabs(data,[]).some(x=>x.id===qt)) setTab(qt); }catch(e){} }
        setState("ready");
        // Servizi addizionali — gate lato server: lista vuota se SERVICES_ENABLED
        // è spento e non c'è ?preview=services nell'URL (invisibile ai clienti).
        const prev=getQ("preview")||"";
        fetch(`${API_SERVICES}/${slug}${prev?`?preview=${encodeURIComponent(prev)}`:""}`)
          .then(r=>r.ok?r.json():{services:[]})
          .then(d=>setServices(Array.isArray(d?.services)?d.services:[]))
          .catch(()=>{});
      })
      .catch(e=>{ console.error(e); setState("error"); setErrMsg(e.message); });
  },[]);

  // Deep-link ?service=baggage|carrental (es. dal dettaglio volo): appena i servizi
  // sono caricati e quel servizio è disponibile, passa alla tab "Aggiungi Servizi"
  // così <Shop> si monta e il suo effetto apre direttamente il funnel.
  useEffect(()=>{
    const s=getQ("service");
    if(s!=="baggage"&&s!=="carrental") return;
    const hasCard = services.some(c=>c.id===s||c.live===s);
    // Se la card bagaglio è nascosta dal cutoff 24h ma il deep-link (welcome letter)
    // la richiede su una prenotazione con volo, apriamo comunque il funnel: mostrerà
    // il messaggio "non più aggiungibile" invece di lasciare la pagina muta.
    const baggageLate = s==="baggage" && !!(booking&&booking.flight);
    if(hasCard||baggageLate) setTab("shop");
  },[services,booking]);

  const tabs = booking ? getTabs(booking,services) : [];

  if(state==="login")   return <><style>{CSS}</style><LoginPage lang={lang} setLang={setLang}/></>;
  if(state==="loading") return <><style>{CSS}</style><Loading lang={lang}/></>;
  if(state==="error")   return <><style>{CSS}</style><Err lang={lang} msg={errMsg}/></>;

  return <>
    <style>{CSS}</style>
    <IconSprite/>
    <div className={isMobile?"bb-has-bnav":""} style={{background:C.bg,minHeight:"100vh"}}>
      {!isMobile&&<Header b={booking} lang={lang} setLang={setLang} onBell={()=>setShowMessages(true)}
        tabs={tabs} active={tab} setActive={setTab}/>}
      {showMessages&&<MessagesDrawer b={booking} lang={lang} onClose={()=>setShowMessages(false)}/>}
      <Hero b={booking} lang={lang} isMobile={isMobile} setLang={setLang} onBell={()=>setShowMessages(true)}
        tab={tab} tabs={tabs}/>
      {tab==="overview"&&<TripSheet b={booking} lang={lang} isMobile={isMobile}/>}
      <div className="fade-up" key={tab}>
        {tab==="overview"&&<Overview b={booking} lang={lang} goTab={setTab}/>}
        {tab==="flights" &&<Flights  b={booking} lang={lang}
          onAddBaggage={()=>{ try{ const q=new URLSearchParams(location.search); q.set("service","baggage"); history.replaceState(null,"","?"+q.toString()); }catch(e){} setTab("shop"); }}/>}
        {tab==="payments"&&<Payments b={booking} lang={lang}
          onHelp={()=>{ if(window.BBChat&&window.BBChat.open) window.BBChat.open(); else setTab("support"); }}/>}
        {tab==="tours"   &&<Tours    b={booking} lang={lang}/>}
        {tab==="shop"    &&<Shop     b={booking} lang={lang} services={services}/>}
        {tab==="support" &&<Support  b={booking} lang={lang}/>}
      </div>
      {isMobile&&<BottomNav tabs={tabs} active={tab} setActive={setTab} lang={lang}/>}
    </div>
  </>;
}
/* ─── SERVICES & VOUCHERS ───────────────────────────── */

/* Parse TourListCSV: TYPE,STATUS,NAME,IMG,LOCATION,CHECKIN,CHECKOUT,TICKETOPEN,URL */
function parseTourCSV(raw){
  if(!raw||typeof raw!=="string") return null;
  const typeMap={ACCOMODATION:1,ACCOMMODATION:1,TRANSFER:3,EXPERIENCE:2,FLIGHT:5,CARRENTAL:6,"CAR RENTAL":6};
  return raw.split("\n").map(s=>s.trim()).filter(Boolean).map(line=>{
    const flm = line.toUpperCase().startsWith("FLIGHT(") || line.toUpperCase().startsWith("FLIGHT (") ? line.match(/^FLIGHT[^:]*:[ \t]*(.+)$/i) : null;
    if(flm) return{type:5,ok:true,name:"Flight",img:"",loc:"",cin:"",cout:"",open:false,url:flm[1].trim()};
    const p=line.split(",");
    while(p.length<9) p.push("");
    const typeNum=typeMap[(p[0]||"").trim().toUpperCase()]||2;
    const ok=(p[1]||"").trim().toUpperCase()==="CONFIRMED";
    const url=(p[p.length-1]||"").trim();
    const ticketOpen=(p[p.length-2]||"").trim().toLowerCase()==="true";
    const cout=(p[p.length-3]||"").trim();
    const cin=(p[p.length-4]||"").trim();
    const loc=p.slice(4,p.length-4).join(",").trim();
    return{type:typeNum,ok,name:(p[2]||"").trim(),img:(p[3]||"").trim(),loc,cin,cout,open:ticketOpen,url};
  });
}

function parseLocBB(loc){
  if(!loc) return{address:"",maps:""};
  // strip GPS coords like <25.08,55.14>
  let addr=loc;
  while(addr.indexOf("<")>=0&&addr.indexOf(">")>addr.indexOf("<")){
    addr=addr.slice(0,addr.indexOf("<"))+addr.slice(addr.indexOf(">")+1);
  }
  addr=addr.trim(); if(addr.endsWith(",")) addr=addr.slice(0,-1).trim();
  const hasPipe=loc.indexOf("||")>=0;
  if(hasPipe){
    const parts=loc.split("||");
    return{address:parts[0].trim(),maps:"https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(parts[1].trim())};
  }
  const gm=loc.match(/<(-?\d+\.?\d*),(-?\d+\.?\d*)>/);
  if(gm) return{address:addr,maps:"https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(gm[1]+","+gm[2])};
  return{address:addr,maps:addr?"https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(addr):""};
}

/* Parse "MM/DD/YYYY H:MM AM/PM" string to timestamp for sorting */
function parseTourDate(s){
  if(!s||!s.trim()) return 0;
  const m=s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[ \t]+(\d{1,2}):(\d{2})(?:[ \t]*(AM|PM))?)?/i);
  if(!m) return 0;
  let [,mo,dd,yy,hh=0,mi=0,ap=""]=m;
  hh=parseInt(hh,10); mi=parseInt(mi,10);
  if(ap.toUpperCase()==="PM"&&hh<12) hh+=12;
  if(ap.toUpperCase()==="AM"&&hh===12) hh=0;
  return new Date(parseInt(yy,10),parseInt(mo,10)-1,parseInt(dd,10),hh,mi).getTime();
}

/* Format "MM/DD/YYYY H:MM AM/PM" → "DD/MM/YYYY HH:MM" */
function fmtTourDate(s,lang){
  if(!s||!s.trim()) return "–";
  const m=s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[ \t]+(\d{1,2}):(\d{2})(?:[ \t]*(AM|PM))?)?/i);
  if(!m) return s.trim();
  let [,mo,dd,yy,hh,mi,ap]=m;
  let timeStr="";
  if(hh!==undefined){
    let h=parseInt(hh,10),mn=parseInt(mi,10);
    if((ap||"").toUpperCase()==="PM"&&h<12) h+=12;
    if((ap||"").toUpperCase()==="AM"&&h===12) h=0;
    timeStr=" "+String(h).padStart(2,"0")+":"+String(mn).padStart(2,"0");
  }
  return dd.padStart(2,"0")+"/"+mo.padStart(2,"0")+"/"+yy+timeStr;
}

/* Tours component */
function Tours({b,lang}){
  const t=T[lang]||T.EN;
  const [cxState,setCxState]=useState({});   // annullamento noleggio: {ref: "cancelling"|"cancelled"|"error"}
  async function cancelCar(ref){
    const msg=lang==="IT"?"Vuoi annullare questo noleggio auto? Il pagamento verrà rilasciato o rimborsato."
      :lang==="ES"?"¿Quieres anular este alquiler de coche? El pago será liberado o reembolsado."
      :lang==="FR"?"Voulez-vous annuler cette location de voiture ? Le paiement sera libéré ou remboursé."
      :lang==="DE"?"Möchten Sie diesen Mietwagen stornieren? Die Zahlung wird freigegeben oder erstattet."
      :lang==="RO"?"Vrei să anulezi această închiriere auto? Plata va fi eliberată sau rambursată.":lang==="NL"?"Wil je deze autohuur annuleren? De betaling wordt vrijgegeven of terugbetaald."
      :"Do you want to cancel this car rental? The payment will be released or refunded.";
    if(!window.confirm(msg)) return;
    setCxState(s=>({...s,[ref]:"cancelling"}));
    try{
      const r=await fetch(`${API_CARRENTAL}/cancel`,{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({tino_ref:ref,slug:getSlug()})});
      if(r.status===409){ setCxState(s=>({...s,[ref]:"notfree"})); return; }
      if(!r.ok) throw new Error(`HTTP ${r.status}`);
      setCxState(s=>({...s,[ref]:"cancelled"}));
    }catch(e){ console.error(e); setCxState(s=>({...s,[ref]:"error"})); }
  }
  const btype = String(b.bookingtype||"1");
  const allDocsReady = String(b.Touralldocumentstatus||b.touralldocumentstatus||"")==="3";
  if(btype==="5"&&!allDocsReady) return null;

  const services = parseTourCSV(b.TourListCSV);

  /* ── Build item lists from parsed CSV or legacy fields ── */
  let hotels=[], vouchers=[], allEvents=[];

  if(services){
    services.forEach((s,i)=>{
      if(!s.ok) return;
      if(s.type===1){
        hotels.push(s);
        allEvents.push({...s,ts:parseTourDate(s.cin)});
      } else if([2,3,5,6].includes(s.type)){
        vouchers.push(s);
        allEvents.push({...s,ts:parseTourDate(s.cin)});
      }
    });
  } else {
    // Legacy: TourHotelCheckin array. Both the hotel name AND its voucher URL live in the ACCO
    // lines of Linktours. linkdirecttour is indexed by Linktours-line order (ALL tour types, e.g.
    // experience first), so it must NOT be indexed by hotel position — that grabs the wrong link
    // (e.g. the experience URL on the hotel card). Pull the URL from the ACCO line directly.
    const hotelLines = b.Linktours
      ? b.Linktours.split("\n").filter(l=>/^ACCO/i.test(l)).map(l=>{
          const m=l.match(/^[A-Z]+[ \t]*\((.+?)\)[ \t]*:[ \t]*(.+)$/);
          if(m) return{name:m[1].trim(),url:m[2].trim()};
          const nm=l.match(/\((.+?)\)/);
          return{name:nm?nm[1].trim():"",url:""};
        })
      : [];
    (toArr(b.TourHotelCheckin)).forEach((ci,i)=>{
      if(!ci) return;
      const name=(hotelLines[i]&&hotelLines[i].name)||"Hotel "+(i+1);
      const img=(toArr(b.TourHotelImage))[i]||"";
      const loc=(toArr(b.TourHotelLocation))[i]||"";
      const cout=(toArr(b.TourHotelCheckout))[i]||"";
      // TourHotelNights is often null from Ninox → compute from check-in/out instead of defaulting to 1.
      const nightsRaw=(toArr(b.TourHotelNights))[i];
      const nights=(nightsRaw!=null&&nightsRaw!=="")
        ? nightsRaw
        : (ci&&cout?Math.max(1,Math.round((parseTourDate(cout)-parseTourDate(ci))/86400000)):1);
      const url=(hotelLines[i]&&hotelLines[i].url)||"";
      hotels.push({name,img,loc,cin:ci,cout,nights,url,type:1,ok:true,ts:ci});
      allEvents.push({type:1,name,img,loc,cin:ci,cout,url,ts:ci,nights});
    });
    // Legacy: Linktours for non-hotel
    if(b.Linktours){
      const types=toArr(b.Tourtype),statuses=toArr(b.Tourstatus);
      const refs=toArr(b.Tourdirectreference);
      const cins=(b.Checkintour||"").split("\n"),couts=(b.Checkouttour||"").split("\n");
      const ticketOpen=toArr(b.TicketOpen);
      b.Linktours.split("\n").forEach((line,i)=>{
        if(String(statuses[i]||"")!=="1") return;
        const tt=parseInt(types[i]||"0",10);
        if(![2,3,5,6].includes(tt)) return;
        const m=line.match(/^[A-Z]+[ \t]*\((.+?)\)[ \t]*:[ \t]*(.+)$/);
        const name=m?m[1]:line;
        const url=(m&&m[2]&&m[2].trim()!=="TIMETABLE")?m[2].trim():"";
        const cin=(cins[i]||"").trim(),cout=(couts[i]||"").trim();
        const open=ticketOpen[i]===true||String(ticketOpen[i]).toLowerCase()==="true";
        const ts=parseTourDate(cin)||0;
        vouchers.push({type:tt,ok:true,name,cin,cout,url,open,ts,ref:refs[i]});
        allEvents.push({type:tt,ok:true,name,cin,cout,url,open,ts,ref:refs[i]});
      });
    }
  }

  if(!hotels.length&&!vouchers.length) return null;

  /* ── Group events by day for timeline ── */
  const dayMap={};
  [...allEvents].sort((a,b)=>a.ts-b.ts).forEach(ev=>{
    if(!ev.ts) return;
    const d=new Date(ev.ts);
    const k=d.getFullYear()+"-"+d.getMonth()+"-"+d.getDate();
    if(!dayMap[k]) dayMap[k]={ts:ev.ts,items:[]};
    dayMap[k].items.push(ev);
  });
  const days=Object.values(dayMap);

  const typeIcon={1:"bb-hotel",2:"bb-ticket",3:"bb-train",5:"bb-flight",6:"bb-car"};
  const typeCls={1:"hotel",2:"experience",3:"transfer",5:"flight",6:"carrental"};
  const typeLabel={
    EN:{1:"Accommodation",2:"Experience",3:"Transfer",5:"Flight",6:"Car Rental"},
    IT:{1:"Alloggio",2:"Esperienza",3:"Trasferimento",5:"Volo",6:"Noleggio Auto"},
    ES:{1:"Alojamiento",2:"Experiencia",3:"Traslado",5:"Vuelo",6:"Alquiler de Coche"},
    FR:{1:"Hébergement",2:"Expérience",3:"Transfert",5:"Vol",6:"Location de Voiture"},
    DE:{1:"Unterkunft",2:"Erlebnis",3:"Transfer",5:"Flug",6:"Mietwagen"},
    NL:{1:"Verblijf",2:"Ervaring",3:"Transfer",5:"Vlucht",6:"Autohuur"},
  };
  const TL=typeLabel[lang]||typeLabel.EN;

  const SectionHdr=({num,title})=>(
    <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:24}}>
      <div style={{width:34,height:34,borderRadius:"50%",background:C.orange,color:"#fff",
        fontSize:".8rem",fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",
        flexShrink:0}}>{num}</div>
      <h2 style={{fontFamily:"Georgia,serif",fontSize:"1.5rem",fontWeight:500,
        color:C.dark,letterSpacing:".01em",margin:0}}>{title}</h2>
      <div style={{flex:1,height:1,background:C.border}}/>
    </div>
  );

  return <Wrap ch={<div style={{maxWidth:800,margin:"0 auto"}}>

    {/* ── Hotels ── */}
    {hotels.length>0&&<div style={{marginBottom:48}}>
      <SectionHdr num={1} title={lang==="IT"?"Alloggio":lang==="ES"?"Alojamiento":lang==="FR"?"Hébergement":lang==="DE"?"Unterkunft":lang==="RO"?"Cazare":lang==="NL"?"Verblijf":"Accommodation"}/>
      <div className="bb-hotel-grid">
        {hotels.map((h,i)=>{
          const loc=parseLocBB(h.loc||h.location||"");
          const nights=h.nights||(h.cin&&h.cout?Math.max(1,Math.round((parseTourDate(h.cout)-parseTourDate(h.cin))/86400000)):1);
          return <div key={i} className="bb-hotel-card">
            <div className="bb-hotel-img">
              {h.img
                ?<img src={h.img} alt={h.name} onError={e=>{e.target.src=HOTEL_FALLBACK_IMG;}}/>
                :<Ico name="bb-hotel" size={38} style={{opacity:.5}}/>}
            </div>
            <div style={{padding:"18px"}}>
              <div style={{fontFamily:"Georgia,serif",fontSize:"1.15rem",fontWeight:500,
                color:C.dark,marginBottom:12,lineHeight:1.2}}>{h.name}</div>
              <div style={{display:"flex",gap:16,marginBottom:10}}>
                <div style={{display:"flex",flexDirection:"column",gap:2}}>
                  <div style={{fontSize:".62rem",fontWeight:700,letterSpacing:".14em",
                    textTransform:"uppercase",color:C.orange}}>Check-in</div>
                  <div style={{fontSize:".9rem",fontWeight:600,color:C.dark}}>
                    {typeof h.cin==="number"?fmtD(h.cin,lang):fmtTourDate(h.cin,lang)}
                  </div>
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:2}}>
                  <div style={{fontSize:".62rem",fontWeight:700,letterSpacing:".14em",
                    textTransform:"uppercase",color:C.orange}}>Check-out</div>
                  <div style={{fontSize:".9rem",fontWeight:600,color:C.dark}}>
                    {typeof h.cout==="number"?fmtD(h.cout,lang):fmtTourDate(h.cout,lang)}
                  </div>
                </div>
              </div>
              <span style={{display:"inline-flex",alignItems:"center",gap:5,
                background:"#fff3ee",borderRadius:6,padding:"3px 10px",
                fontSize:".75rem",fontWeight:600,color:C.orange}}>
                <Ico name="bb-nights" size={13}/> {nights} {lang==="IT"?"notte/i":lang==="ES"?"noche(s)":lang==="FR"?"nuit(s)":lang==="DE"?"Nacht/Nächte":lang==="RO"?"noapte/nopți":lang==="NL"?"nacht(en)":"night(s)"}
              </span>
              {loc.address&&<div style={{display:"flex",alignItems:"flex-start",gap:7,
                marginTop:10,fontSize:".78rem",color:C.mid,lineHeight:1.45}}>
                <Ico name="bb-destination" size={13} style={{marginTop:1,flexShrink:0}}/>
                <span>{loc.address}</span>
              </div>}
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",
                flexWrap:"wrap",gap:8,marginTop:12,paddingTop:12,borderTop:`1px solid ${C.border}`}}>
                {h.url&&<a href={h.url} target="_blank" rel="noopener noreferrer"
                  style={{display:"inline-flex",alignItems:"center",gap:5,fontSize:".8rem",
                    fontWeight:600,color:C.orange,textDecoration:"none"}}>
                  <Ico name="bb-external" size={12}/>
                  {lang==="IT"?"Apri →":lang==="ES"?"Abrir →":lang==="FR"?"Ouvrir →":lang==="DE"?"Öffnen →":lang==="RO"?"Deschide →":lang==="NL"?"Openen →":"Open →"}
                </a>}
                {loc.maps&&<a href={loc.maps} target="_blank" rel="noopener noreferrer"
                  style={{display:"inline-flex",alignItems:"center",gap:6,padding:"7px 14px",
                    background:C.orange,color:"#fff",fontSize:".78rem",fontWeight:600,
                    borderRadius:8,textDecoration:"none"}}>
                  <Ico name="bb-navigation" size={13} light/>
                  {lang==="IT"?"Indicazioni":lang==="ES"?"Cómo llegar":lang==="FR"?"Itinéraire":lang==="DE"?"Wegbeschreibung":lang==="RO"?"Indicații rutiere":lang==="NL"?"Routebeschrijving":"Directions"}
                </a>}
              </div>
            </div>
          </div>;
        })}
      </div>
    </div>}

    {/* ── Services & Vouchers ── */}
    {vouchers.length>0&&<div style={{marginBottom:24}}>
      <div className="bb-vgrid">
        {vouchers.map((v,i)=>{
          const clrMap={2:"#2563eb",3:"#16a34a",5:"#7c3aed"};
          const bgMap={2:"#eef6ff",3:"#f0fdf4",5:"#faf5ff"};
          const clr=clrMap[v.type]||C.orange;
          const bg=bgMap[v.type]||"#fff3ee";
          const dep=v.cin?fmtTourDate(v.cin,lang):"";
          const arr=v.cout?fmtTourDate(v.cout,lang):"";
          return <div key={i} className="bb-vcard">
            <div style={{padding:"12px 16px",display:"flex",alignItems:"center",
              justifyContent:"space-between",borderBottom:`1px solid ${C.border}`}}>
              <span style={{fontSize:".65rem",fontWeight:700,letterSpacing:".14em",
                textTransform:"uppercase",color:clr}}>{TL[v.type]||""}</span>
              <Ico name={typeIcon[v.type]||"bb-ticket"} size={19} style={{"--bb-ico-line":clr,"--bb-ico-fill":bg}}/>
            </div>
            <div style={{padding:"14px 16px"}}>
              <div style={{fontWeight:600,fontSize:".9rem",color:C.dark,marginBottom:8,lineHeight:1.3}}>
                {v.name}
              </div>
              {v.open&&<div style={{display:"inline-flex",alignItems:"center",gap:4,
                background:"#f0fdf4",border:"1px solid #bbf7d0",borderRadius:6,
                padding:"2px 9px",fontSize:".68rem",fontWeight:700,color:"#16a34a",marginBottom:8}}>
                <Ico name="bb-pending" size={12} style={{"--bb-ico-line":"#16a34a","--bb-ico-fill":"#DCFCE7"}}/> {lang==="IT"?"Ticket Aperto":lang==="ES"?"Ticket Abierto":lang==="FR"?"Billet Ouvert":lang==="DE"?"Offenes Ticket":lang==="RO"?"Bilet deschis":lang==="NL"?"Open Ticket":"Open Ticket"}
              </div>}
              {(dep||arr)&&<div style={{fontSize:".75rem",color:C.mid,marginTop:4,lineHeight:1.55}}>
                {dep&&<div>{lang==="IT"?"Partenza":lang==="ES"?"Salida":lang==="FR"?"Départ":lang==="DE"?"Abfahrt":lang==="RO"?"Plecare":lang==="NL"?"Vertrek":"Departure"}: {dep}</div>}
                {arr&&<div>{lang==="IT"?"Arrivo":lang==="ES"?"Llegada":lang==="FR"?"Arrivée":lang==="DE"?"Ankunft":lang==="RO"?"Sosire":lang==="NL"?"Aankomst":"Arrival"}: {arr}</div>}
              </div>}
              {v.url&&<a href={v.url} target="_blank" rel="noopener noreferrer"
                style={{display:"inline-flex",alignItems:"center",gap:5,marginTop:10,
                  fontSize:".8rem",fontWeight:600,color:clr,textDecoration:"none",
                  border:`1px solid ${clr}33`,borderRadius:7,padding:"5px 12px",
                  background:bg,transition:"opacity .15s"}}>
                <Ico name="bb-external" size={12} style={{"--bb-ico-line":clr,"--bb-ico-fill":bg}}/>
                {lang==="IT"?"Apri →":lang==="ES"?"Abrir →":lang==="FR"?"Ouvrir →":lang==="DE"?"Öffnen →":lang==="RO"?"Deschide →":lang==="NL"?"Openen →":"Open →"}
              </a>}
              {v.type===6&&v.ref&&(cxState[v.ref]==="cancelled"
                ? <div style={{marginTop:10,fontSize:".75rem",fontWeight:600,color:"#c0392b"}}>✓ {lang==="IT"?"Annullato":lang==="ES"?"Anulado":lang==="FR"?"Annulé":lang==="DE"?"Storniert":lang==="RO"?"Anulat":lang==="NL"?"Geannuleerd":"Cancelled"}</div>
                : cxState[v.ref]==="notfree"
                ? <div style={{marginTop:10,fontSize:".72rem",color:"#874d00",background:"#fff7e6",border:"1px solid #ffd591",borderRadius:7,padding:"7px 10px",lineHeight:1.4}}>{lang==="IT"?"Il periodo di cancellazione gratuita è terminato. Per annullare contatta il servizio clienti.":lang==="ES"?"El periodo de cancelación gratuita ha terminado. Para anular contacta con atención al cliente.":lang==="FR"?"La période d'annulation gratuite est terminée. Pour annuler, contactez le service client.":lang==="DE"?"Der kostenlose Stornierungszeitraum ist abgelaufen. Zum Stornieren kontaktieren Sie den Kundenservice.":lang==="RO"?"Perioada de anulare gratuită s-a încheiat. Te rugăm să contactezi serviciul clienți pentru a anula.":lang==="NL"?"De gratis annuleringsperiode is voorbij. Neem contact op met de klantenservice om te annuleren.":"The free cancellation period has ended. Please contact customer service to cancel."}</div>
                : <button onClick={()=>cancelCar(v.ref)} disabled={cxState[v.ref]==="cancelling"}
                    style={{marginTop:10,display:"block",background:"none",border:"none",color:"#c0392b",
                      fontSize:".75rem",fontWeight:600,cursor:cxState[v.ref]==="cancelling"?"default":"pointer",
                      padding:0,textDecoration:"underline"}}>
                    {cxState[v.ref]==="cancelling"?(lang==="IT"?"Annullamento…":"Cancelling…")
                      :cxState[v.ref]==="error"?(lang==="IT"?"Errore, riprova":lang==="ES"?"Error, reintenta":lang==="FR"?"Erreur, réessayer":lang==="DE"?"Fehler, erneut":lang==="RO"?"Eroare, încearcă din nou":lang==="NL"?"Fout, opnieuw":"Error, retry")
                      :(lang==="IT"?"Annulla noleggio":lang==="ES"?"Anular alquiler":lang==="FR"?"Annuler la location":lang==="DE"?"Mietwagen stornieren":lang==="RO"?"Anulează închirierea auto":lang==="NL"?"Autohuur annuleren":"Cancel rental")}
                  </button>)}
            </div>
          </div>;
        })}
      </div>
    </div>}

  </div>}/>;
}



