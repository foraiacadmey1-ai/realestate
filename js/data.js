/* ============================================================================
   Aavaas Realty — Curated Indian Property Catalog & INR Utilities
   ============================================================================ */

(function (global) {
  'use strict';

  var HERO_IMAGE = {
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80',
    fallback: 'assets/hero-arch.svg'
  };

  var PROPERTIES = [
    {
      id: 'prop-mumbai-worli-3bhk',
      title: 'Sea-Facing 3 BHK Residence at Worli Sea Face',
      mode: 'buy',
      type: 'Flat',
      bhk: 3,
      baths: 3,
      areaSqFt: 1840,
      price: 68500000, // ₹ 6.85 Cr
      tokenAmount: 100000,
      city: 'Mumbai',
      locality: 'Worli Sea Face',
      furnishing: 'Semi-Furnished',
      possession: 'Ready to Move',
      facing: 'West (Arabian Sea)',
      floor: '28th of 42 Floors',
      parking: '2 Covered Stilt',
      reraId: 'P51900048210',
      featured: true,
      badge: 'Sea View',
      fallback: 'assets/arch-flat.svg',
      images: [
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80'
      ],
      amenities: ['Infinity Pool', 'Sea-View Deck', 'Private Lift Lobby', 'EV Charging', '24x7 Concierge', 'Fitness Pavilion'],
      description: 'An expansive corner 3 BHK residence overlooking the Worli promenade and Bandra-Worli Sea Link. Designed with Italian travertine flooring, double-glazed acoustic windows, and a wrap-around sunset deck.'
    },
    {
      id: 'prop-bengaluru-indiranagar-rent',
      title: 'Sunlit 3 BHK Designer Flat near 100ft Road',
      mode: 'rent',
      type: 'Flat',
      bhk: 3,
      baths: 3,
      areaSqFt: 1720,
      price: 92000, // ₹ 92,000/mo
      deposit: 450000,
      maintenance: 6500,
      city: 'Bengaluru',
      locality: 'Indiranagar',
      furnishing: 'Fully Furnished',
      possession: 'Available Now',
      facing: 'East',
      floor: '4th of 8 Floors',
      parking: '2 Covered',
      reraId: 'PRM/KA/RERA/1251/446',
      featured: true,
      badge: 'Zero Brokerage',
      fallback: 'assets/arch-flat.svg',
      images: [
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80'
      ],
      amenities: ['100% Power Backup', 'Modular Kitchen', 'Gym & Sauna', 'Rainwater Harvesting', 'Biometric Access', 'Balcony Garden'],
      description: 'Quiet tree-lined residential enclave just 4 minutes from Indiranagar Metro. Thoughtfully furnished with teak joinery, Bosch appliances, and dedicated work-from-home study nook.'
    },
    {
      id: 'prop-bengaluru-whitefield-villa',
      title: 'Courtyard 4 BHK Contemporary Villa with Lap Pool',
      mode: 'buy',
      type: 'Villa',
      bhk: 4,
      baths: 5,
      areaSqFt: 3650,
      price: 49500000, // ₹ 4.95 Cr
      tokenAmount: 100000,
      city: 'Bengaluru',
      locality: 'Whitefield',
      furnishing: 'Semi-Furnished',
      possession: 'Ready to Move',
      facing: 'North-East',
      floor: 'G + 2 Independent',
      parking: '3 Covered Garage',
      reraId: 'PRM/KA/RERA/1251/310',
      featured: true,
      badge: 'Private Pool',
      fallback: 'assets/arch-villa.svg',
      images: [
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80'
      ],
      amenities: ['Private Lap Pool', 'Landscaped Lawn', 'Smart Home Automation', 'Clubhouse Access', 'Solar Water Heating', 'Staff Quarter'],
      description: 'A serene tropical-modern villa in a 24-acre gated community. Features double-height living spaces opening onto a private lap pool, Burma teak soffits, and mature frangipani trees.'
    },
    {
      id: 'prop-gurugram-dlf-penthouse',
      title: 'Skyline 4 BHK Duplex Penthouse on Golf Course Rd',
      mode: 'buy',
      type: 'Penthouse',
      bhk: 4,
      baths: 5,
      areaSqFt: 4480,
      price: 94000000, // ₹ 9.40 Cr
      tokenAmount: 200000,
      city: 'Gurugram',
      locality: 'DLF Phase 5',
      furnishing: 'Fully Furnished',
      possession: 'Ready to Move',
      facing: 'Golf Course View',
      floor: '34th & 35th Duplex',
      parking: '3 Basement Bays',
      reraId: 'RC/REP/HARERA/GGM/612',
      featured: true,
      badge: 'Signature',
      fallback: 'assets/arch-penthouse.svg',
      images: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
      ],
      amenities: ['Private Sky Terrace', 'Golf Course Panorama', 'Temperature Pool', 'Wine Cellar', 'Valet Concierge', 'Private Elevator'],
      description: 'Elevated duplex penthouse overlooking championship golf greens. Includes a 950 sq.ft landscaped sky terrace, Miele chef kitchen, and private plunge deck.'
    },
    {
      id: 'prop-pune-koregaon-2bhk-rent',
      title: 'Minimalist 2 BHK Furnished Flat in Koregaon Park',
      mode: 'rent',
      type: 'Flat',
      bhk: 2,
      baths: 2,
      areaSqFt: 1180,
      price: 48000, // ₹ 48,000/mo
      deposit: 150000,
      maintenance: 3500,
      city: 'Pune',
      locality: 'Koregaon Park',
      furnishing: 'Fully Furnished',
      possession: 'Available Now',
      facing: 'North',
      floor: '6th of 12 Floors',
      parking: '1 Covered',
      reraId: 'P52100029104',
      featured: true,
      badge: 'Pet Friendly',
      fallback: 'assets/arch-flat.svg',
      images: [
        'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80'
      ],
      amenities: ['Tree-Lined Balcony', 'High-Speed Fiber Ready', 'Pet Friendly', '24x7 Security', 'Covered Parking', 'Rooftop Lounge'],
      description: 'Bright, airy 2 BHK apartment on Lane 7, Koregaon Park. Styled with cane accents, linen drapery, inverter backup, and a serene sit-out balcony.'
    },
    {
      id: 'prop-goa-assagao-villa-rent',
      title: 'Heritage-Modern 3 BHK Pool Villa in Assagao',
      mode: 'rent',
      type: 'Villa',
      bhk: 3,
      baths: 3,
      areaSqFt: 2800,
      price: 165000, // ₹ 1,65,000/mo
      deposit: 500000,
      maintenance: 12000,
      city: 'Goa',
      locality: 'Assagao',
      furnishing: 'Fully Furnished',
      possession: 'Available Now',
      facing: 'South-East',
      floor: 'G + 1 Independent',
      parking: '2 Covered',
      reraId: 'PRGO04221684',
      featured: true,
      badge: 'Boutique Villa',
      fallback: 'assets/arch-villa.svg',
      images: [
        'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1200&q=80'
      ],
      amenities: ['Private Courtyard Pool', 'Daily Housekeeping Option', 'Fiber Wi-Fi', 'Limewashed Arches', 'Outdoor Shower', 'DG Power Backup'],
      description: 'Sun-dappled Goan-Portuguese inspired villa tucked amid coconut palms in Assagao. Features terracotta Mangalore tiles, arched verandas, and a private saltwater pool.'
    },
    {
      id: 'prop-mumbai-bandra-2bhk-buy',
      title: 'Boutique 2 BHK Residence off Pali Hill, Bandra',
      mode: 'buy',
      type: 'Flat',
      bhk: 2,
      baths: 2,
      areaSqFt: 1120,
      price: 38500000, // ₹ 3.85 Cr
      tokenAmount: 75000,
      city: 'Mumbai',
      locality: 'Bandra West',
      furnishing: 'Semi-Furnished',
      possession: 'Ready to Move',
      facing: 'East',
      floor: '9th of 16 Floors',
      parking: '1 Stack Covered',
      reraId: 'P51800033491',
      featured: false,
      badge: 'Prime Bandra',
      fallback: 'assets/arch-flat.svg',
      images: [
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80'
      ],
      amenities: ['Rooftop Terrace', 'Fitness Studio', '24x7 Security', 'Video Door Phone', 'EV Charging', 'Rainwater Harvesting'],
      description: 'Boutique low-density building in quiet Pali Hill lanes. Crisp minimalist interiors, wide oak-finished living area, and walkable access to Bandra cafes.'
    },
    {
      id: 'prop-hyderabad-jubilee-duplex',
      title: 'Sandstone 4 BHK Independent Duplex in Jubilee Hills',
      mode: 'buy',
      type: 'Duplex',
      bhk: 4,
      baths: 4,
      areaSqFt: 3320,
      price: 42000000, // ₹ 4.20 Cr
      tokenAmount: 100000,
      city: 'Hyderabad',
      locality: 'Jubilee Hills',
      furnishing: 'Unfurnished',
      possession: 'Ready to Move',
      facing: 'East',
      floor: 'G + 1 + Terrace',
      parking: '2 Covered Porch',
      reraId: 'P02400005118',
      featured: false,
      badge: 'Independent',
      fallback: 'assets/arch-villa.svg',
      images: [
        'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600585153490-76fb20a32601?auto=format&fit=crop&w=1200&q=80'
      ],
      amenities: ['Private Terrace Garden', 'Home Theatre Room', 'Solar Rooftop', 'Rainwater Pit', 'Vastu Compliant', 'Servant Quarters'],
      description: 'Custom-built sandstone and timber duplex on Road No. 45, Jubilee Hills. Designed with cross-ventilated courtyards, high ceilings, and Vastu-compliant east entry.'
    },
    {
      id: 'prop-mumbai-bkc-office-rent',
      title: 'Grade-A Boutique Office Suite in BKC',
      mode: 'rent',
      type: 'Commercial',
      bhk: 0,
      baths: 2,
      areaSqFt: 2400,
      price: 360000, // ₹ 3,60,000/mo
      deposit: 1400000,
      maintenance: 24000,
      city: 'Mumbai',
      locality: 'Bandra Kurla Complex',
      furnishing: 'Fully Furnished',
      possession: 'Available Now',
      facing: 'North-West',
      floor: '11th of 20 Floors',
      parking: '4 Reserved Bays',
      reraId: 'P51800019280',
      featured: false,
      badge: 'Grade-A',
      fallback: 'assets/arch-office.svg',
      images: [
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80'
      ],
      amenities: ['32 Workstations', '2 Glass Boardrooms', 'Server Room', 'Cafeteria Pantry', 'LEED Gold Certified', '24x7 HVAC'],
      description: 'Plug-and-play Grade-A commercial suite in the heart of BKC. Acoustic oak slatting, ergonomic Herman Miller seating, and dual fiber redundancy.'
    },
    {
      id: 'prop-pune-baner-studio-rent',
      title: 'Smart 1 BHK Studio Loft in Baner High Street',
      mode: 'rent',
      type: 'Studio',
      bhk: 1,
      baths: 1,
      areaSqFt: 680,
      price: 28500, // ₹ 28,500/mo
      deposit: 75000,
      maintenance: 2200,
      city: 'Pune',
      locality: 'Baner',
      furnishing: 'Fully Furnished',
      possession: 'Available Now',
      facing: 'East',
      floor: '7th of 14 Floors',
      parking: '1 Covered',
      reraId: 'P52100041209',
      featured: false,
      badge: 'Young Pro',
      fallback: 'assets/arch-flat.svg',
      images: [
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80'
      ],
      amenities: ['Co-Working Lounge', 'Smart Door Lock', 'Washer-Dryer Included', 'Gymnasium', '24x7 Security', 'Balcony'],
      description: 'Thoughtfully planned 1 BHK studio apartment crafted for founders and remote professionals. Includes built-in walnut study desk, queen storage bed, and kitchenette.'
    },
    {
      id: 'prop-bengaluru-sarjapur-plot',
      title: '2,400 sq.ft Corner Villa Plot in Gated Community',
      mode: 'buy',
      type: 'Plot',
      bhk: 0,
      baths: 0,
      areaSqFt: 2400,
      price: 19200000, // ₹ 1.92 Cr
      tokenAmount: 50000,
      city: 'Bengaluru',
      locality: 'Sarjapur Road',
      furnishing: 'NA (Clear Title)',
      possession: 'Immediate Registration',
      facing: 'North-East Corner',
      floor: '40ft Wide Avenue',
      parking: 'Private Driveway',
      reraId: 'PRM/KA/RERA/1251/508',
      featured: false,
      badge: 'A-Khata Plot',
      fallback: 'assets/arch-plot.svg',
      images: [
        'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80'
      ],
      amenities: ['Underground Cabling', '24x7 Gated Security', 'Clubhouse Access', '2.5-Acre Central Park', 'Sewage Treatment', 'A-Khata Clear'],
      description: 'East-north corner residential villa plot in a fully developed 35-acre enclave off Sarjapur Road. Ready for immediate home construction with underground utilities.'
    },
    {
      id: 'prop-gurugram-cybercity-office-buy',
      title: '1,850 sq.ft Commercial Studio in Cyber Hub Precinct',
      mode: 'buy',
      type: 'Commercial',
      bhk: 0,
      baths: 2,
      areaSqFt: 1850,
      price: 27500000, // ₹ 2.75 Cr
      tokenAmount: 100000,
      city: 'Gurugram',
      locality: 'DLF Cyber City',
      furnishing: 'Semi-Furnished',
      possession: 'Ready to Move',
      facing: 'North',
      floor: '8th of 18 Floors',
      parking: '2 Reserved Bays',
      reraId: 'RC/REP/HARERA/GGM/709',
      featured: false,
      badge: '7.4% Yield',
      fallback: 'assets/arch-office.svg',
      images: [
        'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80'
      ],
      amenities: ['Rapid Metro Connected', '100% DG Backup', 'Central Chilled AC', 'Visitor Valet', 'Food Court', 'Fire Compliant'],
      description: 'High-yield commercial office space steps from Rapid Metro. Ideal for boutique consultancies, family offices, or investors seeking 7.4% annual rental yield.'
    }
  ];

  var CITIES = [
    { name: 'Mumbai', subtitle: 'Worli, Bandra & BKC', avgRate: '₹ 34,200 / sq.ft' },
    { name: 'Bengaluru', subtitle: 'Indiranagar & Whitefield', avgRate: '₹ 13,600 / sq.ft' },
    { name: 'Gurugram', subtitle: 'Golf Course Rd & Cyber City', avgRate: '₹ 18,900 / sq.ft' },
    { name: 'Pune', subtitle: 'Koregaon Park & Baner', avgRate: '₹ 10,800 / sq.ft' },
    { name: 'Hyderabad', subtitle: 'Jubilee Hills & Gachibowli', avgRate: '₹ 11,400 / sq.ft' },
    { name: 'Goa', subtitle: 'Assagao & Anjuna', avgRate: '₹ 16,200 / sq.ft' }
  ];

  var GMAIL_DEMO_ACCOUNTS = [
    {
      name: 'Aarav Mehta',
      email: 'aarav.mehta@gmail.com',
      initials: 'AM'
    },
    {
      name: 'Priya Nair',
      email: 'priya.nair@gmail.com',
      initials: 'PN'
    }
  ];

  function formatINRNumber(num) {
    return Math.round(num).toLocaleString('en-IN');
  }

  function formatINRCompact(num, isRent) {
    if (isRent) {
      return '₹ ' + formatINRNumber(num) + '/mo';
    }
    if (num >= 10000000) {
      var cr = num / 10000000;
      return '₹ ' + (cr % 1 === 0 ? cr.toFixed(0) : cr.toFixed(2)) + ' Cr';
    }
    if (num >= 100000) {
      var lakh = num / 100000;
      return '₹ ' + (lakh % 1 === 0 ? lakh.toFixed(0) : lakh.toFixed(1)) + ' L';
    }
    return '₹ ' + formatINRNumber(num);
  }

  function formatINRFull(num) {
    return '₹ ' + formatINRNumber(num);
  }

  function calcMonthlyEMI(principal, annualRate, years) {
    if (!principal || principal <= 0) return { emi: 0, totalInterest: 0, totalPayable: 0 };
    var r = (annualRate / 12) / 100;
    var n = years * 12;
    if (r === 0) {
      var flat = principal / n;
      return { emi: flat, totalInterest: 0, totalPayable: principal };
    }
    var factor = Math.pow(1 + r, n);
    var emi = (principal * r * factor) / (factor - 1);
    var totalPayable = emi * n;
    return {
      emi: emi,
      totalInterest: totalPayable - principal,
      totalPayable: totalPayable
    };
  }

  global.AAVAAS_DATA = {
    HERO_IMAGE: HERO_IMAGE,
    PROPERTIES: PROPERTIES,
    CITIES: CITIES,
    GMAIL_DEMO_ACCOUNTS: GMAIL_DEMO_ACCOUNTS,
    formatINRNumber: formatINRNumber,
    formatINRCompact: formatINRCompact,
    formatINRFull: formatINRFull,
    calcMonthlyEMI: calcMonthlyEMI
  };
})(window);
