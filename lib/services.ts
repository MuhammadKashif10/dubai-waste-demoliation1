import { site } from './site';

export type ServiceGroup = 'removal' | 'demolition' | 'waste';

export type Service = {
  slug: string;
  name: string;
  /** Optional shorter H1 (before " in Dubai") when the full name is too long. */
  h1?: string;
  /** Short form for the <title> tag, kept under ~45 characters. */
  shortName: string;
  group: ServiceGroup;
  summary: string;
  body: string[];
  enquiry: string[];
  related: string[];
  image: string;
  imageAlt: string;
  /** Answer-first summary (about 40–60 words) shown at the top of the page: written to be quotable on its own. */
  answer: string;
  includes: string[];
  faqs: Faq[];
};

export type Faq = { q: string; a: string };

/** General questions shown on the home page. Kept to facts the site can stand behind. */
export const generalFaqs: Faq[] = [
  {
    q: 'What demolition and removal services do you offer in Dubai?',
    a: 'Floor and wall tile removal, marble and granite removal, ceiling and false ceiling removal, wall and partition demolition, interior strip-outs, roof demolition, partial and complete building demolition, and collection, transport and disposal of the construction waste these jobs leave behind.',
  },
  {
    q: 'Which areas of Dubai do you cover?',
    a: 'Projects across Dubai, from Deira and Bur Dubai to Business Bay, Dubai Marina, Palm Jumeirah, the residential communities, Al Quoz, Jebel Ali and Dubai South. If your area is not listed on the site, get in touch anyway.',
  },
  {
    q: 'How do I get a quote?',
    a: `Call or WhatsApp ${site.phone}, or use the enquiry form. Say where the property is, what needs to come out, what stays, and whether you need the waste cleared. Photos sent on WhatsApp help a lot.`,
  },
  {
    q: 'Can one enquiry cover both the demolition and the waste?',
    a: 'Yes. The removal or demolition work and the collection, transport and disposal of the resulting waste can be arranged together.',
  },
  {
    q: 'Do I need permission from my building or community before work starts?',
    a: 'Usually, yes. Most Dubai towers and gated communities require approval for demolition or removal work and set permitted working hours, lift bookings and access rules. Structural work also needs authority approval. Check these early, because they often decide the start date.',
  },
];

export const groups: { key: ServiceGroup; label: string }[] = [
  { key: 'removal', label: 'Removal' },
  { key: 'demolition', label: 'Demolition' },
  { key: 'waste', label: 'Construction waste' },
];

