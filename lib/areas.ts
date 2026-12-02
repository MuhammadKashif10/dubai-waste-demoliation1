export type Area = {
  slug: string;
  name: string;
  group: string;
  /** A short paragraph unique to this area: what is built there and what that means for the work. */
  intro: string;
};

export type AreaGroup = {
  name: string;
  /** What the property types in this part of Dubai usually mean for planning removal or demolition work. */
  planning: { heading: string; points: string[] };
};

/**
 * Area descriptions are general, publicly known characteristics of each district
 * (the kind of buildings found there), not claims about past projects.
 */
const raw: [AreaGroup, [string, string][]][] = [
  [
    {
      name: 'Old Dubai and the Creek',
      planning: {
        heading: 'Planning work in the older districts',
        points: [
          'Streets are often narrow and parking is tight, so say where a vehicle can stop to load.',
          'Many buildings are older low- and mid-rise blocks. Mention the building age if you know it, and whether the property is above a shop or office.',
          'Occupied buildings usually limit noisy work to set hours. Check with the landlord or building management before choosing a date.',
        ],
      },
    },
    [
      ['Deira', 'Deira, on the northern side of Dubai Creek, is one of the city’s oldest commercial districts, with dense blocks of shops, offices, hotels and apartments above street-level retail. Removal and strip-out work here often happens in occupied buildings with limited loading space.'],
      ['Bur Dubai', 'Bur Dubai, on the western bank of the Creek, mixes older residential blocks, souks, offices and hotels. Typical jobs are apartment and shop refits, where tiles, ceilings and partitions come out before new finishes go in.'],
      ['Al Karama', 'Al Karama is an established neighbourhood of mid-rise apartment blocks with shops and restaurants at street level. Apartment refurbishments and shop or restaurant refits are the usual reasons for tile, ceiling and partition removal here.'],
      ['Oud Metha', 'Oud Metha is a central district of offices, schools, clinics and apartments close to Dubai Healthcare City. Office and clinic refits here often begin with false ceilings and partitions coming down.'],
      ['Al Garhoud', 'Al Garhoud sits beside Dubai International Airport and combines villas with hotels, offices and commercial premises. Villa renovations and commercial refits each bring different access and working-hour considerations.'],
      ['Al Qusais', 'Al Qusais, in the north-east of the city, has residential apartment blocks, schools and an industrial area. Projects range from apartment refurbishments to strip-outs of workshop and warehouse units.'],
      ['Mirdif', 'Mirdif is a residential area of villas and townhouses, with apartments around its community centres. Villa renovations, from bathroom and kitchen tile removal to internal wall changes, are common here.'],
    ],
  ],
  [
    {
      name: 'City centre',
      planning: {
        heading: 'Planning work in central towers and offices',
        points: [
          'Towers usually need a work permit or approval from building management before demolition or removal starts.',
          'Service lifts and loading bays normally have to be booked, which affects both the work and the waste removal.',
          'Noisy work is often restricted to set hours. Offices may only allow it outside business hours.',
          'At the end of an office lease, share the landlord’s reinstatement requirements so the strip-out matches them.',
        ],
      },
    },
    [
      ['Downtown Dubai', 'Downtown Dubai, around Burj Khalifa and The Dubai Mall, is made up of high-rise residential and office towers. Building management rules on permits, permitted hours and lift bookings shape most interior removal work here.'],
      ['Business Bay', 'Business Bay is a canal-side district of office and residential towers. Office strip-outs, partition and ceiling removal ahead of new fit-outs, and apartment refurbishments are typical jobs.'],
      ['DIFC', 'DIFC, the Dubai International Financial Centre, is a free zone of office towers, retail and restaurants. Office units are often stripped out when tenants move in or out, usually under the landlord’s reinstatement rules.'],
      ['Al Jaddaf', 'Al Jaddaf, on the Creek near Culture Village, has newer residential and hotel towers alongside older industrial plots. Projects include apartment and hotel-room refits and clearing older commercial units.'],
      ['Jumeirah', 'Jumeirah is a coastal district of villas, many of them older homes being renovated or extended. Villa work often combines tile and marble removal, internal wall changes and occasionally roof or annex demolition.'],
      ['Umm Suqeim', 'Umm Suqeim is a beachside villa area near Burj Al Arab. Renovations here commonly involve removing stone and tiled floors, bathrooms and kitchens, and sometimes taking down extensions.'],
    ],
  ],
  [
    {
      name: 'Marina and coast',
      planning: {
        heading: 'Planning work in Marina towers and coastal communities',
        points: [
          'Tower apartments usually need building management approval, a booked service lift and a booked loading bay.',
          'Island and gated communities such as Palm Jumeirah control vehicle access, so check what passes are needed for crews and waste vehicles.',
          'Say which floor the unit is on and whether there is a service lift, as this affects how materials leave the building.',
        ],
      },
    },
    [
      ['Dubai Marina', 'Dubai Marina is one of the densest high-rise residential areas in the city, with apartment towers around a man-made marina. Apartment refits here depend on service lift bookings and building management approval.'],
      ['Jumeirah Beach Residence', 'Jumeirah Beach Residence (JBR) is a beachfront strip of residential towers above The Walk’s shops and restaurants. Work typically covers apartment renovations and retail or restaurant refits.'],
      ['Palm Jumeirah', 'Palm Jumeirah has villas along its fronds, apartment buildings along the trunk, and hotels on the crescent. Villa renovations involving marble, tile and wall removal are common, and community access rules apply.'],
      ['Jumeirah Lake Towers', 'Jumeirah Lake Towers (JLT) is a cluster of office and residential towers set around artificial lakes, within the DMCC free zone. Office strip-outs and apartment refits are typical, under each tower’s management rules.'],
      ['Al Sufouh', 'Al Sufouh, home to Dubai Knowledge Park and Dubai Internet City, mixes campuses, offices, hotels and villas. Projects range from office and education-space refits to villa renovations.'],
      ['Al Barsha', 'Al Barsha, near Mall of the Emirates, combines villa neighbourhoods with apartment and office buildings. Villa refurbishments and commercial unit refits are both common.'],
    ],
  ],
  [
    {
      name: 'Residential communities',
      planning: {
        heading: 'Planning work in villa and master-planned communities',
        points: [
          'Most communities require approval from the master developer or community management for renovation or demolition work.',
          'Gate passes are often needed for crews and vehicles. Check where waste can be stored before it is collected.',
          'Structural changes, extensions and roof work usually need authority approval as well as the community’s consent.',
        ],
      },
    },
    [
      ['Dubai Hills Estate', 'Dubai Hills Estate is a master-planned community of villas, townhouses and apartment buildings around a golf course and park. Renovations here are subject to community approvals and contractor access rules.'],
      ['Arabian Ranches', 'Arabian Ranches is an established villa community off Al Qudra Road. Many homes are being updated, so kitchen, bathroom and flooring removal, and internal wall changes, are typical.'],
      ['Jumeirah Village Circle', 'Jumeirah Village Circle (JVC) mixes low- and mid-rise apartment buildings with townhouses and villas. Apartment refits and villa renovations both come up regularly.'],
      ['Motor City', 'Motor City, next to the Dubai Autodrome, has apartment buildings and townhouse clusters. Work is usually apartment and townhouse refurbishment.'],
      ['Dubai Sports City', 'Dubai Sports City is made up mainly of mid- and high-rise apartment buildings around sports facilities and a golf course. Apartment refits here depend on building approvals and lift access.'],
      ['The Springs', 'The Springs is a long-established townhouse and villa community in the Emirates Living area. Many homes are being renovated, often including floor tile removal and kitchen or bathroom strip-outs.'],
      ['DAMAC Hills', 'DAMAC Hills is a golf-course community of villas, townhouses and apartments. Renovation work is subject to the community’s approval and access process.'],
      ['Al Furjan', 'Al Furjan combines villas and townhouses with low-rise apartment buildings, between Discovery Gardens and Jebel Ali. Projects are typically villa upgrades and apartment refits.'],
      ['Dubai Silicon Oasis', 'Dubai Silicon Oasis is a technology park and free zone with offices, light-industrial units, apartments and villas. Office strip-outs and residential refurbishments are both common here.'],
    ],
  ],
  [
    {
      name: 'Industrial and logistics',
      planning: {
        heading: 'Planning work in industrial and logistics areas',
        points: [
          'Warehouses and workshops usually have better vehicle access, so larger volumes of waste can often be loaded directly.',
          'Free zones and industrial estates may have their own permit and site-access rules.',
          'Say what the unit was used for, as fixtures such as mezzanines and offices inside warehouses change the scope.',
        ],
      },
    },
    [
      ['Al Quoz', 'Al Quoz is an industrial and creative district of warehouses, workshops, showrooms and galleries. Warehouse strip-outs, office-within-warehouse removal and partition demolition are typical.'],
      ['Jebel Ali', 'Jebel Ali is home to the port, the Jebel Ali Free Zone (JAFZA) and the industrial areas around them. Warehouse and office strip-outs and building demolition on industrial plots are the main types of work.'],
      ['Dubai Investments Park', 'Dubai Investments Park (DIP) is a mixed-use development of industrial units, business parks and residential communities. Work ranges from unit strip-outs to residential refurbishments.'],
      ['Ras Al Khor', 'Ras Al Khor is an industrial area of warehouses, workshops and trade premises near the Ras Al Khor Wildlife Sanctuary. Strip-outs and demolition of older industrial units are common.'],
      ['Dubai South', 'Dubai South is a large development around Al Maktoum International Airport, with logistics, commercial and residential districts. Projects include warehouse and office strip-outs and residential refits.'],
    ],
  ],
];

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const areaGroupDetails: AreaGroup[] = raw.map(([g]) => g);
export const areaGroups = areaGroupDetails.map((g) => g.name);

export const areas: Area[] = raw.flatMap(([group, entries]) =>
  entries.map(([name, intro]) => ({ slug: slugify(name), name, group: group.name, intro })),
);

export function getArea(slug: string) {
  return areas.find((a) => a.slug === slug);
}

export function getAreaGroup(name: string) {
  return areaGroupDetails.find((g) => g.name === name);
}

/** A cross-section of areas used for "Popular areas" links on service pages. */
export const popularAreaSlugs = ['business-bay', 'dubai-marina', 'downtown-dubai', 'jumeirah', 'palm-jumeirah', 'al-barsha', 'deira', 'al-quoz'];

/** Other areas in the same group, used for "Nearby areas" links. */
export function nearbyAreas(area: Area, count = 3) {
  const same = areas.filter((a) => a.group === area.group && a.slug !== area.slug);
  const k = areas.findIndex((a) => a.slug === area.slug) % Math.max(same.length, 1);
  return same.slice(k).concat(same.slice(0, k)).slice(0, count);
}
