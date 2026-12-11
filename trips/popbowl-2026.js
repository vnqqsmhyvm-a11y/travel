/* Trip definition: Pop-Tarts Bowl 2026 (Tulsa -> Orlando by car).
   To add a trip: copy this file, change the id/data, add a <script> tag in index.html.
   All prices are ESTIMATES (checked 2026-12-11) unless a source says otherwise. */
window.TRIPS = window.TRIPS || {};
window.TRIPS['popbowl-2026'] = {
  id: 'popbowl-2026',
  title: 'Pop-Tarts Bowl 2026',
  subtitle: 'Tulsa \u2192 Orlando road trip \u00b7 free game tickets, everything else paid',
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
    depart: '2026-12-27', daysEach: 2, nights: 2, travelers: 4,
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
      stopHotel: { lean: 80, balanced: 105, comfortable: 145 },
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
      hotelEst: 'Estimate: Hattiesburg chain hotels in late Dec 2026. La Quinta I-59 ran about $94\u2013$106/night (Brek/Expedia, incl. taxes) and Hampton Inn about $104 on Trip.com, with Saturday nights around $140\u2013$145. Budget motels list from about $43\u2013$74 but with weaker reviews. Presets: Lean $80, Balanced $105, Comfortable $145 per night.',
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
    lean:        { label: 'Lean',         orlandoHotel: 100, coolerMeals: 2,   restMeal: 9,  coolerMeal: 3.00, snacks: 2,  parking: 15, funPP: 0,  contingency: 5 },
    balanced:    { label: 'Balanced',    orlandoHotel: 145, coolerMeals: 1.5, restMeal: 13, coolerMeal: 3.75, snacks: 4, parking: 35, funPP: 25, contingency: 8 },
    comfortable: { label: 'Comfortable', orlandoHotel: 195, coolerMeals: 1,   restMeal: 19, coolerMeal: 5.00, snacks: 6, parking: 60, funPP: 60, contingency: 10 }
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
    funPP: { name: 'Fun add-on day', unit: '$/person', est: 'Placeholder allowance, not a researched price: for something like a museum, mini-golf or a lake-side day. A theme park day would cost much more than the Comfortable level.', src: [] }
  },
  tips: [
    'Bring a cooler: breakfast food, sandwiches, fruit and snacks for the drive days. Ask for a room with a fridge or microwave in Orlando.',
    'Park downtown and ride the free game-day shuttle instead of buying a stadium lot permit.',
    'Fill up in Oklahoma, Arkansas or Mississippi; Florida is the priciest stretch and nearly 40% of the miles.',
    'PikePass (Oklahoma) and SunPass (Florida) cost less than plate billing on the toll roads.',
    'Book the overnight stop now (free cancellation) and the Orlando hotel as soon as dates are firm; game week fills up.',
    'Kickoff is 5:30 PM Eastern. Orlando is one hour ahead of Tulsa.'
  ]
};
