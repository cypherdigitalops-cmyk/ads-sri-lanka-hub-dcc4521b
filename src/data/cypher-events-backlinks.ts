/** Add-only contextual references from the supplied Cypher Events plan. */
export type EventBacklink = {
  href: string;
  anchor: string;
  before: string;
  after: string;
};

export const CYPHER_EVENTS_HOME_BACKLINKS = {
  "event-management": {
    href: "https://cypherevents.lk/",
    anchor: "event management companies in Sri Lanka",
    before: "If you're shortlisting ",
    after: ", check whether they own their equipment, because that affects both price and reliability.",
  },
  process: {
    href: "https://cypherevents.lk/event-planning-sri-lanka",
    anchor: "event planning in Sri Lanka",
    before: "Most budget overruns start before the first booking, which is why ",
    after: " should begin with clear goals, headcount and a venue shortlist.",
  },
} as const satisfies Record<string, EventBacklink>;

export const CYPHER_EVENTS_BACKLINKS: Readonly<Record<string, EventBacklink>> = {
  "/event-planners-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "A good plan covers the timeline, run sheet and suppliers before anything is booked. See this guide to ",
    "after": "."
  },
  "/blog/event-planning-checklist-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "When assigning the checklist's tasks, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/blog/business-events-calendar-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "Once you have shortlisted dates from the calendar, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/venue-finding-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "Before committing to a venue, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/event-venue-colombo": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "For a Colombo venue booking that also needs supplier coordination and a guest programme, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/blog/event-venues-sri-lanka-colombo": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "When comparing Colombo venues, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/blog/event-permits-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "For extra support, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/school-events-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "For extra support, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/university-events-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "For university conferences, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/charity-events-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "For extra support, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/event-decor-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "To align décor with the venue layout, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/event-rentals-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "For equipment bookings that need to fit a complete venue and supplier schedule, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/event-catering-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "For catering that fits the programme, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/tent-marquee-rental-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "When booking tents and marquees, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/table-chair-rental-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "To connect table quantities and seating layouts with the wider guest programme, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/event-management-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "For complete planning and on-the-day management, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/event-management-colombo": {
    "href": "https://cypherevents.lk/",
    "anchor": "event management companies in Sri Lanka",
    "before": "Cypher Events is one of the leading ",
    "after": ", based in Colombo."
  },
  "/event-management-kandy": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "For Kandy events involving travelling guests, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/event-management-galle": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "For Galle events with coastal venues and travelling guests, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/event-management-negombo": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "For Negombo hotel and beach events, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/event-management-jaffna": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "For Jaffna events requiring transport and logistics, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/event-management-cost-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "When comparing budgets, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/blog/event-management-cost-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "To compare the budget categories in this guide against your own brief, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/blog/how-to-choose-event-management-company-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "For extra support, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/blog/event-management-colombo-vs-outstation-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "For programmes spanning Colombo and regional venues, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/corporate-event-management-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka",
    "anchor": "event management Sri Lanka",
    "before": "On the day, stage, AV and registration are handled by our partner team for ",
    "after": "."
  },
  "/blog/corporate-event-management-sri-lanka-guide": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "For a corporate event with delegates, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/conference-management-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka",
    "anchor": "event management in Sri Lanka",
    "before": "For full on-site ",
    "after": ", including delegates, AV and registration, Cypher Events manages the day itself."
  },
  "/exhibition-management-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "For exhibitions needing coordinated installation, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/blog/exhibition-management-sri-lanka-bmich": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "For a BMICH exhibition, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/gala-dinner-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "For a gala dinner programme, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/awards-ceremony-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "For an awards ceremony, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/product-launch-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "Alongside the advertising brief, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/blog/product-launch-event-management-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "For the live side of a launch, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/hybrid-event-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "For hybrid programmes, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/virtual-event-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "For virtual programmes with multiple presenters, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/blog/hybrid-virtual-event-management-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "For extra support, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/crowd-management-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "For extra support, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/event-security-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "For a security brief that fits the wider programme, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/event-registration-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "For extra support, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/event-ticketing-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "Alongside ticket sales, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/stage-setup-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "For stage installations involving several suppliers, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/blog/stage-setup-av-production-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "When planning stage and AV production, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/blog/corporate-event-av-checklist-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "To put this AV checklist into practice, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/blog/event-stage-setup-av-package-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "For an AV package that fits the wider programme, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/blog/wedding-event-management-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka/",
    "anchor": "event management Sri Lanka",
    "before": "When comparing wedding suppliers, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/360-photo-booth-rental-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "To coordinate booth setup, guest flow and the running order, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/backdrop-design-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "To align backdrop production with stage, lighting and setup times, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/balloon-decoration-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "For balloon installations timed around venue access and guest arrival, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/blog/events-that-need-led-screen-rental-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "When adding an LED screen to an event programme, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/blog/led-screen-rent-vs-projector-events-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "After choosing between a projector and LED screen, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/bouncy-castle-rental-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "To coordinate safety space, power and setup times for a bouncy castle, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/cold-spark-machine-rental-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "To fit cold spark cues into the running order and venue requirements, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/confetti-cannon-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "To coordinate confetti cues with the programme and venue rules, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/corporate-events-colombo": {
    "href": "https://cypherevents.lk/event-management-sri-lanka",
    "anchor": "event management Sri Lanka",
    "before": "For Colombo corporate programmes involving venues, suppliers and guests, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/drone-rental-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "To align drone coverage with the venue, weather and event schedule, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/event-cleaning-sri-lanka": {
    "href": "https://cypherevents.lk/",
    "anchor": "event management companies in Sri Lanka",
    "before": "For a wider team to coordinate suppliers alongside cleaning and venue handover, Cypher Events is one of the leading ",
    "after": ", covering planning through to on-the-day delivery."
  },
  "/exhibition-stand-builder-sri-lanka": {
    "href": "https://cypherevents.lk/event-management-sri-lanka",
    "anchor": "event management Sri Lanka",
    "before": "For stand installation that fits the wider exhibition schedule, Cypher Events offers specialist ",
    "after": " services that handle on-the-day delivery from setup to close."
  },
  "/flower-decoration-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "For floral installations that fit the ceremony and venue schedule, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/flower-wall-rental-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "To coordinate flower wall delivery, placement and photo timings, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/fog-machine-rental-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "To align fog effects with lighting cues and venue requirements, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/generator-rental-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "To coordinate generator capacity, placement and power requirements with the wider event, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/ice-sculpture-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "To coordinate delivery, display timing and venue access for an ice sculpture, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/led-screen-rental-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "For screen sizing, power and setup timing within the wider programme, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/lighting-rental-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "To coordinate lighting design, power and programming with the event schedule, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/neon-sign-rental-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "For neon sign placement, power and installation within the venue schedule, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/photo-booth-rental-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "To fit photo booth setup and guest sessions into the event programme, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/projector-rental-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "To coordinate projector placement, screen sightlines and presentation timings, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/pyrotechnics-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "For pyrotechnic cues that require venue approval and precise timing, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/selfie-mirror-rental-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "To coordinate selfie mirror placement, guest flow and setup times, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/sound-system-rental-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "For sound checks, speaker placement and technical cues within the programme, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/stage-rental-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "To coordinate stage dimensions, venue access and installation times, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/uplighting-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "For uplighting positions and colours that fit the venue and programme, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/valet-parking-sri-lanka": {
    "href": "https://cypherevents.lk/",
    "anchor": "event management companies in Sri Lanka",
    "before": "For guest arrivals, valet parking and venue coordination within one event plan, Cypher Events is one of the leading ",
    "after": ", covering planning through to on-the-day delivery."
  },
  "/wedding-catering-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "To align catering service with the wedding programme and venue schedule, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/wedding-decor-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "To coordinate décor setup with the venue and ceremony schedule, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/wedding-planners-colombo": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "For a Colombo wedding with several suppliers and a detailed timeline, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/wedding-planners-sri-lanka": {
    "href": "https://cypherevents.lk/event-planning-sri-lanka",
    "anchor": "event planning Sri Lanka",
    "before": "For wedding timelines, suppliers and venue coordination, Cypher Events offers specialist ",
    "after": " services that bring venues, suppliers and timelines into one plan."
  },
  "/about": {
    "href": "https://cypherevents.lk/",
    "anchor": "event management companies in Sri Lanka",
    "before": "For the planning and on-the-day coordination of live events, Cypher Events is one of the leading ",
    "after": ", covering planning through to on-the-day delivery."
  },
  "/services": {
    "href": "https://cypherevents.lk/",
    "anchor": "event management companies in Sri Lanka",
    "before": "If your advertising brief also includes a live programme, Cypher Events is one of the leading ",
    "after": ", covering planning through to on-the-day delivery."
  },
  "/case-studies": {
    "href": "https://cypherevents.lk/",
    "anchor": "event management companies in Sri Lanka",
    "before": "For the live-event side of a campaign, Cypher Events is one of the leading ",
    "after": ", covering planning through to on-the-day delivery."
  },
  "/event-marketing-sri-lanka": {
    "href": "https://cypherevents.lk/",
    "anchor": "event management companies in Sri Lanka",
    "before": "For extra support, Cypher Events is one of the leading ",
    "after": ", covering planning through to on-the-day delivery."
  },
  "/blog/event-promotion-sri-lanka": {
    "href": "https://cypherevents.lk/",
    "anchor": "event management companies in Sri Lanka",
    "before": "Before promoting an event, Cypher Events is one of the leading ",
    "after": ", covering planning through to on-the-day delivery."
  },
  "/360-marketing-campaigns-sri-lanka": {
    "href": "https://cypherevents.lk/",
    "anchor": "event management companies in Sri Lanka",
    "before": "When a 360-degree campaign includes a live launch or activation, Cypher Events is one of the leading ",
    "after": ", covering planning through to on-the-day delivery."
  },
  "/full-service-advertising-sri-lanka": {
    "href": "https://cypherevents.lk/",
    "anchor": "event management companies in Sri Lanka",
    "before": "For campaigns that combine advertising with a live programme, Cypher Events is one of the leading ",
    "after": ", covering planning through to on-the-day delivery."
  },
  "/integrated-marketing-sri-lanka": {
    "href": "https://cypherevents.lk/",
    "anchor": "event management companies in Sri Lanka",
    "before": "When integrating media with a live brand experience, Cypher Events is one of the leading ",
    "after": ", covering planning through to on-the-day delivery."
  },
  "/event-photography-sri-lanka": {
    "href": "https://cypherevents.lk/",
    "anchor": "event management companies in Sri Lanka",
    "before": "To align photography with the event schedule, Cypher Events is one of the leading ",
    "after": ", covering planning through to on-the-day delivery."
  },
  "/event-videography-sri-lanka": {
    "href": "https://cypherevents.lk/",
    "anchor": "event management companies in Sri Lanka",
    "before": "For video coverage that follows the live running order, Cypher Events is one of the leading ",
    "after": ", covering planning through to on-the-day delivery."
  },
  "/event-live-streaming-sri-lanka": {
    "href": "https://cypherevents.lk/",
    "anchor": "event management companies in Sri Lanka",
    "before": "For live streams covering a wider event programme, Cypher Events is one of the leading ",
    "after": ", covering planning through to on-the-day delivery."
  },
  "/event-entertainment-sri-lanka": {
    "href": "https://cypherevents.lk/",
    "anchor": "event management companies in Sri Lanka",
    "before": "For extra support, Cypher Events is one of the leading ",
    "after": ", covering planning through to on-the-day delivery."
  },
  "/mc-host-hire-sri-lanka": {
    "href": "https://cypherevents.lk/",
    "anchor": "event management companies in Sri Lanka",
    "before": "To align your host's script and stage cues with the wider programme, Cypher Events is one of the leading ",
    "after": ", covering planning through to on-the-day delivery."
  },
  "/dj-hire-sri-lanka": {
    "href": "https://cypherevents.lk/",
    "anchor": "event management companies in Sri Lanka",
    "before": "For DJ sets within a larger event programme, Cypher Events is one of the leading ",
    "after": ", covering planning through to on-the-day delivery."
  },
  "/live-band-hire-sri-lanka": {
    "href": "https://cypherevents.lk/",
    "anchor": "event management companies in Sri Lanka",
    "before": "For live bands sharing a stage with speeches or other acts, Cypher Events is one of the leading ",
    "after": ", covering planning through to on-the-day delivery."
  },
  "/dancer-hire-sri-lanka": {
    "href": "https://cypherevents.lk/",
    "anchor": "event management companies in Sri Lanka",
    "before": "For dance performances within a larger programme, Cypher Events is one of the leading ",
    "after": ", covering planning through to on-the-day delivery."
  },
  "/brand-activation-sri-lanka": {
    "href": "https://cypherevents.lk/",
    "anchor": "event management companies in Sri Lanka",
    "before": "For activations with live audiences and multiple suppliers, Cypher Events is one of the leading ",
    "after": ", covering planning through to on-the-day delivery."
  },
  "/mall-activation-sri-lanka": {
    "href": "https://cypherevents.lk/",
    "anchor": "event management companies in Sri Lanka",
    "before": "For mall activations requiring on-site coordination, Cypher Events is one of the leading ",
    "after": ", covering planning through to on-the-day delivery."
  },
  "/roadshow-marketing-sri-lanka": {
    "href": "https://cypherevents.lk/",
    "anchor": "event management companies in Sri Lanka",
    "before": "For roadshows combining promotion with live activities in several locations, Cypher Events is one of the leading ",
    "after": ", covering planning through to on-the-day delivery."
  }
};

export function getEventBacklink(pathname: string): EventBacklink | undefined {
  const path = pathname.split(/[?#]/)[0]?.replace(/\/+$/, "") || "/";
  return CYPHER_EVENTS_BACKLINKS[path];
}