// Service names are as supplied by the owner. Descriptions are deliberately general:
// add confirmed operational detail only when the owner provides it.
export const services: Service[] = [
  {
    slug: 'floor-and-wall-tile-removal',
    name: 'Floor and wall tile removal',
    shortName: 'Floor and Wall Tile Removal',
    group: 'removal',
    summary: 'Taking up floor tiles and stripping wall tiling where finishes are being replaced.',
    body: [
      'Tile removal clears old floor and wall finishes so that a space can be retiled, refinished or reworked. It can cover a single room, such as a kitchen or bathroom, or a whole property.',
      'The scope is set by the project: some jobs remove every tile, others take out selected areas and leave the rest in place.',
      'This service is removal only: it does not include laying new tiles, regrouting or tile repair. If you are deciding whether old tiles need to come out at all, see [remove old tiles or tile over them?](/blog/remove-tiles-or-tile-over)',
    ],
    enquiry: [
      'Where the property is in Dubai',
      'Which rooms or areas are involved',
      'Whether floor tiles, wall tiles or both need removing',
      'Whether you also need the waste collected',
    ],
    related: ['marble-and-granite-removal', 'interior-demolition-and-strip-out', 'construction-waste-collection-transportation-disposal'],
    image: '/media/svc-tile.jpg',
    imageAlt: 'Wall with a section of white ceramic tiles removed, showing the rendered surface beneath',
    answer: "Floor and wall tile removal takes up old ceramic, porcelain or other tiling so a room in Dubai can be retiled or refinished. It can cover one bathroom or kitchen, selected walls only, or a whole apartment, villa or office, and the broken tile and adhesive can be collected and taken away as part of the same job.",
    includes: [
      "Floor tiles, wall tiles or both, in the rooms you choose",
      "Partial removal, where some tiling stays in place",
      "Skirting tiles and tiled splashbacks where they are part of the job",
      "Bagging and clearing the removed tiles if waste collection is included"
    ],
    faqs: [
      {
        "q": "How much does tile removal cost in Dubai?",
        "a": "It depends on the floor or wall area, the type of tile and how firmly it is bonded, access to the property, and whether the waste is collected. Send the rooms involved and a few photos by WhatsApp or through the form to get a price for your job."
      },
      {
        "q": "Can new tiles go over the old ones?",
        "a": "Sometimes, if the old tiles are firmly bonded, flat and dry and the new products allow it. Loose or hollow tiles, wet areas with doubtful waterproofing and height problems at doors usually mean removal. Our guide [remove old tiles or tile over them?](/blog/remove-tiles-or-tile-over) explains how to decide."
      },
      {
        "q": "Can you remove only the floor tiles and keep the wall tiles?",
        "a": "Yes. Removal can be limited to floors, walls or specific rooms. Say clearly which areas stay so the scope is agreed before work starts."
      },
      {
        "q": "Do I need permission from my building to remove tiles?",
        "a": "In most Dubai buildings and gated communities, building management or the community's facilities team must approve noisy works and sets the permitted working hours. Check their requirements early, because they usually affect the start date. See [renovating an apartment in Dubai](/blog/apartment-renovation-approval-dubai)."
      },
      {
        "q": "Will the debris be taken away?",
        "a": "It can be. Collection, transport and disposal of the removed tiles can be arranged with the removal, so one enquiry covers both."
      }
    ],
  },
  {
    slug: 'marble-and-granite-removal',
    name: 'Marble and granite removal',
    shortName: 'Marble and Granite Removal',
    group: 'removal',
    summary: 'Removing marble and granite from floors, walls, stairs and other surfaces, in selected areas or throughout.',
    body: [
      'Natural stone is heavy and usually firmly bonded, so its removal is planned as a job in its own right. Marble and granite can be taken out of floors, walls, stairs and other surfaces.',
      'It is common to remove stone in some areas and keep it in others. Being clear about what stays makes the work easier to plan.',
      'This service is about taking marble and granite out. Polishing or restoring stone is a different service, which we do not provide: see [before marble and granite come up](/blog/before-marble-and-granite-come-up) for when restoring may be the better option.',
    ],
    enquiry: [
      'Where the stone is and roughly how much of it there is',
      'Whether it is on floors, walls or other surfaces',
      'Anything that must stay in place',
      'Whether you also need the waste collected',
    ],
    related: ['floor-and-wall-tile-removal', 'interior-demolition-and-strip-out', 'construction-waste-collection-transportation-disposal'],
    image: '/media/svc-granite.jpg',
    imageAlt: 'Dark granite floor slabs lifted along a straight edge, exposing the screed below',
    answer: "Marble and granite removal takes natural stone out of floors, walls, stairs and other surfaces in Dubai properties. Stone is heavy and firmly bonded, so the job is planned around what is coming out, what stays, and how the removed stone will leave the building, including collection and disposal if you need it.",
    includes: [
      "Marble and granite floor slabs and tiles",
      "Stone wall cladding, stair treads and thresholds",
      "Removal in selected areas where other stone stays",
      "Collection and disposal of the removed stone if required"
    ],
    faqs: [
      {
        "q": "Is marble removal different from tile removal?",
        "a": "Usually, yes. Natural stone is thicker and heavier than most ceramic tiles and is often set in a heavier bed, so it takes more effort to lift and more care to move out of the building."
      },
      {
        "q": "Can marble be removed from stairs and walls?",
        "a": "Yes. Stair treads, risers and wall cladding come off differently from floor slabs and need more care per piece. See [removing marble from stairs and walls](/blog/marble-stair-and-wall-cladding-removal)."
      },
      {
        "q": "Can marble be removed from part of a floor only?",
        "a": "Yes. Stone often runs from one room into another, so mark where removal should stop. A clear boundary makes the job easier to plan and price."
      },
      {
        "q": "What happens to the removed marble or granite?",
        "a": "Removed stone becomes construction waste. Its collection, transport and disposal can be arranged as part of the same job."
      },
      {
        "q": "What should I send to get a quote?",
        "a": "The location in Dubai, which surfaces are involved, a rough area, anything that must stay, and a few photos. WhatsApp is the quickest way to send photos."
      }
    ],
  },
  {
    slug: 'ceiling-and-false-ceiling-removal',
    name: 'Ceiling and false ceiling removal',
    shortName: 'Ceiling and False Ceiling Removal',
    group: 'removal',
    summary: 'Taking down ceilings and false ceiling systems during a refit or before wider interior work.',
    body: [
      'Ceiling removal takes down suspended or false ceilings, and other ceiling finishes, to open up the space above or prepare for a new layout.',
      'It is often the first step of a wider refit and is frequently combined with partition demolition or a full strip-out.',
      'This service is removal only: it does not include installing or repairing ceilings. For what to plan, see [taking down a false ceiling during a refit](/blog/taking-down-a-false-ceiling).',
    ],
    enquiry: [
      'Where the property is in Dubai',
      'The type of ceiling and the areas involved',
      'Whether the whole ceiling or only part of it is coming down',
      'Whether you also need the waste collected',
    ],
    related: ['wall-and-partition-demolition', 'interior-demolition-and-strip-out', 'construction-waste-collection-transportation-disposal'],
    image: '/media/svc-ceiling.jpg',
    imageAlt: 'Looking up at an office ceiling with part of the suspended ceiling removed, exposing services above',
    answer: "Ceiling and false ceiling removal takes down suspended gypsum, tile-and-grid and other ceiling finishes in Dubai offices, shops, apartments and villas. It is usually the first stage of a refit, opens up the space above, and is often combined with partition demolition, a full strip-out and waste collection.",
    includes: [
      "Suspended and false ceilings, including gypsum board and grid systems",
      "Full or partial removal, area by area",
      "Ceiling removal as part of a wider strip-out",
      "Clearing the removed boards and grid if waste collection is included"
    ],
    faqs: [
      {
        "q": "Can you remove part of a false ceiling only?",
        "a": "Yes. Say which areas come down and where removal stops. This is common when only one zone of an office or shop is being refitted."
      },
      {
        "q": "What about the lights, ducts and other services above the ceiling?",
        "a": "Tell us what sits above the ceiling and whether any of it must stay or be made safe first. Electrical and mechanical isolation should be confirmed by the relevant contractor or building management before removal starts. Bulkheads often hide air-conditioning units and drains: see [removing gypsum bulkheads and cove ceilings](/blog/gypsum-bulkhead-cove-ceiling-removal)."
      },
      {
        "q": "What if the ceiling is water-damaged?",
        "a": "Keep people away from any sagging area, have the electrics checked and find the leak before the ceiling is replaced. See [removing a water-damaged false ceiling](/blog/water-damaged-false-ceiling-removal)."
      },
      {
        "q": "Is ceiling removal noisy or dusty?",
        "a": "All removal work creates some noise and dust. In occupied buildings, management usually sets the permitted hours, so check those when planning the date."
      },
      {
        "q": "Can ceiling removal be combined with other work?",
        "a": "Yes. It is often done together with wall and partition demolition, a strip-out and construction waste collection, so the whole job can be planned at once."
      }
    ],
  },
  {
    slug: 'roof-demolition',
    name: 'Roof demolition',
    shortName: 'Roof Demolition',
    group: 'demolition',
    summary: 'Demolishing roof structures, on their own or as part of a larger demolition.',
    body: [
      'Roof demolition removes all or part of a roof structure. It can be a job on its own, for example ahead of a rebuild or extension, or part of a larger demolition.',
      'Describing the roof, the building it sits on and what should remain helps shape the work from the start.',
    ],
    enquiry: [
      'Where the building is in Dubai',
      'The type of building and roof',
      'Whether all or part of the roof is coming down',
      'Whether you also need the waste collected',
    ],
    related: ['partial-and-complete-building-demolition', 'wall-and-partition-demolition', 'construction-waste-collection-transportation-disposal'],
    image: '/media/svc-roof.jpg',
    imageAlt: 'Flat concrete roof partly removed, with the Dubai skyline in the distance',
    answer: "Roof demolition removes all or part of a roof structure on a building in Dubai, either as a job on its own, such as ahead of a rebuild or an extension, or as part of a larger demolition. The scope depends on the roof type, the building beneath it and what must remain.",
    includes: [
      "Full or partial removal of a roof structure",
      "Roof demolition ahead of a rebuild or an extra storey",
      "Roof removal as part of a wider building demolition",
      "Collection and disposal of the resulting waste if required"
    ],
    faqs: [
      {
        "q": "Do I need approval to demolish a roof in Dubai?",
        "a": "Yes. Roof demolition is construction work, and construction works need a permit under Local Order No. 3 of 1999. The permit comes from the authority that regulates the plot, and in a community the master developer may also need to approve it. See [the demolition permit in Dubai](/blog/demolition-permit-dubai) and [removing part of a roof for an extension](/blog/roof-removal-for-extension-dubai)."
      },
      {
        "q": "Can part of a roof be removed while the rest stays?",
        "a": "Yes. Describe which part is being removed and where it meets the part that stays. Drawings help if you have them."
      },
      {
        "q": "What details are needed for a roof demolition enquiry?",
        "a": "The building's location, its type and number of storeys, the roof type, whether all or part of it is coming down, and whether you need the waste collected."
      }
    ],
  },
  {
    slug: 'wall-and-partition-demolition',
    name: 'Wall and partition demolition',
    shortName: 'Wall and Partition Demolition',
    group: 'demolition',
    summary: 'Taking down walls and internal partitions to open up or reconfigure a space.',
    body: [
      'Wall and partition demolition removes internal walls and partitions so that a space can be opened up or laid out differently.',
      'If you are unsure whether a wall is a partition or part of the structure, say so in your enquiry rather than guessing.',
    ],
    enquiry: [
      'Where the property is in Dubai',
      'Which walls or partitions are involved',
      'What the walls are made of, if you know',
      'Whether you also need the waste collected',
    ],
    related: ['interior-demolition-and-strip-out', 'ceiling-and-false-ceiling-removal', 'construction-waste-collection-transportation-disposal'],
    image: '/media/svc-partition.jpg',
    imageAlt: 'Open office floor where internal partitions have been taken down',
    answer: "Wall and partition demolition takes down internal walls and partitions so that an apartment, villa, office or shop in Dubai can be opened up or laid out differently. Gypsum, blockwork and glass partitions can be removed, and the waste can be cleared in the same job.",
    includes: [
      "Gypsum and drywall partitions",
      "Internal block walls that are not part of the structure",
      "Glazed and system office partitions",
      "Clearing the debris if waste collection is included"
    ],
    faqs: [
      {
        "q": "How do I know if a wall is load-bearing?",
        "a": "You cannot tell reliably by looking or knocking. If you are unsure, say so in your enquiry. A wall that is part of the structure should only come out after a structural engineer has assessed it and the required approvals are in place. See [is that wall load-bearing?](/blog/load-bearing-wall-dubai)"
      },
      {
        "q": "Do I need building management approval to remove a partition?",
        "a": "Usually, yes. Tenants need the landlord's permission first, building management sets its own procedure and working hours, and larger offices and shops may need a decoration works permit. See [partition wall removal permission](/blog/partition-wall-removal-permission-dubai)."
      },
      {
        "q": "Can a partition be removed in an office that is still in use?",
        "a": "It is often possible with planning, for example by working outside business hours where the building allows it. Mention that the space is occupied when you enquire."
      },
      {
        "q": "Is the waste taken away?",
        "a": "It can be. Collection, transport and disposal can be included with the demolition."
      }
    ],
  },
  {
    slug: 'interior-demolition-and-strip-out',
    name: 'Interior demolition and strip-out',
    shortName: 'Interior Demolition and Strip-Out',
    group: 'demolition',
    summary: 'Clearing an interior back to the level the next stage of work needs, from a few elements to the whole space.',
    body: [
      'A strip-out removes what is inside a space so that it can be refitted, reconfigured or handed back. The extent is set by the project: it can be limited to a few elements or take in the whole interior.',
      'It is often paired with ceiling removal, wall and partition demolition, and construction waste collection.',
      'For offices and shops at the end of a lease, the lease and the landlord’s handback requirements set the scope: see [office strip-out at lease end](/blog/office-strip-out-lease-end-dubai) and [shop strip-out in a Dubai mall](/blog/mall-shop-strip-out-dubai). Not sure whether you need a strip-out or demolition? See [strip-out or demolition](/blog/strip-out-or-demolition).',
    ],
    enquiry: [
      'Where the property is in Dubai, and what kind of property it is',
      'Which areas are involved',
      'What needs to come out, and what should stay',
      'Whether you also need the waste cleared',
      'Any date you are working to',
    ],
    related: ['ceiling-and-false-ceiling-removal', 'wall-and-partition-demolition', 'construction-waste-collection-transportation-disposal'],
    image: '/media/svc-stripout.jpg',
    imageAlt: 'Interior stripped back to bare concrete walls, floor and ceiling',
    answer: "An interior strip-out in Dubai clears an apartment, villa, office, shop or restaurant back to the level the next stage needs, whether that is a new fit-out or handing the unit back at the end of a lease. It can include ceilings, partitions, flooring, joinery and fixtures, plus clearing the waste.",
    includes: [
      "Ceilings, partitions and internal finishes",
      "Flooring, wall tiling and stone",
      "Joinery, fixed furniture and fixtures",
      "Strip-outs for a new fit-out or for handing a unit back to the landlord",
      "Collection and disposal of the strip-out waste if required"
    ],
    faqs: [
      {
        "q": "What is the difference between a strip-out and demolition?",
        "a": "A strip-out removes what is fitted inside a space, such as finishes, ceilings, partitions and fixtures, and the building itself stays. Demolition takes down structure. Many projects combine the two."
      },
      {
        "q": "Can you strip an office back to shell and core at the end of a lease?",
        "a": "Strip-outs for handing a unit back are a common request. Share the landlord's reinstatement requirements, if you have them, so the scope matches what must be returned."
      },
      {
        "q": "Can some items be kept during a strip-out?",
        "a": "Yes. List anything that must stay, such as a ceiling area, flooring or fixtures, so the scope is clear from the start."
      },
      {
        "q": "What information helps with a strip-out quote?",
        "a": "The location and type of property, the approximate floor area, what comes out and what stays, building access and lift arrangements, and any date you are working to. Photos or a floor plan help."
      }
    ],
  },
  {
    slug: 'partial-and-complete-building-demolition',
    name: 'Partial and complete building demolition',
    shortName: 'Building Demolition',
    group: 'demolition',
    summary: 'Demolishing part of a building, such as an extension, annex or wing, or the whole structure.',
    body: [
      'Building demolition covers taking down part of a structure, such as a wing or an extension, or the whole building.',
      'For partial demolition, the most useful detail is a clear description of what stays and what goes.',
      'Demolition is construction work and needs a permit from the authority that regulates the plot, with utility NOCs and a method statement. See [the demolition permit in Dubai](/blog/demolition-permit-dubai) and [how villa demolition works, step by step](/blog/villa-demolition-process-dubai).',
    ],
    enquiry: [
      'Where the building is in Dubai',
      'The type and size of the building',
      'Whether part or all of it is coming down',
      'Whether you also need the waste collected',
    ],
    related: ['roof-demolition', 'wall-and-partition-demolition', 'construction-waste-collection-transportation-disposal'],
    image: '/media/svc-building.jpg',
    imageAlt: 'Concrete building frame standing on a cleared plot with the Dubai skyline behind',
    answer: "Building demolition in Dubai covers taking down part of a structure, such as an extension, an annex or a wing, or the whole building. For partial demolition, the most important detail is a clear description of what stays, where the boundary sits and whether the remaining part will be in use.",
    includes: [
      "Partial demolition of extensions, annexes and wings",
      "Complete demolition of a building",
      "Demolition together with roof removal",
      "Collection and disposal of the demolition waste if required"
    ],
    faqs: [
      {
        "q": "What approvals are needed to demolish a building in Dubai?",
        "a": "Demolition needs a permit from the authority that regulates the plot, such as Dubai Municipality or the Dubai Development Authority (DDA), and utilities must be disconnected first. In DDA areas the contractor applies; elsewhere, confirm with the authority who submits. See [the demolition permit in Dubai](/blog/demolition-permit-dubai)."
      },
      {
        "q": "Can part of a building be demolished while the rest is occupied?",
        "a": "Sometimes. It depends on the structure and the site. Say whether the remaining part will be in use while the work is under way, as this affects the plan."
      },
      {
        "q": "What happens if asbestos is suspected?",
        "a": "Work in that area stops. Suspect material must not be disturbed until a specialist has surveyed it, and a specialist removes it. Dubai Municipality treats asbestos-containing construction materials as hazardous waste with its own transport permit."
      },
      {
        "q": "What should a demolition enquiry include?",
        "a": "The location, the type and size of the building, whether part or all of it is coming down, what stays, whether you have drawings, and whether you need the waste collected."
      }
    ],
  },
  {
    slug: 'construction-waste-collection-transportation-disposal',
    name: 'Post-demolition construction waste collection, transportation and disposal',
    h1: 'Construction waste collection and disposal',
    shortName: 'Construction Waste Collection and Disposal',
    group: 'waste',
    summary: 'Collecting the construction waste left after demolition, taking it off site and disposing of it.',
    body: [
      'Demolition and removal work produces construction waste. This service collects that waste, transports it away from the site and disposes of it.',
      'It can be arranged together with any of the removal or demolition services, so one enquiry covers both the work and what it leaves behind.',
      'In Dubai, construction and demolition waste must be carried in covered vehicles registered to the carrier, and taken only to facilities designated by Dubai Municipality, with a weight receipt for each trip. Whoever carries your waste, ask for those receipts. For what to plan before work starts, see [planning for construction waste](/blog/planning-for-construction-waste).',
    ],
    enquiry: [
      'Where the site is in Dubai',
      'What kind of waste there is and roughly how much',
      'Whether the demolition is also part of the job',
      'Any date the site needs to be clear by',
    ],
    related: ['interior-demolition-and-strip-out', 'partial-and-complete-building-demolition', 'roof-demolition'],
    image: '/media/svc-waste.jpg',
    imageAlt: 'Sorted piles of broken concrete on a cleared, level site',
    answer: "This service collects the construction waste left after demolition or removal work in Dubai, transports it off site and disposes of it. It can be arranged on its own or together with any removal or demolition service, so one enquiry covers both the work and what it leaves behind.",
    includes: [
      "Collection of demolition and removal waste from the site",
      "Transport away from the site",
      "Disposal of the waste",
      "Arranged on its own or with the demolition work"
    ],
    faqs: [
      {
        "q": "Can waste collection be booked without the demolition?",
        "a": "Yes. If someone else carried out the demolition, the waste it left behind can still be collected, transported and disposed of."
      },
      {
        "q": "What information is needed to arrange waste collection?",
        "a": "Where the site is, what kind of waste there is, a rough idea of the volume, access for loading, and the date the site needs to be clear by. Photos are the quickest way to show the volume."
      },
      {
        "q": "Are there building rules about removing waste?",
        "a": "Often. Towers usually require a booked service lift and loading bay, and communities may have rules on vehicle access and where waste can be stored. Mention anything you know when you enquire."
      }
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function servicesInGroup(group: ServiceGroup) {
  return services.filter((s) => s.group === group);
}
