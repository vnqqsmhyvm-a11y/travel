/* Trip definition: Pop-Tarts Bowl 2026 (Tulsa -> Orlando by car).
   To add a trip: copy this file, change the id/data, add a <script> tag in index.html.
   All prices are ESTIMATES (checked 2026-12-11) unless a source says otherwise. */
window.TRIPS = window.TRIPS || {};
window.TRIPS['popbowl-2026'] = {
  id: 'popbowl-2026',
  title: 'Pop-Tarts Bowl 2026',
  subtitle: 'Tulsa \u2192 Orlando road trip \u00b7 free game tickets, a Magic Kingdom day, everything else paid',
  checked: '2026-12-11',
  origin: 'Tulsa, OK',
  destination: 'Orlando, FL',
  game: {
    name: 'Pop-Tarts Bowl: Oklahoma State vs Clemson',
    date: '2026-12-29', dateLabel: 'Tuesday, December 29, 2026',
    time: '5:30 PM ET (4:30 PM CT)',
    venue: 'Camping World Stadium, 1 Citrus Bowl Place, Orlando, FL 32805',
    tv: 'ESPN',
    sources: [
      ['Pop-Tarts Bowl (official release, Dec 6, 2026)', 'https://poptartsbowl.com/oklahoma-state-clemson-set-for-2026-pop-tarts-bowl-dec-29-at-camping-world-stadium/'],
      ['Oklahoma State Athletics (4:30 p.m. CT, Dec 29)', 'https://okstate.com/news/2026/12/6/cowboy-football-cowboys-take-on-clemson-in-pop-tarts-bowl']
    ]
  },
  defaults: {
    v: 2, depart: '2026-12-26', daysEach: 2, nights: 3, travelers: 4,
    mkOn: true, mkTicket: 214, mkKids9: 0, mkLL: false, mkPark: 35,
    vehicle: 'crossover', mpg: 26, localMiles: 60, miles: 1207, routeChoice: 'coast', stop: 'hattiesburg', preset: 'balanced'
  },
  vehicles: [
    { id: 'crossover', name: 'Compact crossover', mpg: 26 },
    { id: 'suv', name: 'Midsize SUV', mpg: 22 },
    { id: 'minivan', name: 'Minivan', mpg: 24 },
    { id: 'sedan', name: 'Sedan', mpg: 31 },
    { id: 'custom', name: 'Custom (enter MPG)', mpg: null }
  ],
  /* Routes. miles = Google Maps figure where Max provided one; splits from Valhalla/OSRM (OpenStreetMap) routing, scaled to that total. */
  routes: [
    {
      id: 'coast', name: 'Gulf Coast route via Hattiesburg (default)', miles: 1207, defaultStop: 'hattiesburg',
      path: 'Tulsa \u2192 Muskogee Turnpike (OK-351) \u2192 I-40 east past Conway to Little Rock \u2192 US-65 / US-425 south through Arkansas \u2192 US-49W / US-49 through the Mississippi Delta to Jackson and Hattiesburg \u2192 US-98 to the Gulf Coast \u2192 I-10 east past Mobile, Pensacola and the Panhandle \u2192 I-75 south \u2192 Florida\u2019s Turnpike \u2192 SR-408 into Orlando.',
      note: 'Google Maps: 1,207 mi, 17 h 51 min. OpenStreetMap routing (Valhalla/OSRM, checked 2026-12-11) gives about 1,208\u20131,219 mi depending on the engine, and splits it about 51/49 at Hattiesburg: roughly 620 mi on day 1 and 585 mi on day 2.',
      stops: [
        { id: 'hattiesburg', name: 'Hattiesburg, MS', area: 'US-49 / I-59 exits, north or west side of town', milesFromStart: 621, hours: 9.8,
          why: 'About 620 mi and roughly 9.5\u201310 h of driving from Tulsa (Valhalla estimates 9.8 h), so it is a full but doable day. It leaves about 585 mi (about 9 h of driving) for day 2, which starts about an hour from the Gulf Coast.',
          hotel: 'Estimate: decent chain hotels about $80\u2013$145/night in late Dec 2026' }
      ],
      gas: { lean: 3.06, balanced: 3.16, comfortable: 3.36 },
      stopHotel: { lean: 80, balanced: 120, comfortable: 145 },
      tolls: { lean: 16, balanced: 24, comfortable: 40 },
      day2Stops: [
        'Mississippi Gulf Coast: US-98 meets the coast near Gulfport. For a beach view, detour a few minutes south to Beach Boulevard (US-90), the Gulf Coast Scenic Byway along the sand in Gulfport and Biloxi. Biloxi Beach is free and open 24/7.',
        'Florida Panhandle: I-10 runs a few miles inland past Pensacola, Destin and Panama City. A quick beach stop in Destin means leaving I-10 for US-98; some public beach accesses charge for parking, so check signs.',
        'Keep stops short (20\u201340 min) so you still reach Orlando by evening.'
      ],
      gasByState: [
        ['Oklahoma', 2.9104, 116], ['Arkansas', 2.9498, 295], ['Mississippi', 3.1737, 281], ['Alabama', 3.1390, 68], ['Florida', 3.3479, 457]
      ],
      gasNote: 'AAA state averages for regular, Dec 11, 2026. Miles are the approximate one-way distance driven in each state (from the route geometry). Weighted by miles, the route average is about $3.16/gal. Florida is the most expensive stretch and the biggest share of the miles, so fill up in Mississippi or Alabama before crossing into Florida. Hattiesburg itself averaged about $3.00.',
      tollNote: 'Round trip, one car. Oklahoma: the Muskogee Turnpike (OK-351) is on this route between Tulsa and I-40. PikePass rate for the full Tulsa\u2013I-40 trip is $3.80 each way today; the OTA schedule proposed for Jan 5, 2027 raises it to $4.20, after this trip. Without PikePass, PlatePay billing costs more. Florida: OSM routing takes I-75 south to Wildwood, then Florida\u2019s Turnpike south (about 42 mi) and SR-408 into Orlando, so the Turnpike does apply. Turnpike tolls on that stretch are small (Leesburg plaza $1.72 SunPass / $2.00 Toll-by-Plate, ramps $0.58\u2013$1.45), and SR-408 adds roughly $1\u2013$3 per plaza. Defaults: Lean $16 assumes PikePass/SunPass rates; Balanced $24 assumes plate billing at higher rates; Comfortable $40 adds a cushion for extra Orlando toll roads.',
      tollSources: [
        ['Oklahoma Turnpike Authority agenda, Nov 5, 2026: Muskogee Turnpike toll schedule (PDF)', 'https://okturnpike.com/pdf/Agenda%20for%2011-5-26%20OTA%20Authority%20Agenda.pdf'],
        ['Florida\u2019s Turnpike toll rates, effective Aug 14, 2026 (PDF)', 'https://floridasturnpike.com/wp-content/uploads/2026/08/Central-Florida-08-14-2026.pdf'],
        ['TollGuru: Florida toll roads 2026 (CFX plazas $0.25\u2013$3+)', 'https://tollguru.com/florida-toll-roads-bridges-express-lanes-expressways-sunpass']
      ],
      hotelEst: 'Estimate: Hattiesburg chain hotels in late Dec 2026. La Quinta I-59 ran about $94\u2013$106/night (Brek/Expedia, incl. taxes) and Hampton Inn about $104 on Trip.com, with Saturday nights around $140\u2013$145. This plan sleeps there on Saturday Dec 26 and Wednesday Dec 30, so Balanced uses $120 (an average of the two). Budget motels list from about $43\u2013$74 but with weaker reviews. Presets: Lean $80, Balanced $120, Comfortable $145 per night.',
      hotelSrc: [['Brek: La Quinta Hattiesburg prices, late Dec 2026', 'https://www.brek.com/ai/prices/stay/64738e65a1d24283bbcee309?view=saved&checkin=2026-12-26&checkout=2027-01-02'], ['Trip.com: Hattiesburg hotels', 'https://us.trip.com/hotels/hattiesburg-hotels-list-26019/'], ['Brek: Hampton Inn Hattiesburg', 'https://www.brek.com/stay/64739182a1d24283bbd0b17c-hampton-inn-by-hilton-hattiesburg-120-plaza-drive-hattiesburg-ms-39402-us']]
    },
    {
      id: 'inland', name: 'Inland route via Memphis & Birmingham (previous plan)', miles: 1190, defaultStop: 'bham',
      path: 'Tulsa \u2192 I-40 east \u2192 Memphis \u2192 I-22 \u2192 Birmingham \u2192 I-65 south \u2192 Montgomery \u2192 Georgia / I-75 \u2192 Orlando.',
      note: 'Previous plan. OpenStreetMap routing gives about 1,150 mi (shortest) to 1,190 mi (this route) each way. Google Maps listed a Memphis\u2013Birmingham\u2013Atlanta option at 1,216 mi / 17 h 30 min.',
      stops: [
        { id: 'bham', name: 'Birmingham, AL', area: 'Hoover / Pelham / I-65 & I-459 corridor', milesFromStart: 637,
          why: 'Splits the drive about 54/46 (\u2248640 mi, then \u2248550 mi). Lots of chain hotels right off the interstate.',
          hotel: 'Typical chain-hotel rate roughly $90\u2013$155/night (estimate, Dec 2026)' },
        { id: 'mont', name: 'Montgomery, AL', area: 'I-85 / I-65 interchange', milesFromStart: 728,
          why: 'Longer first day (\u2248730 mi, about 11\u201312 h with stops) but a shorter second day (\u2248460 mi). Hotel prices here were not looked up separately; the Birmingham estimate is reused.',
          hotel: 'Not separately checked; Birmingham-level estimate reused' }
      ],
      gas: { lean: 3.00, balanced: 3.10, comfortable: 3.30 },
      stopHotel: { lean: 90, balanced: 120, comfortable: 155 },
      tolls: { lean: 6, balanced: 10, comfortable: 16 },
      day2Stops: [],
      gasByState: [
        ['Oklahoma', 2.95, null], ['Arkansas', 2.95, null], ['Tennessee', 3.18, null], ['Mississippi', 3.17, null],
        ['Alabama', 3.14, null], ['Georgia', 2.95, null], ['Florida', 3.35, null]
      ],
      gasNote: 'AAA state averages for regular, Dec 10\u201311, 2026 (rounded). Not weighted by miles for this route.',
      tollNote: 'Round trip estimate for the inland route: Florida Turnpike near Orlando plus Orlando-area expressways. Kept from the previous plan.',
      tollSources: [['Florida\u2019s Turnpike toll rates, effective Aug 14, 2026 (PDF)', 'https://floridasturnpike.com/wp-content/uploads/2026/08/Central-Florida-08-14-2026.pdf']],
      hotelEst: 'Estimate: roughly $90\u2013$155 for a chain hotel near the interstate in Birmingham in late Dec 2026. Birmingham hotel medians run about $149\u2013$191 across all hotels; budget chains list lower.',
      hotelSrc: [['Budget Your Trip: Birmingham hotels', 'https://www.budgetyourtrip.com/hotels/united-states-of-america/birmingham-4049979'], ['Brek: Birmingham hotel prices', 'https://www.brek.com/ai/prices/us/alabama/birmingham']]
    }
  ],
  routeSources: [
    ['Valhalla routing on OpenStreetMap (checked 2026-12-11)', 'https://valhalla.openstreetmap.de/'],
    ['OSRM / OpenStreetMap routing (checked 2026-12-11)', 'https://project-osrm.org/']
  ],
  presets: {
    lean:        { label: 'Lean',         orlandoHotel: 100, coolerMeals: 2,   restMeal: 9,  coolerMeal: 3.00, snacks: 2,  parking: 15, funPP: 0,  contingency: 5, mkGroceries: 10, mkParkFood: 6 },
    balanced:    { label: 'Balanced',    orlandoHotel: 145, coolerMeals: 1.5, restMeal: 13, coolerMeal: 3.75, snacks: 4, parking: 35, funPP: 25, contingency: 8, mkGroceries: 8, mkParkFood: 19 },
    comfortable: { label: 'Comfortable', orlandoHotel: 195, coolerMeals: 1,   restMeal: 19, coolerMeal: 5.00, snacks: 6, parking: 60, funPP: 60, contingency: 10, mkGroceries: 5, mkParkFood: 39 }
  },
  gasSources: [
    ['AAA state averages, Dec 11, 2026', 'https://gasprices.aaa.com/state-gas-price-averages/'],
    ['AL.com: AAA state table, Dec 11, 2026', 'https://www.al.com/news/2026/12/gas-prices-for-121126-what-will-you-pay-as-the-weekend-begins.html'],
    ['KARK: Arkansas AAA report, Dec 10, 2026', 'https://www.kark.com/news/state-news/latest-report-shows-arkansas-gas-prices-drop-12-cents-in-one-week/']
  ],
  fields: {
    stopHotel: { name: 'Hotel at overnight stop', unit: '$/night', est: 'Estimate: roughly $90\u2013$155 for a chain hotel near the interstate in Birmingham in late Dec 2026. Birmingham hotel medians run about $149\u2013$191 across all hotels; budget chains list lower.', src: [['Budget Your Trip: Birmingham hotels', 'https://www.budgetyourtrip.com/hotels/united-states-of-america/birmingham-4049979'], ['Brek: Birmingham hotel prices', 'https://www.brek.com/ai/prices/us/alabama/birmingham']] },
    orlandoHotel: { name: 'Orlando hotel', unit: '$/night', est: 'Estimate: downtown Orlando (about 1.5\u20132 mi from the stadium) listed from about $99 to $180+ per night in Dec 2026 searches; a downtown Courtyard averaged about $120\u2013$135. Game week may run higher. Cheaper motels exist farther out (Kissimmee, Casselberry), but add driving.', src: [['KAYAK: hotels near Camping World Stadium', 'https://www.kayak.com/Orlando-Hotels_Camping-World-Stadium.L6809.9900.hotel.ksp'], ['Brek: downtown Orlando prices', 'https://www.brek.com/ai/prices/us/florida/orlando']] },
    tolls: { name: 'Tolls (round trip)', unit: '$', est: 'Estimate: the Florida Turnpike from Wildwood to the I-4 area is only a few dollars with a SunPass or toll-by-plate (published Aug 14, 2026 rates: Leesburg plaza $1.72, ramps $0.58\u2013$0.86 each). Add Orlando-area expressways (SR 408 etc.) and any Oklahoma turnpikes you choose. The Turnpike is all-electronic, so no cash.', src: [['Florida\u2019s Turnpike toll rates, effective Aug 14, 2026 (PDF)', 'https://floridasturnpike.com/wp-content/uploads/2026/08/Central-Florida-08-14-2026.pdf']] },
    parking: { name: 'Game parking (per car)', unit: '$', est: 'Estimate: official stadium lots are sold through Ticketmaster and run about $40\u2013$70 (often sold out); private lots about 0.5 mi away were listed for roughly $25\u2013$45; downtown garages about $10\u2013$20 with the free City of Orlando game-day shuttle.', src: [['Pop-Tarts Bowl: parking and free shuttle', 'https://poptartsbowl.com/game-day/parking/'], ['Prked: Dec 29 lots', 'https://prked.com/pop-tarts-bowl-parking-camping-world-stadium-12-29-2026'], ['ParkWhiz: Dec 29 lots', 'https://www.parkwhiz.com/camping-world-stadium-parking/pop-tarts-bowl-1789906/']] },
    coolerMeal: { name: 'Cooler / grocery meal', unit: '$/person/meal', est: 'Estimate based on USDA food plans for food at home (October 2026): about $2.80/meal on the Thrifty plan up to about $3.50\u2013$4/meal on the Low-Cost plan, plus a little extra for travel-friendly items.', src: [['USDA monthly cost of food reports (Oct 2026)', 'https://www.fna.usda.gov/research/cnpp/usda-food-plans/cost-food-monthly-reports']] },
    restMeal: { name: 'Restaurant meal', unit: '$/person/meal', est: 'Planning assumption, not a quoted price: roughly $9 (fast food) to $13 (fast-casual / diner) to $19+ (sit-down) per person per meal, averaged over breakfast, lunch and dinner.', src: [] },
    funPP: { name: 'Fun add-on day', unit: '$/person', est: 'Placeholder allowance, not a researched price: for souvenirs or something like a museum or mini-golf. The Magic Kingdom day has its own lines in the budget.', src: [] },
    mkTicket: { name: 'Magic Kingdom ticket (per person, before tax)', unit: '$/person', est: 'Disney\u2019s 1-day Magic Kingdom price for Mon Dec 28, 2026 is $214 for ages 10 and up, before 6.5% Orange County sales tax ($227.91 each with tax). This is a date-based peak price, a quote from Disney\u2019s own calendar as reported by fan sites, not a charge until you check out.', src: [['Disney Tourist Blog: Christmas 2026 prices (Nov 20, 2026)', 'https://www.disneytouristblog.com/disney-world-raises-christmas-2026-ticket-prices-debuts-new-3-park-deal/'], ['RopeDrop: Disney ticket calendar, captured Dec 12, 2026', 'https://ropedropplanner.com/wdw/ticket-prices']] },
    mkPark: { name: 'Magic Kingdom parking', unit: '$', est: 'Official: standard parking is $35 per day for a car, tax included, paid at the Transportation and Ticket Center lot. Free only for Disney Resort hotel guests.', src: [['Walt Disney World: Parking (official)', 'https://disneyworld.disney.go.com/guest-services/parking/']] },
    mkGroceries: { name: 'Packed food for the Disney day', unit: '$/person', est: 'Planning assumption: grocery-store sandwiches, fruit, bars and drinks for one day, about $5\u2013$10 per person depending on how much you pack. Not a quoted price.', src: [] },
    mkParkFood: { name: 'Food bought in the park', unit: '$/person', est: 'Estimate from Disney menu prices of Nov 22, 2026 (burger about $14, chicken strips $11.99, kids\u2019 meal $9.49, Dole Whip cup $5.79, 6.5% tax): about $6 for a treat each, $19 for a shared counter dinner plus a treat, $39 for eating counter-service all day (a family of four is about $157 with tax).', src: [['Whistle While You Work: Disney World food prices (Nov 22, 2026 menus)', 'https://whistlewhileyouwork.com/guides/disney-world-food-prices/']] },
    mkLL: { name: 'Lightning Lane Multi Pass (per person)', unit: '$/person', est: 'Dec 28 price at Magic Kingdom is $45 per person plus tax, an all-time high. Off by default: it is not needed for a frugal day.', src: [['WDW News Today: Multi Pass prices for Christmas and New Year\u2019s (Dec 7, 2026)', 'https://wdwnt.com/2026/12/walt-disney-world-lightning-lane-multi-passes-sit-at-all-time-high-for-christmas-and-new-years-eve/']] }
  },
  disney: {
    date: '2026-12-28', dateLabel: 'Monday, December 28, 2026', checked: '2026-12-12',
    taxRate: 0.065, childOff: 5, llPrice: 45,
    hours: '9:00 AM\u201310:00 PM (reported; confirm in the My Disney Experience app)',
    dayLines: [
      'MAGIC KINGDOM DAY. Reported park hours 9 AM\u201310 PM. Eat breakfast first and be at the Disney parking lot (Transportation & Ticket Center) around 7:45\u20138:15 AM (our estimate), then ride the monorail or ferry so you are at the gate before opening.',
      'Tickets are 1-day Magic Kingdom, bought ahead from Disney. Parking is $35 at the TTC. Bring a packed lunch, snacks and refillable water bottles in one bag no bigger than 24 x 15 x 18 in.',
      'Do the big rides first (rope drop), take a sit-down break with your packed lunch around midday, and plan one shared counter-service dinner. Head back to the hotel early: the bowl game is the next afternoon.'
    ],
    ticket: {
      price: 214, date: 'Mon Dec 28',
      src: [
        ['Disney Tourist Blog: Christmas 2026 prices, Magic Kingdom $214 (Nov 20, 2026)', 'https://www.disneytouristblog.com/disney-world-raises-christmas-2026-ticket-prices-debuts-new-3-park-deal/'],
        ['WDW News Today: week-of-Christmas prices (Nov 20, 2026)', 'https://wdwnt.com/2026/11/walt-disney-world-raises-ticket-prices-but-adds-new-ticket-option-for-week-of-christmas-2026/'],
        ['RopeDrop: Disney ticket calendar, Dec 28 listed at $214, captured Dec 12, 2026', 'https://ropedropplanner.com/wdw/ticket-prices'],
        ['Disney World tickets (official; exact price shows at checkout)', 'https://disneyworld.disney.go.com/admission/tickets/']
      ],
      resellerSrc: [
        ['RopeDrop: Undercover Tourist 1-day Magic Kingdom cost $3\u2013$4 more than Disney across 100 dates', 'https://ropedropplanner.com/wdw/ticket-prices'],
        ['Whistle While You Work: Get Away Today and Undercover Tourist vs Disney (1-day is cheaper at Disney)', 'https://whistlewhileyouwork.com/guides/undercover-tourist-vs-get-away-today/'],
        ['Get Away Today: adult tickets are ages 10+, child 3\u20139', 'https://www.getawaytoday.com/tickets/walt-disney-world-resort/disney-world-base-tickets']
      ],
      giftSrc: [['Stack the Magic: Disney gift card discounts (Target Circle Card 5%, Costco about 10% when stocked)', 'https://www.stackthemagic.com/discount-disney-gift-cards-costco-sams-club-bjs-target/']],
      noReservation: [['Disney Food Blog: no park reservation needed for regular date-based tickets (updated May 27, 2026)', 'https://www.disneyfoodblog.com/disney-park-pass-theme-park-reservation-system-for-walt-disney-world/']]
    },
    addons: {
      src: [
        ['WDW News Today: Lightning Lane Multi Pass prices, Magic Kingdom $45 on Dec 28 (Dec 7, 2026)', 'https://wdwnt.com/2026/12/walt-disney-world-lightning-lane-multi-passes-sit-at-all-time-high-for-christmas-and-new-years-eve/'],
        ['WDW News Today: Early Entry for resort guests starts 30 minutes before opening (Dec 4, 2026)', 'https://wdwnt.com/2026/12/magic-kingdom-extends-christmas-week-park-hours-with-up-to-2-extra-hours-daily/'],
        ['Starlit Magic: Magic Kingdom 9 AM\u201310 PM on Dec 27\u201329, extended evening hours only at EPCOT on Dec 28 (updated Dec 5, 2026)', 'https://starlitmagic.com/news/disney-world-christmas-new-years-eve-2026-park-hours']
      ]
    },
    parking: {
      src: [
        ['Walt Disney World: Parking (official; $35 standard, tax included)', 'https://disneyworld.disney.go.com/guest-services/parking/'],
        ['planDisney (official): parking, TTC, monorail or ferry (Nov 10, 2026)', 'https://plandisney.disney.go.com/question/parking-magic-kingdom-647755/'],
        ['Disney Tourist Blog: Disney Springs free-parking loophole closed (Jun 16, 2026)', 'https://www.disneytouristblog.com/disney-world-confirms-closing-of-free-parking-loophole-via-new-bus-boat-rules/'],
        ['WDW Magazine: who can use free transportation from Disney Springs (Jul 20, 2026)', 'https://www.wdw-magazine.com/disney-springs-transportation/']
      ]
    },
    bag: {
      ok: [
        'Backpacks, bags and soft coolers up to 24 x 15 x 18 in (with or without wheels). Everything is screened.',
        'Your own food and non-alcoholic drinks: no glass, nothing that needs heating or refrigeration, nothing pungent. Tell security you have food.',
        'Water bottles (no size limit is listed). Reusable ice packs or frozen water bottles keep lunch cold.',
        'Phone chargers, sunscreen, hats, ponchos. Small lockers $10, large $12, jumbo $15 per day (jumbo at Magic Kingdom).'
      ],
      no: [
        'Anything bigger than 24 x 15 x 18 in; loose ice or dry ice.',
        'Glass containers (small baby-food jars are OK) and alcohol.',
        'Folding chairs, selfie sticks and camera extension poles, wagons and stroller wagons.',
        'Drones, scooters, skateboards, wheeled shoes, weapons, costumes for guests 14 and up.'
      ],
      src: [
        ['Walt Disney World: Property rules (official)', 'https://disneyworld.disney.go.com/park-rules/'],
        ['Walt Disney World: Can I bring my own food? (official FAQ)', 'https://disneyworld.disney.go.com/faq/parks/outside-food-and-drink/'],
        ['Walt Disney World: Locker rentals (official)', 'https://disneyworld.disney.go.com/guest-services/locker-rentals/']
      ]
    },
    food: {
      plan: [
        'Breakfast before you leave the hotel (a few bananas, bagels or cereal bars from a grocery store).',
        'Pack: sandwiches or wraps, fruit, granola bars, crackers, nuts, a few treats, and frozen water bottles as ice packs, in a small soft cooler or the backpack.',
        'Eat lunch from the bag on a bench in the shade. Outside food is for you to eat yourself; ask security if unsure.',
        'Buy one fun meal: share a counter-service dinner (a cheeseburger is about $14, chicken strips $12, kids\u2019 meals $9.49) and a Dole Whip cup ($5.79 at Sunshine Tree Terrace) for the memory.'
      ],
      src: [
        ['Whistle While You Work: Disney World food prices from Disney\u2019s menus, Nov 22, 2026 (family counter-service day about $157 with tax)', 'https://whistlewhileyouwork.com/guides/disney-world-food-prices/'],
        ['Steps to Magic: free ice water and water fountains', 'https://stepstomagic.com/free-water-disney/'],
        ['Disney Tourist Blog: 16 ways to save money at Disney World', 'https://www.disneytouristblog.com/save-money-disney-world-vacation/']
      ]
    },
    crowd: {
      text: 'Expect it to be packed. Dec 28 is in the Christmas to New Year stretch, one of the busiest weeks of the year, and Mondays are the busiest weekday in December. RopeDrop\u2019s model gives Monday Dec 28 an 8 out of 10 crowd score (a forecast pattern, not live data yet). December\u2019s average posted waits run about 40\u201350 minutes for TRON, Jungle Cruise and Seven Dwarfs Mine Train, and peaks reach 100+ minutes. Magic Kingdom 1-day tickets already sold out for Dec 25 and Dec 31; Dec 28 was still on sale on Dec 12.',
      src: [
        ['RopeDrop: Magic Kingdom in December 2026, crowds by day (data through Dec 11, 2026)', 'https://ropedropplanner.com/wdw/magic_kingdom/december'],
        ['WDW News Today: Magic Kingdom 1-day tickets sold out for Christmas Day (Dec 7, 2026)', 'https://wdwnt.com/2026/12/1-day-magic-kingdom-park-hopper-tickets-sold-out-for-christmas-day-2026/']
      ]
    },
    tricks: [
      '<b>Buy the ticket from Disney, paid with discounted Disney gift cards.</b> Resellers do not discount 1-day tickets (Undercover Tourist ran $3\u2013$4 higher, Get Away Today about $10 higher with tax). A Target Circle Card takes 5% off Disney gift cards, about $45 on this ticket order (estimate); Costco is about 10% when stocked.',
      '<b>Pack lunch, snacks and water.</b> A family counter-service day is about $157 with tax at Disney\u2019s menu prices; the packed plans in this budget land at roughly $65\u2013$110 for the family (estimate).',
      '<b>Free ice water.</b> Ask for a cup of ice water at any quick-service counter that sells fountain drinks, or use the drinking fountains. Bottled water is about $4.25 each.',
      '<b>Skip Lightning Lane.</b> Multi Pass is $45 each on Dec 28 ($180 plus tax for four). Go to the big rides first at opening and ride the rest later; use the free standby line.',
      '<b>Share meals and use Mobile Order.</b> Adult entr\u00e9es usually feed two kids better than kids\u2019 meals do. Mobile Order is free in the app and saves line time, not money.',
      '<b>Bring cheap ponchos and sunscreen.</b> A park poncho is reported at about $10\u2013$12; a dollar-store one is likely $1\u2013$3 (estimate). December is on the dry side, so this is only insurance.',
      '<b>Skip the extras.</b> No Park Hopper, no stroller (a single stroller is $15 a day), no souvenirs beyond one planned treat. Free: the Christmas decorations, castle and parades.'
    ]
  },
  tips: [
    'Bring a cooler: breakfast food, sandwiches, fruit and snacks for the drive days and the Magic Kingdom day. Ask for a room with a fridge or microwave in Orlando.',
    'Leaving Sat Dec 26 gets you to Orlando Sunday evening, so Mon Dec 28 is a full Magic Kingdom day and Tue Dec 29 is the game.',
    'Park downtown and ride the free game-day shuttle instead of buying a stadium lot permit.',
    'Fill up in Oklahoma, Arkansas or Mississippi; Florida is the priciest stretch and nearly 40% of the miles.',
    'PikePass (Oklahoma) and SunPass (Florida) cost less than plate billing on the toll roads.',
    'Book the overnight stop now (free cancellation) and the Orlando hotel as soon as dates are firm; game week fills up.',
    'Kickoff is 5:30 PM Eastern. Orlando is one hour ahead of Tulsa.'
  ]
};
