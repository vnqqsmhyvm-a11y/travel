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
    vehicle: 'crossover', mpg: 26, localMiles: 60, miles: 1190, stop: 'bham', preset: 'balanced'
  },
  vehicles: [
    { id: 'crossover', name: 'Compact crossover', mpg: 26 },
    { id: 'suv', name: 'Midsize SUV', mpg: 22 },
    { id: 'minivan', name: 'Minivan', mpg: 24 },
    { id: 'sedan', name: 'Sedan', mpg: 31 },
    { id: 'custom', name: 'Custom (enter MPG)', mpg: null }
  ],
  /* distance: Tulsa -> Memphis -> Birmingham -> Montgomery -> I-75 -> Orlando (OpenStreetMap routing, checked 2026-12-11) */
  route: {
    note: 'Planned route: Tulsa \u2192 I-40 east \u2192 Memphis \u2192 I-22 \u2192 Birmingham \u2192 I-65 south \u2192 Montgomery \u2192 Georgia / I-75 \u2192 Orlando. OpenStreetMap routing gives about 1,150 mi (shortest) to 1,190 mi (this route) each way; Google-style estimates are often ~1,200.',
    sources: [['OSRM / OpenStreetMap routing (queried 2026-12-11)', 'https://project-osrm.org/']],
    stops: [
      { id: 'bham', name: 'Birmingham, AL', area: 'Hoover / Pelham / I-65 & I-459 corridor', milesFromStart: 637,
        why: 'Splits the drive about 54/46 (\u2248640 mi, then \u2248550 mi). Lots of chain hotels right off the interstate, so it is easy to find a decent family room at a fair price.',
        hotel: 'Typical chain-hotel rate roughly $90\u2013$155/night (estimate, Dec 2026)' },
      { id: 'mont', name: 'Montgomery, AL', area: 'I-85 / I-65 interchange', milesFromStart: 728,
        why: 'Longer first day (\u2248730 mi, about 11\u201312 h with stops) but a shorter second day (\u2248460 mi). Good if you want to reach Orlando early on day 2. Hotel prices here were not looked up separately; the Birmingham estimate is reused as a placeholder.',
        hotel: 'Not separately checked; Birmingham-level estimate reused' }
    ]
  },
  presets: {
    lean:        { label: 'Lean',        gas: 3.00, stopHotel: 90,  orlandoHotel: 100, coolerMeals: 2,   restMeal: 9,  coolerMeal: 3.00, snacks: 2, tolls: 6,  parking: 15, funPP: 0,  contingency: 5 },
    balanced:    { label: 'Balanced',    gas: 3.10, stopHotel: 120, orlandoHotel: 145, coolerMeals: 1.5, restMeal: 13, coolerMeal: 3.75, snacks: 4, tolls: 10, parking: 35, funPP: 25, contingency: 8 },
    comfortable: { label: 'Comfortable', gas: 3.30, stopHotel: 155, orlandoHotel: 195, coolerMeals: 1,   restMeal: 19, coolerMeal: 5.00, snacks: 6, tolls: 16, parking: 60, funPP: 60, contingency: 10 }
  },
  gasByState: [
    ['Oklahoma', 2.95], ['Arkansas', 2.95], ['Tennessee', 3.18], ['Mississippi', 3.23],
    ['Alabama', 3.14], ['Georgia', 2.96], ['Florida', 3.35]
  ],
  gasNote: 'AAA state averages for regular, Dec 10\u201311, 2026 (rounded; sources differ by a few cents). Oklahoma, Arkansas and Georgia are among the cheapest states in the country; Florida is higher, so fill up before the Florida line.',
  gasSources: [
    ['AAA national and state averages, Dec 10\u201311, 2026', 'https://gasprices.aaa.com/'],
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
    'Fill up in Oklahoma, Arkansas and Georgia, where gas is cheapest; Florida is higher.',
    'Book the overnight stop now (free cancellation) and the Orlando hotel as soon as dates are firm; game week fills up.',
    'Kickoff is 5:30 PM Eastern. Orlando is one hour ahead of Tulsa.'
  ]
};
