export interface AnimalFacility {
  id: string;
  name: string;
  type: 'Hospital' | 'Clinic' | 'Dispensary';
  ownership: 'Government (GNCTD)' | 'Government (NDMC)' | 'NGO' | 'Private';
  is24x7: boolean;
  zone: string;
  locality: string;
  fullAddress: string;
  phone?: string;
  email?: string;
  website?: string;
  verifiedSource: string;
  latitude?: number;
  longitude?: number;
}

export interface ZoneData {
  name: string;
  facilities: AnimalFacility[];
  emergencyContacts: string[];
  description: string;
}

export const delhiAnimalNetwork: Record<string, ZoneData> = {
  'central-north': {
    name: 'Central/North Delhi',
    description: 'Covering areas including Tis Hazari, Civil Lines, and surrounding localities',
    emergencyContacts: [
      '011-23890318 / 011-23890174 (Tis Hazari Veterinary Hospital - 24x7)'
    ],
    facilities: [
      {
        id: 'tis-hazari-vet-hospital',
        name: 'Veterinary Hospital, Tis Hazari',
        type: 'Hospital',
        ownership: 'Government (GNCTD)',
        is24x7: true,
        zone: 'Central/North',
        locality: 'Tis Hazari',
        fullAddress: 'Zorawar Singh Marg, near Tis Hazari Courts, Delhi 110054',
        phone: '011-23890318 / 011-23890174',
        website: 'https://development.delhi.gov.in',
        verifiedSource: 'GNCTD Animal Husbandry (24x7 notice)'
      }
    ]
  },
  'new-delhi-south': {
    name: 'New Delhi/South Delhi',
    description: 'Central government area including diplomatic enclave and premium residential areas',
    emergencyContacts: [
      'NDMC Veterinary Services (check availability)'
    ],
    facilities: [
      {
        id: 'ndmc-moti-bagh',
        name: 'NDMC Veterinary Hospital, Moti Bagh',
        type: 'Hospital',
        ownership: 'Government (NDMC)',
        is24x7: false,
        zone: 'New Delhi/South',
        locality: 'Moti Bagh / Shantipath',
        fullAddress: 'Shantipath Road, Moti Bagh, near National Rail Museum, New Delhi 110023',
        website: 'https://www.ndmc.gov.in/services/vetenary_clinic.aspx',
        verifiedSource: 'NDMC veterinary clinic page'
      }
    ]
  },
  'south-east': {
    name: 'South-East Delhi',
    description: 'Including Tughlakabad, East of Kailash, and surrounding areas',
    emergencyContacts: [
      'Emergency veterinary referral services available'
    ],
    facilities: [
      {
        id: 'tughlakabad-govt-hospital',
        name: 'Government Veterinary Hospital, Tughlakabad (Rajesh Pilot Complex)',
        type: 'Hospital',
        ownership: 'Government (GNCTD)',
        is24x7: false,
        zone: 'South-East',
        locality: 'Tughlakabad',
        fullAddress: 'Rajesh Pilot Complex, Tughlakabad, New Delhi 110044',
        website: 'https://development.delhi.gov.in',
        verifiedSource: 'GNCTD mentions / district AHU'
      },
      {
        id: 'maxvets-east-kailash',
        name: 'MaxVets – East of Kailash (Referral Hospital)',
        type: 'Hospital',
        ownership: 'Private',
        is24x7: false, // Unknown converted to false
        zone: 'South-East',
        locality: 'East of Kailash',
        fullAddress: 'E-8, Lala Lajpat Rai Marg, East of Kailash, New Delhi 110065',
        email: 'info@maxvets.com',
        website: 'https://www.maxpetz.com/delhi',
        verifiedSource: 'MaxVets/MaxPetz site'
      }
    ]
  },
  'southwest': {
    name: 'Southwest Delhi',
    description: 'Including Najafgarh, Rajokri, and rural-urban transition areas',
    emergencyContacts: [
      '+91 9899123439 / +91 7821815081 (Jeevashram - NGO)',
      '011-24124114 / 011-24124118 (Jeevashram landline)'
    ],
    facilities: [
      {
        id: 'najafgarh-dispensary',
        name: 'Veterinary Dispensary, Najafgarh',
        type: 'Dispensary',
        ownership: 'Government (GNCTD)',
        is24x7: false,
        zone: 'Southwest',
        locality: 'Najafgarh',
        fullAddress: 'Najafgarh, New Delhi',
        verifiedSource: 'To verify (GNCTD district listings)'
      },
      {
        id: 'jeevashram-rajokri',
        name: 'Jeevashram (Clinic at Shelter)',
        type: 'Clinic',
        ownership: 'NGO',
        is24x7: false,
        zone: 'Southwest',
        locality: 'Rajokri',
        fullAddress: 'Jeevashram, Village Rajokri (Near Rajokri Temple), New Delhi 110038',
        phone: '+91 9899123439; +91 7821815081; 011-24124114; 011-24124118',
        email: 'jeevashram@gmail.com',
        website: 'https://jeevashram.org/',
        verifiedSource: 'Jeevashram site'
      }
    ]
  },
  'northwest': {
    name: 'Northwest Delhi',
    description: 'Including Rohini sectors and surrounding planned residential areas',
    emergencyContacts: [
      'District veterinary services (contact for emergency referrals)'
    ],
    facilities: [
      {
        id: 'rohini-dispensary',
        name: 'Veterinary Dispensary, Rohini Sector-3',
        type: 'Dispensary',
        ownership: 'Government (GNCTD)',
        is24x7: false,
        zone: 'Northwest',
        locality: 'Rohini',
        fullAddress: 'Sector 3, Rohini, Delhi',
        verifiedSource: 'To verify (district listings)'
      },
      {
        id: 'maxvets-rohini',
        name: 'MaxVets – Rohini (Sector 3B)',
        type: 'Clinic',
        ownership: 'Private',
        is24x7: false,
        zone: 'Northwest',
        locality: 'Rohini',
        fullAddress: 'B-10/10, Pocket 10, Jaipur Golden Hospital Rd, Sector 3B, Rohini 110085',
        email: 'info@maxvets.com',
        website: 'https://www.justdial.com/Delhi/Max-Petz-Opposite-Punjab-Sindh-Bank-Rohini/011PXX11-XX11-110629131011-D5R3_BZDET',
        verifiedSource: 'JustDial listing (to confirm)'
      }
    ]
  },
  'south-central': {
    name: 'South-Central Delhi',
    description: 'Including Defence Colony, Lajpat Nagar, and central residential areas',
    emergencyContacts: [
      '+91 11 3571 2913 / +91 11 3571 2939 (Friendicoes)',
      '+91 8882931057 (Friendicoes mobile)'
    ],
    facilities: [
      {
        id: 'friendicoes-defence-colony',
        name: 'Friendicoes SECA – City Shelter & Clinic (Defence Colony)',
        type: 'Clinic',
        ownership: 'NGO',
        is24x7: false,
        zone: 'South-Central',
        locality: 'Defence Colony / Jangpura side',
        fullAddress: '271 & 273, Defence Colony Flyover Market (Jangpura side), New Delhi 110024',
        phone: '+91 11 3571 2913; +91 11 3571 2939; +91 8882931057',
        email: 'friendicoes.adoptions@gmail.com',
        website: 'https://friendicoes.org/',
        verifiedSource: 'Friendicoes site'
      }
    ]
  },
  'west': {
    name: 'West Delhi',
    description: 'Including Raja Garden, Rajouri Garden, and western residential areas',
    emergencyContacts: [
      '+91 9560802425 / +91 8882325407 (SGACC)',
      '24x7 Pet Clinic Rajouri Garden (contact for availability)'
    ],
    facilities: [
      {
        id: 'sgacc-raja-garden',
        name: 'Sanjay Gandhi Animal Care Centre (Hospital OPD)',
        type: 'Hospital',
        ownership: 'NGO',
        is24x7: false,
        zone: 'West',
        locality: 'Raja Garden / Shivaji College',
        fullAddress: 'Shivaji College Rd, Raja Garden, New Delhi 110027',
        phone: '+91 9560802425; +91 8882325407',
        email: 'sgacc1980@gmail.com',
        website: 'https://www.sanjaygandhianimalcarecentre.org/',
        verifiedSource: 'SGACC site'
      },
      {
        id: 'pet-clinic-rajouri-garden',
        name: '24x7 Pet Clinic, Rajouri Garden',
        type: 'Clinic',
        ownership: 'Private',
        is24x7: true,
        zone: 'West',
        locality: 'Rajouri Garden',
        fullAddress: 'J-Block Market, Rajouri Garden, New Delhi',
        verifiedSource: 'Directory references (to verify)'
      }
    ]
  },
  'south': {
    name: 'South Delhi',
    description: 'Including Greater Kailash and premium residential localities',
    emergencyContacts: [
      'Private veterinary emergency services available'
    ],
    facilities: [
      {
        id: 'maxvets-greater-kailash',
        name: 'MaxVets – Greater Kailash',
        type: 'Clinic',
        ownership: 'Private',
        is24x7: false,
        zone: 'South',
        locality: 'Greater Kailash I',
        fullAddress: 'R-55, Chirag Enclave Main Rd, Greater Kailash I, New Delhi 110048',
        email: 'info@maxvets.com',
        website: 'https://www.maxvets.com/pet-hospital-greater-kailash/',
        verifiedSource: 'MaxVets site'
      }
    ]
  },
  'east': {
    name: 'East Delhi',
    description: 'Including Preet Vihar and eastern residential areas',
    emergencyContacts: [
      '24x7 Pet Clinic Preet Vihar (verify contact details)'
    ],
    facilities: [
      {
        id: 'pet-clinic-preet-vihar',
        name: '24x7 Pet Clinic, Preet Vihar',
        type: 'Clinic',
        ownership: 'Private',
        is24x7: true,
        zone: 'East',
        locality: 'Preet Vihar',
        fullAddress: 'Near Metro Pillar 80, Vikas Marg, Preet Vihar, Delhi 110092',
        verifiedSource: 'Directory references (to verify)'
      }
    ]
  }
};

export const emergencyHelplines = [
  {
    name: 'Delhi Government Animal Helpline',
    number: '1962',
    description: 'Government helpline for animal emergencies and complaints',
    availability: '24x7'
  },
  {
    name: 'People For Animals (PFA) Delhi',
    number: '+91 11 2431 1303',
    description: 'Animal rescue and emergency assistance',
    availability: 'During office hours'
  },
  {
    name: 'Friendicoes Emergency',
    number: '+91 11 3571 2913',
    description: 'NGO emergency rescue and medical assistance',
    availability: 'During working hours'
  },
  {
    name: 'SPCA Delhi',
    number: '+91 11 2644 2292',
    description: 'Society for Prevention of Cruelty to Animals',
    availability: 'During office hours'
  }
];

export const zonesList = Object.keys(delhiAnimalNetwork);
