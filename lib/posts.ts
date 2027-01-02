/**
 * Article body blocks. Text in p, ul and ol items may contain inline links written as
 * [link text](/internal-path) or [link text](https://external-url).
 */
export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'sources'; items: { label: string; url: string; checked: string }[] };

/** Removes inline-link markup, leaving the link text. */
export function plainText(text: string) {
  return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');
}

export type Post = {
  slug: string;
  title: string;
  category: 'Planning' | 'Removal' | 'Demolition' | 'Construction waste';
  excerpt: string;
  /** Answer-first summary shown at the top of the article ("In short"). */
  answer: string;
  image: string;
  imageAlt: string;
  /** ISO date (YYYY-MM-DD) the post was first added (from git history). Posts without a date show no date and send none to search engines. */
  publishedAt: string | null;
  updatedAt?: string | null;
  relatedServices: string[];
  body: Block[];
};

export const categories = ['Planning', 'Removal', 'Demolition', 'Construction waste'] as const;

// Drafts written as general, practical guidance. The owner should review, edit or
// replace each article and set its publish date before launch.
export const posts: Post[] = [
  {
    "slug": "clinic-medical-unit-strip-out-dubai",
    "title": "Stripping out a clinic or medical unit in Dubai",
    "category": "Planning",
    "excerpt": "What to plan before a clinic or medical unit in Dubai is stripped out: clearing medical waste and equipment first, medical gases, lead-lined rooms and handback.",
    "answer": "Before a clinic or medical unit in Dubai is stripped out, the operator must clear everything medical: clinical waste, medicines, equipment and records are not construction waste and are not part of the strip-out. Specialist items, such as medical gas pipework and lead-lined X-ray rooms, need to be decommissioned and removed by suitable specialists. Only then does the normal strip-out begin, following the lease’s handback requirements and any permit that applies.",
    "image": "/media/svc-stripout.jpg",
    "imageAlt": "Empty concrete floor with columns and beams carrying the slab above, and a large window at the far end",
    "publishedAt": "2027-01-02",
    "relatedServices": [
      "interior-demolition-and-strip-out",
      "wall-and-partition-demolition",
      "ceiling-and-false-ceiling-removal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for clinic owners, practice managers and landlords clearing a clinic, dental practice, laboratory or other medical unit, at the end of a lease or before a refit. It covers what must happen before the strip-out and what is different about medical fit-outs. For the strip-out itself, see our [interior demolition and strip-out service](/services/interior-demolition-and-strip-out)."
      },
      {
        "type": "h2",
        "text": "What must the operator clear first?"
      },
      {
        "type": "ul",
        "items": [
          "Clinical and medical waste, through the operator’s licensed medical waste arrangements",
          "Medicines and controlled items",
          "Medical equipment, including anything that needs specialist disconnection",
          "Patient records and other confidential material"
        ]
      },
      {
        "type": "p",
        "text": "None of this is construction waste, and none of it should be left for the strip-out contractor. Confirm in writing that the unit has been cleared before work starts."
      },
      {
        "type": "h2",
        "text": "Specialist items"
      },
      {
        "type": "p",
        "text": "Medical fit-outs often contain items that need specialists before any general strip-out:"
      },
      {
        "type": "ul",
        "items": [
          "Medical gas pipework and outlets, which must be decommissioned and made safe",
          "X-ray and imaging rooms, where walls and doors may be lined with lead that must be removed by suitable specialists and kept apart from ordinary waste",
          "Specialist water, drainage and ventilation systems"
        ]
      },
      {
        "type": "p",
        "text": "Keep specialist and hazardous material separate from construction waste: Dubai Municipality’s [guidelines](https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf) treat hazardous construction waste separately. Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "The lease and the handback"
      },
      {
        "type": "p",
        "text": "Medical units are often heavily fitted out, with partitions, sinks, special floors and ceilings. The lease says what must be removed, and [Law No. (26) of 2007](https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html) asks the tenant to return the property in the condition received, apart from ordinary wear and tear (Article 21), and not to remove improvements unless agreed with the landlord (Article 23). See [office strip-out at lease end](/blog/office-strip-out-lease-end-dubai)."
      },
      {
        "type": "h2",
        "text": "Permits and the building"
      },
      {
        "type": "p",
        "text": "For commercial and professional units larger than 100 square metres, Dubai Municipality requires a decoration works permit ([Administrative Resolution No. (85) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html)), and Dubai Development Authority areas use DDA’s [fit-out permit](https://dda.gov.ae/en/planning-development/construction/permits-nocs). Building management sets working hours and access, and in a medical building other clinics may still be operating: see [preparing an occupied building for demolition works](/blog/preparing-occupied-building-for-demolition-works). [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) deals with the safety of workers and others during construction works (Article 16)."
      },
      {
        "type": "h2",
        "text": "Clinic strip-out checklist"
      },
      {
        "type": "ul",
        "items": [
          "Clinical waste, medicines, equipment and records cleared by the operator, confirmed in writing",
          "Medical gases decommissioned by specialists",
          "Lead-lined rooms and other specialist items removed by suitable specialists",
          "Handback scope agreed with the landlord",
          "Permit and building management approval checked",
          "Construction waste kept apart from anything hazardous"
        ]
      },
      {
        "type": "p",
        "text": "For partitions, see [wall and partition demolition](/services/wall-and-partition-demolition). Call or WhatsApp us with the location, the unit size and confirmation that the medical items have been cleared."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (26) of 2007 Regulating the Relationship between Landlords and Tenants in Dubai, Articles 21 and 23 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
            "checked": "December 2026"
          },
          {
            "label": "Administrative Resolution No. (85) of 2019 Concerning the Licensing of Decoration Works (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Construction permits and NOCs (Fit-Out Permit)",
            "url": "https://dda.gov.ae/en/planning-development/construction/permits-nocs",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "fire-damaged-building-demolition-dubai",
    "title": "Demolishing a fire-damaged building in Dubai",
    "category": "Demolition",
    "excerpt": "What happens when a fire-damaged building in Dubai may need demolishing: the engineer’s verdict, safety, permits, insurers, neighbours and hazardous residues.",
    "answer": "Whether a fire-damaged building in Dubai is repaired or demolished is decided by a structural engineer, not by how it looks: intense heat can weaken concrete and steel in ways that are not visible. If demolition is needed, nobody should enter until the building is declared safe, the demolition still needs a permit, and the method may have to keep workers out of the damaged structure. Involve insurers before anything is removed, and plan protection for neighbours, roads and pavements.",
    "image": "/media/svc-waste.jpg",
    "imageAlt": "Sorted piles of broken concrete, blocks and aggregate on a cleared, level site",
    "publishedAt": "2027-01-02",
    "relatedServices": [
      "partial-and-complete-building-demolition",
      "roof-demolition",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for owners, landlords and developers whose villa or building has been badly damaged by fire. It covers how the repair-or-demolish decision is made and what is different about demolishing a fire-damaged structure. For an interior that can be saved, see [stripping out after a fire](/blog/strip-out-after-fire-damage). For the work itself, see our [partial and complete building demolition service](/services/partial-and-complete-building-demolition)."
      },
      {
        "type": "h2",
        "text": "Repair or demolish: who decides?"
      },
      {
        "type": "p",
        "text": "A structural engineer, after the building has been made safe to inspect. Heat can crack and weaken concrete, damage reinforcement and distort steel, sometimes without obvious signs. The engineer says whether the structure can be repaired, whether part of it must come down, or whether the whole building should be demolished. See also [demolish or renovate your villa?](/blog/demolish-or-renovate-villa-dubai)"
      },
      {
        "type": "h2",
        "text": "Safety comes first"
      },
      {
        "type": "p",
        "text": "Nobody should go into a badly fire-damaged building until the fire service or the engineer says it is safe. If the structure is unstable, the demolition method may need to keep people out of it, working from outside and from the top down in a planned sequence. Keep the site fenced and the public away. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) deals with the safety of workers, passers-by and neighbouring property, and makes the contractor and the supervising engineer jointly liable (Articles 16 and 19)."
      },
      {
        "type": "h2",
        "text": "Permits and insurers"
      },
      {
        "type": "p",
        "text": "Demolition still needs a permit from the authority that regulates the plot ([Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html), Articles 3 and 4). For mechanical demolition in Dubai Development Authority areas, the [demolition permit](https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit) asks for a method statement, a study of the impact on neighbouring buildings and utility NOCs (checked December 2026). See the [demolition permit in Dubai](/blog/demolition-permit-dubai)."
      },
      {
        "type": "p",
        "text": "Insurers usually want to inspect and record the damage before anything is removed. Agree with them, and with the owners’ association or building management in a shared building, before demolition starts."
      },
      {
        "type": "h2",
        "text": "Neighbours, roads and services"
      },
      {
        "type": "p",
        "text": "Fire-damaged buildings can shed debris, so protection for neighbouring buildings, pavements and roads matters even more than usual. Every service must be disconnected and made safe: see [disconnecting utilities before demolition](/blog/disconnect-utilities-before-demolition-dubai). The [method statement](/blog/demolition-method-statement-dubai) should explain the sequence and the protection."
      },
      {
        "type": "h2",
        "text": "Burnt materials and waste"
      },
      {
        "type": "p",
        "text": "Fire leaves ash, burnt finishes and wet, mixed debris. Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "p",
        "text": "Other waste goes to facilities designated by Dubai Municipality, with a weight receipt for each trip ([guidelines](https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf)), and the contractor must clear the debris when the works finish (Local Order No. 3 of 1999, Article 24)."
      },
      {
        "type": "h2",
        "text": "Fire-damaged building checklist"
      },
      {
        "type": "ul",
        "items": [
          "Building declared safe to inspect; site fenced",
          "Structural engineer’s verdict: repair, partial or full demolition",
          "Insurers and building management involved before removal",
          "Permit, NOCs and a method statement suited to an unstable structure",
          "Services disconnected; neighbours, roads and pavements protected",
          "Hazardous material identified; waste receipts kept"
        ]
      },
      {
        "type": "p",
        "text": "For multi-storey buildings, see [how a multi-storey building is demolished](/blog/building-demolition-process-dubai). Call or WhatsApp us with the location and the engineer’s findings once the building has been assessed."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3, 4, 16, 19 and 24 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Demolition Permit",
            "url": "https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "epoxy-resin-floor-coating-removal",
    "title": "Removing epoxy and resin floor coatings: what to plan",
    "category": "Removal",
    "excerpt": "What to plan before an epoxy or resin floor coating comes off: why it bonds so hard, grinding and dust, the slab underneath, contamination and the next finish.",
    "answer": "Epoxy and resin floor coatings are thin but bond very strongly to the concrete, so they are usually removed by grinding or scarifying the surface rather than being lifted. Plan dust control, because grinding produces fine dust, agree with the next flooring contractor what the slab needs to be like afterwards, and check whether the floor is contaminated with oil or chemicals, as is common in garages, workshops and warehouses. In a shared building, agree noisy-work hours with building management.",
    "image": "/media/services-header.jpg",
    "imageAlt": "Open-plan floor stripped back to bare concrete, with columns and overhead cable trays",
    "publishedAt": "2027-01-02",
    "relatedServices": [
      "interior-demolition-and-strip-out",
      "floor-and-wall-tile-removal",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for owners and managers of warehouses, workshops, garages, showrooms and commercial kitchens with epoxy, polyurethane or other resin floors. It covers why these coatings are hard to remove, how removal usually works, and what to plan. For the work itself, see our [interior demolition and strip-out service](/services/interior-demolition-and-strip-out), which includes flooring."
      },
      {
        "type": "h2",
        "text": "Why are resin floors hard to remove?"
      },
      {
        "type": "p",
        "text": "A resin coating soaks into the surface of the concrete as it cures and bonds to it very strongly. It cannot be peeled or scraped off like vinyl or carpet adhesive. The usual approach is to grind or scarify the top of the slab until the coating has gone."
      },
      {
        "type": "h2",
        "text": "What does removal involve?"
      },
      {
        "type": "ol",
        "items": [
          "Clear the floor and protect walls, doors and anything that stays",
          "Check the slab for cracks, joints and fixings in the way",
          "Grind or scarify the coating off, working with dust extraction",
          "Clean the slab and check it against what the next finish needs"
        ]
      },
      {
        "type": "h2",
        "text": "Dust and noise"
      },
      {
        "type": "p",
        "text": "Grinding is loud and produces fine dust that spreads well beyond the floor being worked on. Use extraction, seal the area, and protect stock, equipment and neighbouring units. In a shared building, building management usually limits noisy work to set hours, and occupiers follow the building’s rules ([Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), Article 6). [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) deals with the safety of workers and others during construction works (Article 16)."
      },
      {
        "type": "h2",
        "text": "Contamination and older coatings"
      },
      {
        "type": "p",
        "text": "Floors in garages, workshops and warehouses may hold oil, fuel or chemical residues, especially at joints and drains. Identify them before grinding, because contaminated material has to be handled separately from ordinary waste. See [warehouse and industrial unit strip-out](/blog/warehouse-industrial-unit-strip-out-dubai)."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "What is left underneath?"
      },
      {
        "type": "p",
        "text": "A roughened concrete surface, sometimes with damage from the old coating or from years of use. Agree with the next flooring contractor what the slab must be: clean and sound for a new coating, or flat and smooth for tiles or vinyl. Repairs and levelling may be needed. For glued floors, see [removing office carpet and vinyl](/blog/office-carpet-vinyl-flooring-removal)."
      },
      {
        "type": "h2",
        "text": "Approvals and waste"
      },
      {
        "type": "p",
        "text": "For commercial units larger than 100 square metres, Dubai Municipality requires a decoration works permit ([Administrative Resolution No. (85) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html)). Resin dust and chips are construction waste: keep contaminated material apart and use a carrier that takes it to designated facilities with a weight receipt for each trip ([guidelines](https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf)). See our [construction waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "h2",
        "text": "Resin floor checklist"
      },
      {
        "type": "ul",
        "items": [
          "Floor cleared; walls and equipment protected",
          "Contamination checked before grinding",
          "Dust extraction and sealing planned",
          "Noisy-work hours agreed with building management",
          "Required slab condition agreed with the next contractor",
          "Permit checked; contaminated waste kept separate"
        ]
      },
      {
        "type": "p",
        "text": "Call or WhatsApp us with the location, the floor area, the type of coating and photos."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Article 6 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Article 16 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Administrative Resolution No. (85) of 2019 Concerning the Licensing of Decoration Works (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "school-nursery-strip-out-holidays",
    "title": "Strip-outs in schools and nurseries during the holidays",
    "category": "Planning",
    "excerpt": "How to plan a strip-out in a school or nursery in Dubai during the holidays: fitting the break, keeping people apart from the work, routes, safety and handover.",
    "answer": "A strip-out in a school or nursery is usually squeezed into the holidays, so the programme has to fit the break with time left for the fit-out and a safe handover before pupils return. Even in the holidays, staff, cleaners or summer activities may be on site, so the work area must be fully separated, with its own entrance and routes where possible. Summer holidays also overlap the UAE midday break for outdoor work, which affects loading and any outdoor tasks.",
    "image": "/media/services-header.jpg",
    "imageAlt": "Open-plan floor stripped back to bare concrete, with columns and overhead cable trays",
    "publishedAt": "2027-01-01",
    "relatedServices": [
      "interior-demolition-and-strip-out",
      "ceiling-and-false-ceiling-removal",
      "floor-and-wall-tile-removal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for school and nursery owners, operators and facility managers planning a strip-out ahead of refurbishment. It covers timing, separating the work from anyone on site, safety and handover. For the work itself, see our [interior demolition and strip-out service](/services/interior-demolition-and-strip-out)."
      },
      {
        "type": "h2",
        "text": "Fitting the work into the break"
      },
      {
        "type": "p",
        "text": "Work back from the first day of term. The programme has to leave time for the strip-out, the fit-out, cleaning and checks, and a margin for surprises found once finishes come off. Decide early what is stripped, because approvals and contractor booking can take much of the break if they start late."
      },
      {
        "type": "p",
        "text": "In summer, the UAE midday break stops outdoor work in direct sunlight in the middle of the day, which affects loading and any outdoor tasks: see [planning demolition work around the UAE midday break](/blog/midday-break-demolition-planning-dubai)."
      },
      {
        "type": "h2",
        "text": "Keeping people away from the work"
      },
      {
        "type": "p",
        "text": "Schools are rarely empty in the holidays: staff, cleaners, maintenance teams or summer activities may be in the building. Separate the work area completely, ideally with its own entrance, and keep workers and debris on their own routes. Follow the school’s own rules for contractors on site. For the general principles, see [preparing an occupied building for demolition works](/blog/preparing-occupied-building-for-demolition-works)."
      },
      {
        "type": "h2",
        "text": "What usually comes out?"
      },
      {
        "type": "ul",
        "items": [
          "Classroom finishes: flooring, wall panels and boards",
          "Ceilings and lighting, where the design replaces them",
          "Partitions, to change room layouts",
          "Toilets and washrooms, in a washroom refurbishment: see [bathroom strip-out before renovation](/blog/bathroom-strip-out-before-renovation)",
          "Fixed furniture and storage"
        ]
      },
      {
        "type": "h2",
        "text": "Safety and older buildings"
      },
      {
        "type": "p",
        "text": "Fire alarms and detection must keep protecting any part of the building in use. Agree with the school and its fire-safety contractor how the work area is handled. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) deals with the safety of workers, passers-by and neighbouring property during construction works (Article 16)."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Permits, waste and handover"
      },
      {
        "type": "p",
        "text": "Ask the authority or your contractor whether a permit applies: Dubai Municipality requires a decoration works permit for decoration works in commercial, professional and similar units larger than 100 square metres ([Administrative Resolution No. (85) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html)). Plan waste collections outside any hours when people are arriving or leaving, and keep the weight receipts Dubai Municipality’s [guidelines](https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf) require. At the end, hand the space over clean and safe: see [handing over to the fit-out contractor](/blog/strip-out-handover-to-fit-out)."
      },
      {
        "type": "h2",
        "text": "School strip-out checklist"
      },
      {
        "type": "ul",
        "items": [
          "Programme worked back from the first day of term",
          "Scope and approvals settled early",
          "Work area fully separated; own entrance and routes",
          "School’s contractor rules followed",
          "Fire systems kept working for areas in use",
          "Summer midday break allowed for; waste collections timed; handover planned"
        ]
      },
      {
        "type": "p",
        "text": "Call or WhatsApp us with the location, the areas involved and the dates of the break."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Article 16 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Administrative Resolution No. (85) of 2019 Concerning the Licensing of Decoration Works (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "large-format-porcelain-tile-removal",
    "title": "Removing large-format porcelain tiles: what to plan",
    "category": "Removal",
    "excerpt": "What to plan before large-format porcelain tiles or slabs come up: full adhesive beds, weight, sharp edges, wall tiles, the surface left behind and waste.",
    "answer": "Large-format porcelain tiles and slabs are usually laid on a full bed of adhesive, so they rarely lift in one piece: they crack into large, heavy, sharp pieces, and the adhesive stays behind. On walls, a loosened piece can fall suddenly. Plan protection for the workers and the floors around, controlled removal on walls, how the adhesive and surface will be prepared for the next finish, and how the heavy waste will leave the building.",
    "image": "/media/svc-granite.jpg",
    "imageAlt": "Dark polished stone floor tiles ending at an exposed strip of bare screed",
    "publishedAt": "2027-01-01",
    "relatedServices": [
      "floor-and-wall-tile-removal",
      "marble-and-granite-removal",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for homeowners, landlords and fit-out managers removing big porcelain tiles or thin porcelain slabs from floors or walls. It covers what makes them different from smaller tiles and what to plan. For the work itself, see our [floor and wall tile removal service](/services/floor-and-wall-tile-removal)."
      },
      {
        "type": "h2",
        "text": "What makes large-format tiles different?"
      },
      {
        "type": "ul",
        "items": [
          "A full adhesive bed: large tiles are laid with adhesive under the whole tile, so they bond strongly",
          "Weight: a single large tile is heavy, and pieces are awkward to handle",
          "Hardness: porcelain is dense, so it cracks into large, sharp fragments rather than lifting cleanly",
          "Levelling systems: clips and wedges used to keep tiles flat may be left in the joints"
        ]
      },
      {
        "type": "h2",
        "text": "Tiles on walls"
      },
      {
        "type": "p",
        "text": "Large tiles on walls, such as in bathrooms, lobbies and feature walls, are the highest-risk part. A tile loosened at one edge can drop suddenly. Removal works from the top down, with pieces supported and lowered, and the area below kept clear. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) deals with the safety of workers and others during construction works (Article 16)."
      },
      {
        "type": "h2",
        "text": "Protecting people and finishes"
      },
      {
        "type": "p",
        "text": "Workers need gloves, eye protection and suitable footwear against sharp edges. Protect any floor or wall that stays, especially where the tiles meet stone, timber or a threshold: see [removing skirting and thresholds](/blog/skirting-and-threshold-removal)."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "What is left underneath?"
      },
      {
        "type": "p",
        "text": "Usually a thick, hard adhesive bed over the screed or wall. Whether it must come off depends on the next finish. Agree with the next installer what the surface needs to be, because grinding off a full adhesive bed takes time and produces dust. See [remove old tiles or tile over them?](/blog/remove-tiles-or-tile-over) for the removal depths."
      },
      {
        "type": "h2",
        "text": "Approvals and waste"
      },
      {
        "type": "p",
        "text": "In an apartment, building management sets working hours for noisy work, and occupiers follow the building’s rules ([Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), Article 6). For commercial units larger than 100 square metres, Dubai Municipality requires a decoration works permit ([Administrative Resolution No. (85) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html)). Broken porcelain is heavy, sharp waste: bag it securely and plan lift use and collections. See our [construction waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "h2",
        "text": "Large-format tile checklist"
      },
      {
        "type": "ul",
        "items": [
          "Floors and walls involved, and tile sizes, listed",
          "Wall tiles removed from the top down with the area below clear",
          "Workers protected against sharp edges",
          "Surface preparation agreed with the next installer",
          "Finishes that stay protected",
          "Building rules checked; heavy waste bagged and collected"
        ]
      },
      {
        "type": "p",
        "text": "For small tiles, see [removing mosaic tiles](/blog/mosaic-tile-removal). Call or WhatsApp us with the location, the area, the tile size and photos."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Article 16 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Article 6 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Administrative Resolution No. (85) of 2019 Concerning the Licensing of Decoration Works (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "combining-two-apartments-dubai",
    "title": "Combining two apartments in Dubai: the wall between them",
    "category": "Planning",
    "excerpt": "What to check before removing the wall between two apartments in Dubai: whether it is structural or a separating wall, approvals, fire and sound, and records.",
    "answer": "Combining two apartments in Dubai means opening or removing the wall between them, and that wall is rarely an ordinary partition: it may be structural, and it usually separates the units for fire and sound. Under Law No. 6 of 2019, substantial changes to the structure need approval from the Master Developer, the Dubai Land Department and the competent authority, and building management will have its own requirements. Get an engineer’s assessment and those approvals before any design or quote.",
    "image": "/media/svc-partition.jpg",
    "imageAlt": "Open office floor where internal partitions have been taken down",
    "publishedAt": "2027-01-01",
    "relatedServices": [
      "wall-and-partition-demolition",
      "interior-demolition-and-strip-out",
      "partial-and-complete-building-demolition"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for owners of two neighbouring apartments, side by side or one above the other, who want to join them into one home. It covers the wall between the units, the approvals and what else to check. For changes inside a single apartment, see [renovating an apartment in Dubai: the approvals you need](/blog/apartment-renovation-approval-dubai)."
      },
      {
        "type": "h2",
        "text": "What kind of wall is between the units?"
      },
      {
        "type": "p",
        "text": "Often more than a partition. The wall between two apartments may be part of the building’s structure, and it is usually built to separate the units for fire and sound. Under [Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), structural walls are common parts of the building (Article 7), and each unit’s boundaries are set out in the building’s records (Article 9). Have a structural engineer confirm what the wall is before anything else: see [is that wall load-bearing?](/blog/load-bearing-wall-dubai)"
      },
      {
        "type": "h2",
        "text": "Which approvals are needed?"
      },
      {
        "type": "p",
        "text": "Under Article 39 of Law No. 6 of 2019, substantial alterations to the structure or external appearance need approval from the Master Developer, the Dubai Land Department (DLD) and the competent authority. Building management will have its own procedure, and modifications are construction works that need a permit ([Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html), Articles 3 and 4)."
      },
      {
        "type": "p",
        "text": "Ask the DLD and the developer too whether the two units need to be formally combined in the ownership records, and what that means for service accounts and fees. Tenants need the landlord’s permission first ([Law No. (26) of 2007](https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html), Article 19)."
      },
      {
        "type": "h2",
        "text": "Fire and sound separation"
      },
      {
        "type": "p",
        "text": "A wall between apartments helps stop fire and noise passing from one home to the next. Opening it changes the building’s fire compartments, so building management and its fire-safety consultant need to agree how fire separation to corridors and other units is kept. Units one above the other raise the same question for the floor slab between them."
      },
      {
        "type": "h2",
        "text": "What else has to change?"
      },
      {
        "type": "ul",
        "items": [
          "Services: two sets of electricity, water and air-conditioning, and possibly two kitchens, to combine or remove",
          "Doors: one front door may be closed up, which changes the corridor side too",
          "Floors: the two units may have different finishes or levels",
          "Stairs, for units one above the other: a new opening in the slab needs an engineered design"
        ]
      },
      {
        "type": "p",
        "text": "For a new doorway rather than removing the whole wall, see [making an opening in a wall](/blog/make-opening-in-wall-dubai). For the finishes, see [making good after partition removal](/blog/making-good-after-partition-removal)."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Combining apartments checklist"
      },
      {
        "type": "ul",
        "items": [
          "Engineer’s assessment of the separating wall or slab",
          "Approvals from the Master Developer, DLD and the competent authority where the structure changes",
          "Building management procedure, and fire separation agreed with its fire-safety consultant",
          "Ownership records and service accounts checked with DLD and the developer",
          "Permit in place; services, doors and floors planned"
        ]
      },
      {
        "type": "p",
        "text": "When the approvals are in place, call or WhatsApp us with the building, both unit numbers, the engineer’s design and photos. For the work itself, see our [wall and partition demolition service](/services/wall-and-partition-demolition)."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Articles 7, 9 and 39 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3 and 4 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (26) of 2007 Regulating the Relationship between Landlords and Tenants in Dubai, Article 19 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "hotel-room-strip-out-dubai",
    "title": "Stripping out hotel rooms while the hotel stays open",
    "category": "Planning",
    "excerpt": "How to plan a hotel room strip-out in Dubai while the hotel keeps operating: phasing, guest areas, noise windows, back-of-house routes, fire systems and waste.",
    "answer": "Stripping out hotel rooms while the hotel stays open is mainly about keeping guests unaware of the work. Rooms are usually taken out of service floor by floor or in blocks, work runs within noise windows agreed with the operator, and workers and debris use service lifts and back-of-house routes only. Fire detection and alarms on occupied floors must keep working, so agree how they are handled with the hotel’s fire-safety contractor, and check whether a permit applies before work starts.",
    "image": "/media/blog-stripout.jpg",
    "imageAlt": "View through a doorway from a stripped concrete interior to open sky",
    "publishedAt": "2026-12-31",
    "relatedServices": [
      "interior-demolition-and-strip-out",
      "floor-and-wall-tile-removal",
      "ceiling-and-false-ceiling-removal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for hotel owners, operators, asset managers and project managers planning to strip out guest rooms ahead of a refurbishment, with the rest of the hotel trading. It covers phasing, protecting guests, routes, fire safety and waste. For the work itself, see our [interior demolition and strip-out service](/services/interior-demolition-and-strip-out)."
      },
      {
        "type": "h2",
        "text": "How are the rooms phased?"
      },
      {
        "type": "p",
        "text": "Usually floor by floor, or in blocks of rooms grouped around a service lift, so that whole areas can be closed to guests together. Closing a full floor makes protection, noise control and fire safety much simpler than working on scattered rooms next to occupied ones. Agree the phasing with the operator early, because it decides room availability."
      },
      {
        "type": "h2",
        "text": "What comes out of a hotel room?"
      },
      {
        "type": "ul",
        "items": [
          "Furniture, fixtures and equipment that are not being reused",
          "Carpets and other floor finishes: see [removing office carpet and vinyl](/blog/office-carpet-vinyl-flooring-removal)",
          "Bathroom fittings, tiles and screens: see [bathroom strip-out before renovation](/blog/bathroom-strip-out-before-renovation)",
          "Wall finishes, panelling and headboards",
          "Ceilings and light fittings, where the design replaces them"
        ]
      },
      {
        "type": "p",
        "text": "Decide what is being kept, sold or donated before the strip-out, so it is removed carefully and stored separately. (For medical units, see [stripping out a clinic](/blog/clinic-medical-unit-strip-out-dubai).)"
      },
      {
        "type": "h2",
        "text": "Keeping guests unaware"
      },
      {
        "type": "ul",
        "items": [
          "Noise windows agreed with the operator, with the loudest work at the quietest times",
          "Work floors sealed from guest corridors, with signs and hoarding where needed",
          "Workers and debris using service lifts and back-of-house routes only",
          "Guest lifts, lobbies and corridors protected and kept clean"
        ]
      },
      {
        "type": "p",
        "text": "For the general principles, see [preparing an occupied building for demolition works](/blog/preparing-occupied-building-for-demolition-works)."
      },
      {
        "type": "h2",
        "text": "Fire safety on a working hotel"
      },
      {
        "type": "p",
        "text": "Detectors, sprinklers and alarms protect the guests on every other floor, so they must keep working wherever people are staying. On the work floor, any change to detection, such as covering detectors against dust, should only happen as agreed with the hotel and its fire-safety contractor, and escape routes must stay clear."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Permits and approvals"
      },
      {
        "type": "p",
        "text": "Hotels are commercial premises. Dubai Municipality requires a decoration works permit for decoration works in commercial and similar units larger than 100 square metres ([Administrative Resolution No. (85) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html)), and Dubai Development Authority areas use DDA’s [fit-out permit](https://dda.gov.ae/en/planning-development/construction/permits-nocs). Ask the authority or your contractor whether your strip-out falls under a permit. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) deals with the safety of workers, passers-by and neighbouring property during construction works (Article 16)."
      },
      {
        "type": "h2",
        "text": "Waste from a hotel strip-out"
      },
      {
        "type": "p",
        "text": "Hotel strip-outs produce large volumes of bulky waste, usually moved at night through the loading bay. Plan collection times so trucks are not at the entrance in guest hours, and keep the weight receipts Dubai Municipality’s [guidelines](https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf) require for each trip. See our [construction waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "h2",
        "text": "Hotel strip-out checklist"
      },
      {
        "type": "ul",
        "items": [
          "Phasing agreed: floors or blocks closed together",
          "Items to keep, sell or donate identified",
          "Noise windows and back-of-house routes agreed with the operator",
          "Guest areas protected; work floors sealed",
          "Fire systems on occupied floors kept working; changes agreed with the fire contractor",
          "Permit checked; night-time waste collections booked"
        ]
      },
      {
        "type": "p",
        "text": "Call or WhatsApp us with the hotel location, the number of rooms and the phasing you have in mind."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Administrative Resolution No. (85) of 2019 Concerning the Licensing of Decoration Works (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Construction permits and NOCs (Fit-Out Permit)",
            "url": "https://dda.gov.ae/en/planning-development/construction/permits-nocs",
            "checked": "December 2026"
          },
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Article 16 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "concrete-canopy-carport-roof-removal",
    "title": "Removing a concrete canopy or carport roof",
    "category": "Demolition",
    "excerpt": "What to plan before a concrete entrance canopy, carport roof or overhang is removed: how it is held up, engineer’s design, approvals, protection and waste.",
    "answer": "A concrete canopy over an entrance, a carport roof or a roof overhang is part of the building’s structure, often cantilevered from it or carried on columns, so removing it is structural demolition. An engineer should confirm how it is supported and how it can come down without damaging the building, usually by propping it from below and cutting it in a planned sequence. It needs a permit, and in a community the master developer may need to approve the change to the building’s appearance.",
    "image": "/media/svc-building.jpg",
    "imageAlt": "Concrete building frame standing on a cleared plot with the Dubai skyline behind",
    "publishedAt": "2026-12-31",
    "relatedServices": [
      "roof-demolition",
      "partial-and-complete-building-demolition",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for villa and building owners removing a concrete entrance canopy, a carport roof, a balcony roof or an overhang, to replace it or open up the frontage. For the work itself, see our [roof demolition service](/services/roof-demolition), which includes partial removal of a roof structure."
      },
      {
        "type": "h2",
        "text": "How is a canopy held up?"
      },
      {
        "type": "ul",
        "items": [
          "Cantilevered: projecting from the building with no columns, held by reinforcement tied into the floor or beam behind",
          "On columns: a slab supported by columns at the front and the building at the back",
          "Hung: suspended from the building with steel ties or brackets"
        ]
      },
      {
        "type": "p",
        "text": "A cantilevered canopy is held by the structure it sticks out from, so cutting it carelessly can damage that structure or make the canopy drop. Only an engineer, with the drawings and a site check, should confirm how yours is supported."
      },
      {
        "type": "h2",
        "text": "What does the engineer decide?"
      },
      {
        "type": "p",
        "text": "How the canopy will be supported while it is cut, often with props from below, where the cut line goes, and in what order the pieces come down. The engineer also says how the edge left on the building should be finished and protected, so exposed reinforcement does not rust."
      },
      {
        "type": "h2",
        "text": "Permits and approvals"
      },
      {
        "type": "p",
        "text": "Removing part of a structure is construction work that needs a permit ([Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html), Articles 3 and 4). In Dubai Development Authority areas, structural changes go through a building modification request ([DDA permits and NOCs](https://dda.gov.ae/en/planning-development/construction/permits-nocs), checked December 2026). A canopy is part of how the building looks from outside: in a jointly owned building, substantial changes to the external appearance need approval from the Master Developer, the Dubai Land Department and the competent authority ([Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), Article 39), and villa communities usually have their own rules. See the [villa modification permit in Dubai](/blog/villa-modification-permit-dubai)."
      },
      {
        "type": "h2",
        "text": "Services, drainage and protection"
      },
      {
        "type": "p",
        "text": "Canopies often carry lights, cameras, signs and rainwater drainage. Have these disconnected and rerouted first. Protect the facade, doors and windows nearby, and close off the area below, especially where a carport sits next to a road, pavement or neighbour. Local Order No. 3 of 1999 deals with the safety of workers, passers-by and neighbouring property, and makes the contractor and the supervising engineer jointly liable (Articles 16 and 19)."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "In what order is it removed?"
      },
      {
        "type": "ol",
        "items": [
          "Permit and approvals in place; engineer’s design agreed",
          "Services, lights and drainage disconnected",
          "Area below closed off; facade protected",
          "Canopy propped as the engineer specifies",
          "Cut and lowered in the planned sequence",
          "Edge on the building finished and protected"
        ]
      },
      {
        "type": "h2",
        "text": "Waste and next steps"
      },
      {
        "type": "p",
        "text": "Concrete and reinforcement are heavy and need loading space close by. See our [construction waste collection service](/services/construction-waste-collection-transportation-disposal). For a standalone garage or store, see [demolishing a villa outbuilding](/blog/villa-outbuilding-demolition-planning); for roof openings, see [removing part of a roof for an extension](/blog/roof-removal-for-extension-dubai)."
      },
      {
        "type": "p",
        "text": "Call or WhatsApp us with the location, photos of the canopy from above and below, and drawings if you have them."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3, 4, 16 and 19 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Construction permits and NOCs (Building Modification Permit)",
            "url": "https://dda.gov.ae/en/planning-development/construction/permits-nocs",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Article 39 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "timber-metal-pvc-panel-ceiling-removal",
    "title": "Removing timber, metal and PVC panel ceilings",
    "category": "Removal",
    "excerpt": "What to plan before a timber, metal or PVC panel ceiling comes down: how it is fixed, kitchen and bathroom fittings above it, moisture, reuse and the waste.",
    "answer": "Timber slatted ceilings, metal strip or panel ceilings and PVC panels are usually clipped into carriers or fixed to battens, so they come down panel by panel rather than being broken up. In kitchens and bathrooms, the space above often holds extract fans, lights and pipes, and sometimes moisture or mould from old leaks. Have fittings disconnected first, check for damp above the panels, decide whether metal or timber panels will be reused, and keep different materials apart for the waste.",
    "image": "/media/svc-ceiling.jpg",
    "imageAlt": "Office ceiling partly removed, exposing pipes, ducts and cables above",
    "publishedAt": "2026-12-31",
    "relatedServices": [
      "ceiling-and-false-ceiling-removal",
      "interior-demolition-and-strip-out",
      "floor-and-wall-tile-removal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for homeowners, landlords and facility managers removing ceilings that are not gypsum or grid: timber slats and boards, metal strip or panel ceilings common in kitchens and bathrooms, and PVC panels. For gypsum, see [taking down a false ceiling during a refit](/blog/taking-down-a-false-ceiling); for lay-in tiles, see [taking out a tile-and-grid ceiling](/blog/tile-and-grid-ceiling-removal-planning). For the work itself, see our [ceiling and false ceiling removal service](/services/ceiling-and-false-ceiling-removal)."
      },
      {
        "type": "h2",
        "text": "How are these ceilings fixed?"
      },
      {
        "type": "ul",
        "items": [
          "Metal strip and panel ceilings: usually clipped into metal carriers hung from the slab",
          "Timber slats or boards: screwed, nailed or clipped to timber or metal battens",
          "PVC panels: slotted together and fixed to battens, often with edge trims"
        ]
      },
      {
        "type": "p",
        "text": "Remove one panel at an edge or access point first to see how it is fixed. That decides whether panels can come out whole for reuse or will be broken during removal."
      },
      {
        "type": "h2",
        "text": "What is above a kitchen or bathroom ceiling?"
      },
      {
        "type": "p",
        "text": "Extract fans and their ducts, downlights and their drivers, water and waste pipes, and sometimes an air-conditioning unit. Have an electrician and the right trades disconnect and make these safe before the panels come down. In an apartment, pipes that serve other units are common parts of the building ([Law No. (6) of 2019](${LAW6}), Article 7): ask building management before anything shared is touched."
      },
      {
        "type": "h2",
        "text": "Moisture and mould"
      },
      {
        "type": "p",
        "text": "Panel ceilings in wet rooms often hide old leaks: stained carriers, wet insulation or mould on the slab. If you find them, find and fix the leak before the new ceiling goes up, and let everything dry. See [removing a water-damaged false ceiling](/blog/water-damaged-false-ceiling-removal)."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Reuse and waste"
      },
      {
        "type": "p",
        "text": "Metal panels and timber in good condition can sometimes be reused if they are removed carefully. Otherwise, keep metal, timber and plastic apart where you can: Dubai Municipality may require waste to be segregated or sorted ([Law No. (18) of 2024](https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html), Article 16). See our [construction waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "h2",
        "text": "Approvals"
      },
      {
        "type": "p",
        "text": "For offices, shops and other commercial units larger than 100 square metres, Dubai Municipality requires a decoration works permit ([Administrative Resolution No. (85) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html)). In apartments, building management sets the procedure and the working hours. For bathrooms as a whole, see [bathroom strip-out before renovation](/blog/bathroom-strip-out-before-renovation)."
      },
      {
        "type": "h2",
        "text": "Panel ceiling checklist"
      },
      {
        "type": "ul",
        "items": [
          "Fixing method checked at an edge or access panel",
          "Fans, lights and pipes disconnected by the right trades",
          "Shared pipes checked with building management",
          "Damp and mould dealt with before a new ceiling",
          "Reuse decided; materials kept apart for the waste",
          "Permit and building approval checked"
        ]
      },
      {
        "type": "p",
        "text": "Call or WhatsApp us with the location, the type of ceiling and photos."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Article 7 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (18) of 2024 Regulating Waste Management in Dubai, Article 16 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html",
            "checked": "December 2026"
          },
          {
            "label": "Administrative Resolution No. (85) of 2019 Concerning the Licensing of Decoration Works (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "mosaic-tile-removal",
    "title": "Removing mosaic tiles: what to plan",
    "category": "Removal",
    "excerpt": "What to plan before mosaic tiles come off: why mosaics are slow to remove, sharp glass, shower waterproofing, the wall behind, partial removal and the waste.",
    "answer": "Mosaic tiles are small tiles, often glass, ceramic or stone, laid in sheets on a mesh or paper backing, so there are far more joints and much more adhesive per square metre than with large tiles. That makes removal slower and the wall behind more likely to need repair. Glass mosaics break into sharp pieces, so workers need protection. In showers and bathrooms, plan for the waterproofing behind the mosaic to be renewed, and decide early whether any mosaic stays.",
    "image": "/media/svc-tile.jpg",
    "imageAlt": "Wall with a section of white ceramic tiles removed, showing the rendered surface beneath",
    "publishedAt": "2026-12-30",
    "relatedServices": [
      "floor-and-wall-tile-removal",
      "interior-demolition-and-strip-out",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for homeowners, landlords and hospitality managers removing mosaic tiles from bathrooms, showers, kitchens or feature walls. It covers what makes mosaic different from ordinary tiles and what to plan. For the work itself, see our [floor and wall tile removal service](/services/floor-and-wall-tile-removal)."
      },
      {
        "type": "h2",
        "text": "Why is mosaic slower to remove?"
      },
      {
        "type": "p",
        "text": "A mosaic is made of many small pieces, each bonded with adhesive and surrounded by grout. Where a [large tile](/blog/large-format-porcelain-tile-removal) comes off in a few big pieces, a mosaic comes off in fragments, and the adhesive under it covers the whole surface. Expect more time per square metre, more noise and more dust than with large-format tiles."
      },
      {
        "type": "h2",
        "text": "Glass mosaic: sharp pieces"
      },
      {
        "type": "p",
        "text": "Glass mosaic breaks into sharp shards and splinters. Workers need gloves, eye protection and suitable clothing, and broken glass should be bagged securely so no one handling the waste is cut. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) deals with the safety of workers and others during construction works (Article 16)."
      },
      {
        "type": "h2",
        "text": "Showers and waterproofing"
      },
      {
        "type": "p",
        "text": "Mosaics are common in showers and wet areas because they follow curves and falls easily. Behind them there is usually a waterproofing layer, which removal will almost always damage. Plan for new waterproofing, tested before retiling: see [bathroom strip-out before renovation](/blog/bathroom-strip-out-before-renovation)."
      },
      {
        "type": "p",
        "text": "In an apartment, tell building management, because a leak can reach the unit below; occupiers follow the building’s rules on works ([Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), Article 6)."
      },
      {
        "type": "h2",
        "text": "The wall or floor behind"
      },
      {
        "type": "p",
        "text": "Because the adhesive covers the whole surface, removing mosaic often leaves a rough, uneven wall or floor. Plan for grinding, patching or skimming before the new finish. If the new finish is large tiles, the surface may need to be flatter than it was under the mosaic."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Keeping part of the mosaic"
      },
      {
        "type": "p",
        "text": "Feature strips and borders are sometimes kept. Mark exactly where removal stops, and cut cleanly along a grout line so the remaining mosaic is not loosened. Replacement sheets may be hard to match later, so decide before work starts. For other tiles, see [remove old tiles or tile over them?](/blog/remove-tiles-or-tile-over)"
      },
      {
        "type": "h2",
        "text": "Mosaic checklist"
      },
      {
        "type": "ul",
        "items": [
          "Areas and type of mosaic listed: glass, ceramic or stone",
          "Workers protected against sharp glass; broken glass bagged securely",
          "Waterproofing renewal planned for wet areas",
          "Surface preparation agreed for the new finish",
          "What stays marked and cut along a grout line",
          "Building management told; waste collection booked"
        ]
      },
      {
        "type": "p",
        "text": "Call or WhatsApp us with the location, the areas involved and photos of the mosaic. Broken tiles and adhesive are construction waste: see our [waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Article 16 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Article 6 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "double-height-ceiling-removal",
    "title": "Removing ceilings in double-height spaces: what to plan",
    "category": "Removal",
    "excerpt": "What to plan before a ceiling comes down in a double-height lobby, stairwell or villa living room: safe access at height, heavy fittings, the floor and dust.",
    "answer": "Removing a ceiling in a double-height space, such as a lobby, atrium, stairwell or tall villa living room, is mainly a question of safe access: the work is done from scaffolding, access towers or powered platforms, not ladders. Plan the access and how its weight will sit on the floor, take down chandeliers and other heavy fittings first, and keep the area below clear while pieces are lowered. In a shared building, agree the work with building management, especially in common areas.",
    "image": "/media/about-portrait.jpg",
    "imageAlt": "Tall concrete interior with full-height glazing on one side and a single column",
    "publishedAt": "2026-12-30",
    "relatedServices": [
      "ceiling-and-false-ceiling-removal",
      "interior-demolition-and-strip-out",
      "wall-and-partition-demolition"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for villa owners, facility managers and building managers removing a ceiling high above the floor: in a double-height living room, an entrance hall, an atrium, a stairwell or a lobby. For ordinary rooms, see [taking down a false ceiling during a refit](/blog/taking-down-a-false-ceiling). For the work itself, see our [ceiling and false ceiling removal service](/services/ceiling-and-false-ceiling-removal)."
      },
      {
        "type": "h2",
        "text": "Why is height the main issue?"
      },
      {
        "type": "p",
        "text": "Because everyone works above a long drop and everything removed has to come down safely. Ladders are not suitable; the work needs proper access, such as scaffolding, mobile access towers or powered platforms, set up by people competent to do it. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) deals with the safety of workers, passers-by and neighbouring property during construction works (Article 16)."
      },
      {
        "type": "h2",
        "text": "What does the access need?"
      },
      {
        "type": "ul",
        "items": [
          "A level, strong enough floor to stand on, or spreader boards to protect it",
          "Enough space around stairs, balconies or voids, with edges protected",
          "A plan for moving it around the space as the work progresses",
          "Protection for finishes the access stands on or rests against"
        ]
      },
      {
        "type": "p",
        "text": "Stairwells are the hardest, because the floor below is stepped. Agree in advance how access will be set up there, and how the stair route will be closed or kept open."
      },
      {
        "type": "h2",
        "text": "Heavy fittings and decoration"
      },
      {
        "type": "p",
        "text": "Tall spaces often have chandeliers, pendant lights and decorative features fixed high in the ceiling. Have an electrician disconnect and take down heavy fittings first. For cornices, domes and other features, see [removing decorative gypsum ceilings and cornices](/blog/decorative-gypsum-ceiling-cornice-removal)."
      },
      {
        "type": "h2",
        "text": "Lowering debris safely"
      },
      {
        "type": "p",
        "text": "Nothing should be dropped from height. Boards, grid and fittings are lowered by hand or in bags, and the area below is closed off while work is overhead. Dust falls a long way and spreads, so seal the space from the rest of the building where possible."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Common areas and permits"
      },
      {
        "type": "p",
        "text": "Lobbies, atriums and stairwells in shared buildings are usually common parts, managed by building management ([Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), Article 7), so the work needs its agreement and is often limited to quiet hours. For offices, shops and other commercial units larger than 100 square metres, Dubai Municipality requires a decoration works permit ([Administrative Resolution No. (85) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html))."
      },
      {
        "type": "h2",
        "text": "High ceiling checklist"
      },
      {
        "type": "ul",
        "items": [
          "Access method agreed: scaffolding, towers or powered platform",
          "Floor protected and strong enough for the access",
          "Stair routes and voids made safe",
          "Heavy fittings removed by an electrician first",
          "Area below closed off; nothing dropped from height",
          "Building management approval for common areas; permit checked"
        ]
      },
      {
        "type": "p",
        "text": "For an open, exposed look instead of a new ceiling, see [removing a false ceiling for an exposed ceiling](/blog/false-ceiling-removal-exposed-ceiling). Call or WhatsApp us with the location, the ceiling height and photos."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Article 16 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Article 7 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Administrative Resolution No. (85) of 2019 Concerning the Licensing of Decoration Works (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "demolishing-building-with-basement-dubai",
    "title": "Demolishing a building with a basement in Dubai",
    "category": "Demolition",
    "excerpt": "What a basement changes when a building is demolished in Dubai: retaining walls, neighbouring plots and roads, groundwater, and keeping or backfilling it.",
    "answer": "A basement changes a demolition because its walls hold back the ground, and often support neighbouring plots, roads and services. Taking away the building above can unsettle those walls, so a structural or geotechnical engineer decides whether the basement is kept for the new building or demolished and backfilled, and how the walls are supported in the meantime. Groundwater may also need managing. All of this goes into the method statement and the study of the impact on neighbouring buildings.",
    "image": "/media/about-wide.jpg",
    "imageAlt": "Wide, level cleared plot with the Dubai skyline in haze behind",
    "publishedAt": "2026-12-30",
    "relatedServices": [
      "partial-and-complete-building-demolition",
      "construction-waste-collection-transportation-disposal",
      "roof-demolition"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for owners and developers planning to demolish a building that has one or more basement levels, such as an apartment block with underground parking. It covers what the basement changes and what to settle with the engineer early. For the overall steps, see [how a multi-storey building is demolished](/blog/building-demolition-process-dubai). For the work itself, see our [partial and complete building demolition service](/services/partial-and-complete-building-demolition)."
      },
      {
        "type": "h2",
        "text": "Why does a basement change the job?"
      },
      {
        "type": "p",
        "text": "A basement is a box below ground. Its walls retain the soil around it, and the floors and building above help hold those walls in place. Remove the building carelessly and the walls can move, affecting neighbouring plots, roads, pavements and buried services. That is why the order of demolition below ground matters as much as the order above it."
      },
      {
        "type": "h2",
        "text": "Keep the basement, or remove it?"
      },
      {
        "type": "p",
        "text": "That depends on the new project and on the engineer. Sometimes the existing basement can be reused, at least in part, for the new building. Otherwise it is demolished and the void backfilled with suitable material, placed and compacted as the engineer specifies. Decide early, because it changes the permit drawings, the programme and the cost."
      },
      {
        "type": "h2",
        "text": "Supporting the walls during demolition"
      },
      {
        "type": "p",
        "text": "Where the basement walls stay up while the structure around them is removed, they may need temporary support, such as props or bracing, until the new structure or the backfill takes over. The engineer designs this support and the sequence, and the contractor follows it."
      },
      {
        "type": "p",
        "text": "[Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) deals with the safety of workers, passers-by and neighbouring property, and makes the contractor and the supervising engineer jointly liable (Articles 16 and 19)."
      },
      {
        "type": "h2",
        "text": "Neighbours, roads and groundwater"
      },
      {
        "type": "p",
        "text": "For mechanical demolition in Dubai Development Authority areas, the [demolition permit](https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit) asks for a study of the impact on neighbouring buildings and a method statement (checked December 2026). For a building with a basement, these should explain how neighbouring plots and the road edge will be protected. Groundwater can collect in a basement or press on its walls, so the engineer should say whether it needs pumping or other control during the work."
      },
      {
        "type": "h2",
        "text": "Waste and access"
      },
      {
        "type": "p",
        "text": "Basement demolition adds a large volume of heavy concrete, and removing it from below ground needs access ramps or lifting. Plan loading space and vehicle movements, and keep the weight receipts Dubai Municipality’s [guidelines](https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf) require for each trip. See [planning for construction waste](/blog/planning-for-construction-waste)."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Basement checklist"
      },
      {
        "type": "ul",
        "items": [
          "Engineer’s decision: keep, partly keep, or demolish and backfill the basement",
          "Temporary support for retaining walls designed and sequenced",
          "Neighbour impact study covering plots, roads and services",
          "Groundwater assessed and controlled if needed",
          "Access, loading and waste removal from below ground planned",
          "Backfill material and compaction specified, if the basement is removed"
        ]
      },
      {
        "type": "p",
        "text": "See also the [demolition method statement](/blog/demolition-method-statement-dubai) and the [demolition permit in Dubai](/blog/demolition-permit-dubai). Call or WhatsApp us with the location, the number of floors and basement levels, and drawings if you have them."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 16 and 19 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Demolition Permit",
            "url": "https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "strip-out-after-fire-damage",
    "title": "Stripping out after a fire: what to do first",
    "category": "Planning",
    "excerpt": "What to do before a fire-damaged home, office or shop is stripped out in Dubai: safety, the engineer’s check, insurers, services, soot, water damage and waste.",
    "answer": "After a fire, do not start stripping out until the space has been declared safe to enter and, where the fire was serious, a structural engineer has checked the building: heat can weaken concrete and steel. Tell building management or the landlord, and let the insurer inspect and record the damage before anything is removed. Have an electrician isolate the damaged services, then strip out burnt and smoke-damaged finishes with the workers protected, dealing with water damage from firefighting at the same time.",
    "image": "/media/blog-waste.jpg",
    "imageAlt": "Small pile of broken concrete on a swept floor inside an empty building",
    "publishedAt": "2026-12-29",
    "relatedServices": [
      "interior-demolition-and-strip-out",
      "ceiling-and-false-ceiling-removal",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for homeowners, tenants, landlords and facility managers dealing with a fire-damaged apartment, villa, office or shop (if the whole building may need to come down, see [demolishing a fire-damaged building](/blog/fire-damaged-building-demolition-dubai)). It covers what has to happen before the strip-out, and what the strip-out involves. For the work itself, see our [interior demolition and strip-out service](/services/interior-demolition-and-strip-out)."
      },
      {
        "type": "h2",
        "text": "Is it safe to go in?"
      },
      {
        "type": "p",
        "text": "Not until the fire service or building management says so. Fire can leave unstable ceilings, damaged electrics and weakened structure. Where the fire was more than minor, have a structural engineer check slabs, beams, columns and walls before any strip-out starts, because heat can weaken concrete and steel without obvious signs."
      },
      {
        "type": "h2",
        "text": "Who needs to know?"
      },
      {
        "type": "ul",
        "items": [
          "Building management, in an apartment or office building, because common parts and other units may be affected",
          "The landlord, if you rent",
          "Your insurer, and the landlord’s or building’s insurer where relevant"
        ]
      },
      {
        "type": "p",
        "text": "In a jointly owned building, the structure, shared services and other common parts are not part of your unit ([Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), Article 7), so building management decides how they are assessed and repaired."
      },
      {
        "type": "h2",
        "text": "Records before anything is removed"
      },
      {
        "type": "p",
        "text": "Insurers often want to inspect or record the damage before it is cleared. Photograph every room, keep a list of damaged items, and agree with the insurer when removal can begin. Removing damaged material too early can make a claim harder."
      },
      {
        "type": "h2",
        "text": "Services first"
      },
      {
        "type": "p",
        "text": "Fire and firefighting water damage cables, sockets, lights and equipment. Have an electrician isolate the affected circuits, and the right trades check water, gas and air-conditioning, before strip-out begins: see [disconnecting utilities before demolition](/blog/disconnect-utilities-before-demolition-dubai)."
      },
      {
        "type": "h2",
        "text": "What comes out?"
      },
      {
        "type": "ol",
        "items": [
          "Burnt and smoke-damaged ceilings, partitions, panelling and joinery",
          "Wet boards, insulation and flooring damaged by firefighting water",
          "Finishes that hold soot and smell, such as soft ceiling tiles and fabric panels",
          "Damaged light fittings and other fixtures, once made safe"
        ]
      },
      {
        "type": "p",
        "text": "Soot and ash are messy and unpleasant to breathe, so workers need suitable protection and the area should be sealed from the rest of the building. For water damage, see [removing a water-damaged false ceiling](/blog/water-damaged-false-ceiling-removal)."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Waste from a fire"
      },
      {
        "type": "p",
        "text": "Fire-damaged material is mixed and often wet and dirty. Keep anything hazardous apart from ordinary waste, and use a carrier that takes construction waste to facilities designated by Dubai Municipality, with a weight receipt for each trip ([guidelines](https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf)). When the works finish, the contractor must remove the debris (Local Order No. 3 of 1999, Article 24). See our [construction waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "h2",
        "text": "After a fire: checklist"
      },
      {
        "type": "ul",
        "items": [
          "Space declared safe to enter; engineer’s check where needed",
          "Building management, landlord and insurers told",
          "Damage photographed and recorded before removal",
          "Services isolated and checked",
          "Workers protected; area sealed from the rest of the building",
          "Hazardous material kept separate; waste receipts kept"
        ]
      },
      {
        "type": "p",
        "text": "[Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) deals with the safety of workers, passers-by and neighbouring property during construction works (Article 16). When the strip-out is done, see [handing over to the fit-out contractor](/blog/strip-out-handover-to-fit-out). Call or WhatsApp us with the location and photos once the space is safe to enter."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Article 7 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 16 and 24 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "wall-panelling-feature-wall-removal",
    "title": "Removing wall panelling and feature walls: what to plan",
    "category": "Removal",
    "excerpt": "What to plan before wall panelling or a feature wall comes off: how it is fixed, hidden wiring and lighting, mirrors, the wall behind, handback and reuse.",
    "answer": "Wall panelling and feature walls, such as timber or MDF panels, fabric or acoustic panels, slatted walls and mirrored walls, are fixed with glue, battens or clips, and that decides how much of the wall behind survives removal. Before they come off, have any lighting, TV wiring or sockets behind them made safe, handle mirrors and glass carefully, and decide whether anything will be reused. If you rent, check with the landlord whether the panelling should stay or go.",
    "image": "/media/contact.jpg",
    "imageAlt": "Bare concrete wall and floor lit by a band of sunlight",
    "publishedAt": "2026-12-29",
    "relatedServices": [
      "interior-demolition-and-strip-out",
      "wall-and-partition-demolition",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for homeowners, tenants and office or shop managers removing decorative wall finishes: panelling, feature walls, acoustic panels and mirrored walls. For stone cladding, see [removing marble from stairs and walls](/blog/marble-stair-and-wall-cladding-removal). For the work itself, see our [interior demolition and strip-out service](/services/interior-demolition-and-strip-out)."
      },
      {
        "type": "h2",
        "text": "How is the panelling fixed?"
      },
      {
        "type": "ul",
        "items": [
          "Glued directly to the wall: removal usually pulls off some plaster or paint",
          "Screwed to timber or metal battens: the panels come off cleanly, then the battens",
          "Hung on clips or rails: often the easiest to remove, and the most likely to be reusable"
        ]
      },
      {
        "type": "p",
        "text": "Lift a corner or check behind an edge to find out, because the fixing decides both the method and the making good afterwards."
      },
      {
        "type": "h2",
        "text": "What might be behind it?"
      },
      {
        "type": "p",
        "text": "Feature walls often hide wiring for LED strips, wall lights, TVs and speakers, and sometimes sockets or data points moved behind the panels. Have an electrician disconnect and make them safe before removal. Mirrors and glass panels need careful handling: they can break suddenly, so they are supported and lifted rather than levered off."
      },
      {
        "type": "h2",
        "text": "Renting? Check before removing"
      },
      {
        "type": "p",
        "text": "Panelling a tenant added is an improvement, and Dubai’s tenancy law says a tenant may not remove improvements unless this is agreed with the landlord ([Law No. (26) of 2007](https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html), Article 23), while also asking for the property back in the condition received (Article 21). Agree in writing whether it stays or goes: see [moving out of a rental in Dubai](/blog/restore-rented-apartment-original-condition-dubai), or for offices, [office strip-out at lease end](/blog/office-strip-out-lease-end-dubai)."
      },
      {
        "type": "h2",
        "text": "Reuse, permits and safety"
      },
      {
        "type": "p",
        "text": "Panels hung on clips or rails can sometimes be reused; decide before work starts so they are removed carefully. For offices, shops and other commercial units larger than 100 square metres, Dubai Municipality requires a decoration works permit ([Administrative Resolution No. (85) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html)). [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) deals with the safety of workers and others during construction works (Article 16)."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Making good the wall"
      },
      {
        "type": "p",
        "text": "Expect fixing holes, batten marks and patches where glue pulled away the plaster. Plan filling, skimming and painting, or a new finish, as part of the job: see [making good after partition removal](/blog/making-good-after-partition-removal) for the same kinds of repair."
      },
      {
        "type": "h2",
        "text": "Panelling checklist"
      },
      {
        "type": "ul",
        "items": [
          "Fixing method checked",
          "Lighting, TV wiring and sockets made safe by an electrician",
          "Mirrors and glass handled safely",
          "Landlord’s agreement in writing if you rent",
          "Reuse decided; permit checked for larger commercial units",
          "Making good agreed; waste collection booked"
        ]
      },
      {
        "type": "p",
        "text": "For fitted wardrobes and other built-ins, see [removing a kitchen and built-in joinery](/blog/kitchen-and-joinery-removal-before-refit). Call or WhatsApp us with the location and photos of the walls."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (26) of 2007 Regulating the Relationship between Landlords and Tenants in Dubai, Articles 21 and 23 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
            "checked": "December 2026"
          },
          {
            "label": "Administrative Resolution No. (85) of 2019 Concerning the Licensing of Decoration Works (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html",
            "checked": "December 2026"
          },
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Article 16 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "decorative-gypsum-ceiling-cornice-removal",
    "title": "Removing decorative gypsum ceilings and cornices",
    "category": "Removal",
    "excerpt": "What to plan before decorative gypsum comes down: cornices, coffers, domes and ceiling roses, heavy light fittings, partial removal, dust and making good.",
    "answer": "Decorative gypsum, such as cornices, coffered or domed ceilings and ceiling roses, is often cast in heavy pieces and fixed with adhesive, screws or wires, so it comes down in a controlled way rather than being pulled off. Before removal, have heavy light fittings such as chandeliers taken down by an electrician, decide whether any of the decoration stays, and plan how a clean edge will be left against it. Expect fine dust, and agree how the ceiling and walls will be made good.",
    "image": "/media/hero-poster.jpg",
    "imageAlt": "Empty concrete building floor with columns, beams and window openings, lit by low sun",
    "publishedAt": "2026-12-29",
    "relatedServices": [
      "ceiling-and-false-ceiling-removal",
      "interior-demolition-and-strip-out",
      "wall-and-partition-demolition"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for villa and apartment owners, and hospitality and office managers, removing decorative gypsum work: cornices along the top of walls, coffered or domed ceilings, ceiling roses and other moulded features. For plain false ceilings, see [taking down a false ceiling during a refit](/blog/taking-down-a-false-ceiling). For the work itself, see our [ceiling and false ceiling removal service](/services/ceiling-and-false-ceiling-removal)."
      },
      {
        "type": "h2",
        "text": "What kinds of decorative gypsum are there?"
      },
      {
        "type": "ul",
        "items": [
          "Cornices and coving where the walls meet the ceiling",
          "Coffered ceilings, with recessed panels between beams",
          "Domes, trays and other shaped ceiling features",
          "Ceiling roses and medallions around light fittings",
          "Bulkheads and coves with hidden lighting: see [removing gypsum bulkheads and cove ceilings](/blog/gypsum-bulkhead-cove-ceiling-removal)"
        ]
      },
      {
        "type": "h2",
        "text": "Why does it need care?"
      },
      {
        "type": "p",
        "text": "Cast gypsum pieces can be heavy, and they are often fixed with adhesive and screws, sometimes hung on wires or a frame. A piece pulled at the wrong point can drop suddenly or take the plaster behind it. They are taken down in a planned order, with the area below kept clear. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) deals with the safety of workers, passers-by and neighbouring property during construction works (Article 16)."
      },
      {
        "type": "h2",
        "text": "Light fittings and fire-safety equipment"
      },
      {
        "type": "p",
        "text": "Chandeliers and other heavy fittings are often fixed through decorative ceilings into the slab. Have an electrician disconnect and remove them first, using proper access for [high ceilings](/blog/double-height-ceiling-removal). Smoke detectors, sprinklers and speakers may also be set into the decoration: in a shared building, agree with building management how they are handled before work starts."
      },
      {
        "type": "h2",
        "text": "Keeping some of the decoration"
      },
      {
        "type": "p",
        "text": "It is common to remove decoration in one room and keep it in another, or to keep cornices while replacing the ceiling. Mark exactly where removal stops, and agree how the cut edge will be finished so the remaining decoration is not cracked. Matching new pieces to old ones later can be difficult, so decide before work starts."
      },
      {
        "type": "h2",
        "text": "Dust, older finishes and permits"
      },
      {
        "type": "p",
        "text": "Breaking gypsum produces fine dust that spreads easily: seal the room and protect anything that stays."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "p",
        "text": "For offices, shops and other commercial units larger than 100 square metres, Dubai Municipality requires a decoration works permit ([Administrative Resolution No. (85) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html)). In apartments, occupiers follow the building’s rules on works ([Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), Article 6)."
      },
      {
        "type": "h2",
        "text": "Decorative gypsum checklist"
      },
      {
        "type": "ul",
        "items": [
          "Heavy light fittings removed by an electrician",
          "Detectors, sprinklers and speakers handled with building management",
          "What stays marked, and its edge finish agreed",
          "Area below kept clear; pieces taken down in a planned order",
          "Room sealed against dust",
          "Making good of ceiling and walls agreed; waste collection booked"
        ]
      },
      {
        "type": "p",
        "text": "For a tile-and-grid ceiling, see [taking out a tile-and-grid ceiling](/blog/tile-and-grid-ceiling-removal-planning). Call or WhatsApp us with the location and photos of the ceiling and cornices."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Article 16 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Administrative Resolution No. (85) of 2019 Concerning the Licensing of Decoration Works (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Article 6 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "villa-outbuilding-demolition-planning",
    "title": "Demolishing a villa outbuilding: what to plan",
    "category": "Demolition",
    "excerpt": "What to plan before a villa outbuilding comes down in Dubai, such as a staff room, store, garage or majlis: permit, services, boundary walls and the plot.",
    "answer": "Demolishing a villa outbuilding, such as a staff accommodation block, a store room, a garage or a separate majlis, is partial demolition: it needs a permit even when the main villa stays untouched. Plan which services feed the outbuilding and need disconnecting, whether it shares a wall with the boundary or the villa, how close it is to neighbours, and how the ground will be left. In a community, check what the master developer needs before applying.",
    "image": "/media/blog-partial.jpg",
    "imageAlt": "Concrete building with one wing removed beside an open, level plot",
    "publishedAt": "2026-12-28",
    "relatedServices": [
      "partial-and-complete-building-demolition",
      "roof-demolition",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for villa owners removing an approved outbuilding on their plot, to free up space, replace it or build something new. If the structure was built without approval, see [removing an unauthorised extension](/blog/remove-unauthorised-extension-dubai) instead. For the work itself, see our [partial and complete building demolition service](/services/partial-and-complete-building-demolition)."
      },
      {
        "type": "h2",
        "text": "Does an outbuilding need a demolition permit?"
      },
      {
        "type": "p",
        "text": "Yes. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) treats demolition as construction works and says none may be carried out without a permit (Articles 3 and 4), with no exception for small or separate buildings. The permit comes from the authority that regulates the plot: see the [demolition permit in Dubai](/blog/demolition-permit-dubai). In a master-planned community, the master developer may also need to approve it."
      },
      {
        "type": "h2",
        "text": "Services to the outbuilding"
      },
      {
        "type": "p",
        "text": "Outbuildings often have their own electricity, water, drainage, air-conditioning and sometimes a kitchen or bathroom, fed from the main villa or directly. Trace and disconnect every service at a point that keeps the villa working (a [carport roof](/blog/concrete-canopy-carport-roof-removal) attached to the villa is a separate job): see [disconnecting utilities before demolition](/blog/disconnect-utilities-before-demolition-dubai)."
      },
      {
        "type": "h2",
        "text": "Shared walls and the boundary"
      },
      {
        "type": "p",
        "text": "Many outbuildings are built against the plot boundary wall or the villa itself. Decide whether that wall stays, and if so, how it will be protected and made good once the outbuilding comes away. Where the boundary is shared with a neighbour, tell them before work starts. Local Order No. 3 of 1999 deals with the safety of neighbouring property during construction works (Article 16)."
      },
      {
        "type": "h2",
        "text": "Roof, structure and hazardous materials"
      },
      {
        "type": "p",
        "text": "Outbuildings range from concrete-framed blocks to lightweight structures with sheet roofs. The roof usually comes off first, then the walls and structure, then the slab and foundations if agreed: see [partial demolition: when part of a building stays](/blog/partial-demolition)."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Leaving the plot ready"
      },
      {
        "type": "p",
        "text": "Agree what the area should look like afterwards: slab and foundations removed or left, ground levelled, drains capped. When the works finish, the contractor must remove the debris and construction waste (Local Order No. 3 of 1999, Article 24), and Dubai’s waste law requires temporary fences around demolition sites so waste does not scatter ([Law No. (18) of 2024](https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html), Article 7). See our [construction waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "h2",
        "text": "Outbuilding checklist"
      },
      {
        "type": "ul",
        "items": [
          "Approval status confirmed; demolition permit and any master developer approval",
          "Services traced and disconnected without cutting off the villa",
          "Shared walls with the villa or boundary identified and protected",
          "Neighbours told before work starts",
          "Roof and older materials checked before removal",
          "Finished state of the ground agreed; waste removed"
        ]
      },
      {
        "type": "p",
        "text": "For the whole villa, see [how villa demolition works, step by step](/blog/villa-demolition-process-dubai). Call or WhatsApp us with the community, the outbuilding’s size and photos."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3, 4, 16 and 24 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (18) of 2024 Regulating Waste Management in Dubai, Article 7 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "pitched-villa-roof-removal-dubai",
    "title": "Removing a pitched roof on a Dubai villa: what to plan",
    "category": "Demolition",
    "excerpt": "What to plan before a pitched or sloped villa roof comes off in Dubai: what it is made of, permits and community approval, safety on a slope and the waste.",
    "answer": "Removing a pitched, or sloped, roof on a Dubai villa means taking off the roof tiles or sheets, the battens and membrane, and then the timber, steel or concrete structure beneath, in an order that keeps the rest of the roof stable. It is construction work that needs a permit, and in most communities the master developer will want to approve any change to the roofline. Plan safe access on the slope, protection for the rooms below, and how the tiles and structure will be lowered and taken away.",
    "image": "/media/svc-roof.jpg",
    "imageAlt": "Concrete roof with a section cut away to expose the reinforcement, with the Dubai skyline in the distance",
    "publishedAt": "2026-12-28",
    "relatedServices": [
      "roof-demolition",
      "partial-and-complete-building-demolition",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for villa owners replacing, raising or removing a sloped roof, often a tiled roof over a concrete slab or a lightweight roof structure. It covers what the roof is made of, approvals, safety and the order of work. For flat concrete roofs, see [replacing a damaged concrete roof](/blog/replace-damaged-concrete-roof-dubai). For the work itself, see our [roof demolition service](/services/roof-demolition)."
      },
      {
        "type": "h2",
        "text": "What is a pitched villa roof made of?"
      },
      {
        "type": "ul",
        "items": [
          "Roof tiles, or metal or other sheets, on the outside",
          "Battens and a membrane or underlay beneath them",
          "A structure: timber or steel rafters and trusses, or a sloped concrete slab",
          "Gutters, ridge and edge details, and sometimes insulation"
        ]
      },
      {
        "type": "p",
        "text": "Many villas have a decorative pitched roof built over a flat concrete slab. Find out which kind you have from the drawings or a look into the roof space, because it changes the whole job. For concrete overhangs and carports, see [removing a concrete canopy or carport roof](/blog/concrete-canopy-carport-roof-removal)."
      },
      {
        "type": "h2",
        "text": "Permits and community approval"
      },
      {
        "type": "p",
        "text": "Removing or changing a roof is construction work that needs a permit ([Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html), Articles 3 and 4). In Dubai Development Authority areas, structural changes go through a building modification request ([DDA permits and NOCs](https://dda.gov.ae/en/planning-development/construction/permits-nocs), checked December 2026). The roofline is part of how the villa looks from outside, so in a master-planned community, ask the master developer what approval it needs before you design a new roof. See the [villa modification permit in Dubai](/blog/villa-modification-permit-dubai)."
      },
      {
        "type": "h2",
        "text": "Working safely on a slope"
      },
      {
        "type": "p",
        "text": "A pitched roof adds the risk of sliding and falling to ordinary work at height. Ask how the contractor will provide safe access and edge protection, how tiles will be lowered rather than dropped, and how people below will be kept clear. Local Order No. 3 of 1999 deals with the safety of workers, passers-by and neighbouring property, and makes the contractor and the supervising engineer jointly liable (Articles 16 and 19). In summer, plan around the [UAE midday break](/blog/midday-break-demolition-planning-dubai)."
      },
      {
        "type": "h2",
        "text": "In what order does it come off?"
      },
      {
        "type": "ol",
        "items": [
          "Disconnect and remove roof equipment, lights and anything fixed to the roof",
          "Strip the tiles or sheets, working evenly so the load stays balanced",
          "Remove battens, membrane and insulation",
          "Take down the roof structure in the sequence the engineer or method statement sets",
          "Protect the top of the walls or slab left behind from the weather"
        ]
      },
      {
        "type": "p",
        "text": "Older roofing materials can need checking before they are disturbed. Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Reuse and waste"
      },
      {
        "type": "p",
        "text": "Roof tiles in good condition can sometimes be lifted carefully and reused, which takes longer than stripping for disposal. Decide before work starts. Otherwise, tiles, timber, steel and membrane leave as mixed waste: see our [construction waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "h2",
        "text": "Pitched roof checklist"
      },
      {
        "type": "ul",
        "items": [
          "Roof type confirmed: over a slab, or a structure of its own",
          "Permit and master developer approval for any change to the roofline",
          "Safe access, edge protection and controlled lowering agreed",
          "Roof equipment and services disconnected",
          "Weather protection for what is left",
          "Reuse decided; waste collection agreed"
        ]
      },
      {
        "type": "p",
        "text": "Planning a new floor instead of a new roof? See [adding a floor to a villa](/blog/adding-a-floor-to-a-villa-roof-works-dubai). Call or WhatsApp us with the community, photos of the roof and drawings if you have them."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3, 4, 16 and 19 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Construction permits and NOCs (Building Modification Permit)",
            "url": "https://dda.gov.ae/en/planning-development/construction/permits-nocs",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "open-plan-kitchen-wall-removal-dubai",
    "title": "Opening up a kitchen in Dubai: removing the wall",
    "category": "Planning",
    "excerpt": "What to check before removing the wall between a kitchen and living room in Dubai: structure, permission, services in the wall, gas, ventilation and units.",
    "answer": "Removing the wall between a kitchen and a living room in Dubai is a popular change, but kitchen walls often carry more than other partitions: water and waste pipes, cables, gas lines, extractor ducts and wall units. Have the wall confirmed as non-structural, get permission from the landlord and building management, and have the services rerouted by the right trades. If the kitchen uses gas, ask building management whether an open layout is allowed with it before you plan the design.",
    "image": "/media/svc-stripout.jpg",
    "imageAlt": "Empty concrete floor with columns and beams carrying the slab above, and a large window at the far end",
    "publishedAt": "2026-12-28",
    "relatedServices": [
      "wall-and-partition-demolition",
      "interior-demolition-and-strip-out",
      "floor-and-wall-tile-removal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for apartment and villa owners, and landlords, who want to open a closed kitchen onto the living area. It covers what is different about kitchen walls and what to check before the wall comes down. For the work itself, see our [wall and partition demolition service](/services/wall-and-partition-demolition)."
      },
      {
        "type": "h2",
        "text": "Is the kitchen wall structural?"
      },
      {
        "type": "p",
        "text": "Check before anything else. A wall between two rooms can carry load, especially in villas (a wall between two apartments is a different matter: see [combining two apartments](/blog/combining-two-apartments-dubai)), and only a structural engineer can confirm it: see [is that wall load-bearing?](/blog/load-bearing-wall-dubai) In an apartment building, structural walls are common parts of the building, while non-load-bearing internal walls belong to the unit ([Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), Articles 7 and 9). If the wall is structural, an opening may still be possible with an engineer’s design: see [making an opening in a wall](/blog/make-opening-in-wall-dubai)."
      },
      {
        "type": "h2",
        "text": "Whose permission do you need?"
      },
      {
        "type": "p",
        "text": "A tenant needs the landlord’s permission and any licences the authorities require ([Law No. (26) of 2007](https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html), Article 19). Building management will have its own procedure, and modifications are construction works that can need a permit ([Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html), Articles 3 and 4). See [renovating an apartment in Dubai](/blog/apartment-renovation-approval-dubai) and, for villas, the [villa modification permit in Dubai](/blog/villa-modification-permit-dubai)."
      },
      {
        "type": "h2",
        "text": "What is usually in a kitchen wall?"
      },
      {
        "type": "ul",
        "items": [
          "Water supply and waste pipes for the sink, dishwasher or washing machine",
          "Cables and sockets for appliances and lighting",
          "A gas pipe, if the kitchen uses gas",
          "The extractor duct and its route to the outside",
          "Wall units, shelves and a tiled splashback fixed to it"
        ]
      },
      {
        "type": "p",
        "text": "Each of these needs the right trade to disconnect and reroute it before the wall comes out. In an apartment, shared pipes and risers are common parts: ask building management before anything shared is touched."
      },
      {
        "type": "h2",
        "text": "Gas and ventilation"
      },
      {
        "type": "p",
        "text": "A closed kitchen keeps cooking smoke, smells and heat away from the living area. Opening it up changes that, so plan the extraction for the new layout. If the kitchen uses gas, only the gas supplier or an approved gas technician should work on the supply, and building management should confirm whether an open layout is allowed with gas in your building before the design is fixed."
      },
      {
        "type": "h2",
        "text": "What happens to the units and the floor?"
      },
      {
        "type": "p",
        "text": "Wall units, the splashback and anything else fixed to the wall come out first: see [removing a kitchen and built-in joinery](/blog/kitchen-and-joinery-removal-before-refit). Removing the wall leaves a strip of floor where it stood, and the kitchen and living room floors may be different finishes or levels. Plan how they will meet: see [making good after partition removal](/blog/making-good-after-partition-removal)."
      },
      {
        "type": "p",
        "text": "For a gypsum wall, see [taking out a gypsum partition](/blog/gypsum-partition-removal-planning); for block, see [removing a non-structural block wall](/blog/non-structural-block-wall-removal)."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Open-plan kitchen checklist"
      },
      {
        "type": "ul",
        "items": [
          "Engineer’s confirmation that the wall is not structural, or a design for an opening",
          "Landlord, building management and any permit approval",
          "Pipes, cables, gas and duct rerouted by the right trades",
          "Gas and open layout confirmed with building management",
          "Units and splashback removed first",
          "Floor junction and making good agreed"
        ]
      },
      {
        "type": "p",
        "text": "Call or WhatsApp us with the location, photos of both sides of the wall and the engineer’s confirmation if you have it."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Articles 7 and 9 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (26) of 2007 Regulating the Relationship between Landlords and Tenants in Dubai, Article 19 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
            "checked": "December 2026"
          },
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3 and 4 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "industrial-building-demolition-planning-dubai",
    "title": "Planning the demolition of an industrial building in Dubai",
    "category": "Demolition",
    "excerpt": "What is different about demolishing a warehouse, factory or workshop in Dubai: steel frames, roof and wall sheeting, contamination, services and the steps.",
    "answer": "Demolishing a warehouse, factory or workshop in Dubai follows the same permit route as any building, but the building itself is different: usually a steel or concrete frame with large spans, metal or older sheeting on the roof and walls, heavy power and process services, and sometimes contamination from oils or chemicals. Plan a survey for hazardous materials and contamination, the order in which the frame and sheeting come down, and how mixed metal and concrete waste will be separated and removed.",
    "image": "/media/home-demolition.jpg",
    "imageAlt": "Large, empty industrial interior with concrete columns, steel-framed windows and overhead cable trays",
    "publishedAt": "2026-12-26",
    "relatedServices": [
      "partial-and-complete-building-demolition",
      "roof-demolition",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for owners and developers planning to demolish a warehouse, factory or workshop in Dubai, usually to redevelop the plot. It covers what makes industrial buildings different and the usual steps. For clearing a unit at the end of a lease instead, see [warehouse and industrial unit strip-out](/blog/warehouse-industrial-unit-strip-out-dubai). For the work itself, see our [partial and complete building demolition service](/services/partial-and-complete-building-demolition)."
      },
      {
        "type": "h2",
        "text": "What is different about an industrial building?"
      },
      {
        "type": "ul",
        "items": [
          "Structure: often a steel portal frame or a concrete frame with large spans and few internal walls",
          "Envelope: metal cladding and roof sheeting, sometimes older sheeting that needs checking",
          "Services: heavy power supplies, gas, compressed air and process pipework",
          "Contents: mezzanines, racking, cranes and machinery bases",
          "Contamination: possible oil, fuel or chemical residues in floors, drains, tanks and [resin floor coatings](/blog/epoxy-resin-floor-coating-removal)"
        ]
      },
      {
        "type": "h2",
        "text": "Permit and approvals"
      },
      {
        "type": "p",
        "text": "Demolition is construction work and needs a permit ([Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html), Articles 3 and 4). For mechanical demolition in Dubai Development Authority areas, the [demolition permit](https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit) asks for a hoarding layout, a method statement, a neighbour impact study and NOCs from DEWA and the telecom provider (checked December 2026). See the [demolition permit in Dubai](/blog/demolition-permit-dubai)."
      },
      {
        "type": "h2",
        "text": "Survey for hazardous materials and contamination"
      },
      {
        "type": "p",
        "text": "Before anything is removed, survey the building and the ground floor slab, drains and tanks for anything hazardous, because Dubai Municipality’s [guidelines](https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf) treat hazardous construction waste separately. Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Services and contents first"
      },
      {
        "type": "p",
        "text": "Every service is isolated and disconnected before demolition, including high-power supplies and any gas: see [disconnecting utilities before demolition](/blog/disconnect-utilities-before-demolition-dubai). Machinery, racking and mezzanines are cleared before the structure comes down, by whoever is competent to dismantle them."
      },
      {
        "type": "h2",
        "text": "Taking down the frame and sheeting"
      },
      {
        "type": "p",
        "text": "Sheeting usually comes off before the frame, and the frame comes down in the sequence set in the method statement, so that large spans do not collapse unpredictably. Local Order No. 3 of 1999 deals with the safety of workers, passers-by and neighbouring property, and makes the contractor and the supervising engineer jointly liable (Articles 16 and 19). See [demolition method statement in Dubai](/blog/demolition-method-statement-dubai)."
      },
      {
        "type": "h2",
        "text": "Waste: steel, concrete and sheeting"
      },
      {
        "type": "p",
        "text": "Industrial demolition produces large volumes of steel, concrete and cladding. Dubai’s waste management law lets Dubai Municipality require waste to be segregated or sorted ([Law No. (18) of 2024](https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html), Article 16), and requires temporary fences around demolition sites (Article 7). Plan loading space, vehicle access and the weight receipts the guidelines require for each trip. See [planning for construction waste](/blog/planning-for-construction-waste)."
      },
      {
        "type": "h2",
        "text": "Industrial demolition steps"
      },
      {
        "type": "ol",
        "items": [
          "Confirm the authority and get the demolition permit and NOCs",
          "Survey for hazardous materials and contamination",
          "Disconnect all services, including high-power supplies and gas",
          "Clear machinery, racking and mezzanines",
          "Put up hoarding and set out loading and access",
          "Remove sheeting, then demolish the frame in the approved sequence",
          "Remove the floor slab and foundations if agreed",
          "Clear the site with waste receipts kept"
        ]
      },
      {
        "type": "p",
        "text": "For multi-storey buildings, see [how a multi-storey building is demolished](/blog/building-demolition-process-dubai). Call or WhatsApp us with the location, the building size and type, and photos."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3, 4, 16 and 19 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Demolition Permit",
            "url": "https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (18) of 2024 Regulating Waste Management in Dubai, Articles 7 and 16 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "skirting-and-threshold-removal",
    "title": "Removing skirting and thresholds: what to plan",
    "category": "Removal",
    "excerpt": "What to plan before tiled skirting, stone skirting or marble thresholds come out: damage to walls and door frames, floor heights, bathroom thresholds and order.",
    "answer": "Skirting and thresholds are small, but they sit where floors meet walls and doorways, so removing them affects more than it seems. Tiled or stone skirting is bonded to the wall and can take plaster with it; thresholds set the level change between rooms and, at bathrooms, help keep water in. Plan the order with the floor removal, protect door frames, and agree the new floor heights before the thresholds come up, so doors still open and water stays where it should.",
    "image": "/media/home-removal.jpg",
    "imageAlt": "Polished white marble ending at a strip of bare, scored screed",
    "publishedAt": "2026-12-26",
    "relatedServices": [
      "floor-and-wall-tile-removal",
      "marble-and-granite-removal",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for homeowners, landlords and fit-out managers replacing floors, or just the skirting and thresholds. It covers what these details do, what removal can damage, and how to plan around them. For the work itself, see our [floor and wall tile removal service](/services/floor-and-wall-tile-removal) and [marble and granite removal service](/services/marble-and-granite-removal)."
      },
      {
        "type": "h2",
        "text": "What do skirting and thresholds do?"
      },
      {
        "type": "ul",
        "items": [
          "Skirting covers the joint between floor and wall and protects the base of the wall",
          "Thresholds finish the floor at doorways and handle any change in level between rooms",
          "At bathrooms and wet areas, a threshold or upstand helps keep water from flowing into the next room"
        ]
      },
      {
        "type": "h2",
        "text": "What can removal damage?"
      },
      {
        "type": "p",
        "text": "Tiled and stone skirting is bonded to the wall with adhesive or mortar, so lifting it often pulls off some plaster or render behind it. Thresholds sit tight against door frames and linings, which can be scratched or split. Agree in advance who makes good the wall and frames, and to what standard: see [making good after partition removal](/blog/making-good-after-partition-removal) for similar repairs."
      },
      {
        "type": "h2",
        "text": "When should they come out?"
      },
      {
        "type": "p",
        "text": "Usually with the floor, because the skirting often sits on the floor finish and the threshold is part of it. If only the skirting is being replaced, the edge of the floor needs protecting. If the floor is staying, take extra care where a threshold meets it, because the edge of the remaining tile or stone can chip."
      },
      {
        "type": "h2",
        "text": "Plan the new floor height first"
      },
      {
        "type": "p",
        "text": "The new floor may be higher or lower than the old one. That decides how the new thresholds work, whether doors need trimming, and whether the level change between rooms stays acceptable. See [remove old tiles or tile over them?](/blog/remove-tiles-or-tile-over) for how floor height changes."
      },
      {
        "type": "h2",
        "text": "Bathroom and balcony thresholds"
      },
      {
        "type": "p",
        "text": "Thresholds at bathrooms, showers and balconies are part of keeping water in, together with the waterproofing below. Removing one can disturb the waterproofing at the doorway. Plan for the waterproofing to be renewed there with the new floor: see [bathroom strip-out before renovation](/blog/bathroom-strip-out-before-renovation) and [balcony and terrace tile removal](/blog/balcony-terrace-tile-removal)."
      },
      {
        "type": "p",
        "text": "In an apartment, tell building management about work that could affect waterproofing, because a leak can reach the unit below ([Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), Article 6: occupiers follow the building’s rules)."
      },
      {
        "type": "h2",
        "text": "Marble and stone details"
      },
      {
        "type": "p",
        "text": "Marble thresholds, stone skirting and window sills are heavier and more brittle than tile. They need care to lift without cracking the stone that stays next to them. For stone on stairs and walls, see [removing marble from stairs and walls](/blog/marble-stair-and-wall-cladding-removal)."
      },
      {
        "type": "h2",
        "text": "Skirting and threshold checklist"
      },
      {
        "type": "ul",
        "items": [
          "Every skirting run and threshold listed, room by room",
          "New floor heights agreed before thresholds come up",
          "Door frames and remaining floors protected",
          "Making good of walls and frames agreed",
          "Waterproofing at wet-area thresholds planned with the new floor",
          "Waste collection agreed"
        ]
      },
      {
        "type": "p",
        "text": "Call or WhatsApp us with the location, the rooms involved and photos of the skirting and thresholds."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Article 6 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "tile-and-grid-ceiling-removal-planning",
    "title": "Taking out a tile-and-grid ceiling: what to plan",
    "category": "Removal",
    "excerpt": "What is in a tile-and-grid ceiling and what to plan before it comes out: lights, diffusers and fire equipment in the grid, the order of work, reuse and dust.",
    "answer": "A tile-and-grid ceiling is made of lay-in tiles sitting in a metal grid hung from the slab on wires, with lights, air-conditioning diffusers, sprinklers, detectors and speakers set into it. It comes out in reverse: tiles first, then the fittings by the right trades, then the grid, wall angle and hangers. Plan who disconnects each fitting, whether any tiles or grid are being kept, how the dust that has gathered above the tiles is contained, and whether fire-safety equipment must stay working.",
    "image": "/media/blog-ceiling.jpg",
    "imageAlt": "Exposed concrete ceiling slab with part of a suspended ceiling grid still in place",
    "publishedAt": "2026-12-26",
    "relatedServices": [
      "ceiling-and-false-ceiling-removal",
      "interior-demolition-and-strip-out",
      "wall-and-partition-demolition"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for office tenants, facility managers and shop owners taking out a lay-in tile ceiling, often called a grid or suspended ceiling. It covers what the ceiling is made of, what sits in it, the order of work and what to agree. For the work itself, see our [ceiling and false ceiling removal service](/services/ceiling-and-false-ceiling-removal)."
      },
      {
        "type": "h2",
        "text": "What is a tile-and-grid ceiling made of?"
      },
      {
        "type": "ul",
        "items": [
          "Lay-in ceiling tiles, often mineral fibre or metal (for clip-in strip and panel ceilings, see [timber, metal and PVC panel ceilings](/blog/timber-metal-pvc-panel-ceiling-removal))",
          "Main runners and cross tees that form the grid",
          "Wall angle around the edges of the room",
          "Hanger wires or rods fixed to the slab above"
        ]
      },
      {
        "type": "p",
        "text": "Lights, air-conditioning diffusers and grilles, sprinkler heads, smoke detectors, speakers and access panels are set into the grid or rest in it."
      },
      {
        "type": "h2",
        "text": "In what order does it come out?"
      },
      {
        "type": "ol",
        "items": [
          "Disconnect and make safe the lights, diffusers and other fittings, by the right trades",
          "Lift out the tiles, area by area",
          "Remove the fittings that sat in the grid",
          "Take down the grid, then the wall angle",
          "Remove the hangers and fixings, if agreed"
        ]
      },
      {
        "type": "p",
        "text": "Sprinklers and detectors are part of the building’s fire system. Agree with building management and its fire-safety contractor how they are handled before any tiles come down. For the services above, see [removing gypsum bulkheads and cove ceilings](/blog/gypsum-bulkhead-cove-ceiling-removal) and [disconnecting utilities before demolition](/blog/disconnect-utilities-before-demolition-dubai)."
      },
      {
        "type": "h2",
        "text": "Can the tiles or grid be reused?"
      },
      {
        "type": "p",
        "text": "Sometimes, if they are in good condition and the new design uses the same system and module size. Reuse means lifting tiles carefully, keeping them clean and dry, and storing them flat. Decide before work starts, because careful removal takes longer than removal for disposal."
      },
      {
        "type": "h2",
        "text": "Dust and older ceilings"
      },
      {
        "type": "p",
        "text": "Years of dust settle on top of ceiling tiles, and it falls as soon as they are lifted. Seal the work area, protect anything that stays (such as [decorative cornices](/blog/decorative-gypsum-ceiling-cornice-removal)), and clean as you go. In occupied buildings, see [preparing an occupied building for demolition works](/blog/preparing-occupied-building-for-demolition-works)."
      },
      {
        "type": "p",
        "text": "Older ceiling tiles and the materials above them can need checking before they are disturbed. Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Removing part of a grid ceiling"
      },
      {
        "type": "p",
        "text": "Partial removal is common when one area of an office is refitted. Mark where removal stops, and agree how the cut edge of the grid will be supported and finished so the remaining ceiling stays level. For other partial jobs, see [taking down a false ceiling during a refit](/blog/taking-down-a-false-ceiling)."
      },
      {
        "type": "h2",
        "text": "Does it need approval?"
      },
      {
        "type": "p",
        "text": "For offices, shops and other commercial units larger than 100 square metres, Dubai Municipality requires a decoration works permit ([Administrative Resolution No. (85) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html)); in Dubai Development Authority areas, interior works go through DDA’s [fit-out permit](https://dda.gov.ae/en/planning-development/construction/permits-nocs). Building management also sets working hours and lift use. See our guide to the [decoration works permit](/blog/decoration-works-permit-dubai)."
      },
      {
        "type": "h2",
        "text": "Grid ceiling checklist"
      },
      {
        "type": "ul",
        "items": [
          "Lights, diffusers and other fittings disconnected by the right trades",
          "Sprinklers and detectors handled with building management",
          "Decision on reuse of tiles or grid",
          "Work area sealed against dust",
          "Edge of any remaining ceiling supported and finished",
          "Permit and building approval checked; waste collection agreed"
        ]
      },
      {
        "type": "p",
        "text": "Ceiling tiles and grid are light but bulky waste: see our [construction waste collection service](/services/construction-waste-collection-transportation-disposal). Call or WhatsApp us with the location, the ceiling area and photos."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Administrative Resolution No. (85) of 2019 Concerning the Licensing of Decoration Works (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Construction permits and NOCs (Fit-Out Permit)",
            "url": "https://dda.gov.ae/en/planning-development/construction/permits-nocs",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "gypsum-partition-removal-planning",
    "title": "Taking out a gypsum partition: what to plan",
    "category": "Removal",
    "excerpt": "What is inside a gypsum partition and what to plan before one comes out: confirming it is a partition, cables and pipes, fire-rated walls, dust and the waste.",
    "answer": "A gypsum partition is usually a metal or timber frame clad with gypsum boards, sometimes with insulation inside, so it comes out in layers rather than being broken up. Before it does, have it confirmed as a partition, get the permissions, and find any cables, sockets, data lines or pipes inside. Check with building management whether it is a fire-rated wall, plan for fine gypsum dust, and agree how the floor, ceiling and neighbouring walls will be made good.",
    "image": "/media/svc-partition.jpg",
    "imageAlt": "Open office floor where internal partitions have been taken down",
    "publishedAt": "2026-12-24",
    "relatedServices": [
      "wall-and-partition-demolition",
      "interior-demolition-and-strip-out",
      "ceiling-and-false-ceiling-removal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for homeowners, landlords and office managers taking out a gypsum, drywall or plasterboard partition. It covers how these walls are built, what to check, and what to plan. For the work itself, see our [wall and partition demolition service](/services/wall-and-partition-demolition), which includes gypsum and drywall partitions."
      },
      {
        "type": "h2",
        "text": "How is a gypsum partition built?"
      },
      {
        "type": "p",
        "text": "Usually as a frame of metal studs, or sometimes timber, fixed to tracks at the floor and ceiling, with gypsum boards screwed to both sides. The cavity may hold insulation for sound or fire. Joints are taped and finished, then painted or tiled. That is why removal works in reverse: finishes and boards first, then insulation, studs and tracks."
      },
      {
        "type": "h2",
        "text": "Is it really a partition?"
      },
      {
        "type": "p",
        "text": "Most gypsum walls are non-structural, but do not assume: a wall that sounds hollow can still hide structure. Have it checked if there is any doubt: see [is that wall load-bearing?](/blog/load-bearing-wall-dubai) In an apartment building, non-load-bearing internal walls are part of the unit, while structural walls are common parts ([Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), Articles 7 and 9)."
      },
      {
        "type": "h2",
        "text": "Whose permission do you need?"
      },
      {
        "type": "p",
        "text": "A tenant needs the landlord’s permission and any licences the authorities require ([Law No. (26) of 2007](https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html), Article 19), building management will have its own procedure, and larger offices and shops may need a permit. See [partition wall removal permission](/blog/partition-wall-removal-permission-dubai)."
      },
      {
        "type": "h2",
        "text": "What might be inside the wall?"
      },
      {
        "type": "ul",
        "items": [
          "Cables, switches, sockets and data points",
          "Water or drainage pipes, especially next to kitchens and bathrooms",
          "Air-conditioning pipes or condensate drains",
          "Wall-hung items fixed through from the other side"
        ]
      },
      {
        "type": "p",
        "text": "Have the right trades disconnect and reroute these before the boards come off."
      },
      {
        "type": "h2",
        "text": "Fire-rated partitions"
      },
      {
        "type": "p",
        "text": "Some gypsum walls are built to resist fire, for example between units, along corridors or around stairs and risers. They often use special boards and can look like any other partition. Check with building management before removing or cutting any wall that may be part of the building’s fire protection."
      },
      {
        "type": "h2",
        "text": "Dust, noise and waste"
      },
      {
        "type": "p",
        "text": "Gypsum removal is quieter than breaking block, but cutting and breaking boards produces fine dust that spreads easily. Seal the work area, protect nearby finishes and the route out, and clear dust regularly. Boards, studs and insulation are light but bulky, so plan bags and collections: see our [construction waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Making good afterwards"
      },
      {
        "type": "p",
        "text": "Removing a gypsum partition leaves track fixings in the floor and ceiling, a strip where the flooring stopped, and marks on neighbouring walls. See [making good after partition removal](/blog/making-good-after-partition-removal). For block walls, see [removing a non-structural block wall](/blog/non-structural-block-wall-removal); for glass, see [removing glass office partitions](/blog/glass-office-partition-removal)."
      },
      {
        "type": "h2",
        "text": "Gypsum partition checklist"
      },
      {
        "type": "ul",
        "items": [
          "Confirmed as a partition, not structure",
          "Landlord, building management and any permit approval",
          "Cables, pipes and fixings located and rerouted",
          "Fire-rated status checked with building management",
          "Work area sealed against dust; route protected",
          "Waste collection and making good agreed"
        ]
      },
      {
        "type": "p",
        "text": "Call or WhatsApp us with the location, how many partitions are coming out, their length and photos."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Articles 7 and 9 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (26) of 2007 Regulating the Relationship between Landlords and Tenants in Dubai, Article 19 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "building-demolition-process-dubai",
    "title": "How a multi-storey building is demolished in Dubai",
    "category": "Demolition",
    "excerpt": "The usual steps to demolish a multi-storey building in Dubai: tenants, permit and NOCs, utilities, hoarding, floor-by-floor strip-out, structure and clearance.",
    "answer": "Demolishing a multi-storey building in Dubai usually follows these steps: empty the building and end any tenancies properly, survey it, get the demolition permit and utility NOCs, disconnect the services, put up hoarding, strip out each floor, take down the structure in the order set in the method statement, remove the waste to designated facilities, and clear the site. Compared with a villa, the height, the neighbours and the roads around the building make protection and sequencing the main challenge.",
    "image": "/media/svc-building.jpg",
    "imageAlt": "Concrete building frame standing on a cleared plot with the Dubai skyline behind",
    "publishedAt": "2026-12-24",
    "relatedServices": [
      "partial-and-complete-building-demolition",
      "roof-demolition",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for owners, developers and project managers planning to demolish an apartment block, office building or other multi-storey building in Dubai. It gives the usual order of work and links to the detailed guides for each step. For villas, see [how villa demolition works, step by step](/blog/villa-demolition-process-dubai). For the work itself, see our [partial and complete building demolition service](/services/partial-and-complete-building-demolition)."
      },
      {
        "type": "h2",
        "text": "Step 1: empty the building"
      },
      {
        "type": "p",
        "text": "A building with tenants cannot be demolished until its leases have ended properly. The tenancy law sets the grounds and the notice: see [ending tenancies before demolishing a building](/blog/evict-tenants-for-demolition-dubai). Older buildings may also be affected by the 2026 building safety law: see the [building quality and safety certificate](/blog/building-quality-safety-certificate-dubai)."
      },
      {
        "type": "h2",
        "text": "Step 2: survey the building"
      },
      {
        "type": "p",
        "text": "Before any work, the building should be surveyed: its structure, its services, its neighbours and anything hazardous inside it. Drawings, if they exist, help. After a fire, see [demolishing a fire-damaged building](/blog/fire-damaged-building-demolition-dubai)."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Step 3: permit, NOCs and method statement"
      },
      {
        "type": "p",
        "text": "No demolition may start without a permit ([Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html), Articles 3 and 4). For mechanical demolition in Dubai Development Authority areas, the [demolition permit](https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit) asks for documents including a hoarding layout, a method statement, a study of the impact on neighbouring buildings and NOCs from DEWA and the telecom provider (checked December 2026). See the [demolition permit in Dubai](/blog/demolition-permit-dubai) and [demolition method statement in Dubai](/blog/demolition-method-statement-dubai)."
      },
      {
        "type": "h2",
        "text": "Step 4: disconnect the services"
      },
      {
        "type": "p",
        "text": "Every service to the building is disconnected before the structure is touched: electricity, water, gas, telecom and any others. See [disconnecting utilities before demolition](/blog/disconnect-utilities-before-demolition-dubai)."
      },
      {
        "type": "h2",
        "text": "Step 5: hoarding and protection"
      },
      {
        "type": "p",
        "text": "Dubai’s waste management law requires temporary fences around construction and demolition sites so that waste does not scatter beyond them ([Law No. (18) of 2024](https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html), Article 7). For a tall building, protection usually goes further: covered walkways or closures for pavements, screens or netting on the facade, and protection for neighbouring buildings, as set out in the method statement."
      },
      {
        "type": "h2",
        "text": "Step 6: strip out floor by floor"
      },
      {
        "type": "p",
        "text": "Fittings, finishes, partitions, ceilings, doors and windows are normally removed first, floor by floor. This lightens the structure, lets materials be separated, and leaves the structural frame ready for demolition."
      },
      {
        "type": "h2",
        "text": "Step 7: take down the structure"
      },
      {
        "type": "p",
        "text": "The structure comes down in the sequence the method statement sets, usually from the top, with debris controlled so nothing falls outside the protected area. Local Order No. 3 of 1999 deals with the safety of workers, passers-by and neighbouring property, and makes the contractor and the supervising engineer jointly liable (Articles 16 and 19)."
      },
      {
        "type": "h2",
        "text": "Step 8: remove the waste and clear the site"
      },
      {
        "type": "p",
        "text": "A multi-storey building produces a very large volume of heavy waste. Dubai Municipality’s [guidelines](https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf) require it to be carried in registered, covered vehicles to designated facilities, with a weight receipt for each trip. When the works finish, the contractor must remove the debris and construction waste (Local Order No. 3 of 1999, Article 24). Agree in advance what level the site is left at: see [planning for construction waste](/blog/planning-for-construction-waste)."
      },
      {
        "type": "h2",
        "text": "How is this different from a villa?"
      },
      {
        "type": "ul",
        "items": [
          "Tenancies: several leases, each with its own notice",
          "Height: more protection for pavements, roads and the facade",
          "Neighbours: buildings are often closer, so the impact study matters more, and [basements](/blog/demolishing-building-with-basement-dubai) add retaining walls to plan for",
          "Volume: far more waste, so loading and vehicle access need planning (for warehouses, see [industrial building demolition](/blog/industrial-building-demolition-planning-dubai))",
          "Programme: more floors to strip and a longer structural phase"
        ]
      },
      {
        "type": "h2",
        "text": "Building demolition checklist"
      },
      {
        "type": "ol",
        "items": [
          "Tenancies ended properly; building empty and secured",
          "Survey, including for hazardous materials",
          "Permit, utility NOCs and method statement",
          "All services disconnected",
          "Hoarding and protection for pavements, roads and neighbours",
          "Floor-by-floor strip-out",
          "Structural demolition in the approved sequence",
          "Waste removed with receipts; site cleared to the agreed level"
        ]
      },
      {
        "type": "p",
        "text": "Planning a building demolition? Call or WhatsApp us with the location, the number of floors and the planned start date. For roofs only, see [roof demolition](/services/roof-demolition)."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3, 4, 16, 19 and 24 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Demolition Permit",
            "url": "https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (18) of 2024 Regulating Waste Management in Dubai, Article 7 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "adding-a-floor-to-a-villa-roof-works-dubai",
    "title": "Adding a floor to a villa in Dubai: the roof works",
    "category": "Planning",
    "excerpt": "What happens to the roof when a floor is added to a villa in Dubai: whether the structure can take it, approvals, keeping or removing the roof, and protection.",
    "answer": "Adding a floor to a villa in Dubai starts with two questions: can the existing structure and foundations carry another storey, and do the plot’s rules allow it? A structural engineer answers the first and the authority and master developer the second. Only then is the roof planned: often the existing slab becomes the new floor, with the parapets, waterproofing, screed and roof equipment stripped off, but sometimes the roof has to be removed. Either way, it is construction work that needs a permit.",
    "image": "/media/svc-roof.jpg",
    "imageAlt": "Flat concrete roof with a section cut away to expose the reinforcement, the Dubai skyline in haze behind",
    "publishedAt": "2026-12-24",
    "relatedServices": [
      "roof-demolition",
      "partial-and-complete-building-demolition",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for villa owners thinking about adding a storey. It focuses on what happens to the existing roof, flat or [pitched](/blog/pitched-villa-roof-removal-dubai), which is where the demolition work in such a project sits. For the work itself, see our [roof demolition service](/services/roof-demolition), which includes roof demolition ahead of an extra storey."
      },
      {
        "type": "h2",
        "text": "Can the villa take another floor?"
      },
      {
        "type": "p",
        "text": "Only a structural engineer can say. An extra storey adds weight to the roof slab, columns, walls and foundations, and many villas were not designed for it. The engineer checks the drawings and the building, and says whether the existing structure can carry the new floor, needs strengthening, or cannot take it at all."
      },
      {
        "type": "p",
        "text": "If the answer is no, the choice may become renovating within the existing footprint or rebuilding: see [demolish or renovate your villa?](/blog/demolish-or-renovate-villa-dubai)"
      },
      {
        "type": "h2",
        "text": "Is an extra floor allowed on your plot?"
      },
      {
        "type": "p",
        "text": "Check before you design anything. The authority that regulates the plot, and in many communities the master developer, set how high and how large a villa can be. Ask your consultant or the master developer to confirm what is allowed."
      },
      {
        "type": "p",
        "text": "Adding a floor is an addition to an existing building, and [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) treats additions and modifications as construction works that need a permit (Articles 3 and 4). In Dubai Development Authority (DDA) areas, structural additions go through a building modification request ([DDA permits and NOCs](https://dda.gov.ae/en/planning-development/construction/permits-nocs), checked December 2026). See also the [villa modification permit in Dubai](/blog/villa-modification-permit-dubai)."
      },
      {
        "type": "h2",
        "text": "Keep the roof slab or remove it?"
      },
      {
        "type": "p",
        "text": "That is the engineer’s and designer’s decision. In many projects the existing roof slab becomes the floor of the new storey, so the structure stays and only what sits on top of it comes off:"
      },
      {
        "type": "ul",
        "items": [
          "Parapet walls and roof edge details",
          "Roof screed, insulation and waterproofing",
          "Air-conditioning units, water tanks, solar panels and antennas, moved by the right trades",
          "Staircase and access structures on the roof, where the design changes them"
        ]
      },
      {
        "type": "p",
        "text": "If the slab cannot be reused, for example because it is too weak or at the wrong level, part or all of the roof is demolished and rebuilt: see [replacing a damaged concrete roof](/blog/replace-damaged-concrete-roof-dubai) and [removing part of a roof for an extension](/blog/roof-removal-for-extension-dubai)."
      },
      {
        "type": "h2",
        "text": "Protecting the villa below"
      },
      {
        "type": "p",
        "text": "Once the waterproofing comes off, the rooms below are exposed to water and dust until the new floor is built. Plan temporary protection, and decide whether the family stays during the work: see [staying at home during removal work](/blog/staying-at-home-during-renovation-removal-work)."
      },
      {
        "type": "p",
        "text": "Roof work is work at height. Local Order No. 3 of 1999 deals with the safety of workers, passers-by and neighbouring property during construction works (Article 16). In summer, plan outdoor roof work around the [UAE midday break](/blog/midday-break-demolition-planning-dubai)."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Waste from the roof"
      },
      {
        "type": "p",
        "text": "Screed, parapets and waterproofing produce heavy waste that has to come down safely and leave the plot. See our [construction waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "h2",
        "text": "Extra floor checklist"
      },
      {
        "type": "ul",
        "items": [
          "Structural engineer’s assessment of the existing villa",
          "Plot rules confirmed with the authority and master developer",
          "Permit for the addition",
          "Decision: reuse the roof slab or remove it",
          "Roof equipment disconnected and moved",
          "Temporary weather protection and safety at height planned",
          "Waste route and collection agreed"
        ]
      },
      {
        "type": "p",
        "text": "Call or WhatsApp us with the community, the engineer’s drawings if you have them, and photos of the roof."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3, 4 and 16 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Construction permits and NOCs (Building Modification Permit)",
            "url": "https://dda.gov.ae/en/planning-development/construction/permits-nocs",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "gypsum-bulkhead-cove-ceiling-removal",
    "title": "Removing gypsum bulkheads and cove ceilings: what to check",
    "category": "Removal",
    "excerpt": "Before a gypsum bulkhead or cove ceiling comes down: what it may be hiding, such as AC units, ducts, drains and lighting drivers, fire safety and making good.",
    "answer": "Gypsum bulkheads and cove ceilings often exist to hide something: air-conditioning units and ducts, condensate drains, sprinkler pipes, cables, or the drivers for cove lighting. Before one is removed, find out what is inside, have the right trades disconnect or reroute it, and decide whether the services will be boxed in again, exposed or moved. Check the effect on fire-safety equipment, and plan how the flat ceiling will meet the walls once the feature has gone.",
    "image": "/media/svc-ceiling.jpg",
    "imageAlt": "Office ceiling partly removed, exposing pipes, ducts and cables above",
    "publishedAt": "2026-12-23",
    "relatedServices": [
      "ceiling-and-false-ceiling-removal",
      "interior-demolition-and-strip-out",
      "wall-and-partition-demolition"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for homeowners, tenants and fit-out managers removing a gypsum bulkhead, a dropped ceiling section, a coffer or a cove lighting feature (for cornices, domes and ceiling roses, see [decorative gypsum ceilings](/blog/decorative-gypsum-ceiling-cornice-removal)). It covers what these features usually hide, coordination with other trades, fire safety, permits and making good. For the removal itself, see our [ceiling and false ceiling removal service](/services/ceiling-and-false-ceiling-removal)."
      },
      {
        "type": "h2",
        "text": "What do bulkheads and coves usually hide?"
      },
      {
        "type": "ul",
        "items": [
          "Air-conditioning units, such as fan coil or ducted units, and their ducts and diffusers",
          "Condensate drain lines from the air-conditioning",
          "Water, drainage or sprinkler pipes",
          "Cable trays, wiring and data cabling",
          "Drivers and transformers for cove and strip lighting"
        ]
      },
      {
        "type": "p",
        "text": "Look through an access panel, or open a small inspection hole, before deciding. A bulkhead that hides an air-conditioning unit cannot simply be removed without a plan for the unit. For the flat grid ceiling around it, see [taking out a tile-and-grid ceiling](/blog/tile-and-grid-ceiling-removal-planning)."
      },
      {
        "type": "h2",
        "text": "Who handles the services inside?"
      },
      {
        "type": "p",
        "text": "The right trades, before the gypsum comes down. An electrician makes lighting and cables safe, and the air-conditioning contractor disconnects, protects or relocates units, ducts and drain lines. Decide in advance whether services will be boxed in again, left exposed or moved elsewhere, because that changes the design and the cost."
      },
      {
        "type": "p",
        "text": "In an apartment or office building, some pipes and ducts may serve other units and are common parts of the building ([Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), Article 7). Ask building management before touching anything shared."
      },
      {
        "type": "h2",
        "text": "What about fire safety?"
      },
      {
        "type": "p",
        "text": "Sprinkler heads, smoke detectors and emergency lighting are sometimes fitted into bulkheads. Moving or removing them affects the building’s fire system, so involve building management and its fire-safety contractor first. Even offices and shops exempt from Dubai Municipality’s decoration works permit must still meet Civil Defence requirements ([Administrative Resolution No. (85) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html), Article 4)."
      },
      {
        "type": "h2",
        "text": "Does it need a permit?"
      },
      {
        "type": "p",
        "text": "For offices, shops and other commercial units larger than 100 square metres, Dubai Municipality requires a decoration works permit ([Administrative Resolution No. (85) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html)). In Dubai Development Authority areas, interior works go through DDA’s [fit-out permit](https://dda.gov.ae/en/planning-development/construction/permits-nocs). In apartments, building management sets the procedure. See our guide to the [decoration works permit](/blog/decoration-works-permit-dubai)."
      },
      {
        "type": "h2",
        "text": "Making good after the feature comes down"
      },
      {
        "type": "p",
        "text": "Removing a bulkhead or cove leaves a step or gap where it met the main ceiling and the walls, and fixings in the slab. Plan whether the main ceiling is extended across, patched or replaced, and agree who does the finishing. For a full ceiling change, see [taking down a false ceiling during a refit](/blog/taking-down-a-false-ceiling); for an open look, see [removing a false ceiling for an exposed ceiling](/blog/false-ceiling-removal-exposed-ceiling)."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Bulkhead and cove checklist"
      },
      {
        "type": "ul",
        "items": [
          "Contents checked through an access panel or inspection hole",
          "Lighting and cables made safe by an electrician",
          "Air-conditioning units, ducts and drains disconnected or relocated",
          "Fire-safety equipment handled with building management",
          "Permit and building management approval checked",
          "Ceiling junctions and finishing agreed"
        ]
      },
      {
        "type": "p",
        "text": "Call or WhatsApp us with the location, photos of the bulkhead or cove, and anything you know about what is inside."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Article 7 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Administrative Resolution No. (85) of 2019 Concerning the Licensing of Decoration Works, Article 4 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Construction permits and NOCs (Fit-Out Permit)",
            "url": "https://dda.gov.ae/en/planning-development/construction/permits-nocs",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "staying-at-home-during-renovation-removal-work",
    "title": "Staying at home during removal work: what to plan",
    "category": "Planning",
    "excerpt": "Can you stay at home while tiles, walls or a kitchen are removed? What to plan for dust, noise, utilities, children and pets, and when moving out is better.",
    "answer": "You can often stay at home during smaller removal jobs, but it needs planning. The work area should be sealed off, with a safe route for the workers that the household does not share, and children and pets kept well away. Expect noise, dust, and days without a kitchen, a bathroom or some utilities. For a whole-home strip-out, long noisy work, or anyone in the household with breathing problems, moving out for the worst part is usually easier.",
    "image": "/media/blog-enquiry.jpg",
    "imageAlt": "Architectural floor plan and pencils on a concrete surface",
    "publishedAt": "2026-12-23",
    "relatedServices": [
      "interior-demolition-and-strip-out",
      "floor-and-wall-tile-removal",
      "wall-and-partition-demolition"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for households planning to live at home while tiles, walls, ceilings, a kitchen or a bathroom are removed. It covers whether staying is realistic, how to separate the work from daily life, and when it is better to move out. For the neighbours and common areas in an apartment building, see [preparing an occupied building for demolition works](/blog/preparing-occupied-building-for-demolition-works)."
      },
      {
        "type": "h2",
        "text": "Is it realistic to stay?"
      },
      {
        "type": "p",
        "text": "It depends on the size of the job and the household. Staying usually works when:"
      },
      {
        "type": "ul",
        "items": [
          "Only one or two rooms are affected, and they can be closed off",
          "There is still a working bathroom and somewhere to prepare food",
          "The noisiest work lasts a few days, not weeks",
          "No one at home is very young, elderly or sensitive to dust"
        ]
      },
      {
        "type": "p",
        "text": "For a whole-home strip-out, see [villa strip-out before renovation](/blog/villa-strip-out-before-renovation): moving out for at least the removal stage is often simpler."
      },
      {
        "type": "h2",
        "text": "How do you keep the work separate from daily life?"
      },
      {
        "type": "ul",
        "items": [
          "Seal the work area with sheeting at doorways and keep its doors closed",
          "Agree a route for workers and debris that the household does not use",
          "Clear the work area and nearby rooms of furniture and belongings",
          "Cover anything that stays nearby, and protect floors along the route",
          "Agree with the contractor how air-conditioning in the work area is handled, so dust is not spread through the home"
        ]
      },
      {
        "type": "h2",
        "text": "Dust and noise"
      },
      {
        "type": "p",
        "text": "Breaking tiles, block or screed is loud and dusty. Ask the contractor when the noisiest days will be, and plan to be out then if you can. Clean regularly outside the work area, and ventilate the home once the dusty work stops. If anyone has asthma or another breathing condition, take extra care to keep them away from dust."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Utilities, kitchen and bathroom"
      },
      {
        "type": "p",
        "text": "Water, power or gas may be off in parts of the home while work is under way, and a kitchen or bathroom may be out of use for days. Agree the dates in advance, keep at least one working bathroom if you are staying, and set up a temporary food area. See [bathroom strip-out before renovation](/blog/bathroom-strip-out-before-renovation) and [removing a kitchen and built-in joinery](/blog/kitchen-and-joinery-removal-before-refit)."
      },
      {
        "type": "h2",
        "text": "Children, pets and safety"
      },
      {
        "type": "p",
        "text": "A work area holds tools, broken material, cables and open floors. Keep children and pets out completely, and agree with the contractor that tools and debris never sit outside the work area. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) deals with the safety of workers, passers-by and neighbouring property during construction works (Article 16)."
      },
      {
        "type": "h2",
        "text": "In an apartment: the building’s rules"
      },
      {
        "type": "p",
        "text": "Building management usually sets working hours, lift use and debris removal, and occupiers must follow the building’s rules ([Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), Article 6). Those rules decide when the noisy work can happen, which in turn affects whether staying at home is practical."
      },
      {
        "type": "h2",
        "text": "Staying at home checklist"
      },
      {
        "type": "ul",
        "items": [
          "Scope small enough to close off; one bathroom and a food area still usable",
          "Work area sealed; separate route for workers and debris",
          "Noisiest days known in advance",
          "Children, pets and anyone sensitive to dust kept away",
          "Utility shut-off dates agreed",
          "Building rules on hours and debris checked"
        ]
      },
      {
        "type": "p",
        "text": "For roof work, see [replacing a damaged concrete roof](/blog/replace-damaged-concrete-roof-dubai). Planning removal work at home? Call or WhatsApp us with the location, the rooms involved and whether you will be living there during the work."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Article 16 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Article 6 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "non-structural-block-wall-removal",
    "title": "Removing a non-structural block wall: what to plan",
    "category": "Removal",
    "excerpt": "What to plan before a non-structural block wall comes down: confirming it carries no load, permission, dust and noise, debris volume, ties and making good.",
    "answer": "A non-structural block wall is heavier, dustier and noisier to remove than a gypsum partition, and it produces far more debris. Before it comes down, have it confirmed as non-structural, get the permissions, find any cables or pipes inside it, and check where it is tied into other walls or columns. Plan dust control, how the broken blockwork leaves the building, and how the floor, ceiling and neighbouring walls will be made good.",
    "image": "/media/contact.jpg",
    "imageAlt": "Bare concrete wall and floor lit by a band of sunlight",
    "publishedAt": "2026-12-23",
    "relatedServices": [
      "wall-and-partition-demolition",
      "interior-demolition-and-strip-out",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for apartment and villa owners, landlords and office managers removing an internal block wall that is not part of the structure. It covers how to be sure, permission, what makes block different from gypsum, and what to plan. For the work itself, see our [wall and partition demolition service](/services/wall-and-partition-demolition), which includes internal block walls that are not part of the structure."
      },
      {
        "type": "h2",
        "text": "How do you know the block wall is not structural?"
      },
      {
        "type": "p",
        "text": "Only a structural engineer can confirm it, from the drawings and a site check. A block wall can look like a simple divider and still carry a slab or a beam, especially in villas. Do not rely on its thickness or on a contractor’s guess: see [is that wall load-bearing?](/blog/load-bearing-wall-dubai)"
      },
      {
        "type": "p",
        "text": "In an apartment building, the unit includes its non-load-bearing internal walls, while structural walls are common parts of the building ([Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), Articles 7 and 9). That is why the engineer’s confirmation matters before any approval."
      },
      {
        "type": "h2",
        "text": "Whose permission do you need?"
      },
      {
        "type": "p",
        "text": "Even a non-structural wall usually needs agreement first. A tenant needs the landlord’s permission and any licences the authorities require ([Law No. (26) of 2007](https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html), Article 19), and building management will have its own procedure. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) treats modifications and demolition as construction works that need a permit (Articles 3 and 4). See [partition wall removal permission](/blog/partition-wall-removal-permission-dubai)."
      },
      {
        "type": "h2",
        "text": "What makes block different from gypsum?"
      },
      {
        "type": "ul",
        "items": [
          "Weight: broken blockwork is heavy, so debris has to be bagged in manageable loads",
          "Dust: breaking block and mortar produces much more dust than [cutting gypsum board](/blog/gypsum-partition-removal-planning)",
          "Noise: removal is loud, so building rules on noisy-work hours matter",
          "Debris volume: a single wall can fill many bags, which affects lift use and waste collection",
          "Ties: block walls are often tied into neighbouring walls or columns, leaving more to repair"
        ]
      },
      {
        "type": "h2",
        "text": "What to check inside and around the wall"
      },
      {
        "type": "p",
        "text": "Block walls often carry cables, switches, sockets and sometimes pipes buried in chases. Have them located, disconnected and rerouted by the right trades before removal. Check what sits on or against the wall too: wall-hung units, tiling, skirting and anything fixed through it from the other side."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "How is a block wall taken down safely?"
      },
      {
        "type": "p",
        "text": "Usually from the top down, course by course, so that nothing falls unpredictably, with the floor protected and the area kept clear of other people. The junctions with the ceiling, neighbouring walls and columns are cut carefully to limit damage. Local Order No. 3 of 1999 deals with the safety of workers, passers-by and neighbouring property (Article 16)."
      },
      {
        "type": "h2",
        "text": "Debris and making good"
      },
      {
        "type": "p",
        "text": "When the works finish, the contractor must remove the debris and construction waste (Local Order No. 3 of 1999, Article 24). Plan lift slots, how bags are carried out and when they are collected: see our [construction waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "p",
        "text": "Removing a block wall leaves a strip of floor, scars on the ceiling and neighbouring walls, and a gap in the skirting. See [making good after partition removal](/blog/making-good-after-partition-removal). If you only need a doorway, see [making an opening in a wall](/blog/make-opening-in-wall-dubai)."
      },
      {
        "type": "h2",
        "text": "Block wall checklist"
      },
      {
        "type": "ul",
        "items": [
          "Engineer’s written confirmation that the wall is not structural",
          "Landlord, building management and any permit approval",
          "Cables, pipes and fixings located and rerouted",
          "Dust control and noisy-work hours agreed",
          "Floor and route protected; debris bagged in manageable loads",
          "Waste collection and making good agreed"
        ]
      },
      {
        "type": "p",
        "text": "Call or WhatsApp us with the location, the wall’s length and height, the engineer’s confirmation if you have it, and photos."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Articles 7 and 9 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (26) of 2007 Regulating the Relationship between Landlords and Tenants in Dubai, Article 19 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
            "checked": "December 2026"
          },
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3, 4, 16 and 24 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "strip-out-handover-to-fit-out",
    "title": "After the strip-out: handing over to the fit-out contractor",
    "category": "Planning",
    "excerpt": "What to check when a strip-out finishes and the fit-out contractor takes over: debris cleared, services made safe and labelled, surfaces, records and sign-off.",
    "answer": "When a strip-out finishes and the fit-out contractor takes over, walk the space together and check four things: that all debris and waste have gone, that every service left behind is capped, made safe and labelled, that the floors, walls and ceilings are in the agreed condition, and that the paperwork is complete, including waste receipts and any permit records. Record the handover in writing with photos, so any later damage or missing work is clearly someone’s responsibility.",
    "image": "/media/hero-poster.jpg",
    "imageAlt": "Empty concrete building floor with columns, beams and window openings, lit by low sun",
    "publishedAt": "2026-12-22",
    "relatedServices": [
      "interior-demolition-and-strip-out",
      "ceiling-and-false-ceiling-removal",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for owners, tenants and project managers whose space is being stripped out ahead of a new fit-out. It covers what to check at the handover between the two contractors, so the fit-out starts on time and nothing is missed. For handing a unit back to a landlord instead, see [office strip-out at lease end](/blog/office-strip-out-lease-end-dubai)."
      },
      {
        "type": "p",
        "text": "For the strip-out itself, see our [interior demolition and strip-out service](/services/interior-demolition-and-strip-out)."
      },
      {
        "type": "h2",
        "text": "Why does the handover matter?"
      },
      {
        "type": "p",
        "text": "Because it is where responsibility changes hands. Anything left unfinished, unsafe or undocumented at this point becomes a dispute later: who removes leftover debris, who repairs a damaged slab, who reconnects a service that was cut, especially after a [fire-damage strip-out](/blog/strip-out-after-fire-damage). A short, written handover avoids most of that, and matters most when a deadline is fixed, such as the start of term after a [school holiday strip-out](/blog/school-nursery-strip-out-holidays)."
      },
      {
        "type": "h2",
        "text": "Has all the debris gone?"
      },
      {
        "type": "p",
        "text": "It should have. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) makes the contractor responsible for removing debris and construction waste when the works finish (Article 24). Check corners, risers, ceiling voids and the route out, not just the open floor. Ask for the weight receipts for the waste: Dubai Municipality’s [guidelines](https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf) require one for each trip."
      },
      {
        "type": "h2",
        "text": "Are the services safe and labelled?"
      },
      {
        "type": "p",
        "text": "Every service left in the space should be in a known, safe state:"
      },
      {
        "type": "ul",
        "items": [
          "Electrical circuits isolated or made safe, and cable ends terminated",
          "Water and drainage pipes capped, with no leaks",
          "Air-conditioning ducts and connections capped or protected",
          "Fire-safety equipment in the state agreed with building management",
          "Everything that must stay live clearly labelled"
        ]
      },
      {
        "type": "p",
        "text": "In a shared building, risers and services serving other units are common parts ([Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), Article 7), so confirm with building management that nothing shared was disturbed. See [disconnecting utilities before demolition](/blog/disconnect-utilities-before-demolition-dubai)."
      },
      {
        "type": "h2",
        "text": "Are the surfaces in the agreed condition?"
      },
      {
        "type": "p",
        "text": "Check the floor, walls and ceiling against what was agreed before the strip-out: adhesive removed or not, fixings cut back, holes filled, the slab undamaged. Note anything that looks like damage caused during the strip-out, such as cracks, cut services or broken edges, before the fit-out contractor starts work over it."
      },
      {
        "type": "h2",
        "text": "Is the paperwork complete?"
      },
      {
        "type": "ul",
        "items": [
          "Waste receipts for each trip",
          "Any permit, NOC or building management approval for the strip-out, and its closure if required",
          "Records of services disconnected, and by whom",
          "Drawings or notes of anything unexpected found during the work"
        ]
      },
      {
        "type": "p",
        "text": "For offices and shops larger than 100 square metres, the decoration works permit system also has a completion step: see our guide to the [decoration works permit](/blog/decoration-works-permit-dubai)."
      },
      {
        "type": "h2",
        "text": "Recording the handover"
      },
      {
        "type": "p",
        "text": "Walk the space with both contractors, or their representatives, and the client. Photograph every area, list any snags and who will fix them, and have each party sign the record. Agree a date by which open items will be closed."
      },
      {
        "type": "h2",
        "text": "Handover checklist"
      },
      {
        "type": "ul",
        "items": [
          "All debris and waste removed, including voids and risers",
          "Services capped, made safe and labelled; shared services undisturbed",
          "Surfaces in the agreed condition; any damage recorded",
          "Waste receipts and permit records handed over",
          "Joint walkthrough with photos; snags listed; record signed"
        ]
      },
      {
        "type": "p",
        "text": "Planning a strip-out ahead of a fit-out? Call or WhatsApp us with the location, the area and the fit-out start date. For walls and ceilings, see [wall and partition demolition](/services/wall-and-partition-demolition) and [ceiling and false ceiling removal](/services/ceiling-and-false-ceiling-removal)."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Article 24 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Article 7 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "office-carpet-vinyl-flooring-removal",
    "title": "Removing office carpet and vinyl flooring: what to plan",
    "category": "Removal",
    "excerpt": "What to plan before office carpet or vinyl comes up: carpet tiles vs broadloom, adhesive residue, what is underneath, raised floors, permits and the waste.",
    "answer": "Office carpet and vinyl removal is usually quick to do but easy to under-plan. Carpet tiles lift off, while broadloom carpet and vinyl are glued down and leave adhesive that may need scraping or grinding before a new floor goes down. Check what is underneath, such as screed, old tiles or a raised access floor, agree what condition the floor must be left in for the next finish or the landlord, and plan how the bulky waste leaves the building.",
    "image": "/media/services-header.jpg",
    "imageAlt": "Open-plan office floor stripped back to bare concrete, with columns and overhead cable trays",
    "publishedAt": "2026-12-22",
    "relatedServices": [
      "interior-demolition-and-strip-out",
      "floor-and-wall-tile-removal",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for office tenants and facility managers replacing floor coverings or handing an office back. It covers the common types of office flooring, adhesive, what is underneath, permits and the waste. For the work itself, see our [interior demolition and strip-out service](/services/interior-demolition-and-strip-out), which includes flooring."
      },
      {
        "type": "h2",
        "text": "Carpet tiles, broadloom or vinyl?"
      },
      {
        "type": "ul",
        "items": [
          "Carpet tiles are usually laid loose or with a tackifier, and lift off one by one. They are the quickest to remove and can sometimes be reused.",
          "Broadloom carpet comes in large rolls and is usually glued down or stretched over gripper strips and underlay, so it has to be cut into strips to remove.",
          "Vinyl sheet and luxury vinyl tiles are normally fully bonded with adhesive and come up with scraping."
        ]
      },
      {
        "type": "p",
        "text": "If you are not sure, lift a corner in a quiet spot or ask the building for the original fit-out drawings. The same choices come up in [hotel room strip-outs](/blog/hotel-room-strip-out-dubai)."
      },
      {
        "type": "h2",
        "text": "What about the adhesive?"
      },
      {
        "type": "p",
        "text": "Glued carpet and vinyl leave adhesive on the floor. Whether it must come off depends on the next finish: some new floors can go over a thin, firm residue, others need a clean, smooth surface, which can mean scraping, grinding or a levelling compound (for resin floors, see [removing epoxy and resin floor coatings](/blog/epoxy-resin-floor-coating-removal)). Agree the required condition with the next flooring contractor, or with the landlord for a handback, before you get quotes."
      },
      {
        "type": "h2",
        "text": "What is under the flooring?"
      },
      {
        "type": "p",
        "text": "Usually the screed or the concrete slab. In some offices, there is an older floor underneath, such as tiles or an earlier vinyl, which may need to come up too. Older materials can need checking before they are disturbed."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h3",
        "text": "Raised access floors"
      },
      {
        "type": "p",
        "text": "Many offices have a raised access floor of removable panels on pedestals, with cables and floor boxes beneath. Carpet tiles lift off the panels without disturbing them. Removing or altering the raised floor itself is a separate job: say whether it stays, and make sure cables and floor boxes beneath are made safe by an electrician first."
      },
      {
        "type": "h2",
        "text": "Does flooring removal need approval?"
      },
      {
        "type": "p",
        "text": "It can. For offices larger than 100 square metres, Dubai Municipality requires a decoration works permit for decoration works ([Administrative Resolution No. (85) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html)). The resolution does not list flooring by name, but [Gulf News reported](https://gulfnews.com/uae/want-to-change-home-decor-in-dubai-you-may-need-this-permit-from-dubai-municipality-1.96093294) in 2023 that DM’s permit covers flooring. "
      },
      {
        "type": "p",
        "text": "In Dubai Development Authority areas, interior works go through DDA’s [fit-out permit](https://dda.gov.ae/en/planning-development/construction/permits-nocs). Building management will also have rules on working hours and access. See our guide to the [decoration works permit](/blog/decoration-works-permit-dubai)."
      },
      {
        "type": "h2",
        "text": "Handing the office back"
      },
      {
        "type": "p",
        "text": "If the flooring is coming out for a handback, check what the lease requires. [Law No. (26) of 2007](https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html) asks tenants to return the property in the condition received, apart from ordinary wear and tear (Article 21), and not to remove improvements unless agreed with the landlord (Article 23). The landlord may want the flooring left in place, or a bare and clean floor. See [office strip-out at lease end](/blog/office-strip-out-lease-end-dubai)."
      },
      {
        "type": "h2",
        "text": "Waste and access"
      },
      {
        "type": "p",
        "text": "Carpet and underlay are light but bulky, and rolled broadloom is heavy. Plan service lift slots, protection for lifts and corridors, and how the waste leaves the building. See our [construction waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "h2",
        "text": "Office flooring checklist"
      },
      {
        "type": "ul",
        "items": [
          "Type of flooring confirmed in a test area",
          "Required condition of the floor agreed with the next contractor or the landlord",
          "Older flooring underneath checked before it is disturbed",
          "Raised floor: stays or not; cables and floor boxes made safe",
          "Permit and building management approval checked",
          "Lift slots, protection and waste collection booked"
        ]
      },
      {
        "type": "p",
        "text": "For tiles, see [floor and wall tile removal](/services/floor-and-wall-tile-removal). Call or WhatsApp us with the location, the floor area, the type of flooring and photos."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Administrative Resolution No. (85) of 2019 Concerning the Licensing of Decoration Works (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html",
            "checked": "December 2026"
          },
          {
            "label": "Gulf News, Dubai Municipality permit for units over 100 sqm (news context, 2023)",
            "url": "https://gulfnews.com/uae/want-to-change-home-decor-in-dubai-you-may-need-this-permit-from-dubai-municipality-1.96093294",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Construction permits and NOCs (Fit-Out Permit)",
            "url": "https://dda.gov.ae/en/planning-development/construction/permits-nocs",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (26) of 2007 Regulating the Relationship between Landlords and Tenants in Dubai, Articles 21 and 23 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "glass-office-partition-removal",
    "title": "Removing glass office partitions: what to plan",
    "category": "Removal",
    "excerpt": "What to plan before glass office partitions come out: handling the glass safely, doors and hardware, tracks and fixings, reuse, approvals and making good.",
    "answer": "Glass office partitions come out in a different way from gypsum walls: the glass panels, doors and frames are dismantled rather than broken, and each heavy panel has to be handled and carried out safely. Plan whether any system can be reused, who disconnects access control, power and data in the frames, how the ceiling and floor tracks will be made good, and how the glass will leave the building. In a commercial unit, check the permit position and building management’s rules first.",
    "image": "/media/svc-partition.jpg",
    "imageAlt": "Open office floor where internal partitions have been taken down",
    "publishedAt": "2026-12-22",
    "relatedServices": [
      "wall-and-partition-demolition",
      "interior-demolition-and-strip-out",
      "ceiling-and-false-ceiling-removal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for office tenants, facility managers and fit-out managers taking out glazed meeting rooms, glass fronts and system partitions. It covers what is different about glass, the order of work, reuse, approvals and what is left behind. For the work itself, see our [wall and partition demolition service](/services/wall-and-partition-demolition), which includes glazed and system office partitions."
      },
      {
        "type": "h2",
        "text": "Why is glass different from other partitions?"
      },
      {
        "type": "p",
        "text": "A gypsum or block partition can be broken up where it stands. A glass partition is a set of large, heavy panels held in frames or clamps, and it has to be taken apart in the reverse order of how it was installed. Toughened glass can shatter suddenly into small pieces if its edge is struck, so panels are supported, lifted and moved, never knocked out."
      },
      {
        "type": "h2",
        "text": "What does a glass partition usually include?"
      },
      {
        "type": "ul",
        "items": [
          "Glass panels, single or double glazed, sometimes with manifestation film or blinds",
          "Head and floor tracks, or clamps and channels",
          "Glass or framed doors, with hinges, floor springs, locks and handles",
          "Access control readers, door contacts and their cabling",
          "Sockets, switches and data points built into the framing"
        ]
      },
      {
        "type": "p",
        "text": "Ask an electrician or the access control provider to disconnect and make safe anything powered before dismantling starts."
      },
      {
        "type": "h2",
        "text": "Can the partition system be reused?"
      },
      {
        "type": "p",
        "text": "Sometimes. Demountable system partitions are designed to be taken down and reinstalled, and doors and hardware are often worth keeping. Careful dismantling to keep panels intact takes longer than removal for disposal, so decide before work starts what should be saved, labelled and stored, and where it will go."
      },
      {
        "type": "h2",
        "text": "Moving the glass safely"
      },
      {
        "type": "p",
        "text": "Large glass panels need enough people or lifting aids to carry them, a clear route, and protection for lifts, corridors and doors along the way. Plan whether panels will leave whole or be broken down safely in a controlled area. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) deals with the safety of workers, passers-by and neighbouring property during construction works (Article 16)."
      },
      {
        "type": "p",
        "text": "Broken glass must be bagged or boxed so it cannot cut anyone handling the waste. See our [construction waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "h2",
        "text": "Do you need approval?"
      },
      {
        "type": "p",
        "text": "Often. If you rent, the landlord’s permission and any licences the authorities require come first ([Law No. (26) of 2007](https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html), Article 19). For offices larger than 100 square metres, Dubai Municipality requires a decoration works permit for decoration works ([Administrative Resolution No. (85) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html)), and in Dubai Development Authority areas interior works go through DDA’s [fit-out permit](https://dda.gov.ae/en/planning-development/construction/permits-nocs). Our guide to [partition wall removal permission](/blog/partition-wall-removal-permission-dubai) explains who has to agree."
      },
      {
        "type": "p",
        "text": "Glass doors are sometimes part of a fire exit route or have fire-rated frames. Check with building management before removing any door on an escape route."
      },
      {
        "type": "h2",
        "text": "What is left behind?"
      },
      {
        "type": "p",
        "text": "Head tracks leave fixings and a line in the ceiling; floor tracks leave fixings and a gap or a different finish in the flooring. Plan who makes these good and to what standard: see [making good after partition removal](/blog/making-good-after-partition-removal). For ceilings, see [ceiling and false ceiling removal](/services/ceiling-and-false-ceiling-removal)."
      },
      {
        "type": "h2",
        "text": "Glass partition checklist"
      },
      {
        "type": "ul",
        "items": [
          "Landlord, building management and any permit approval in place",
          "Power, data and access control disconnected and made safe",
          "Decision on what is reused, labelled and stored",
          "Route protected; enough people or lifting aids for each panel",
          "Doors on escape routes checked with building management",
          "Broken glass bagged safely; waste collection agreed",
          "Making good of tracks and fixings agreed"
        ]
      },
      {
        "type": "p",
        "text": "Call or WhatsApp us with the location, the number of rooms or runs of glazing, and photos. For a whole office, see [office strip-out at lease end](/blog/office-strip-out-lease-end-dubai)."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Article 16 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (26) of 2007 Regulating the Relationship between Landlords and Tenants in Dubai, Article 19 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
            "checked": "December 2026"
          },
          {
            "label": "Administrative Resolution No. (85) of 2019 Concerning the Licensing of Decoration Works (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Construction permits and NOCs (Fit-Out Permit)",
            "url": "https://dda.gov.ae/en/planning-development/construction/permits-nocs",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "mall-shop-strip-out-dubai",
    "title": "Shop strip-out in a Dubai mall: what to plan",
    "category": "Planning",
    "excerpt": "What to plan for a shop strip-out in a Dubai mall: the lease and the mall operator’s rules, the permit position, night work, shopfronts, protection and waste.",
    "answer": "A shop strip-out in a Dubai mall is shaped by two sets of rules: the lease, which says what must be removed and what condition the unit is handed back in, and the mall operator’s fit-out and strip-out rules, which usually control working hours, access, noise, protection and waste removal. Shops inside a mall are exempt from Dubai Municipality’s decoration works permit, but other rules still apply. Get the operator’s approval before any work is booked.",
    "image": "/media/about-portrait.jpg",
    "imageAlt": "Tall interior with full-height glazing on one side and a single concrete column",
    "publishedAt": "2026-12-21",
    "relatedServices": [
      "interior-demolition-and-strip-out",
      "ceiling-and-false-ceiling-removal",
      "wall-and-partition-demolition"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for retailers, brand managers and fit-out managers closing or refitting a shop inside a Dubai mall. It covers the lease and the mall operator, the permit position, working hours, the shopfront, protection and waste. For the work itself, see our [interior demolition and strip-out service](/services/interior-demolition-and-strip-out)."
      },
      {
        "type": "h2",
        "text": "What does the lease ask for?"
      },
      {
        "type": "p",
        "text": "Retail leases often say exactly how a unit must be handed back, sometimes with a handback specification from the landlord. [Law No. (26) of 2007](https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html) asks the tenant to return the property in the condition received, apart from ordinary wear and tear (Article 21), and not to remove improvements unless agreed with the landlord (Article 23). Agree the scope with the mall’s leasing team in writing. Our [office strip-out handback guide](/blog/office-strip-out-lease-end-dubai) covers the handback process in more detail."
      },
      {
        "type": "h2",
        "text": "What will the mall operator require?"
      },
      {
        "type": "p",
        "text": "Malls run their own fit-out and strip-out procedures, and nothing usually starts until they approve it. Expect them to ask for:"
      },
      {
        "type": "ul",
        "items": [
          "An application with the scope of work and the contractor’s details",
          "Insurance and contractor registration, and passes for workers",
          "A method statement and risk assessment",
          "Approved working hours, often outside trading hours",
          "Booked loading bay and service corridor slots",
          "Hoarding or screening across the shopfront during the work"
        ]
      },
      {
        "type": "p",
        "text": "Ask the operator for its current rules in writing before you get quotes, so contractors can price for them."
      },
      {
        "type": "h2",
        "text": "Does a mall shop strip-out need a permit?"
      },
      {
        "type": "p",
        "text": "Not Dubai Municipality’s decoration works permit. Under [Administrative Resolution No. (85) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html), units inside a mall or trade centre are exempt from that permit whatever their size (Article 4(a)). But the exemption is not a free pass: works must still follow the other rules in Article 4(b), including Civil Defence requirements and the owner’s consent. See our guide to the [decoration works permit](/blog/decoration-works-permit-dubai)."
      },
      {
        "type": "h2",
        "text": "Working at night and around trading hours"
      },
      {
        "type": "p",
        "text": "Noisy and dusty work is usually limited to times when the mall is closed or quiet, and the strip-out has to be planned around those windows. Fewer working hours a day means more days on site, so build that into the handback date. For working in an occupied building more generally, see [preparing an occupied building for demolition works](/blog/preparing-occupied-building-for-demolition-works)."
      },
      {
        "type": "h2",
        "text": "Shopfronts, ceilings and services"
      },
      {
        "type": "p",
        "text": "The shopfront, signage and bulkhead are usually the tenant’s and come out, while the mall’s own structure, common areas and base services stay. Ceilings, lighting, air-conditioning connections and fire-safety equipment inside the unit must be handled as the mall requires: sprinklers and detectors are part of the mall’s fire system, so never disconnect them without the operator’s agreement. See [ceiling and false ceiling removal](/services/ceiling-and-false-ceiling-removal)."
      },
      {
        "type": "h2",
        "text": "Protection and waste"
      },
      {
        "type": "p",
        "text": "Protect the mall’s floors, walls and service corridors along the route, and keep debris out of public areas. Waste usually leaves through the loading bay at set times. Dubai Municipality’s [guidelines for construction and demolition waste](https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf) require it to be carried in registered, covered vehicles to designated facilities, with a weight receipt for each trip: keep copies for the handover. See our [construction waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "h2",
        "text": "Mall shop strip-out checklist"
      },
      {
        "type": "ul",
        "items": [
          "Handback scope agreed with the mall’s leasing team in writing",
          "Mall operator’s strip-out rules obtained; application approved",
          "Working hours, loading bay and service corridor slots booked",
          "Shopfront hoarding in place",
          "Fire-safety equipment handled only as the operator allows",
          "Route protected; waste removed at the permitted times",
          "Joint inspection with the mall before the lease end date"
        ]
      },
      {
        "type": "p",
        "text": "For partitions, see [wall and partition demolition](/services/wall-and-partition-demolition). Call or WhatsApp us with the mall, the unit size, the handback standard and the operator’s rules."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Administrative Resolution No. (85) of 2019 Concerning the Licensing of Decoration Works, Article 4 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (26) of 2007 Regulating the Relationship between Landlords and Tenants in Dubai, Articles 21 and 23 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "warehouse-industrial-unit-strip-out-dubai",
    "title": "Warehouse and industrial unit strip-out in Dubai",
    "category": "Planning",
    "excerpt": "What is different about stripping out a warehouse or industrial unit in Dubai: the lease, permits for industrial units, specialist items and contaminated waste.",
    "answer": "Stripping out a warehouse or industrial unit in Dubai follows the same basics as an office: the lease decides what must be removed, and Dubai’s tenancy law asks for the property back in the condition it was received, apart from wear and tear. What differs is the scale and the hazards: offices, mezzanines and racking inside the unit, heavy equipment and services, and possible contamination from oils or chemicals, which is hazardous waste with its own rules. Industrial units over 100 square metres can also need a decoration works permit.",
    "image": "/media/home-demolition.jpg",
    "imageAlt": "Large, empty industrial interior with concrete columns, steel-framed windows and overhead cable trays",
    "publishedAt": "2026-12-21",
    "relatedServices": [
      "interior-demolition-and-strip-out",
      "wall-and-partition-demolition",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for tenants, owners and facility managers clearing a warehouse, workshop or other industrial unit in Dubai, at the end of a lease or before a new use. It covers what is different from an office strip-out. For offices, see [office strip-out at lease end](/blog/office-strip-out-lease-end-dubai); for the work itself, see our [interior demolition and strip-out service](/services/interior-demolition-and-strip-out)."
      },
      {
        "type": "h2",
        "text": "What does the lease ask you to remove?"
      },
      {
        "type": "p",
        "text": "Start with the lease and any fit-out approval you received when you moved in. [Law No. (26) of 2007](https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html) asks the tenant to return the property in the condition received, except for ordinary wear and tear (Article 21), and not to remove improvements unless agreed with the landlord (Article 23). Agree the handback scope with the landlord in writing, item by item."
      },
      {
        "type": "h2",
        "text": "What is usually inside an industrial unit?"
      },
      {
        "type": "ul",
        "items": [
          "Site offices, partitions and toilets built inside the unit",
          "Mezzanine floors and storage platforms",
          "Pallet racking and shelving",
          "Machinery, equipment bases and fixed plant",
          "Extra power, compressed air or process services added by the tenant",
          "Floor markings, [resin coatings](/blog/epoxy-resin-floor-coating-removal) and fixings in the slab"
        ]
      },
      {
        "type": "p",
        "text": "Racking and mezzanines are structures in their own right, often designed and installed by specialists. Ask whether your contractor dismantles them or whether a specialist should, and make sure they are taken down in a safe order."
      },
      {
        "type": "h2",
        "text": "Does an industrial strip-out need a permit?"
      },
      {
        "type": "p",
        "text": "It can. Dubai Municipality’s [Administrative Resolution No. (85) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html) requires a decoration works permit for works in commercial, professional, industrial and office units larger than 100 square metres, applied for by an approved contractor (Articles 1 and 2). Dubai Development Authority (DDA) areas use DDA’s own [fit-out permit](https://dda.gov.ae/en/planning-development/construction/permits-nocs), so ask the authority for your area, or your contractor, whether your strip-out falls under a permit. See our guide to the [decoration works permit](/blog/decoration-works-permit-dubai)."
      },
      {
        "type": "h2",
        "text": "Services and equipment"
      },
      {
        "type": "p",
        "text": "Industrial units often have heavy power supplies, gas, compressed air and process pipework. Every service in the area must be isolated and made safe by licensed trades before anything is removed. See [disconnecting utilities before demolition](/blog/disconnect-utilities-before-demolition-dubai)."
      },
      {
        "type": "h2",
        "text": "Contaminated and hazardous waste"
      },
      {
        "type": "p",
        "text": "If the unit stored or used oils, fuels or chemicals, parts of the floor, drains, tanks or equipment may be contaminated. Dubai Municipality’s [guidelines for construction and demolition waste](https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf) treat hazardous construction waste separately: it needs a hazardous waste transport vehicle permit. Identify any contaminated material before the strip-out, and keep it apart from ordinary waste."
      },
      {
        "type": "p",
        "text": "Older industrial buildings may also contain materials such as roof or wall sheeting that need checking (see [planning the demolition of an industrial building](/blog/industrial-building-demolition-planning-dubai)). Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Waste volume and access"
      },
      {
        "type": "p",
        "text": "Industrial strip-outs produce large volumes of mixed waste: steel, timber, blockwork, insulation and packaging. Plan loading space, vehicle access and the number of loads, and keep the weight receipts the guidelines require for each trip. See our [construction waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "h2",
        "text": "Industrial strip-out checklist"
      },
      {
        "type": "ul",
        "items": [
          "Handback scope agreed with the landlord in writing",
          "Permit position checked with the authority for the area",
          "Racking and mezzanines: who dismantles them, and in what order",
          "All services isolated and made safe",
          "Contaminated or hazardous material identified and handled separately",
          "Loading, access and waste collections planned; receipts kept",
          "Joint inspection booked before the lease ends"
        ]
      },
      {
        "type": "p",
        "text": "For partitions and site offices inside the unit, see [wall and partition demolition](/services/wall-and-partition-demolition). Call or WhatsApp us with the location, the unit size, what must come out and photos."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (26) of 2007 Regulating the Relationship between Landlords and Tenants in Dubai, Articles 21 and 23 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
            "checked": "December 2026"
          },
          {
            "label": "Administrative Resolution No. (85) of 2019 Concerning the Licensing of Decoration Works, Articles 1 and 2 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "make-opening-in-wall-dubai",
    "title": "Making an opening in a wall: doorways, arches and hatches",
    "category": "Planning",
    "excerpt": "What to check before making an opening in a wall in Dubai, such as a new doorway, arch or serving hatch: the wall type, support above, permission and services.",
    "answer": "Making an opening in a wall in Dubai, such as a new doorway, a wider arch or a serving hatch, starts with finding out what the wall is. In a light partition, an opening mainly needs framing and a check for cables and pipes. In a block wall, the wall above the opening needs support, usually a lintel. In a load-bearing or structural wall, an engineer must design the opening and it needs the approvals for structural work, so get permission before any cutting starts.",
    "image": "/media/blog-stripout.jpg",
    "imageAlt": "View through a doorway in a stripped concrete interior to open sky",
    "publishedAt": "2026-12-21",
    "relatedServices": [
      "wall-and-partition-demolition",
      "interior-demolition-and-strip-out",
      "partial-and-complete-building-demolition"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for homeowners, landlords and office managers who want to open up a wall rather than remove it completely: a new doorway, a wider opening between rooms, an arch or a serving hatch (to remove a kitchen wall completely, see [opening up a kitchen](/blog/open-plan-kitchen-wall-removal-dubai)). It covers the wall type, support above the opening, permission, services in the wall and finishing. For the work itself, see our [wall and partition demolition service](/services/wall-and-partition-demolition)."
      },
      {
        "type": "h2",
        "text": "Why does the type of wall matter so much?"
      },
      {
        "type": "p",
        "text": "Because an opening removes part of the wall, and whatever that part was doing has to be done by something else. A partition only carries itself; a block wall carries the blocks above the opening; a structural wall carries floors or a roof. The same size of opening can be a simple job in one wall and an engineered one in another."
      },
      {
        "type": "p",
        "text": "You cannot tell which kind of wall it is by looking or knocking: see [is that wall load-bearing?](/blog/load-bearing-wall-dubai)"
      },
      {
        "type": "h2",
        "text": "Opening a partition wall"
      },
      {
        "type": "p",
        "text": "In a gypsum or other framed partition, the frame around the opening has to be rebuilt so the edges are supported and a door can be hung. Before cutting, check for cables, switches, sockets, pipes and data lines running through the wall, and have the right trade reroute them."
      },
      {
        "type": "p",
        "text": "Some walls between units or along corridors are built to resist fire. Do not cut an opening in a wall like that without building management’s agreement, because it may affect the building’s fire protection."
      },
      {
        "type": "h2",
        "text": "Opening a block wall"
      },
      {
        "type": "p",
        "text": "A block or brick wall cannot hold itself up over a gap, so the wall above the opening needs support, usually a lintel. Its size and bearing at each end depend on the opening and the wall, so have it specified rather than guessed. The wall is cut, the lintel is placed, and only then is the opening below taken out. To remove the whole wall instead, see [removing a non-structural block wall](/blog/non-structural-block-wall-removal)."
      },
      {
        "type": "h2",
        "text": "Opening a structural wall"
      },
      {
        "type": "p",
        "text": "A structural or load-bearing wall carries loads from above, so an opening changes how the building works. An engineer designs the opening and any new beam or columns, and the work usually needs temporary support while it is done. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) treats modifications as construction works that need a permit (Articles 3 and 4)."
      },
      {
        "type": "p",
        "text": "In an apartment building, structural walls are common parts of the building, not part of your unit, and substantial alterations to the structure need approval from the Master Developer, the Dubai Land Department and the competent authority ([Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), Articles 7 and 39). For villas, see the [villa modification permit in Dubai](/blog/villa-modification-permit-dubai)."
      },
      {
        "type": "h2",
        "text": "Whose permission do you need?"
      },
      {
        "type": "ul",
        "items": [
          "If you rent: the landlord’s permission and any licences the authorities require ([Law No. (26) of 2007](https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html), Article 19)",
          "In a shared building: building management, and for structural walls the approvals above",
          "In a villa community: the master developer, if the change needs its approval"
        ]
      },
      {
        "type": "p",
        "text": "Our guides to [partition wall removal permission](/blog/partition-wall-removal-permission-dubai) and [renovating an apartment in Dubai](/blog/apartment-renovation-approval-dubai) explain who approves what."
      },
      {
        "type": "h2",
        "text": "Finishing the opening"
      },
      {
        "type": "p",
        "text": "Cutting leaves rough edges, exposed blockwork or framing, and gaps at the floor and ceiling. Plan the finish before work starts: plastered reveals, a door frame or lining, an arch shape, and how the floor and skirting will meet across the threshold. See [making good after partition removal](/blog/making-good-after-partition-removal) for the same issues on a larger scale."
      },
      {
        "type": "h2",
        "text": "Wall opening checklist"
      },
      {
        "type": "ul",
        "items": [
          "Wall type confirmed: partition, block or structural",
          "Engineer’s design for any opening in a structural wall",
          "Lintel or new frame specified",
          "Cables, pipes and data lines located and rerouted",
          "Fire-rated walls checked with building management",
          "Permission from the landlord, building or community, and any permit",
          "Finish of the opening agreed"
        ]
      },
      {
        "type": "p",
        "text": "Call or WhatsApp us with the location, a photo of the wall marked with the opening you want, and whether it has been checked by an engineer."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3 and 4 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Articles 7 and 39 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (26) of 2007 Regulating the Relationship between Landlords and Tenants in Dubai, Article 19 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "replace-damaged-concrete-roof-dubai",
    "title": "Replacing a damaged concrete roof in Dubai: what to plan",
    "category": "Demolition",
    "excerpt": "What to plan before a damaged concrete roof is replaced in Dubai: the engineer’s assessment, permits, moving out, support, removal and weather protection.",
    "answer": "Start with a structural engineer, not a demolition quote: only an assessment can show whether a damaged concrete roof can be repaired or has to be replaced. If it has to go, the work needs a permit, a design for the new roof, and a method statement showing how the walls and beams that stay will be supported while the roof is off. Plan for the rooms below to be empty, the rooftop equipment to be moved first, and the new roof to follow the removal without a long gap.",
    "image": "/media/svc-roof.jpg",
    "imageAlt": "Flat concrete roof with sections cut out, exposing the beams and reinforcement, with the Dubai skyline in haze behind",
    "publishedAt": "2026-12-19",
    "relatedServices": [
      "roof-demolition",
      "partial-and-complete-building-demolition",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for villa and building owners in Dubai whose concrete roof is cracked, leaking or shedding concrete, and who may have to replace it while keeping the building below. It covers the assessment, permits, the order of work and what to protect. For the removal itself, see our [roof demolition service](/services/roof-demolition)."
      },
      {
        "type": "p",
        "text": "Opening up a sound roof to build upwards is a different job: see [removing part of a roof for an extension](/blog/roof-removal-for-extension-dubai). For tiled or sloped roofs, see [removing a pitched roof](/blog/pitched-villa-roof-removal-dubai)."
      },
      {
        "type": "h2",
        "text": "Does a damaged roof have to be replaced?"
      },
      {
        "type": "p",
        "text": "Not always. Some roof problems are in the waterproofing or the surface, and some are in the concrete and the steel inside it. The two can look alike from the room below, so a structural engineer should inspect the roof before anyone decides."
      },
      {
        "type": "p",
        "text": "Ask the engineer to look at signs such as:"
      },
      {
        "type": "ul",
        "items": [
          "Concrete breaking away from the underside of the slab, or steel showing",
          "Rust stains, or cracks that follow straight lines",
          "Sagging, or doors and windows below that have started to stick",
          "Leaks that return after the waterproofing has been repaired",
          "Extra weight added over the years, such as tanks, equipment or layers of screed"
        ]
      },
      {
        "type": "p",
        "text": "None of these proves that the roof must be replaced. If concrete is falling or the slab is visibly sagging, keep people out of the rooms below and off the roof until the engineer has seen it. If you are planning to [add a floor](/blog/adding-a-floor-to-a-villa-roof-works-dubai) anyway, tell the engineer at the start."
      },
      {
        "type": "h2",
        "text": "Repair, partial removal or full replacement?"
      },
      {
        "type": "p",
        "text": "The engineer’s report should say which of these applies, and why:"
      },
      {
        "type": "ul",
        "items": [
          "Repair: the slab stays, and the damaged concrete, steel or waterproofing is treated",
          "Partial removal: one area is cut out and rebuilt, and the rest stays",
          "Full replacement: the whole roof comes off and a new one is built on the walls and beams that remain"
        ]
      },
      {
        "type": "p",
        "text": "If the columns, beams or foundations are in poor condition too, a new roof may not be money well spent. Our guide [demolish or renovate your villa?](/blog/demolish-or-renovate-villa-dubai) covers that decision."
      },
      {
        "type": "h2",
        "text": "Which permits and approvals are needed?"
      },
      {
        "type": "p",
        "text": "[Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) treats demolition, maintenance and modifications as construction works, which need a permit (Articles 3 and 4). Replacing a roof involves both taking structure down and building it again, so ask your engineering consultant or the authority that regulates your plot whether one application covers both."
      },
      {
        "type": "p",
        "text": "In Dubai Development Authority (DDA) areas, the [demolition permit](https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit) covers structural demolition work and is requested by the contractor. See the [demolition permit in Dubai](/blog/demolition-permit-dubai) for who applies and what is asked for. Many villa communities also want their own no-objection certificate (NOC) first."
      },
      {
        "type": "p",
        "text": "In an apartment building, the roof is not one owner’s to change. [Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html) lists roofs among the common parts of a jointly owned building (Article 7), so report the damage to building management."
      },
      {
        "type": "h2",
        "text": "What has to happen before the roof comes off?"
      },
      {
        "type": "ul",
        "items": [
          "The design for the new roof is finished, so the edges and supports left behind suit it",
          "The rooms below are emptied, and people move out of the area the engineer identifies (see [staying at home during removal work](/blog/staying-at-home-during-renovation-removal-work))",
          "Air-conditioning units, water tanks, solar panels and antennas are disconnected and moved by the right trades",
          "Cables and pipes in or under the slab are traced and isolated",
          "False ceilings and light fittings below are taken down if they are in the way",
          "Floors, stairs and joinery that stay are covered"
        ]
      },
      {
        "type": "p",
        "text": "Our guide to [disconnecting utilities before demolition](/blog/disconnect-utilities-before-demolition-dubai) explains who handles which service. For ceilings, see [ceiling and false ceiling removal](/services/ceiling-and-false-ceiling-removal)."
      },
      {
        "type": "h2",
        "text": "A typical order of work"
      },
      {
        "type": "ol",
        "items": [
          "Assess the roof and decide between repair and replacement",
          "Design the new roof and the temporary support",
          "Obtain the permits and community approval",
          "Move out, isolate services and clear the roof",
          "Install the temporary support and edge protection",
          "Remove roof finishes, then the slab, in the sequence the engineer has agreed",
          "Clear the debris and prepare the bearing edges",
          "Build, waterproof and test the new roof"
        ]
      },
      {
        "type": "p",
        "text": "A roof often helps to hold the tops of the walls in place. That is why the sequence and the support belong in the engineer’s design and the [demolition method statement](/blog/demolition-method-statement-dubai), and are not decided on site."
      },
      {
        "type": "h2",
        "text": "Safety and weather while the roof is off"
      },
      {
        "type": "p",
        "text": "Removing a weakened slab is work at height on a structure that may not carry the usual loads. Ask how workers will be supported, where equipment and debris may be placed, and how the area underneath will be closed off. Local Order No. (3) of 1999 deals with the safety of workers, passers-by and neighbouring property (Article 16)."
      },
      {
        "type": "p",
        "text": "The building is also open to rain, dust and sun until the new roof is on. Agree who provides temporary covering, and avoid a gap between the removal and the rebuild. In summer, plan the work around the [UAE midday break](/blog/midday-break-demolition-planning-dubai)."
      },
      {
        "type": "h2",
        "text": "What about old insulation and roof sheets?"
      },
      {
        "type": "p",
        "text": "Older roofs can have insulation, coatings or sheets that need checking first. Dubai Municipality’s [guidelines for construction and demolition waste](https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf) list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Roof replacement checklist"
      },
      {
        "type": "ul",
        "items": [
          "Structural engineer’s written assessment",
          "New roof designed before the old one is removed",
          "Permits and community approval in place",
          "Temporary support and removal sequence in the method statement",
          "Rooms below empty, services isolated and rooftop equipment moved",
          "Temporary weather protection agreed",
          "Removal and rebuilding dates joined up"
        ]
      },
      {
        "type": "p",
        "text": "When you have the engineer’s findings, call or WhatsApp us with the location, the type of building, the roof area and photos from above and below. Broken concrete and steel are construction waste: see our [waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3, 4 and 16 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Demolition Permit",
            "url": "https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Article 7 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (DM-WSPD-P04-002)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "making-good-after-partition-removal",
    "title": "Making good after a partition wall is removed",
    "category": "Planning",
    "excerpt": "What is left behind when a partition wall comes out: gaps in the floor and ceiling, wall scars, cables and air conditioning, and who should put it right.",
    "answer": "Taking out a partition usually leaves a strip of unfinished floor, a line across the ceiling, scars where it met the other walls, and cables or switches that need a new home. Making good means repairing those areas to an agreed finish. Decide before the removal who will do it, how far the new flooring, ceiling and paint will extend, and what happens to the lighting, air conditioning and fire safety devices that were laid out for two rooms.",
    "image": "/media/svc-partition.jpg",
    "imageAlt": "Empty open-plan floor with lines left on the floor and ceiling where partitions once stood",
    "publishedAt": "2026-12-19",
    "relatedServices": [
      "wall-and-partition-demolition",
      "ceiling-and-false-ceiling-removal",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for homeowners, landlords, tenants and office managers joining two rooms into one (for a doorway or arch only, see [making an opening in a wall](/blog/make-opening-in-wall-dubai)). It covers what a removed partition leaves behind and what to agree before work starts. For the removal itself, see our [wall and partition demolition service](/services/wall-and-partition-demolition) and [taking out a gypsum partition](/blog/gypsum-partition-removal-planning)."
      },
      {
        "type": "p",
        "text": "It assumes the wall has been confirmed as a partition and the approvals are in place. If not, start with [is that wall load-bearing?](/blog/load-bearing-wall-dubai) and [whose permission you need](/blog/partition-wall-removal-permission-dubai)."
      },
      {
        "type": "h2",
        "text": "What does “making good” mean?"
      },
      {
        "type": "p",
        "text": "It means repairing the surfaces that the removal has exposed or marked, so that the space is ready to use or decorate. It is not a fixed standard. One quote may mean filling the gaps, and another may mean new flooring and paint throughout, so ask each contractor to write down what is included."
      },
      {
        "type": "h2",
        "text": "What will the floor look like?"
      },
      {
        "type": "p",
        "text": "It depends on whether the partition was built before or after the floor finish. If it was built first, the flooring stops on each side and a bare strip is left between two floors. If it was built on top, you may find only fixing holes and marks; glass partitions leave [track fixings](/blog/glass-office-partition-removal) and office carpet may need [replacing as a whole](/blog/office-carpet-vinyl-flooring-removal)."
      },
      {
        "type": "ul",
        "items": [
          "Check whether the floors on each side are the same level and the same material",
          "Look for spare tiles or boards, because an exact match may no longer be sold",
          "Decide between patching the strip, covering it with a deliberate border, or replacing the floor in both rooms",
          "Check that tiles next to the strip are still firmly fixed"
        ]
      },
      {
        "type": "p",
        "text": "If neighbouring tiles sound hollow or move, see [hollow or loose floor tiles](/blog/hollow-loose-floor-tiles-removal). If the whole floor is coming up, see [floor and wall tile removal](/services/floor-and-wall-tile-removal)."
      },
      {
        "type": "h2",
        "text": "What happens to the ceiling?"
      },
      {
        "type": "p",
        "text": "A partition may stop at the false ceiling or carry on above it to the slab. If it stops at the ceiling, expect a line of marks and fixings. If it carries on, the two rooms have separate ceilings, which may not line up in height or pattern once the wall has gone."
      },
      {
        "type": "p",
        "text": "A narrow gap in a plain gypsum ceiling can often be patched and painted. In a tiled grid ceiling, the grid itself may need to be reset. If the levels differ, replacing one or both ceilings can be simpler: see [taking down a false ceiling during a refit](/blog/taking-down-a-false-ceiling)."
      },
      {
        "type": "h2",
        "text": "Walls, skirting and paint"
      },
      {
        "type": "p",
        "text": "Where the partition met another wall there will be a vertical scar, and the [skirting](/blog/skirting-and-threshold-removal) will have a gap. A [block partition](/blog/non-structural-block-wall-removal) that was tied into the next wall leaves more to repair than a gypsum one on a metal frame. Fresh paint over a patch rarely matches old paint, so allow for painting the full wall or ceiling, corner to corner."
      },
      {
        "type": "h2",
        "text": "Cables, air conditioning and fire safety"
      },
      {
        "type": "p",
        "text": "These are easy to miss, because they were laid out for two rooms. Ask the right licensed trades to check them before the partition comes out:"
      },
      {
        "type": "ul",
        "items": [
          "Sockets, switches and data points in the partition: remove or relocate them, and make the cables safe",
          "Lighting: decide whether one switch should now control the whole room",
          "Air conditioning: check that the vents, return air and thermostat still suit the larger space",
          "Smoke detectors, sprinklers, alarms and exit signs: ask building management who may move them and what approval is needed"
        ]
      },
      {
        "type": "p",
        "text": "Do not cover, move or disconnect fire safety devices as part of a decorating job."
      },
      {
        "type": "h2",
        "text": "Who is responsible for making good?"
      },
      {
        "type": "p",
        "text": "If you own the unit, it is a matter for your contracts: say whether the demolition contractor, the fit-out contractor or a decorator does each repair. If you rent, agree it with the landlord. [Law No. (26) of 2007](https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html) requires the landlord’s permission for changes (Article 19) and the return of the property in the condition it was received, except for ordinary wear and tear (Article 21)."
      },
      {
        "type": "p",
        "text": "Tenants putting a home back as it was can follow our guide to [undoing your changes when you leave a rental](/blog/restore-rented-apartment-original-condition-dubai). For offices, see the [lease-end handback guide](/blog/office-strip-out-lease-end-dubai)."
      },
      {
        "type": "h2",
        "text": "What order should the work follow?"
      },
      {
        "type": "ol",
        "items": [
          "Photograph both rooms and agree the finished look",
          "Make the services in the partition safe",
          "Protect the floors, doors and furniture that stay",
          "Remove the partition and clear the debris",
          "Inspect the exposed floor, ceiling and walls, and confirm the repair scope",
          "Complete the electrical, air-conditioning and fire safety changes",
          "Repair the ceiling and walls, then the floor, then paint"
        ]
      },
      {
        "type": "p",
        "text": "Step 5 matters because some things only show once the wall is out. Ask for a price or a rate for likely extras, such as levelling the floor, before you accept a quote."
      },
      {
        "type": "h2",
        "text": "Making good checklist"
      },
      {
        "type": "ul",
        "items": [
          "Finish agreed for the floor, ceiling, walls and skirting",
          "Each repair assigned to a named contractor",
          "Matching materials found, or full replacement priced",
          "Electrical, air-conditioning and fire safety changes planned",
          "Landlord or building management agreement in writing",
          "Photos taken before work starts"
        ]
      },
      {
        "type": "p",
        "text": "Call or WhatsApp us with the location, the length and height of the partition, what it is made of if you know, and photos of both sides, including the floor and ceiling. Say who is making good, so the removal can stop at the right point. If you want the debris taken away, see our [waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (26) of 2007 Regulating the Relationship between Landlords and Tenants in Dubai, Articles 19 and 21 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "remove-unauthorised-extension-dubai",
    "title": "Removing an unauthorised extension in Dubai: what to plan",
    "category": "Demolition",
    "excerpt": "What to check before an unapproved villa extension, annex or rooftop room comes down in Dubai: its status, permits, structure, services and making good.",
    "answer": "Removing an extension that was built without approval is itself demolition work, so it normally needs the right permit and, in many communities, the master developer’s agreement before it starts. First confirm the extension’s status against the approved drawings, then have an engineer check how it connects to the main building, isolate any services running into it, and plan how the exposed walls, roof and openings will be made good. Getting the approvals first avoids adding a second problem to the first.",
    "image": "/media/blog-partial.jpg",
    "imageAlt": "Concrete building with one wing removed beside an open, level plot",
    "publishedAt": "2026-12-18",
    "relatedServices": [
      "partial-and-complete-building-demolition",
      "wall-and-partition-demolition",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for villa owners with an extension, annex, rooftop room or enclosed area that was built without the required approval, whether they built it, bought the property with it or have been asked to remove it (for approved outbuildings, see [demolishing a villa outbuilding](/blog/villa-outbuilding-demolition-planning)). It explains what to check and plan before it comes down. For the work itself, see our [partial and complete building demolition service](/services/partial-and-complete-building-demolition)."
      },
      {
        "type": "h2",
        "text": "Is the extension actually unauthorised?"
      },
      {
        "type": "p",
        "text": "Check before planning anything. Compare what stands on the plot with the approved drawings and the completion certificate, and ask the authority that regulates your plot, or your master developer, what is on record. Sometimes part of a structure was approved and part was not, and only the unapproved part has to go."
      },
      {
        "type": "p",
        "text": "If you have received a notice from an authority or your community, read exactly what it asks for and by when, and keep copies of all correspondence. A consultant can help you read it against the drawings."
      },
      {
        "type": "h2",
        "text": "Does removing it need a permit?"
      },
      {
        "type": "p",
        "text": "Usually, yes. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) defines construction works to include demolition, and construction works need a permit (Articles 3 and 4). Taking an extension down is not exempt just because it should not have been built."
      },
      {
        "type": "p",
        "text": "In Dubai Development Authority (DDA) areas, the [demolition permit](https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit) is requested by the contractor and lists documents such as a method statement, a hoarding layout and site photographs. Dubai Municipality (DM) also lists a permit for demolition works covering full or partial demolition. Our guide to the [demolition permit in Dubai](/blog/demolition-permit-dubai) explains the process, and [partial demolition: when part of a building stays](/blog/partial-demolition) covers what changes when the main building is kept."
      },
      {
        "type": "h2",
        "text": "Does the community need to agree?"
      },
      {
        "type": "p",
        "text": "Often, yes. In master communities, the master developer or community management may run its own approval process, and an extension that changed the outside of the villa may have broken community rules as well as planning rules."
      },
      {
        "type": "p",
        "text": "Where [Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html) applies, substantial alterations to a building’s structure or external appearance need the approval of the Master Developer, the Dubai Land Department and the competent authority. An owner who makes them without approval can be required to put things right at their own expense (Article 39). Ask your community what it needs before the extension comes down, not after."
      },
      {
        "type": "h2",
        "text": "How is the extension connected to the main building?"
      },
      {
        "type": "p",
        "text": "This is the main technical question. An extension may share a wall with the villa, sit on its foundations, be tied into its roof slab, or have replaced an original external wall when it was built. Taking it away carelessly can leave part of the main building unsupported or open to the weather."
      },
      {
        "type": "p",
        "text": "Have a structural engineer review the connection before the work is planned, especially where an original wall or opening was changed. Our guide [is that wall load-bearing?](/blog/load-bearing-wall-dubai) explains why structure is checked first."
      },
      {
        "type": "h2",
        "text": "Services running into the extension"
      },
      {
        "type": "p",
        "text": "Extensions often take electricity, water, drainage or air conditioning from the main villa, and not always to standard. These need to be traced, isolated and capped safely by the right people before demolition starts. Our guide to [disconnecting utilities before demolition](/blog/disconnect-utilities-before-demolition-dubai) covers the wider picture."
      },
      {
        "type": "h2",
        "text": "What has to be made good afterwards?"
      },
      {
        "type": "p",
        "text": "Plan this before demolition, not after. Removing an extension usually leaves something exposed that has to be finished properly:"
      },
      {
        "type": "ul",
        "items": [
          "A former internal wall that is now external and needs weatherproofing and a finish",
          "A door or wide opening that has to be closed or returned to the approved design",
          "Roof edges or slabs where the extension joined, which may need waterproofing",
          "Foundations, ground slabs and floor finishes left on the plot",
          "Landscaping, drainage and boundary areas disturbed by the work"
        ]
      },
      {
        "type": "p",
        "text": "If the aim is to return the villa to its approved drawings, agree with your consultant what the authority or community will expect to see when the work is finished."
      },
      {
        "type": "h2",
        "text": "Working safely next to the main villa"
      },
      {
        "type": "p",
        "text": "Demolishing a structure attached to a villa that stays, and may be lived in, needs a planned sequence, protection for the part that stays, and control of dust and falling debris. A [demolition method statement](/blog/demolition-method-statement-dubai) sets this out, and it is one of the documents listed for a DDA demolition permit. Local Order No. (3) of 1999 deals with the safety of workers, passers-by and neighbouring property during construction works (Article 16)."
      },
      {
        "type": "h2",
        "text": "Unauthorised extension checklist"
      },
      {
        "type": "ul",
        "items": [
          "Status confirmed against the approved drawings and the authority’s records",
          "Any notice read carefully, with deadlines noted",
          "Demolition permit route confirmed for your plot",
          "Master developer or community approval, in writing",
          "Structural engineer’s review of where the extension joins the villa",
          "Services traced, isolated and capped",
          "Making-good scope agreed before demolition starts"
        ]
      },
      {
        "type": "p",
        "text": "When the approvals are in place, call or WhatsApp us with the community, photos of the extension and where it joins the villa, and any drawings you have. Debris from the demolition is construction waste: see our [waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3, 4 and 16 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Demolition Permit",
            "url": "https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Article 39 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "villa-strip-out-before-renovation",
    "title": "Villa strip-out before a full renovation: what to plan",
    "category": "Planning",
    "excerpt": "What to plan before a villa is stripped out for a full renovation: how far to strip, what stays, approvals, services, older materials and the order of work.",
    "answer": "A villa strip-out clears the interior back to the level the renovation needs, so the first decision is how far to go: fittings and finishes only, or back to the structure. Agree in writing what stays, have the services isolated, check which approvals your community and authority need, and have any suspect older materials surveyed before work starts. A clear room-by-room scope is what lets a contractor price and plan the strip-out properly.",
    "image": "/media/blog-stripout.jpg",
    "imageAlt": "View through a doorway from a stripped concrete interior to open sky",
    "publishedAt": "2026-12-18",
    "relatedServices": [
      "interior-demolition-and-strip-out",
      "wall-and-partition-demolition",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for villa owners planning a full interior renovation who need the old interior cleared first. It covers how far to strip, what to keep, approvals, services and the order of work. Our guide [strip-out or demolition?](/blog/strip-out-or-demolition) explains the difference between the two; for the work itself, see our [interior demolition and strip-out service](/services/interior-demolition-and-strip-out)."
      },
      {
        "type": "h2",
        "text": "How far should a villa be stripped?"
      },
      {
        "type": "p",
        "text": "As far as the new design needs, and no further. Stripping more than necessary adds cost and can damage things that could have stayed (after a fire, see [stripping out after fire damage](/blog/strip-out-after-fire-damage)). Ask your designer to confirm the level before anything is removed. Broadly, there are three levels:"
      },
      {
        "type": "ul",
        "items": [
          "Fittings: loose items, joinery, wardrobes, kitchen units and sanitaryware come out; walls, ceilings and most finishes stay",
          "Finishes: floor and wall tiles, false ceilings and non-structural partitions come out as well",
          "Back to structure: the interior is cleared to the slabs, columns, structural walls and external walls, ready for a new layout"
        ]
      },
      {
        "type": "h2",
        "text": "Decide what stays, room by room"
      },
      {
        "type": "p",
        "text": "A written list of what stays avoids most strip-out disagreements. Walk through the villa with whoever is designing the renovation and mark each item to keep, remove or salvage."
      },
      {
        "type": "ul",
        "items": [
          "Structure: columns, beams, slabs and load-bearing walls stay unless an engineer has designed a change",
          "Items to reuse, such as doors, light fittings, sanitaryware or stone, which must come out carefully",
          "Finishes that stay, such as a staircase or a floor, and how they will be protected",
          "Meters, panels and equipment belonging to utility providers or the community"
        ]
      },
      {
        "type": "p",
        "text": "If any wall that is coming out might be structural, read [is that wall load-bearing?](/blog/load-bearing-wall-dubai) before it goes into the scope."
      },
      {
        "type": "h2",
        "text": "Which approvals does a villa strip-out need?"
      },
      {
        "type": "p",
        "text": "It depends on what is changing. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) treats modifications to an existing building as construction works that need a permit (Articles 3 and 4). Replacing finishes is different from changing the layout, so ask your consultant or the authority that regulates your plot which route applies."
      },
      {
        "type": "p",
        "text": "Many master communities also want a no-objection certificate (NOC) before contractors can enter and work. Our guide to the [villa modification permit in Dubai](/blog/villa-modification-permit-dubai) explains who applies and when the community has to agree."
      },
      {
        "type": "h2",
        "text": "Make the services safe first"
      },
      {
        "type": "p",
        "text": "Before the strip-out starts, electricity, water, gas and air conditioning in the areas being cleared should be isolated by the right people. Decide which circuits and supplies stay live for lighting, tools and site welfare, and label them. Our guide to [disconnecting utilities before demolition](/blog/disconnect-utilities-before-demolition-dubai) covers the wider picture, and [kitchen and joinery removal before a refit](/blog/kitchen-and-joinery-removal-before-refit) covers kitchens and wardrobes."
      },
      {
        "type": "h2",
        "text": "What about older materials?"
      },
      {
        "type": "p",
        "text": "Older villas can contain materials that need special handling. Dubai Municipality’s [guidelines for construction and demolition waste](https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf) list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "A typical order of work"
      },
      {
        "type": "ol",
        "items": [
          "Survey the villa, agree the scope in writing and photograph the existing condition",
          "Obtain the approvals and community NOC, and agree working hours",
          "Isolate services and protect the items and areas that stay",
          "Remove loose items, joinery and sanitaryware",
          "Take down false ceilings, then the partitions that are coming out",
          "Remove wall and floor finishes, and screed if the new design needs it",
          "Clear debris as the work goes and hand the villa over ready for the next trade"
        ]
      },
      {
        "type": "p",
        "text": "The exact order depends on the villa and the design, so treat this as a starting point to discuss with your contractor. For individual items, see [taking down a false ceiling](/blog/taking-down-a-false-ceiling) and [bathroom strip-out before renovation](/blog/bathroom-strip-out-before-renovation); for the end of the job, see [handing over to the fit-out contractor](/blog/strip-out-handover-to-fit-out)."
      },
      {
        "type": "h2",
        "text": "Protecting the villa and the neighbours"
      },
      {
        "type": "p",
        "text": "A strip-out is noisy and dusty. Protect finishes that stay (and see [staying at home during removal work](/blog/staying-at-home-during-renovation-removal-work) if you plan to live there), keep dust inside the work area, and keep debris on your own plot so it does not spread to neighbouring villas or the street. Local Order No. (3) of 1999 deals with the safety of workers, passers-by and neighbouring property during construction works (Article 16), and community rules often add working hours and access conditions."
      },
      {
        "type": "h2",
        "text": "Villa strip-out checklist"
      },
      {
        "type": "ul",
        "items": [
          "Strip level agreed with the designer",
          "Room-by-room list of what stays, goes or is salvaged",
          "Any wall in doubt checked by a structural engineer",
          "Permit route and community NOC confirmed",
          "Services isolated and live circuits labelled",
          "Suspect older materials surveyed before work starts",
          "Protection for finishes that stay and for neighbours"
        ]
      },
      {
        "type": "p",
        "text": "When the scope is clear, call or WhatsApp us with the community, the villa size, a room-by-room list of what is coming out and photos. Our guide to [what to include in a demolition enquiry](/blog/what-to-include-in-a-demolition-enquiry) lists what helps. Debris from the strip-out is construction waste: see our [waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3, 4 and 16 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (DM-WSPD-P04-002)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "hollow-loose-floor-tiles-removal",
    "title": "Hollow or loose floor tiles: what to do before removal",
    "category": "Removal",
    "excerpt": "Why floor tiles sound hollow, rock or lift, how to map how far the problem goes, and when to relay a few tiles or take up the whole floor.",
    "answer": "Hollow-sounding, loose or lifting floor tiles usually mean the tiles have lost their bond with the adhesive or screed below. Map how far the problem goes before deciding anything: a few scattered tiles can often be lifted and relaid, but if hollow areas spread across the room or tiles have started to rise, taking up the whole floor and dealing with the cause is usually the better fix. Keep people off tiles that have lifted, because they can crack suddenly.",
    "image": "/media/blog-marble.jpg",
    "imageAlt": "White marble tile meeting a strip of bare screed",
    "publishedAt": "2026-12-18",
    "relatedServices": [
      "floor-and-wall-tile-removal",
      "marble-and-granite-removal",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for apartment and villa owners, tenants and facility managers with floor tiles that sound hollow, rock underfoot, crack or have started to rise. It explains the usual causes, how to judge how much of the floor is affected, and what to plan before tiles come up. For the removal itself, see our [floor and wall tile removal service](/services/floor-and-wall-tile-removal)."
      },
      {
        "type": "h2",
        "text": "What does a hollow-sounding tile mean?"
      },
      {
        "type": "p",
        "text": "Usually that the tile is no longer fully bonded to the bed below. There may be a gap between the tile and the adhesive, or between the adhesive and the screed. A tile can sound hollow for years without moving, but it is weaker than a bonded tile and more likely to crack under a heavy point load."
      },
      {
        "type": "h2",
        "text": "Why do floor tiles come loose or lift?"
      },
      {
        "type": "p",
        "text": "There is rarely a single cause, and it is worth finding the likely one before a new floor goes down, or the problem can come back. Common reasons include:"
      },
      {
        "type": "ul",
        "items": [
          "Too little adhesive under the tiles when they were laid, leaving voids",
          "No movement joints, or joints filled solid, so the floor cannot take expansion",
          "Temperature changes, for example where strong sun falls through large windows onto the floor",
          "Water getting under the tiles from a leak, a wet room or a badly sealed balcony door",
          "Cracks or movement in the screed or slab below"
        ]
      },
      {
        "type": "p",
        "text": "If water is the cause, have the leak found and fixed before any tiles are relaid. (Small [mosaic tiles](/blog/mosaic-tile-removal) come off differently from large floor tiles.)"
      },
      {
        "type": "h2",
        "text": "Are lifting tiles dangerous?"
      },
      {
        "type": "p",
        "text": "They can be. When tiles push against each other and rise into a ridge, sometimes called tenting, they can crack or break apart suddenly and leave sharp edges. Keep people, especially children, off the raised area, do not stand on it to push it back down, and keep heavy furniture off it until it has been looked at."
      },
      {
        "type": "h2",
        "text": "How do you find out how far the problem goes?"
      },
      {
        "type": "p",
        "text": "Map it before deciding anything. Tapping each tile lightly with something hard, such as the handle of a screwdriver, shows which ones sound hollow. Mark them with tape and photograph the floor, so the extent is clear to anyone quoting. Hollow spots under [large-format tiles](/blog/large-format-porcelain-tile-removal) are common where the adhesive bed was incomplete."
      },
      {
        "type": "ul",
        "items": [
          "A few hollow tiles in different places: often a local repair",
          "Hollow tiles grouped in one area, such as near a window or a wet room: look for a local cause",
          "Hollow tiles across most of the room, cracks running across several tiles, or tiles that have risen: the bond has probably failed more widely"
        ]
      },
      {
        "type": "h2",
        "text": "Relay a few tiles or take up the whole floor?"
      },
      {
        "type": "h3",
        "text": "When a local repair can work"
      },
      {
        "type": "p",
        "text": "If only a few tiles are affected, there is no sign of a wider cause, and matching tiles are available, the loose tiles can be cut out and relaid on fresh adhesive. Check first that you have spares or can still buy the same tile: an exact match is often hard to find, and a mismatched patch stands out. Cutting out one tile without damaging its neighbours takes care, especially with large tiles and narrow grout joints."
      },
      {
        "type": "h3",
        "text": "When the whole floor is the better fix"
      },
      {
        "type": "p",
        "text": "If hollow areas are spread across the room, tiles have lifted, or the screed itself is cracked or loose, patching tends to move the problem around rather than solve it. Taking up the whole floor lets the bed be checked and the cause dealt with, for example by adding movement joints or repairing the screed. Our guide [remove old tiles or tile over them?](/blog/remove-tiles-or-tile-over) explains why tiling over a floor that is not sound is rarely a good idea."
      },
      {
        "type": "h2",
        "text": "What to plan before the tiles come up"
      },
      {
        "type": "ul",
        "items": [
          "Approval from building management or the landlord, and any rules on working hours and noise",
          "Whether the screed stays or comes up too, which affects floor levels at doors and thresholds",
          "Protection for other rooms, lifts and corridors, since tile removal is noisy and dusty",
          "Skirting, thresholds and fixed furniture that may have to come off first",
          "How broken tiles will be bagged and taken out of the building"
        ]
      },
      {
        "type": "p",
        "text": "In an apartment building, [Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html) requires common parts to be used without disturbing or endangering other occupants (Article 39), and building management usually sets the practical rules. Tenants need the landlord’s permission first. For outdoor floors, see [removing balcony and terrace tiles](/blog/balcony-terrace-tile-removal); for stone, see [before marble and granite come up](/blog/before-marble-and-granite-come-up)."
      },
      {
        "type": "h2",
        "text": "Hollow tile checklist"
      },
      {
        "type": "ul",
        "items": [
          "Raised or ridged tiles kept clear until assessed",
          "Hollow tiles mapped, marked and photographed",
          "Likely cause identified, and any leak fixed first",
          "Spare or matching tiles checked before choosing a local repair",
          "Decision made on the screed and floor levels",
          "Building management or landlord approval in writing"
        ]
      },
      {
        "type": "p",
        "text": "When you are ready, call or WhatsApp us with photos of the floor, the marked area and the room size. Broken tiles and screed are construction waste: see our [waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Article 39 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "balcony-terrace-tile-removal",
    "title": "Removing balcony and terrace tiles: what to plan",
    "category": "Removal",
    "excerpt": "What to plan before balcony or terrace tiles come up: waterproofing, drains and falls, door thresholds, building approval and working safely at height.",
    "answer": "Balcony and terrace tiles usually sit over a waterproofing layer and a screed laid to fall towards a drain, so removing them is not just a tiling job. Plan how the waterproofing will be protected or replaced, how the falls to the drain will be kept, how water will be kept out of the rooms and the unit below during the work, and how debris will be taken out without anything falling from height. In an apartment building, ask building management first.",
    "image": "/media/svc-granite.jpg",
    "imageAlt": "Dark stone tiles ending at an exposed strip of bare screed",
    "publishedAt": "2026-12-17",
    "relatedServices": [
      "floor-and-wall-tile-removal",
      "marble-and-granite-removal",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for apartment and villa owners replacing tiles on a balcony, terrace or roof terrace. It explains what makes outdoor tiled areas different, what to agree with building management, and how to keep the work safe. For the removal itself, see our [floor and wall tile removal service](/services/floor-and-wall-tile-removal)."
      },
      {
        "type": "h2",
        "text": "Why are balcony tiles different from indoor tiles?"
      },
      {
        "type": "p",
        "text": "Because they keep water out. A balcony or terrace usually has a waterproofing layer under the tiles and a screed laid to slope towards a drain, so rain and washing water run away from the building. Disturbing those layers can send water into the rooms behind or the unit below."
      },
      {
        "type": "p",
        "text": "Outdoor tiles also face heat and direct sun, and the work happens at height. Our guide [remove old tiles or tile over them?](/blog/remove-tiles-or-tile-over) covers the general decision; this one covers what is specific to outdoor areas."
      },
      {
        "type": "h2",
        "text": "Is the balcony yours to change?"
      },
      {
        "type": "p",
        "text": "In an apartment building, ask building management before planning anything. Under [Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), facades and external parts of the building are common parts (Article 7), and substantial changes to the external appearance need approval from the Master Developer, the Dubai Land Department and the competent authority (Article 39). Whether your balcony finish counts as part of your unit or affects the facade depends on the building’s rules, so get the answer in writing."
      },
      {
        "type": "p",
        "text": "Building management may also set rules on working hours, debris removal and protecting the facade. In a villa community, the master developer may have rules for terraces visible from outside. Tenants need the landlord’s permission first."
      },
      {
        "type": "h2",
        "text": "What happens to the waterproofing?"
      },
      {
        "type": "p",
        "text": "Removing tiles usually damages the waterproofing below, especially if the tiles are well bonded or the screed comes up too. Plan for the waterproofing to be repaired or renewed, and tested, before the new tiles go down. Agree who does it and when, so the area is not left exposed to rain or washing water. Water that gets under outdoor tiles is also a common reason they [sound hollow or lift](/blog/hollow-loose-floor-tiles-removal)."
      },
      {
        "type": "h2",
        "text": "Drains, falls and door thresholds"
      },
      {
        "type": "ul",
        "items": [
          "Protect the drain from debris during removal, so it does not block",
          "Keep the slope towards the drain: if the screed comes up, it must be relaid to fall correctly",
          "Check the height at the door: the new finish must stay below the door sill so water cannot run inside",
          "Note any lights, sockets or fixings in the floor or walls"
        ]
      },
      {
        "type": "h2",
        "text": "Working safely at height"
      },
      {
        "type": "p",
        "text": "Nothing must fall from a balcony or terrace. Keep tools and debris away from the edge, bag broken tiles straight away, carry debris out through the building rather than over the edge, and protect people and property below. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) deals with the safety of workers, passers-by and neighbouring property during construction works (Article 16)."
      },
      {
        "type": "p",
        "text": "Outdoor work in direct sunlight in summer also falls under the [UAE midday break](/blog/midday-break-demolition-planning-dubai), so plan the dates accordingly."
      },
      {
        "type": "h2",
        "text": "Balcony and terrace checklist"
      },
      {
        "type": "ul",
        "items": [
          "Building management or landlord approval, in writing",
          "Waterproofing repair or renewal planned, and tested before retiling",
          "Drain protected; falls kept or relaid",
          "New finish height checked against the door sill",
          "Edge kept clear; debris carried out through the building",
          "Summer work planned around the midday break"
        ]
      },
      {
        "type": "p",
        "text": "For bathrooms, see [bathroom strip-out before renovation](/blog/bathroom-strip-out-before-renovation); for stone, see [marble and granite removal](/services/marble-and-granite-removal). Broken tiles and screed are construction waste: see our [waste collection service](/services/construction-waste-collection-transportation-disposal). Call or WhatsApp us with the location, the area and photos."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Articles 7 and 39 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Article 16 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "water-damaged-false-ceiling-removal",
    "title": "Removing a water-damaged false ceiling: what to check",
    "category": "Removal",
    "excerpt": "What to do before a water-damaged false ceiling is removed: safety, finding the leak, how much must come out, drying, mould and the building’s role.",
    "answer": "Before a water-damaged false ceiling comes down, find and stop the leak, keep people away and have an electrician check the lights and cables: wet gypsum board is heavy and can sag or fall without warning. Then remove the damaged area and enough of the surrounding ceiling to see how far the water spread, let the void dry, and deal with any mould before a new ceiling goes up. In apartments, tell building management, because the leak may come from another unit or a shared pipe.",
    "image": "/media/blog-ceiling.jpg",
    "imageAlt": "Exposed concrete ceiling slab with part of a suspended ceiling grid still in place",
    "publishedAt": "2026-12-17",
    "relatedServices": [
      "ceiling-and-false-ceiling-removal",
      "interior-demolition-and-strip-out",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for homeowners, tenants and facility managers dealing with a stained, sagging or dripping false ceiling (after a fire, see [stripping out after a fire](/blog/strip-out-after-fire-damage)). It covers safety, finding the leak, how much of the ceiling has to come out, drying and mould, and who needs to know. For the removal itself, see our [ceiling and false ceiling removal service](/services/ceiling-and-false-ceiling-removal)."
      },
      {
        "type": "h2",
        "text": "Is a sagging wet ceiling dangerous?"
      },
      {
        "type": "p",
        "text": "It can be. Gypsum board that has soaked up water becomes heavy and weak, and a sagging section can drop suddenly. Water can also reach light fittings, cables and sockets in the ceiling."
      },
      {
        "type": "ul",
        "items": [
          "Keep people and belongings out from under the affected area",
          "Do not push or puncture a bulging section yourself",
          "Have an electrician isolate and check the circuits in the area",
          "Catch dripping water and protect the floor below"
        ]
      },
      {
        "type": "h2",
        "text": "Find the leak before the ceiling is replaced"
      },
      {
        "type": "p",
        "text": "Replacing a ceiling before the leak is fixed only means doing it twice. Common sources are air-conditioning condensate drains and units, often hidden in [bulkheads](/blog/gypsum-bulkhead-cove-ceiling-removal), water and waste pipes, a bathroom or kitchen above, and in top-floor or villa ceilings, the roof."
      },
      {
        "type": "p",
        "text": "In an apartment or office building, tell building management straight away. The leak may come from the unit above or from a pipe that serves several units, and those shared pipes are common parts of the building ([Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), Article 7). Building management can arrange access and the right repairs."
      },
      {
        "type": "h2",
        "text": "How much of the ceiling has to come out?"
      },
      {
        "type": "p",
        "text": "At least every board or tile that is wet, stained through, sagging or soft, and usually a margin around it. Water spreads across the top of a ceiling further than the stain below shows, so opening the area is the only way to see the full extent. Grid tiles can often be swapped individually; a gypsum ceiling usually needs a section cut out back to sound, dry board."
      },
      {
        "type": "p",
        "text": "Check the insulation, cables and fittings above as well: wet insulation holds water, and anything electrical that got wet should be checked before it is used again. Leaks often show up above [metal and PVC bathroom ceilings](/blog/timber-metal-pvc-panel-ceiling-removal)."
      },
      {
        "type": "h2",
        "text": "Drying and mould"
      },
      {
        "type": "p",
        "text": "Let the void and the slab dry fully before a new ceiling closes it up. If there is mould, it needs to be cleaned or removed properly, with the workers protected and the debris bagged, rather than covered over. A large or recurring mould problem is a job for a specialist."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Records for the building or insurer"
      },
      {
        "type": "p",
        "text": "Photograph the damage, the leak source and the area before anything is removed, and keep a note of dates. If building management, a landlord, a neighbour or an insurer is involved in the cost, these records help. Tenants should report the damage to the landlord in writing."
      },
      {
        "type": "h2",
        "text": "Water-damaged ceiling checklist"
      },
      {
        "type": "ul",
        "items": [
          "Area made safe and the electrics checked",
          "Leak found and fixed, with building management involved where needed",
          "Damage photographed before removal",
          "All wet and damaged boards removed, with a margin",
          "Void, slab and insulation dried; mould dealt with",
          "New ceiling only after everything is dry"
        ]
      },
      {
        "type": "p",
        "text": "Wet boards are heavy waste: see our [construction waste collection service](/services/construction-waste-collection-transportation-disposal). For a planned ceiling replacement, see [taking down a false ceiling during a refit](/blog/taking-down-a-false-ceiling). Call or WhatsApp us with the location, the size of the damaged area and photos."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Article 7 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "evict-tenants-for-demolition-dubai",
    "title": "Ending tenancies before demolishing a building in Dubai",
    "category": "Planning",
    "excerpt": "What Dubai’s tenancy law says when a landlord wants tenants to leave so a building can be demolished: the grounds, the 12-month notice and planning.",
    "answer": "In Dubai, a landlord who wants to demolish a building to rebuild it can ask tenants to leave when their leases end, but only on the grounds and with the notice the tenancy law sets. Law No. 26 of 2007, as amended by Law No. 33 of 2008, allows eviction at the end of a lease for demolition and reconstruction, with at least 12 months’ notice served through a notary public or by registered mail. Take legal advice before serving notice, and plan the demolition around the notice period.",
    "image": "/media/blog-partial.jpg",
    "imageAlt": "Concrete building with one wing removed beside an open, level plot",
    "publishedAt": "2026-12-17",
    "relatedServices": [
      "partial-and-complete-building-demolition",
      "construction-waste-collection-transportation-disposal",
      "interior-demolition-and-strip-out"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for landlords and owners of tenanted villas and buildings in Dubai who are planning to demolish and rebuild. It summarises what the tenancy law says about ending leases for demolition and how that fits into a demolition programme. It is not legal advice: the rules are detailed, so have a lawyer check your notices and timing."
      },
      {
        "type": "p",
        "text": "For tenants moving out of a home, see [moving out of a rental in Dubai](/blog/restore-rented-apartment-original-condition-dubai) instead. For the demolition itself, see our [partial and complete building demolition service](/services/partial-and-complete-building-demolition)."
      },
      {
        "type": "h2",
        "text": "Can a landlord evict tenants to demolish a building?"
      },
      {
        "type": "p",
        "text": "Yes, but only at the end of the lease and only on the grounds the law allows. [Law No. (26) of 2007](https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html), Dubai’s landlord and tenant law, was amended by [Law No. (33) of 2008](https://dlp.dubai.gov.ae/Legislation%20Reference/2009/Law%20No.%20%2833%29%20of%202008%20Amending%20Law%20No.%20%2826%29%20of%202007.html), which rewrote the article on eviction (Article 25). The amended article lists grounds on which a landlord may seek eviction when a lease expires, including demolishing the property to rebuild it, and also major restoration that cannot be carried out with the tenant in place."
      },
      {
        "type": "p",
        "text": "A wish to demolish is not, on its own, a reason to end a lease early. Read the exact conditions in the official text, or have a lawyer confirm them, before you rely on this ground."
      },
      {
        "type": "h2",
        "text": "How much notice must tenants get?"
      },
      {
        "type": "p",
        "text": "At least 12 months before the eviction date, according to the amended Article 25 as summarised by law firms and property publications. The notice must be served through a notary public or by registered mail. A notice given another way, or too late, may not be valid."
      },
      {
        "type": "p",
        "text": "Because each lease has its own end date, a building with several tenants usually needs several notices, timed so that the last unit is empty when demolition is due to start."
      },
      {
        "type": "h2",
        "text": "What should the landlord have in place first?"
      },
      {
        "type": "p",
        "text": "A clear plan for the demolition and rebuild. In practice, that means knowing which authority regulates the plot, what the new building can be, and what permits are needed. The demolition itself needs a permit: see the [demolition permit in Dubai](/blog/demolition-permit-dubai). Keep records of the plans and approvals, because a tenant may challenge the eviction."
      },
      {
        "type": "h2",
        "text": "Do tenants have the right to come back?"
      },
      {
        "type": "p",
        "text": "Legal commentators note that tenants evicted for demolition and rebuilding are given priority to return to the new building. Separately, where a building is demolished under Dubai’s 2026 building safety law, [Law No. (3) of 2026](https://dlp.dubai.gov.ae/Legislation%20Reference/2026/Law%20No.%20%283%29%20of%202026%20Concerning%20the%20Quality%20and%20Safety%20of%20Buildings.html) applies the tenancy law’s eviction rules and gives tenants priority to return (Article 15). See our guide to the [building quality and safety certificate](/blog/building-quality-safety-certificate-dubai)."
      },
      {
        "type": "h2",
        "text": "What if a tenant disputes the eviction?"
      },
      {
        "type": "p",
        "text": "Rental disputes in Dubai are decided through the Dubai Land Department’s rental dispute process, not by the landlord alone. A landlord should never cut services, change locks or start work on an occupied unit to force a tenant out. Take legal advice early if a tenant does not accept the notice."
      },
      {
        "type": "h2",
        "text": "Planning the demolition around the notice period"
      },
      {
        "type": "p",
        "text": "The 12-month notice usually sets the earliest start date, so use the time to prepare (see [how a multi-storey building is demolished](/blog/building-demolition-process-dubai)):"
      },
      {
        "type": "ul",
        "items": [
          "Confirm the authority, the new building and the permits needed",
          "Appoint the consultant and plan the [method statement](/blog/demolition-method-statement-dubai)",
          "Plan [disconnecting the utilities](/blog/disconnect-utilities-before-demolition-dubai) once the building is empty",
          "Secure empty units as they are handed back",
          "Get demolition quotes for a realistic start date"
        ]
      },
      {
        "type": "p",
        "text": "For the whole sequence, see [how villa demolition works, step by step](/blog/villa-demolition-process-dubai). If you rent out a villa and are still deciding, see [demolish or renovate your villa?](/blog/demolish-or-renovate-villa-dubai)"
      },
      {
        "type": "h2",
        "text": "Landlord checklist"
      },
      {
        "type": "ul",
        "items": [
          "Legal advice on the eviction ground and the notices",
          "12 months’ notice for each lease, served by notary public or registered mail",
          "Plans and approvals for the demolition and rebuild on file",
          "Demolition permit, method statement and utility disconnections planned",
          "No pressure tactics: disputes go through the proper process"
        ]
      },
      {
        "type": "p",
        "text": "When the building is empty and approvals are in place, call or WhatsApp us with the location, the type of building and your planned start date."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (26) of 2007 Regulating the Relationship between Landlords and Tenants in Dubai (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (33) of 2008 Amending Law No. (26) of 2007, Article 25 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2009/Law%20No.%20%2833%29%20of%202008%20Amending%20Law%20No.%20%2826%29%20of%202007.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (3) of 2026 Concerning the Quality and Safety of Buildings in Dubai, Article 15 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2026/Law%20No.%20%283%29%20of%202026%20Concerning%20the%20Quality%20and%20Safety%20of%20Buildings.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "false-ceiling-removal-exposed-ceiling",
    "title": "Removing a false ceiling for an exposed ceiling look",
    "category": "Removal",
    "excerpt": "What to check before removing a false ceiling for an exposed, open-ceiling look: the slab, services, sprinklers and detectors, acoustics and permits.",
    "answer": "Taking a false ceiling down for an exposed, open-ceiling look is more than removal: everything above it becomes visible and part of the design. Before it comes down, check the condition of the slab, how ducts, pipes and cables will be rerouted or tidied, and what happens to fire-safety equipment such as sprinklers and smoke detectors, which were laid out for the old ceiling. In offices and shops, a permit and building management approval may also apply.",
    "image": "/media/svc-stripout.jpg",
    "imageAlt": "Exposed concrete ceiling with beams, pipes and cable trays over an empty floor",
    "publishedAt": "2026-12-16",
    "relatedServices": [
      "ceiling-and-false-ceiling-removal",
      "interior-demolition-and-strip-out",
      "wall-and-partition-demolition"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for office and shop tenants, designers and homeowners who want to remove a false ceiling and leave the structure above on show. It covers what you will find, fire safety, air-conditioning and acoustics, permits and the finish. For the removal itself, see our [ceiling and false ceiling removal service](/services/ceiling-and-false-ceiling-removal)."
      },
      {
        "type": "h2",
        "text": "What will you see when the ceiling comes down?"
      },
      {
        "type": "p",
        "text": "The underside of the concrete slab and its beams (in [double-height spaces](/blog/double-height-ceiling-removal), a long way up), and everything that was hidden: air-conditioning ducts, pipes, cable trays, the hangers that held the ceiling, old fixings and patches. The condition of the slab is often unknown until the ceiling is open, and old leaks may show up: see [water-damaged false ceilings](/blog/water-damaged-false-ceiling-removal)."
      },
      {
        "type": "p",
        "text": "Before you commit to the look, lift a few tiles or open an access panel in several places, and photograph what is above. It shows how much tidying, rerouting and repair the design will need."
      },
      {
        "type": "h2",
        "text": "What happens to sprinklers and smoke detectors?"
      },
      {
        "type": "p",
        "text": "They were designed and positioned for the old ceiling. Removing the ceiling can change how sprinklers and detectors work, so the fire-safety system may need to be redesigned for an open ceiling. Bring in the building’s fire-safety contractor and building management before the ceiling comes down, and never remove or move fire-safety equipment without them."
      },
      {
        "type": "p",
        "text": "In Dubai, Civil Defence requirements apply to interior works. Even offices and shops that are exempt from Dubai Municipality’s decoration works permit must still meet them ([Administrative Resolution No. (85) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html), Article 4)."
      },
      {
        "type": "h2",
        "text": "Air-conditioning, lighting and acoustics"
      },
      {
        "type": "p",
        "text": "Ducts and diffusers that sat in the ceiling or in [bulkheads](/blog/gypsum-bulkhead-cove-ceiling-removal) now hang in open space, so they may need rerouting, new diffusers or a different layout. Lights fixed into the [ceiling grid](/blog/tile-and-grid-ceiling-removal-planning) need new fixings or track. And without ceiling tiles, hard surfaces reflect sound, so open ceilings can be noisy: plan acoustic treatment with your designer."
      },
      {
        "type": "h2",
        "text": "Older buildings: check before disturbing"
      },
      {
        "type": "p",
        "text": "Insulation, fire protection or coatings on the slab and services can be disturbed when a ceiling comes down. Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Does an exposed-ceiling project need a permit?"
      },
      {
        "type": "p",
        "text": "It can. For offices, shops and other commercial units larger than 100 square metres, Dubai Municipality requires a decoration works permit ([Administrative Resolution No. (85) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html)), applied for by an approved contractor. In Dubai Development Authority (DDA) areas, interior works go through DDA’s [fit-out permit](https://dda.gov.ae/en/planning-development/construction/permits-nocs). Our guide to the [decoration works permit](/blog/decoration-works-permit-dubai) explains who applies and which units are exempt."
      },
      {
        "type": "h2",
        "text": "Finishing the exposed ceiling"
      },
      {
        "type": "p",
        "text": "Removal leaves hangers, fixings and patches behind. Agree in advance whether the removal includes taking out the old hangers and fixings, and who cleans, repairs and paints the slab and the services afterwards. That finishing work is usually part of the fit-out, not the removal."
      },
      {
        "type": "h2",
        "text": "Exposed ceiling checklist"
      },
      {
        "type": "ul",
        "items": [
          "Sample areas opened and photographed before deciding",
          "Fire-safety contractor and building management involved early",
          "Ducts, diffusers, lighting and cables replanned for an open ceiling",
          "Acoustic treatment planned",
          "Permit and building management approval checked",
          "Old hangers and fixings: removed by whom; slab finishing: by whom"
        ]
      },
      {
        "type": "p",
        "text": "For the general points of a ceiling removal, see [taking down a false ceiling during a refit](/blog/taking-down-a-false-ceiling). For wider work, see [interior demolition and strip-out](/services/interior-demolition-and-strip-out) and [wall and partition demolition](/services/wall-and-partition-demolition). Call or WhatsApp us with the location, the area and photos of the ceiling and what is above it."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Administrative Resolution No. (85) of 2019 Concerning the Licensing of Decoration Works, Articles 1, 2 and 4 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Construction permits and NOCs (Fit-Out Permit)",
            "url": "https://dda.gov.ae/en/planning-development/construction/permits-nocs",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "marble-stair-and-wall-cladding-removal",
    "title": "Removing marble from stairs and walls: what to plan",
    "category": "Removal",
    "excerpt": "What to plan before marble or granite comes off stairs and walls: treads and risers, wall cladding, what is behind the stone, safety and the waste.",
    "answer": "Marble and granite on stairs and walls come off differently from floor slabs. Stair treads and risers are cut to fit and bonded to the stair beneath, and wall cladding is heavy and may be fixed with adhesive, mortar or mechanical anchors. Plan how the stairs stay safe or out of use, how heavy pieces are lowered without falling, what surface the new finish needs, and how the stone leaves the building.",
    "image": "/media/home-removal.jpg",
    "imageAlt": "Polished white marble ending at a strip of bare, scored screed",
    "publishedAt": "2026-12-16",
    "relatedServices": [
      "marble-and-granite-removal",
      "floor-and-wall-tile-removal",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for villa and apartment owners, and building managers, planning to take marble or granite off stairs, landings or walls. It covers what makes these surfaces different from floors, what is usually found behind the stone, safety and the waste. For the work itself, see our [marble and granite removal service](/services/marble-and-granite-removal)."
      },
      {
        "type": "h2",
        "text": "Why are stairs and walls different from floors?"
      },
      {
        "type": "p",
        "text": "Floor slabs are lifted from a flat surface. On stairs, each tread, riser and nosing is cut to fit and bonded to the concrete stair underneath, and the pieces have to come off without damaging the stair itself. On walls, the stone hangs on a vertical surface, so every piece must be controlled as it comes away. Both take more time and care per square metre than a floor."
      },
      {
        "type": "h2",
        "text": "Stairs: what to plan"
      },
      {
        "type": "h3",
        "text": "Treads, risers and landings"
      },
      {
        "type": "p",
        "text": "List every part involved: treads, risers, nosings, landings, and any stone skirting running along the stairs. Say whether the whole flight is being stripped or only some steps, and where removal stops at the top and bottom."
      },
      {
        "type": "h3",
        "text": "Keeping the steps even"
      },
      {
        "type": "p",
        "text": "The new finish has to leave every step the same height as the others, because uneven steps are a trip hazard. That depends on how much stone and bedding comes off each step, so agree the removal depth with whoever is fitting the new finish before work starts."
      },
      {
        "type": "h3",
        "text": "Handrails and access"
      },
      {
        "type": "p",
        "text": "Balustrades and handrails are often fixed through the stone, so they may need to be taken down and refitted. A staircase under work cannot be used safely: in a villa, plan another way up and down, and in a building, agree with building management which route people will use."
      },
      {
        "type": "h2",
        "text": "Walls: interior and exterior cladding"
      },
      {
        "type": "p",
        "text": "Inside, stone is common on feature walls, lobbies and bathrooms. It may be bonded with adhesive or mortar, or hung on metal anchors, and the fixing method decides how much of the wall behind comes away with it."
      },
      {
        "type": "p",
        "text": "Outside, stone cladding means work at height and a real risk of falling pieces, so it needs scaffolding or another safe access method and a protected zone below. In a jointly owned building, facades and external walls are common parts, not part of a unit, and substantial changes to the external appearance need approval from the Master Developer, the Dubai Land Department and the competent authority ([Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), Articles 7 and 39). For villas, see the [villa modification permit in Dubai](/blog/villa-modification-permit-dubai)."
      },
      {
        "type": "h2",
        "text": "What is behind the stone?"
      },
      {
        "type": "p",
        "text": "Usually a mortar bed or adhesive, then render, blockwork or concrete. In bathrooms and wet areas there may also be waterproofing, which removal will usually damage. Plan what the wall or stair needs before the new finish goes on: making good, levelling or new waterproofing."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Working safely with heavy stone"
      },
      {
        "type": "p",
        "text": "Stone pieces are heavy and can have sharp edges. Ask how each piece will be supported and lowered, how floors and finishes below will be protected, and how people will be kept clear of the work area. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) deals with the safety of workers, passers-by and neighbouring property during construction works (Article 16)."
      },
      {
        "type": "h2",
        "text": "Restore instead?"
      },
      {
        "type": "p",
        "text": "If the stone is sound and only the surface is worn, restoring it may be an option: see [before marble and granite come up](/blog/before-marble-and-granite-come-up). For tiles rather than stone, see [floor and wall tile removal](/services/floor-and-wall-tile-removal)."
      },
      {
        "type": "h2",
        "text": "Stairs and walls checklist"
      },
      {
        "type": "ul",
        "items": [
          "Every surface listed: treads, risers, nosings, landings, skirting, walls",
          "Where removal stops, and how deep it goes",
          "Step heights agreed with the new finish installer",
          "Handrails and balustrades: removed and refitted by whom",
          "Safe access for exterior cladding, and approvals for any facade change",
          "Route for heavy pieces out of the building, and waste collection"
        ]
      },
      {
        "type": "p",
        "text": "Removed stone is heavy construction waste: see our [construction waste collection service](/services/construction-waste-collection-transportation-disposal). Call or WhatsApp us with the location, the surfaces involved and photos."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Articles 7 and 39 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Article 16 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "midday-break-demolition-planning-dubai",
    "title": "Planning demolition work around the UAE midday break",
    "category": "Planning",
    "excerpt": "How the UAE summer midday break affects demolition and removal work in Dubai: the 2026 dates and hours, which work it covers, exemptions and planning.",
    "answer": "Every summer the UAE stops work outdoors in direct sunlight during the hottest part of the day. In 2026, the Ministry of Human Resources and Emiratisation (MoHRE) set the midday break from 15 June to 15 September, 12:30 to 3:00 pm. For demolition, it mainly affects outdoor and roof work, so plan that for the morning and late afternoon, provide shaded rest areas and build the lost hours into the programme. Check the dates MoHRE announces each year.",
    "image": "/media/svc-building.jpg",
    "imageAlt": "Concrete building frame standing on an open plot under a hazy sky, with the Dubai skyline behind",
    "publishedAt": "2026-12-16",
    "relatedServices": [
      "partial-and-complete-building-demolition",
      "roof-demolition",
      "interior-demolition-and-strip-out"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for owners, project managers and facility managers planning demolition or removal work in Dubai during the summer months. It explains the midday break, which work it affects, and how to plan a programme around it. For the work itself, see our [partial and complete building demolition service](/services/partial-and-complete-building-demolition)."
      },
      {
        "type": "h2",
        "text": "What is the UAE midday break?"
      },
      {
        "type": "p",
        "text": "A summer rule that stops work outdoors in direct sunlight during the hottest hours of the day, to protect workers from heat stress. It is set each year by the Ministry of Human Resources and Emiratisation; see its [midday break guidance](https://mohre.gov.ae/en/guidance-and-awareness-portal-new/the-midday-break). It often overlaps [school holiday strip-outs](/blog/school-nursery-strip-out-holidays)."
      },
      {
        "type": "p",
        "text": "For 2026, [Gulf News reported](https://gulfnews.com/uae/government/midday-outdoor-work-ban-returns-across-uae-for-22nd-year-1.500567381) that the break applied from 15 June to 15 September, from 12:30 to 3:00 pm every day, the 22nd year the policy has run. The dates and hours are announced each year, so check the current year’s announcement before you plan."
      },
      {
        "type": "h2",
        "text": "Which demolition work does it affect?"
      },
      {
        "type": "p",
        "text": "Work carried out outdoors in direct sunlight. On a demolition or removal job, that typically includes:"
      },
      {
        "type": "ul",
        "items": [
          "Demolishing a building or part of one in the open",
          "Roof work, including roof openings and roof removal",
          "Setting up hoarding and site fencing",
          "Loading waste into vehicles in the open",
          "Outdoor finishes, such as [balcony and terrace tile removal](/blog/balcony-terrace-tile-removal)"
        ]
      },
      {
        "type": "p",
        "text": "Interior work, such as a strip-out inside a building, is not in direct sunlight, but heat can still be a serious risk in a building whose air-conditioning is off. Ask your contractor how they protect workers indoors too."
      },
      {
        "type": "h2",
        "text": "Are there exemptions?"
      },
      {
        "type": "p",
        "text": "Only limited ones. MoHRE describes exemptions for work that cannot be interrupted for technical, operational or public-safety reasons, such as urgent repairs to essential services like water, electricity and roads. Companies carrying out exempt work remain responsible for workers’ health and safety, including providing shaded rest areas."
      },
      {
        "type": "p",
        "text": "Do not assume a demolition job is exempt. Plan as if the break applies, and ask your contractor how they will comply."
      },
      {
        "type": "h2",
        "text": "What happens if the break is ignored?"
      },
      {
        "type": "p",
        "text": "The employer is responsible. [Khaleej Times has reported](https://www.khaleejtimes.com/uae/midday-break-violators-dh50000-fine-suspension-legal-action) fines that can reach AED 50,000 for violations, along with possible suspension of the company’s file and legal action. Check the current penalties with MoHRE."
      },
      {
        "type": "h2",
        "text": "How does it change a summer programme?"
      },
      {
        "type": "p",
        "text": "It reduces the outdoor working day for three months. On a demolition, that usually means:"
      },
      {
        "type": "ul",
        "items": [
          "Scheduling heavy outdoor work, such as structural demolition and roof work, for the morning and late afternoon",
          "Moving interior or shaded tasks into the midday window where possible",
          "Planning waste collections outside the break hours",
          "Allowing extra days in the programme for the hours lost"
        ]
      },
      {
        "type": "p",
        "text": "Permits run on a clock too. Under [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html), a construction works permit is valid for six months and can be renewed (Article 8). If a summer programme stretches, check the validity on your own permit so it does not lapse mid-job."
      },
      {
        "type": "h2",
        "text": "Midday break planning checklist"
      },
      {
        "type": "ul",
        "items": [
          "Check the current year’s midday break dates and hours",
          "List which parts of the job are outdoors in direct sunlight",
          "Schedule those parts outside the break hours",
          "Agree shaded rest areas and heat-stress measures with the contractor",
          "Add the lost hours to the programme and check permit validity"
        ]
      },
      {
        "type": "p",
        "text": "For the steps of a villa job, see [how villa demolition works, step by step](/blog/villa-demolition-process-dubai); for roofs, see [removing part of a roof for an extension](/blog/roof-removal-for-extension-dubai). Planning summer work? Call or WhatsApp us with the location, the scope and your dates."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Ministry of Human Resources and Emiratisation, The midday break (guidance)",
            "url": "https://mohre.gov.ae/en/guidance-and-awareness-portal-new/the-midday-break",
            "checked": "December 2026"
          },
          {
            "label": "Gulf News, Midday outdoor work ban returns across UAE for 22nd year (2026)",
            "url": "https://gulfnews.com/uae/government/midday-outdoor-work-ban-returns-across-uae-for-22nd-year-1.500567381",
            "checked": "December 2026"
          },
          {
            "label": "Khaleej Times, midday break violations and penalties (news context)",
            "url": "https://www.khaleejtimes.com/uae/midday-break-violators-dh50000-fine-suspension-legal-action",
            "checked": "December 2026"
          },
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Article 8 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "disconnect-utilities-before-demolition-dubai",
    "title": "Disconnecting utilities before demolition in Dubai",
    "category": "Demolition",
    "excerpt": "Why services must be disconnected before demolition in Dubai, which providers are involved, isolating services for a strip-out, and who arranges what.",
    "answer": "Before demolition work starts in Dubai, every service to the building or area must be made safe: electricity, water, gas, telecom and any others are disconnected or isolated so nothing is live. For a full or partial demolition, the providers are involved: the Dubai Development Authority lists no-objection certificates (NOCs) from the Dubai Electricity and Water Authority (DEWA) and the telecom provider among its demolition permit documents. For an interior strip-out, services are usually isolated at the unit by licensed trades, with building management’s agreement.",
    "image": "/media/svc-ceiling.jpg",
    "imageAlt": "Office ceiling partly removed, exposing pipes, ducts and cables above",
    "publishedAt": "2026-12-15",
    "relatedServices": [
      "partial-and-complete-building-demolition",
      "interior-demolition-and-strip-out",
      "roof-demolition"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for owners, consultants and managers planning a demolition or strip-out in Dubai. It explains why services must be disconnected first, which providers are involved, how services are isolated for interior work, and how to agree who does what. It does not set out any provider’s application procedure: check each provider’s current requirements."
      },
      {
        "type": "p",
        "text": "For the work itself, see our [partial and complete building demolition service](/services/partial-and-complete-building-demolition)."
      },
      {
        "type": "h2",
        "text": "Why must services be isolated first?"
      },
      {
        "type": "p",
        "text": "Because live services are among the most serious hazards on a demolition. A cut cable can electrocute, a broken pipe can flood the building, and a damaged gas line can cause a fire or explosion. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) deals with the safety of workers, passers-by and neighbouring property during construction works, and makes the contractor and the supervising engineer jointly liable (Articles 16 and 19)."
      },
      {
        "type": "p",
        "text": "So disconnection is not a formality. No part of the structure should be touched until every service in the area has been confirmed safe."
      },
      {
        "type": "h2",
        "text": "Electricity and water"
      },
      {
        "type": "p",
        "text": "For a demolition, the Dubai Electricity and Water Authority (DEWA) is involved. DEWA runs its own [demolishing NOC](https://dewa.gov.ae/en/builder/master-plan-noc/demolishing-noc-application) process, and in Dubai Development Authority (DDA) areas a DEWA NOC is among the documents listed for a [demolition permit](https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit) for mechanical demolition (checked December 2026). Read DEWA’s current page for how to apply, since its process and requirements can change."
      },
      {
        "type": "p",
        "text": "Our guide to the [demolition permit in Dubai](/blog/demolition-permit-dubai) explains where the utility NOCs fit into the permit application."
      },
      {
        "type": "h2",
        "text": "Telecom and gas"
      },
      {
        "type": "p",
        "text": "DDA also lists an NOC from the telecom provider for mechanical demolition. Lines and equipment from the telecom provider serving the property need to be disconnected and, where needed, recovered by the provider."
      },
      {
        "type": "p",
        "text": "If the property has a gas supply, contact the gas supplier to have it disconnected and capped, and confirm in writing that it is safe. Do not let anyone without the right approval work on gas pipes."
      },
      {
        "type": "h2",
        "text": "Interior strip-outs: isolating at the unit"
      },
      {
        "type": "p",
        "text": "For a strip-out, the building stays connected, so services are usually isolated at the unit rather than disconnected by the provider. Licensed trades, such as an electrician and a plumber, make the circuits and pipes in the work area safe, cap them, and label anything that must stay live."
      },
      {
        "type": "p",
        "text": "In an apartment or office building, risers, shared pipes and other services that serve more than one unit are common parts ([Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), Article 7). Ask building management before any shared service is isolated, and agree how the fire alarm and sprinklers in the work area will be handled. See [preparing an occupied building for demolition works](/blog/preparing-occupied-building-for-demolition-works)."
      },
      {
        "type": "h2",
        "text": "Who arranges what?"
      },
      {
        "type": "p",
        "text": "It varies between authorities and contracts. The owner, the consultant or the contractor may apply for the NOCs, and different trades carry out the disconnections. What matters is that it is agreed in writing before work starts:"
      },
      {
        "type": "ul",
        "items": [
          "Who applies for each utility NOC, and who pays the fees",
          "Who arranges each disconnection, and by when",
          "Who confirms in writing that each service is safe",
          "Which services must stay live, for example temporary power or water for the site"
        ]
      },
      {
        "type": "p",
        "text": "Put this in the quote or contract, and in the [method statement](/blog/demolition-method-statement-dubai)."
      },
      {
        "type": "h2",
        "text": "Utilities checklist before demolition"
      },
      {
        "type": "ul",
        "items": [
          "Electricity and water: DEWA NOC and disconnection",
          "Telecom: provider NOC and disconnection",
          "Gas: supplier disconnection and written confirmation",
          "Roof and plant equipment disconnected and moved",
          "Fire alarm and sprinklers in the work area agreed with building management (see [exposed ceilings](/blog/false-ceiling-removal-exposed-ceiling))",
          "Every service confirmed safe in writing before work starts"
        ]
      },
      {
        "type": "p",
        "text": "For the whole sequence of a villa job, see [how villa demolition works, step by step](/blog/villa-demolition-process-dubai). For strip-outs, see [interior demolition and strip-out](/services/interior-demolition-and-strip-out). Call or WhatsApp us with the location and the type of job."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 16 and 19 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Demolition Permit (utility NOCs)",
            "url": "https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Electricity and Water Authority, Demolishing NOC (process not summarised here; read the current page)",
            "url": "https://dewa.gov.ae/en/builder/master-plan-noc/demolishing-noc-application",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Article 7 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "roof-removal-for-extension-dubai",
    "title": "Removing part of a roof for an extension in Dubai",
    "category": "Demolition",
    "excerpt": "What to plan before removing part of a roof for an extension in Dubai: permits, who designs the opening, temporary support, safety at height and approvals.",
    "answer": "Removing part of a roof for an extension in Dubai changes the structure, so it needs a structural engineer’s design and a permit before anything is cut: Local Order No. 3 of 1999 treats additions, modifications and demolition as construction works that need a permit. The engineer sets the size and position of the opening and how the roof around it is supported. In a master-planned community, the master developer may also need to approve the extension.",
    "image": "/media/svc-roof.jpg",
    "imageAlt": "Flat concrete roof with a section cut away to expose the reinforcement, the Dubai skyline in haze behind",
    "publishedAt": "2026-12-15",
    "relatedServices": [
      "roof-demolition",
      "partial-and-complete-building-demolition",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for villa and building owners planning an extension that means opening up or removing part of an existing roof, for example to add a floor, a stair or a double-height space. It covers the permit, the design, temporary support, safety and approvals. For the work itself, see our [roof demolition service](/services/roof-demolition). If the roof itself is failing, see [replacing a damaged concrete roof](/blog/replace-damaged-concrete-roof-dubai); for sloped roofs, see [removing a pitched roof](/blog/pitched-villa-roof-removal-dubai)."
      },
      {
        "type": "h2",
        "text": "Is it a modification or a demolition?"
      },
      {
        "type": "p",
        "text": "Both are construction works. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) defines construction works to include demolition, additions and modifications, and says none may be carried out without a permit (Articles 3 and 4). Cutting an opening in a roof to build an extension is usually treated as part of the extension, a modification or addition to the existing building. If the whole roof is to carry a new storey, see [adding a floor to a villa](/blog/adding-a-floor-to-a-villa-roof-works-dubai)."
      },
      {
        "type": "p",
        "text": "In Dubai Development Authority (DDA) areas, structural additions go through a building modification request rather than a fit-out permit ([DDA permits and NOCs](https://dda.gov.ae/en/planning-development/construction/permits-nocs), checked December 2026). If the whole roof, or a large part of the building, is coming down, it is demolition: see the [demolition permit in Dubai](/blog/demolition-permit-dubai). For villas, see the [villa modification permit in Dubai](/blog/villa-modification-permit-dubai)."
      },
      {
        "type": "h2",
        "text": "Who designs the roof opening?"
      },
      {
        "type": "p",
        "text": "A structural engineer, usually working for a licensed engineering consultant. A roof slab carries loads to beams, walls and columns, and cutting into it changes how those loads travel. The engineer decides where the opening can go, how big it can be, what new beams or supports are needed, and in what order the work must be done."
      },
      {
        "type": "p",
        "text": "Have the engineer check the roof against the building’s drawings before any quote is priced. Our guide [is that wall load-bearing?](/blog/load-bearing-wall-dubai) explains why that structural check comes first."
      },
      {
        "type": "h2",
        "text": "Temporary support and weather protection"
      },
      {
        "type": "p",
        "text": "Until the new structure is in place, the roof around the opening may need temporary support, such as props below, as set out in the engineer’s design. Agree who provides and checks it, and when it can be removed."
      },
      {
        "type": "p",
        "text": "Opening a roof also exposes the rooms below. Plan how the interior will be protected from dust, debris and the weather, and whether the rooms below can stay in use during the work."
      },
      {
        "type": "h3",
        "text": "Equipment on the roof"
      },
      {
        "type": "p",
        "text": "Roofs often carry air-conditioning units, water tanks, solar panels, antennas and pipes. Anything in or near the area being removed, including [canopies and overhangs](/blog/concrete-canopy-carport-roof-removal), has to be disconnected and moved first, by the right trades: see [disconnecting utilities before demolition](/blog/disconnect-utilities-before-demolition-dubai)."
      },
      {
        "type": "h2",
        "text": "Working safely at height"
      },
      {
        "type": "p",
        "text": "Roof work is work at height, with the added risk of an opening in the slab. Local Order No. 3 of 1999 deals with the safety of workers, passers-by and neighbouring property, and makes the contractor and the supervising engineer jointly liable (Articles 16 and 19). Dubai Municipality also publishes a Code of Safety for construction work; we have not summarised it here, so ask your contractor how their method follows it."
      },
      {
        "type": "p",
        "text": "At a minimum, ask how the roof edges and the opening will be protected, how debris will be brought down without dropping it, and how people below will be kept clear. These belong in the [method statement](/blog/demolition-method-statement-dubai). In summer, roof work must also fit around the [UAE midday break](/blog/midday-break-demolition-planning-dubai)."
      },
      {
        "type": "h2",
        "text": "Does the community or developer need to approve it?"
      },
      {
        "type": "p",
        "text": "Often, yes. An extension changes the outside of the building, and many master-planned communities have rules on height, appearance and roof structures. Ask your master developer or community manager what approval or no-objection certificate (NOC) it needs before you apply to the authority."
      },
      {
        "type": "h2",
        "text": "Clearing the waste"
      },
      {
        "type": "p",
        "text": "A roof opening produces heavy concrete and reinforcement that has to come down safely and leave the site. Plan how it will be lowered and where it will be loaded. See our [construction waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "h2",
        "text": "Roof opening checklist"
      },
      {
        "type": "ul",
        "items": [
          "Structural engineer’s design for the opening and new supports",
          "Permit from the authority that regulates the plot",
          "Master developer or community approval, if required",
          "Roof equipment disconnected and moved",
          "Temporary support and weather protection planned",
          "Edge protection, safe debris handling and an agreed method statement",
          "Waste route and collection agreed"
        ]
      },
      {
        "type": "p",
        "text": "Planning a roof opening? Call or WhatsApp us with the location, the engineer’s drawings if you have them, and photos of the roof. For larger works, see [partial demolition: when part of a building stays](/blog/partial-demolition) and our [partial and complete building demolition service](/services/partial-and-complete-building-demolition)."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3, 4, 16 and 19 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Construction permits and NOCs (Building Modification Permit, Fit-Out Permit)",
            "url": "https://dda.gov.ae/en/planning-development/construction/permits-nocs",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "kitchen-and-joinery-removal-before-refit",
    "title": "Removing a kitchen and built-in joinery before a refit",
    "category": "Removal",
    "excerpt": "Kitchen removal before a renovation in Dubai: what comes out, who disconnects gas, water and power, built-in wardrobes, protecting what stays and the waste.",
    "answer": "Kitchen removal before a renovation starts with making the services safe: a licensed plumber and electrician, and for gas an approved gas technician, disconnect and cap the supplies before any unit comes out. Appliances, worktops, wall and base units, and any tiling then come out in order, with the floors and walls that stay protected. Built-in wardrobes and other joinery are dismantled the same way. Agree beforehand what is kept, reused or taken away.",
    "image": "/media/home-demolition.jpg",
    "imageAlt": "Open interior cleared back to bare concrete walls and floor, ready for a refit",
    "publishedAt": "2026-12-15",
    "relatedServices": [
      "interior-demolition-and-strip-out",
      "floor-and-wall-tile-removal",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for homeowners, landlords and tenants replacing a kitchen or built-in joinery in Dubai. It covers what comes out, the order of work, who disconnects the services, built-in wardrobes, protecting what stays and the waste. We dismantle kitchens and built-in joinery as part of our [interior demolition and strip-out service](/services/interior-demolition-and-strip-out)."
      },
      {
        "type": "h2",
        "text": "What comes out in a kitchen strip-out?"
      },
      {
        "type": "p",
        "text": "A full kitchen removal usually includes:"
      },
      {
        "type": "ul",
        "items": [
          "Appliances: hob, oven, extractor hood, dishwasher, fridge and washing machine",
          "The sink and taps",
          "Worktops, including stone or composite tops",
          "Wall units, base units, tall units and their plinths and panels",
          "Splashbacks and wall tiles, if they are being replaced",
          "Sometimes the floor tiles, when the new layout or flooring needs it"
        ]
      },
      {
        "type": "p",
        "text": "A partial refit might keep the worktops, the tiles or some units. Say exactly what stays. Stone worktops are heavy and need care to lift: for stone elsewhere in the home, see [marble and granite removal](/services/marble-and-granite-removal)."
      },
      {
        "type": "h2",
        "text": "Gas, water and power: who disconnects them?"
      },
      {
        "type": "p",
        "text": "Licensed trades, before any removal starts. A plumber isolates the water and caps the supply and waste pipes. An electrician makes the kitchen circuits safe, especially for the cooker and other fixed appliances. If the kitchen has a gas supply, only the gas supplier or a technician approved for gas work should disconnect and cap it."
      },
      {
        "type": "p",
        "text": "In an apartment building, the pipes and risers that serve other units are common parts of the building, not part of your unit ([Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), Article 7). Ask building management before anything shared is touched. For the wider picture, see [disconnecting utilities before demolition](/blog/disconnect-utilities-before-demolition-dubai)."
      },
      {
        "type": "h2",
        "text": "In what order does a kitchen come out?"
      },
      {
        "type": "ul",
        "items": [
          "Clear the cupboards and agree what is being kept.",
          "Protect the floors, walls and doorways that stay, and the route out.",
          "Disconnect and cap water, power and gas.",
          "Remove the appliances, then the sink and taps.",
          "Lift the worktops.",
          "Take down the wall units, then the base and tall units.",
          "Remove splashbacks and tiles, if agreed.",
          "Clear the debris and leave the room ready for the next trade."
        ]
      },
      {
        "type": "h2",
        "text": "Can kitchen units be reused or donated?"
      },
      {
        "type": "p",
        "text": "Sometimes. Units, appliances and worktops in good condition can be reused elsewhere, sold or donated. Careful dismantling to keep units intact takes longer than removal for disposal, so say in your enquiry if anything should be kept in one piece, and where it should go."
      },
      {
        "type": "h2",
        "text": "Wardrobes and other built-ins"
      },
      {
        "type": "p",
        "text": "Built-in wardrobes, shelving, TV units, desks, [wall panelling](/blog/wall-panelling-feature-wall-removal) and other joinery are usually fixed to the walls, floor or ceiling. They come out much like kitchen units: doors and drawers first, then the carcasses, then any fixing frames. Check for lights, sockets or cables built into the joinery, and have an electrician make them safe first."
      },
      {
        "type": "p",
        "text": "Removing built-ins leaves fixing holes and marks. Agree who makes the walls good, and to what standard."
      },
      {
        "type": "h2",
        "text": "Can kitchen cabinets be removed without damaging the walls?"
      },
      {
        "type": "p",
        "text": "Usually most of the damage can be limited, but not avoided completely. Units are screwed or bracketed to the walls, and tiles and splashbacks are bonded to them, so some making good is normal. Removing tiles in particular can take the surface behind with them. If the walls will be re-tiled, that matters less; if they will be painted, plan for filling and plastering, and if the wall itself is going, see [opening up a kitchen](/blog/open-plan-kitchen-wall-removal-dubai)."
      },
      {
        "type": "h2",
        "text": "Protecting floors and walls that stay"
      },
      {
        "type": "p",
        "text": "Cover floors that stay, protect door frames and wall corners on the way out, and keep the route clear. In an apartment, building management will usually want the lift and corridors protected too: see [preparing an occupied building for demolition works](/blog/preparing-occupied-building-for-demolition-works)."
      },
      {
        "type": "h2",
        "text": "Renting? Ask the landlord first"
      },
      {
        "type": "p",
        "text": "A fitted kitchen or wardrobe in a rented home usually belongs to the landlord. A tenant may not make changes without the landlord’s permission and any licences the authorities require ([Law No. (26) of 2007](https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html), Article 19). Our guide to [renovating an apartment in Dubai](/blog/apartment-renovation-approval-dubai) explains the other approvals."
      },
      {
        "type": "h2",
        "text": "Clearing the waste"
      },
      {
        "type": "p",
        "text": "A kitchen produces bulky waste: units, worktops, appliances and broken tiles. Say whether you need it collected, and whether any items are being kept or donated. See our [construction waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "p",
        "text": "Call or WhatsApp us with the location, what comes out, what stays and photos. For the bathroom, see [bathroom strip-out before renovation](/blog/bathroom-strip-out-before-renovation); for tiles, see [floor and wall tile removal](/services/floor-and-wall-tile-removal). If the whole villa is being cleared, see [villa strip-out before a full renovation](/blog/villa-strip-out-before-renovation)."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Article 7 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (26) of 2007 Regulating the Relationship between Landlords and Tenants in Dubai, Article 19 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "demolition-cost-factors-dubai",
    "title": "What affects the cost of demolition work in Dubai",
    "category": "Planning",
    "excerpt": "What drives the cost of demolition and removal work in Dubai: scope, access, building rules, permits, waste, hazardous materials and timing. No price list.",
    "answer": "The cost of demolition and removal work in Dubai depends mainly on the scope and materials, access and floor level, the building’s rules on hours and lifts, permits and approvals, how much waste there is, whether hazardous material is found, and how quickly the work must be done. Because every job differs on these points, prices are worked out from a description of the job rather than a standard rate. Quotes are only comparable when they price the same scope.",
    "image": "/media/svc-waste.jpg",
    "imageAlt": "Sorted piles of broken concrete, blocks and aggregate on a cleared, level site",
    "publishedAt": "2026-12-14",
    "relatedServices": [
      "partial-and-complete-building-demolition",
      "interior-demolition-and-strip-out",
      "floor-and-wall-tile-removal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for anyone budgeting for demolition, strip-out or removal work in Dubai. It explains what makes a job cost more or less, so you can understand quotes and compare them. It does not give prices: they depend on the details below."
      },
      {
        "type": "p",
        "text": "For the work we do, see our [demolition and removal services](/services)."
      },
      {
        "type": "h2",
        "text": "Scope and materials"
      },
      {
        "type": "p",
        "text": "What comes out, and what it is made of, is the biggest factor. Light materials such as gypsum partitions, grid ceilings or [carpet](/blog/office-carpet-vinyl-flooring-removal) come out faster than solid blockwork, marble laid on a thick bed, or concrete. Structural demolition needs more planning, more equipment and more safety measures than interior removal."
      },
      {
        "type": "p",
        "text": "Removal depth matters too. Tiles only, tiles and adhesive, or down to the screed are three different jobs: see [remove old tiles or tile over them?](/blog/remove-tiles-or-tile-over) For the work itself, see [floor and wall tile removal](/services/floor-and-wall-tile-removal)."
      },
      {
        "type": "h2",
        "text": "Access, floor level and lifts"
      },
      {
        "type": "p",
        "text": "Getting people, equipment and debris in and out takes time. A ground-floor villa with space for a vehicle is very different from a unit high in a tower where everything moves through one booked service lift. Long carrying distances, narrow corridors and limited loading space all add time."
      },
      {
        "type": "h2",
        "text": "Building rules and working windows"
      },
      {
        "type": "p",
        "text": "Many buildings limit working hours, restrict noisy work to set times, and require lift and loading bookings, protection of common areas and contractor passes. Shorter working windows mean more days on site. See [preparing an occupied building for demolition works](/blog/preparing-occupied-building-for-demolition-works)."
      },
      {
        "type": "h2",
        "text": "Permits and approvals"
      },
      {
        "type": "p",
        "text": "Some jobs need a permit, and authorities charge fees for them. For example, the Dubai Development Authority publishes fees for its [demolition permit](https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit). Fees change, so check the current amount with the authority rather than relying on a figure from an article. Preparing documents such as drawings, a method statement or a neighbour impact study can also be part of the cost."
      },
      {
        "type": "p",
        "text": "Make sure each quote says who applies for which permit and who pays the fees. See the [demolition permit in Dubai](/blog/demolition-permit-dubai) and the [decoration works permit](/blog/decoration-works-permit-dubai)."
      },
      {
        "type": "h2",
        "text": "Waste volume and disposal"
      },
      {
        "type": "p",
        "text": "Waste is often a large part of the cost. The more there is, and the heavier it is, the more loads it takes. Dubai Municipality’s [guidelines for construction and demolition waste](https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf) require it to be carried in registered, covered vehicles to facilities designated by Dubai Municipality, with a weight receipt for each trip. A quote that is much cheaper than others may not include proper disposal."
      },
      {
        "type": "p",
        "text": "See our [construction waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "h2",
        "text": "Hazardous material discoveries"
      },
      {
        "type": "p",
        "text": "Some costs only appear once work starts. Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "p",
        "text": "A specialist survey and removal add cost and time, so ask each contractor how they would handle it and how it would be priced."
      },
      {
        "type": "h2",
        "text": "Timing"
      },
      {
        "type": "p",
        "text": "A tight deadline, such as a lease end or a fit-out start, can mean a larger team or more shifts. Work that must fit around an occupied building, around the summer [midday break](/blog/midday-break-demolition-planning-dubai), or be done in stages, takes longer. Giving contractors your dates early lets them plan the most efficient programme."
      },
      {
        "type": "h2",
        "text": "Why do demolition quotes differ?"
      },
      {
        "type": "p",
        "text": "Usually because they are not pricing the same thing. One quote may include waste disposal, protection, making good and permit fees; another may leave them out. Differences in how each contractor plans to do the work, and in what they assume about access and hours, also change the price."
      },
      {
        "type": "h2",
        "text": "How to get comparable quotes"
      },
      {
        "type": "ul",
        "items": [
          "Send every contractor the same description of the job, with photos.",
          "Say exactly what comes out, what stays and how deep removal goes.",
          "Ask each quote to list what is included and what is excluded.",
          "Check who handles permits, waste disposal and making good.",
          "Ask how hazardous material would be handled and priced.",
          "Compare line by line, not just the total."
        ]
      },
      {
        "type": "p",
        "text": "Our guide to [what to include in a demolition enquiry](/blog/what-to-include-in-a-demolition-enquiry) shows what to send, and [how to choose a demolition contractor in Dubai](/blog/how-to-choose-a-demolition-contractor-dubai) lists what to ask. For a quote from us, call or WhatsApp with the details and photos. For larger works, see [partial and complete building demolition](/services/partial-and-complete-building-demolition) and [interior demolition and strip-out](/services/interior-demolition-and-strip-out)."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Dubai Development Authority, Demolition Permit (fees published on the page)",
            "url": "https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "demolish-or-renovate-villa-dubai",
    "title": "Demolish or renovate your villa in Dubai? How to decide",
    "category": "Planning",
    "excerpt": "How to decide whether to renovate or demolish and rebuild a villa in Dubai: the structural assessment, what can be rebuilt, permits, disruption and cost.",
    "answer": "Whether to demolish or renovate a villa in Dubai usually comes down to three things: what a structural engineer finds, what you are allowed to build on the plot, and how the cost and time of each route compare. Renovation keeps the structure and needs approvals for any modification; demolition needs a demolition permit and then a new building permit. Get the engineer’s assessment and the planning position before you compare quotes.",
    "image": "/media/contact.jpg",
    "imageAlt": "Bare concrete wall with a visible hairline crack, lit by a band of sunlight",
    "publishedAt": "2026-12-14",
    "relatedServices": [
      "partial-and-complete-building-demolition",
      "interior-demolition-and-strip-out",
      "wall-and-partition-demolition"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for owners of older villas in Dubai weighing major work: a deep renovation, or knocking down and rebuilding. It sets out the questions that usually decide it. There is no single right answer, so use it to get the right advice in the right order."
      },
      {
        "type": "p",
        "text": "If you decide to demolish, see our [partial and complete building demolition service](/services/partial-and-complete-building-demolition)."
      },
      {
        "type": "h2",
        "text": "What does a structural assessment tell you?"
      },
      {
        "type": "p",
        "text": "Whether the existing structure can carry what you want to do. A structural engineer looks at the condition of the foundations, columns, beams, slabs and walls, and at signs of problems such as cracking, corrosion of reinforcement or water damage. The engineer can also say whether the changes you want, such as removing walls or adding a floor, are possible on the existing structure."
      },
      {
        "type": "p",
        "text": "If the structure is sound and can take the changes, renovation is usually worth considering. If it needs extensive repair, or cannot take the changes you want, for example after a [fire](/blog/fire-damaged-building-demolition-dubai), rebuilding may make more sense. See [is that wall load-bearing?](/blog/load-bearing-wall-dubai) for why the engineer’s view matters. If only the roof is failing, see [replacing a damaged concrete roof](/blog/replace-damaged-concrete-roof-dubai)."
      },
      {
        "type": "h2",
        "text": "What can be rebuilt on the plot?"
      },
      {
        "type": "p",
        "text": "Check this before you decide, not after. The authority that regulates the plot, and in many communities the master developer, set what can be built: the use, the size and the design rules. A new villa may be allowed to be larger or different from the existing one, or it may not."
      },
      {
        "type": "p",
        "text": "Ask your consultant or the master developer to confirm what a new building on your plot could be. That one answer can settle the decision. If you would rather add a floor than rebuild, see [adding a floor to a villa](/blog/adding-a-floor-to-a-villa-roof-works-dubai)."
      },
      {
        "type": "h2",
        "text": "Does the 2026 building safety law affect older villas?"
      },
      {
        "type": "p",
        "text": "It may. [Law No. (3) of 2026](https://dlp.dubai.gov.ae/Legislation%20Reference/2026/Law%20No.%20%283%29%20of%202026%20Concerning%20the%20Quality%20and%20Safety%20of%20Buildings.html) requires a building quality and safety certificate for existing buildings once 20 years have passed since their completion certificate, and lets the owner choose demolition instead. See our guide to the [building quality and safety certificate](/blog/building-quality-safety-certificate-dubai) for which buildings it covers and when it starts to apply."
      },
      {
        "type": "h2",
        "text": "Which permits does each route need?"
      },
      {
        "type": "h3",
        "text": "Renovating"
      },
      {
        "type": "p",
        "text": "Modifications and additions to an existing building are construction works that need a permit ([Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html), Articles 3 and 4). In many communities the master developer must approve them too. See the [villa modification permit in Dubai](/blog/villa-modification-permit-dubai)."
      },
      {
        "type": "h3",
        "text": "Demolishing and rebuilding"
      },
      {
        "type": "p",
        "text": "Demolition needs its own permit, with documents such as a method statement and utility NOCs, and the new villa then needs a building permit. See the [demolition permit in Dubai](/blog/demolition-permit-dubai) and [how villa demolition works, step by step](/blog/villa-demolition-process-dubai)."
      },
      {
        "type": "h2",
        "text": "Time and disruption"
      },
      {
        "type": "p",
        "text": "Both routes usually mean moving out, and if the villa is let, tenants’ leases have to be [ended properly first](/blog/evict-tenants-for-demolition-dubai). A renovation keeps the structure, so there is less to take down and rebuild, but hidden problems found once finishes come off can extend it. A rebuild adds demolition, a new permit and construction from the ground up, but starts from a clean plot. Ask for a programme for each route, with the approval stages included, before you compare them."
      },
      {
        "type": "h2",
        "text": "Cost factors"
      },
      {
        "type": "p",
        "text": "Compare the full cost of each route, not just the build price: approvals, demolition and waste removal, temporary accommodation, and a margin for surprises. Our guide to [what affects the cost of demolition work](/blog/demolition-cost-factors-dubai) explains the demolition side."
      },
      {
        "type": "h2",
        "text": "Demolish or renovate: a quick guide"
      },
      {
        "type": "ul",
        "items": [
          "Structure sound and can take your changes: renovation is worth pricing.",
          "Structure needs extensive repair: get both routes priced.",
          "The changes you want are not possible on the existing structure: rebuilding may be the only way.",
          "The plot allows a larger or better building than the existing one: rebuilding may add value.",
          "You want to keep the existing character or layout: renovation fits better."
        ]
      },
      {
        "type": "p",
        "text": "If you are leaning towards demolition, call or WhatsApp us with the community, the size of the villa and photos. Our guide to [what to include in a demolition enquiry](/blog/what-to-include-in-a-demolition-enquiry) shows what helps. For a deep renovation, see [interior demolition and strip-out](/services/interior-demolition-and-strip-out), our guide to [villa strip-out before a full renovation](/blog/villa-strip-out-before-renovation) and [partial demolition](/blog/partial-demolition)."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3 and 4 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (3) of 2026 Concerning the Quality and Safety of Buildings in Dubai (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2026/Law%20No.%20%283%29%20of%202026%20Concerning%20the%20Quality%20and%20Safety%20of%20Buildings.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "preparing-occupied-building-for-demolition-works",
    "title": "Preparing an occupied building for demolition works",
    "category": "Planning",
    "excerpt": "How to prepare an occupied building for removal or demolition work: building management, protecting common areas, dust, noise, neighbours and debris.",
    "answer": "Preparing for demolition work in an occupied building starts with building management: agree the approvals, working hours, lift use and debris route before anyone arrives. Under Law No. 6 of 2019, lifts, corridors and other common parts must be used without disturbing or endangering other occupiers. Then protect the route, contain dust and noise at the unit, tell neighbours what is happening and when, and keep the debris moving out of the building.",
    "image": "/media/about-portrait.jpg",
    "imageAlt": "Tall concrete interior with full-height glazing on one side and a single column",
    "publishedAt": "2026-12-14",
    "relatedServices": [
      "interior-demolition-and-strip-out",
      "wall-and-partition-demolition",
      "floor-and-wall-tile-removal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for apartment owners, office tenants, and facility and building managers planning removal or demolition work while the rest of the building stays in use. It covers who needs to know, how common areas are protected, dust and noise, neighbours and the debris route (for schools, see [holiday strip-outs](/blog/school-nursery-strip-out-holidays)). For shops in malls, see [mall shop strip-out](/blog/mall-shop-strip-out-dubai); for your own household, see [staying at home during removal work](/blog/staying-at-home-during-renovation-removal-work); for hotels, see [stripping out hotel rooms while the hotel stays open](/blog/hotel-room-strip-out-dubai), and for medical buildings, [stripping out a clinic](/blog/clinic-medical-unit-strip-out-dubai)."
      },
      {
        "type": "p",
        "text": "For the work itself, see our [interior demolition and strip-out service](/services/interior-demolition-and-strip-out)."
      },
      {
        "type": "h2",
        "text": "What does building management need to know?"
      },
      {
        "type": "p",
        "text": "Everything, and before work starts. In a jointly owned building, owners and occupiers must comply with the building’s rules, including the Master Community Declaration and the Building Management Regulation ([Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), Article 6). Those rules differ from building to building, so ask for them in writing."
      },
      {
        "type": "p",
        "text": "Building management will usually want to know:"
      },
      {
        "type": "ul",
        "items": [
          "What work is being done, where, and for how long",
          "Who the contractor is, and the names of the people coming on site",
          "Whether any approval, no-objection certificate (NOC) or permit is needed, and whether you have it",
          "Which lift, entrance and loading area will be used",
          "How debris will leave the building, and when"
        ]
      },
      {
        "type": "p",
        "text": "Our guide to [renovating an apartment in Dubai](/blog/apartment-renovation-approval-dubai) explains who approves what. Tenants also need the landlord’s permission first."
      },
      {
        "type": "h2",
        "text": "How do you protect lifts, corridors and common areas?"
      },
      {
        "type": "p",
        "text": "Lifts, corridors, lobbies and stairs are common parts of the building, not part of your unit (Law No. 6 of 2019, Article 7). The law also says common parts must be used without disturbing or endangering other occupiers (Article 39). In practice, protecting them usually means:"
      },
      {
        "type": "ul",
        "items": [
          "Booking the service lift, and fitting protective panels or blankets inside it",
          "Covering corridor floors and protecting wall corners and door frames along the route",
          "Keeping the route clear, so fire exits and escape routes are never blocked",
          "Cleaning the route at the end of each day"
        ]
      },
      {
        "type": "p",
        "text": "Agree the route and the protection with building management, and photograph the common areas before work starts in case of a later dispute."
      },
      {
        "type": "h2",
        "text": "How are dust and noise controlled?"
      },
      {
        "type": "p",
        "text": "Dust and noise are what neighbours notice first. Common measures include:"
      },
      {
        "type": "ul",
        "items": [
          "Sealing the work area from the rest of the unit and the corridor, for example with sheeting at doorways",
          "Keeping the unit’s entrance door closed while work is under way",
          "Agreeing with building management how air-conditioning returns and vents in the work area are protected",
          "Never covering or disabling smoke detectors or other fire-safety equipment without building management’s agreement",
          "Clearing dust and debris regularly rather than letting it build up"
        ]
      },
      {
        "type": "p",
        "text": "Noisy work, such as breaking tiles or screed, is the part most often restricted. Plan it for the times the building allows."
      },
      {
        "type": "h2",
        "text": "What hours can work be done in a Dubai building?"
      },
      {
        "type": "p",
        "text": "It depends on the building. We have not found an official rule that sets the same hours for every building in Dubai, so check the building’s own rules and get the permitted working hours and any quiet periods in writing. Some buildings also restrict noisy work to shorter windows than general work."
      },
      {
        "type": "h2",
        "text": "How should neighbours be told?"
      },
      {
        "type": "p",
        "text": "A short notice before work starts goes a long way. Building management may send it, or ask you to. It usually says:"
      },
      {
        "type": "ul",
        "items": [
          "Which unit is affected, and what work is being done",
          "The start date and expected finish date",
          "When the noisiest work is planned",
          "Who to contact with a problem, and how"
        ]
      },
      {
        "type": "h2",
        "text": "How are people nearby kept safe?"
      },
      {
        "type": "p",
        "text": "[Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) deals with the safety of workers, passers-by and neighbouring property during construction works, and makes the contractor and the supervising engineer jointly liable (Articles 16 and 19). In an occupied building, that means keeping residents and visitors out of the work area, never leaving tools or debris in common areas, and stopping work if anyone is put at risk."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Where does the debris go, and when?"
      },
      {
        "type": "p",
        "text": "Agree the debris route and where the waste is held before collection. Bagged debris should move straight from the unit to the service lift and out, not wait in corridors or stairwells."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s [guidelines for construction and demolition waste](https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf) expect the client to have the waste ready at the collection point and to give the carrier access to the site. See our [construction waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "h2",
        "text": "Occupied building checklist"
      },
      {
        "type": "ul",
        "items": [
          "Building rules, approvals and permitted working hours, in writing",
          "Contractor details and access passes sorted",
          "Service lift booked and protected; route covered",
          "Work area sealed; vents and detectors agreed with building management",
          "Neighbours told, with a contact number",
          "Debris route, holding point and collection times agreed"
        ]
      },
      {
        "type": "p",
        "text": "For bathrooms, see [bathroom strip-out before renovation](/blog/bathroom-strip-out-before-renovation). For walls and tiles, see [wall and partition demolition](/services/wall-and-partition-demolition) and [floor and wall tile removal](/services/floor-and-wall-tile-removal). Call or WhatsApp us with the building, the unit and the building’s rules, and our guide to [what to include in a demolition enquiry](/blog/what-to-include-in-a-demolition-enquiry) covers the rest."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Articles 6, 7 and 39 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 16 and 19 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "bathroom-strip-out-before-renovation",
    "title": "Bathroom strip-out before renovation: what comes out first",
    "category": "Removal",
    "excerpt": "What comes out in a bathroom strip-out before renovation, in what order, who disconnects the plumbing, and what happens to the waterproofing.",
    "answer": "A bathroom strip-out usually removes the sanitaryware, vanity and accessories, then the wall and floor tiles, and sometimes the screed and ceiling, leaving the room ready for new waterproofing and finishes. Water and drainage should be isolated and disconnected first by a plumber. In an apartment, shared pipes belong to the building, so tell building management before work starts and agree how debris will leave.",
    "image": "/media/svc-tile.jpg",
    "imageAlt": "Wall with a section of white ceramic tiles stripped off, exposing the rendered surface underneath",
    "publishedAt": "2026-12-12",
    "relatedServices": [
      "floor-and-wall-tile-removal",
      "ceiling-and-false-ceiling-removal",
      "interior-demolition-and-strip-out"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for homeowners and landlords about to refit a bathroom in Dubai. It explains what usually comes out, the order of work, who disconnects the plumbing, what happens to the waterproofing and the building rules that often apply. Every bathroom is different, so agree the exact scope before work starts."
      },
      {
        "type": "p",
        "text": "For the tiles, see our [floor and wall tile removal service](/services/floor-and-wall-tile-removal)."
      },
      {
        "type": "h2",
        "text": "What is usually removed in a bathroom strip-out?"
      },
      {
        "type": "p",
        "text": "It depends on how far the renovation goes. A full strip-out typically includes:"
      },
      {
        "type": "ul",
        "items": [
          "Sanitaryware: toilet, basin, bath or shower tray, and taps",
          "Vanity units, mirrors, cabinets and accessories",
          "Shower screens and enclosures",
          "Wall and floor tiles, and often their adhesive (for marble or granite, see [before marble and granite come up](/blog/before-marble-and-granite-come-up); for mosaics, see [removing mosaic tiles](/blog/mosaic-tile-removal))",
          "Sometimes the floor screed, when levels or drainage are changing",
          "Sometimes the false ceiling, to reach pipes, extract fans or lighting above (for leaks, see [water-damaged false ceilings](/blog/water-damaged-false-ceiling-removal))"
        ]
      },
      {
        "type": "p",
        "text": "A lighter refresh might keep the sanitaryware or the wall tiles. Say exactly what stays. For whether tiles need to come out at all, see [remove old tiles or tile over them?](/blog/remove-tiles-or-tile-over); if floor tiles are already loose, see [hollow or loose floor tiles](/blog/hollow-loose-floor-tiles-removal)."
      },
      {
        "type": "h2",
        "text": "Who disconnects the water and drainage?"
      },
      {
        "type": "p",
        "text": "A plumber, before any removal starts. The water supply to the bathroom should be isolated, the fixtures disconnected and the pipes and drains capped so nothing leaks and no debris falls into the drains."
      },
      {
        "type": "p",
        "text": "In an apartment building, take extra care. Under [Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), tanks, pipes, water mains and sewer pipes that serve the building are common parts, not part of your unit (Article 7). Ask building management before any shared pipe or riser is touched, and whether water to other units will be affected."
      },
      {
        "type": "h2",
        "text": "What happens to the waterproofing?"
      },
      {
        "type": "p",
        "text": "In most bathrooms, a waterproofing layer sits under the floor tiles and up the walls in wet areas. Removing tiles usually damages it, so after a full strip-out the new waterproofing is normally done again as part of the renovation, then tested before the new tiles go down."
      },
      {
        "type": "p",
        "text": "Agree with your renovation contractor who does the new waterproofing and when, so the room is not left exposed. Balconies raise the same issue: see [balcony and terrace tile removal](/blog/balcony-terrace-tile-removal). If you are keeping the floor tiles, the existing waterproofing stays in place and is not seen."
      },
      {
        "type": "h2",
        "text": "Apartment rules: noise, lifts and debris"
      },
      {
        "type": "p",
        "text": "Bathroom strip-outs are noisy and produce heavy debris, so building rules usually apply. Occupiers of jointly owned buildings must follow the building’s rules (Law No. 6 of 2019, Article 6). Ask building management about:"
      },
      {
        "type": "ul",
        "items": [
          "Whether you need a no-objection certificate (NOC) for the work",
          "Permitted working hours for noisy work",
          "Service lift booking and protection of lifts and corridors",
          "How and when debris can be taken out of the building"
        ]
      },
      {
        "type": "p",
        "text": "Our guide to [renovating an apartment in Dubai](/blog/apartment-renovation-approval-dubai) explains who approves what, and [preparing an occupied building](/blog/preparing-occupied-building-for-demolition-works) covers protection and neighbours."
      },
      {
        "type": "h2",
        "text": "In what order does a bathroom strip-out happen?"
      },
      {
        "type": "ol",
        "items": [
          "Agree the scope and get the approvals: landlord, building management, any permit.",
          "Protect the route from the bathroom to the exit, and any finishes nearby that stay.",
          "Isolate and disconnect water and drainage; cap the pipes and drains.",
          "Remove accessories, mirrors, cabinets, screens and the vanity.",
          "Remove the sanitaryware.",
          "Take down the false ceiling, if it is part of the job.",
          "Remove the wall tiles, then the floor tiles, and the screed if agreed.",
          "Clear the debris and leave the room clean and ready for the next trade: see [handing over to the fit-out contractor](/blog/strip-out-handover-to-fit-out)."
        ]
      },
      {
        "type": "p",
        "text": "[Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) makes the contractor responsible for removing debris and construction waste when the works finish (Article 24), so the quote should say how this is handled. See our [construction waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "h2",
        "text": "What to send for a quote"
      },
      {
        "type": "ul",
        "items": [
          "The location and type of property, and which floor the bathroom is on",
          "What comes out and what stays",
          "Whether the screed or ceiling is included",
          "Building rules on working hours, lifts and debris",
          "Photos of the bathroom, including the floor, the walls and the ceiling"
        ]
      },
      {
        "type": "p",
        "text": "Call or WhatsApp us with these details. For ceilings, see [ceiling and false ceiling removal](/services/ceiling-and-false-ceiling-removal); for a whole interior, see [interior demolition and strip-out](/services/interior-demolition-and-strip-out). Our guide to [what to include in a demolition enquiry](/blog/what-to-include-in-a-demolition-enquiry) covers the rest."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Articles 6 and 7 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Article 24 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "office-strip-out-lease-end-dubai",
    "title": "Office strip-out at lease end in Dubai: a handback guide",
    "category": "Planning",
    "excerpt": "How to plan an office strip-out at the end of a lease in Dubai: what the lease asks for, shell and core vs Cat A, permits, waste records and the handover.",
    "answer": "At the end of an office lease in Dubai, start with the lease: it usually says what condition the unit must be handed back in, such as shell and core or Cat A. Dubai’s tenancy law asks tenants to return the property in the condition received, apart from ordinary wear and tear, and not to remove improvements unless agreed with the landlord. Agree the handback scope in writing, check which permits apply, keep the waste receipts, and book a joint inspection before the lease ends.",
    "image": "/media/services-header.jpg",
    "imageAlt": "Open-plan office floor stripped back to bare concrete, with columns and overhead cable trays",
    "publishedAt": "2026-12-12",
    "relatedServices": [
      "interior-demolition-and-strip-out",
      "ceiling-and-false-ceiling-removal",
      "wall-and-partition-demolition"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for office tenants and facility managers handing a unit back at the end of a lease in Dubai. It covers what the lease and the law ask for, the usual handback standards, permits, waste records and the final inspection. For homes, see [moving out of a rental in Dubai](/blog/restore-rented-apartment-original-condition-dubai) instead; for warehouses, see [industrial unit strip-out](/blog/warehouse-industrial-unit-strip-out-dubai), and for shops in malls, see [mall shop strip-out](/blog/mall-shop-strip-out-dubai); for hotels, see [hotel room strip-out](/blog/hotel-room-strip-out-dubai)."
      },
      {
        "type": "p",
        "text": "For the work itself, see our [interior demolition and strip-out service](/services/interior-demolition-and-strip-out)."
      },
      {
        "type": "h2",
        "text": "What does your lease say you must hand back?"
      },
      {
        "type": "p",
        "text": "The lease comes first. Office leases, and those for [clinics and medical units](/blog/clinic-medical-unit-strip-out-dubai), often describe the condition the unit must be returned in, and some include a handback specification or reinstatement clause. Read it, and any fit-out approval you received when you moved in, before planning anything."
      },
      {
        "type": "p",
        "text": "[Law No. (26) of 2007](https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html), which governs leases in Dubai, says the tenant must hand the property back in the condition it was received, except for ordinary wear and tear (Article 21), and may not remove improvements they made unless this has been agreed with the landlord (Article 23). The two can pull in different directions, which is why the handback scope should be agreed in writing, item by item."
      },
      {
        "type": "h2",
        "text": "Shell and core vs Cat A: what is the difference?"
      },
      {
        "type": "p",
        "text": "These are common industry terms for how finished an office is. They are not defined in Dubai law, so the lease or the landlord’s handback specification decides what they mean for your unit."
      },
      {
        "type": "ul",
        "items": [
          "Shell and core: the building structure, facade, cores and shared services, with the office space itself unfinished. Handing back to shell and core usually means removing the whole fit-out.",
          "Cat A: a basic, ready-to-fit-out space, typically with ceilings (some tenants [remove them for an exposed look](/blog/false-ceiling-removal-exposed-ceiling)), lighting, air-conditioning distribution and fire services in place. Handing back to Cat A usually means removing the tenant’s own fit-out and leaving the base installation working.",
          "Cat B: the tenant’s own fit-out, such as partitions, meeting rooms, kitchens, special lighting, joinery and branding. This is what usually comes out."
        ]
      },
      {
        "type": "p",
        "text": "If the lease is unclear, ask the landlord to confirm in writing which standard applies and what must stay, such as ceilings, floor boxes or fire-safety equipment."
      },
      {
        "type": "h2",
        "text": "Which permits apply?"
      },
      {
        "type": "p",
        "text": "It depends on the authority and the work. For offices and other commercial units larger than 100 square metres, Dubai Municipality requires a decoration works permit for decoration works ([Administrative Resolution No. (85) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html)), applied for by an approved contractor. In Dubai Development Authority (DDA) areas, interior works go through DDA’s [fit-out permit](https://dda.gov.ae/en/planning-development/construction/permits-nocs), which the contractor applies for. Ask the authority or your contractor whether your strip-out falls under these."
      },
      {
        "type": "p",
        "text": "Our guide to the [decoration works permit](/blog/decoration-works-permit-dubai) explains who applies and which units are exempt. Building management will also have its own procedure for contractor access, working hours and use of the service lift: see [preparing an occupied building for demolition works](/blog/preparing-occupied-building-for-demolition-works)."
      },
      {
        "type": "h2",
        "text": "What a typical handback scope includes"
      },
      {
        "type": "p",
        "text": "Every unit is different, so the agreed scope should list each item. Common items are:"
      },
      {
        "type": "ul",
        "items": [
          "Partitions, glass walls and doors added by the tenant: see [wall and partition demolition](/services/wall-and-partition-demolition) and [removing glass office partitions](/blog/glass-office-partition-removal)",
          "Ceilings or ceiling features added for the fit-out: see [ceiling and false ceiling removal](/services/ceiling-and-false-ceiling-removal)",
          "Carpets, vinyl and other floor finishes: see [removing office carpet and vinyl](/blog/office-carpet-vinyl-flooring-removal)",
          "Kitchens, joinery, built-in furniture and signage (see [removing a kitchen and built-in joinery](/blog/kitchen-and-joinery-removal-before-refit)), and [wall panelling](/blog/wall-panelling-feature-wall-removal)",
          "Making good: filling, repairing and repainting surfaces"
        ]
      },
      {
        "type": "p",
        "text": "Electrical, air-conditioning and fire-safety changes need the right licensed trades, and the landlord or building management may need to approve them. If you are not sure whether your job is a strip-out or something more, see [strip-out or demolition](/blog/strip-out-or-demolition)."
      },
      {
        "type": "h2",
        "text": "Planning the timeline"
      },
      {
        "type": "p",
        "text": "Work back from the lease end date. Allow time for agreeing the scope with the landlord, getting permits and building management approval, the strip-out itself, making good, and the joint inspection, with a margin for snags. Ask each contractor for a programme as part of the quote."
      },
      {
        "type": "h2",
        "text": "Waste records for the handover"
      },
      {
        "type": "p",
        "text": "A strip-out produces a lot of mixed waste. Dubai Municipality’s [guidelines for construction and demolition waste](https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf) require it to be carried in registered, covered vehicles to facilities designated by Dubai Municipality, with a weight receipt for each trip and a waste manifest for each transfer. Keep copies: the landlord or building management may ask for them. See our [construction waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "h2",
        "text": "Final inspection and handover"
      },
      {
        "type": "ul",
        "items": [
          "Book a joint inspection with the landlord before the lease end date.",
          "Walk the unit against the agreed handback scope and note any snags in writing.",
          "Fix the snags and confirm they are closed.",
          "Photograph the unit at handover.",
          "Return keys and access cards, and keep a signed record of the handover."
        ]
      },
      {
        "type": "p",
        "text": "Planning a handback? Call or WhatsApp us with the location, the unit size, the handback standard and photos. Our guide to [what to include in a demolition enquiry](/blog/what-to-include-in-a-demolition-enquiry) covers the rest."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (26) of 2007 Regulating the Relationship between Landlords and Tenants in Dubai, Articles 21 and 23 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
            "checked": "December 2026"
          },
          {
            "label": "Administrative Resolution No. (85) of 2019 Concerning the Licensing of Decoration Works, Articles 1 and 2 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Construction permits and NOCs (Fit-Out Permit)",
            "url": "https://dda.gov.ae/en/planning-development/construction/permits-nocs",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "building-quality-safety-certificate-dubai",
    "title": "Building quality and safety certificate in Dubai explained",
    "category": "Planning",
    "excerpt": "What Dubai’s 2026 building quality and safety law means for owners of older buildings: which buildings it covers, demolishing instead, and tenants.",
    "answer": "Law No. 3 of 2026 requires the owner of an existing building in Dubai to obtain a building quality and safety certificate once 20 years have passed since the building’s completion certificate. The law brings in an engineering assessment of the building and any works needed to make it safe, and allows the owner to choose demolition instead. It comes into force 60 days after it is published in the Official Gazette, with one year to comply after that.",
    "image": "/media/hero-poster.jpg",
    "imageAlt": "Empty concrete building floor with columns, beams and window openings, lit by low sun",
    "publishedAt": "2026-12-11",
    "relatedServices": [
      "partial-and-complete-building-demolition",
      "interior-demolition-and-strip-out",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for owners of older buildings in Dubai, Management Entities of jointly owned buildings, and landlords. It summarises what [Law No. (3) of 2026 Concerning the Quality and Safety of Buildings](https://dlp.dubai.gov.ae/Legislation%20Reference/2026/Law%20No.%20%283%29%20of%202026%20Concerning%20the%20Quality%20and%20Safety%20of%20Buildings.html) says about older buildings, the certificate, and the option to demolish. The law is new, and the detailed procedures may be set out in further decisions, so confirm the current position with the authority before you act."
      },
      {
        "type": "p",
        "text": "If you decide to demolish, see our [partial and complete building demolition service](/services/partial-and-complete-building-demolition)."
      },
      {
        "type": "h2",
        "text": "Which buildings does the law cover?"
      },
      {
        "type": "p",
        "text": "Existing buildings that have reached 20 years since their completion certificate was issued. Once that point is reached, the owner must obtain a building quality and safety certificate (Articles 2, 8 and 9)."
      },
      {
        "type": "p",
        "text": "Start by finding the date on your building’s completion certificate. It tells you when the requirement applies to your building."
      },
      {
        "type": "h2",
        "text": "Who is involved, and who inspects the building?"
      },
      {
        "type": "p",
        "text": "The law involves the owner, or the Management Entity in a jointly owned building, an engineering firm that assesses the building, and a contractor registered with Dubai Municipality for any works needed (Articles 7, 8 and 10). Check with Dubai Municipality how the assessment is arranged for your building and which firms may carry it out."
      },
      {
        "type": "h2",
        "text": "How long is the certificate valid?"
      },
      {
        "type": "p",
        "text": "The certificate is valid for a set period and must then be renewed (Article 13). Check the current validity and renewal requirements with the authority when you apply, rather than relying on a figure from an article."
      },
      {
        "type": "h2",
        "text": "Can an owner demolish the building instead?"
      },
      {
        "type": "p",
        "text": "Yes. The law allows the owner to choose demolition instead of obtaining the certificate, with a grace period and a refundable deposit (Article 14). The length of the grace period and the amount of the deposit are set by the law and the authority, so confirm them before you decide."
      },
      {
        "type": "p",
        "text": "The 2026 law does not replace the demolition permit. Demolition is still construction work that needs a permit under [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html), Articles 3 and 4. Our guide to the [demolition permit in Dubai](/blog/demolition-permit-dubai) explains who applies and what is usually needed."
      },
      {
        "type": "h2",
        "text": "What happens to tenants?"
      },
      {
        "type": "p",
        "text": "If a building is to be demolished, tenants’ eviction follows the rules of [Law No. (26) of 2007](https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html), Dubai’s landlord and tenant law, and tenants are given priority to return to the new building (Article 15). Landlords should take advice on the notice and procedure the tenancy law requires before telling tenants a building is coming down: see [ending tenancies before demolishing a building](/blog/evict-tenants-for-demolition-dubai)."
      },
      {
        "type": "h2",
        "text": "When does the law start to apply?"
      },
      {
        "type": "p",
        "text": "The law comes into force 60 days after the date it is published in the Official Gazette (Article 25). Owners, contractors and engineering firms then have one year from that date to comply, and the Chairman of the Executive Council can extend that period (Article 22)."
      },
      {
        "type": "p",
        "text": "We have not stated a start date here, because we could not confirm the Gazette publication date from an official source. Check it on the [Dubai Legislation Portal](https://dlp.dubai.gov.ae/Legislation%20Reference/2026/Law%20No.%20%283%29%20of%202026%20Concerning%20the%20Quality%20and%20Safety%20of%20Buildings.html) or with Dubai Municipality."
      },
      {
        "type": "h2",
        "text": "What this means if you are weighing demolition"
      },
      {
        "type": "ul",
        "items": [
          "Find the date of the building’s completion certificate.",
          "Get advice on what the engineering assessment is likely to require.",
          "Compare the cost and disruption of the required works with demolition and rebuilding: see [demolish or renovate your villa?](/blog/demolish-or-renovate-villa-dubai)",
          "If you rent units out, take advice on the tenancy law before giving notice.",
          "If you choose demolition, plan the permit, the method statement and the waste early."
        ]
      },
      {
        "type": "p",
        "text": "For the demolition itself, see [demolition method statement in Dubai](/blog/demolition-method-statement-dubai), [partial demolition](/blog/partial-demolition) and [what to include in a demolition enquiry](/blog/what-to-include-in-a-demolition-enquiry). To ask us about a demolition, call or WhatsApp, or see our [building demolition service](/services/partial-and-complete-building-demolition)."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (3) of 2026 Concerning the Quality and Safety of Buildings in Dubai, Articles 2, 7, 8, 9, 10, 13, 14, 15, 22 and 25 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2026/Law%20No.%20%283%29%20of%202026%20Concerning%20the%20Quality%20and%20Safety%20of%20Buildings.html",
            "checked": "December 2026"
          },
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3 and 4 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (26) of 2007 Regulating the Relationship between Landlords and Tenants in Dubai (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "villa-demolition-process-dubai",
    "title": "How villa demolition works in Dubai, step by step",
    "category": "Demolition",
    "excerpt": "The usual steps of a villa demolition in Dubai, from confirming the authority and the permit to isolating utilities, removing waste and clearing the plot.",
    "answer": "Villa demolition in Dubai usually follows eight steps: confirm the scope and the authority that regulates the plot, survey the villa for hazardous materials, get the demolition permit and NOCs, isolate the utilities, fence the site, strip out the inside before taking down the structure, remove the waste to designated facilities, and clear the plot. The permit comes before any demolition: under Local Order No. 3 of 1999, demolition is construction work and needs a permit.",
    "image": "/media/about-wide.jpg",
    "imageAlt": "Wide, level cleared plot with the Dubai skyline in haze behind",
    "publishedAt": "2026-12-11",
    "relatedServices": [
      "partial-and-complete-building-demolition",
      "roof-demolition",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for villa owners and developers planning to demolish a villa in Dubai, usually to rebuild; for apartment blocks and office buildings, see [how a multi-storey building is demolished](/blog/building-demolition-process-dubai). It walks through the usual order of work. Every project is different, so use it to plan and to ask the right questions, not as a fixed programme; if you are still deciding, see [demolish or renovate your villa?](/blog/demolish-or-renovate-villa-dubai)"
      },
      {
        "type": "p",
        "text": "For the work itself, see our [partial and complete building demolition service](/services/partial-and-complete-building-demolition)."
      },
      {
        "type": "h2",
        "text": "Step 1: confirm the scope and the authority"
      },
      {
        "type": "p",
        "text": "Decide exactly what is coming down. Is it the whole villa, or only part of it, such as an extension, an [outbuilding](/blog/villa-outbuilding-demolition-planning) or the roof? List anything that must stay, such as boundary walls, trees or a neighbour’s shared wall. If the villa is let, see [ending tenancies before demolition](/blog/evict-tenants-for-demolition-dubai); if part of it stays, see [partial demolition: when part of a building stays](/blog/partial-demolition)."
      },
      {
        "type": "p",
        "text": "If the villa is more than 20 years old, check whether the [building quality and safety certificate](/blog/building-quality-safety-certificate-dubai) applies. Then confirm which authority regulates the plot, because the permit route depends on it. Your consultant or master developer can confirm this. Our guide to the [demolition permit in Dubai](/blog/demolition-permit-dubai) explains the options."
      },
      {
        "type": "h2",
        "text": "Step 2: survey the villa and check for hazardous materials"
      },
      {
        "type": "p",
        "text": "Before any work, the villa should be surveyed: its structure, its services and anything that could be hazardous. Drawings help if you have them."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "h2",
        "text": "Step 3: get the permit and NOCs"
      },
      {
        "type": "p",
        "text": "No demolition may start without a permit ([Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html), Articles 3 and 4). In Dubai Development Authority (DDA) areas, the contractor applies, and DDA’s [demolition permit page](https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit) lists documents such as a site setting-out plan, a hoarding layout, a method statement, a study of the impact on neighbouring buildings and NOCs from the Dubai Electricity and Water Authority (DEWA) and the telecom provider (checked December 2026)."
      },
      {
        "type": "p",
        "text": "In a master-planned community, ask the master developer or community manager whether it needs to approve the demolition and what it asks for before contractors can enter. For the method statement, see [demolition method statement in Dubai](/blog/demolition-method-statement-dubai)."
      },
      {
        "type": "h2",
        "text": "Step 4: isolate the utilities"
      },
      {
        "type": "p",
        "text": "Electricity, water, gas, telecom and any other services must be disconnected before the structure is touched. The DEWA NOC is part of the permit process for mechanical demolition. Agree in writing who arranges each disconnection and when, so nothing is still live when work starts: see [disconnecting utilities before demolition](/blog/disconnect-utilities-before-demolition-dubai)."
      },
      {
        "type": "h2",
        "text": "Step 5: fence the site and set it up"
      },
      {
        "type": "p",
        "text": "Dubai’s waste management law requires temporary fences around construction and demolition sites so that waste does not scatter beyond them ([Law No. (18) of 2024](https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html), Article 7). The permit application usually includes a fence or hoarding layout. Set-up also covers site access, where vehicles load, and where materials and waste are held."
      },
      {
        "type": "h2",
        "text": "Step 6: strip out the inside, then take down the structure"
      },
      {
        "type": "p",
        "text": "Fittings, finishes, doors, windows and other non-structural items normally come out first. This makes the structure easier to take down and lets materials be separated. The structure is then demolished in the sequence set in the method statement, with neighbouring property and the public protected throughout."
      },
      {
        "type": "p",
        "text": "Local Order No. 3 of 1999 deals with the safety of workers, passers-by and neighbouring property, and makes the contractor and the supervising engineer jointly liable (Articles 16 and 19). For roofs only, see [roof demolition](/services/roof-demolition) and [removing part of a roof for an extension](/blog/roof-removal-for-extension-dubai)."
      },
      {
        "type": "h2",
        "text": "Step 7: remove the waste and keep the receipts"
      },
      {
        "type": "p",
        "text": "Villa demolition produces a large amount of heavy waste. Dubai Municipality’s [guidelines for construction and demolition waste](https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf) require it to be carried in vehicles registered to the carrier and covered, and taken to facilities designated by Dubai Municipality. Each trip produces a weight receipt, and each transfer is recorded in a waste manifest. Dubai Municipality may also require waste to be sorted or recycled (Law No. 18 of 2024, Article 16)."
      },
      {
        "type": "p",
        "text": "See our [construction waste collection service](/services/construction-waste-collection-transportation-disposal) and [planning for construction waste](/blog/planning-for-construction-waste)."
      },
      {
        "type": "h2",
        "text": "Step 8: clear the plot and hand it over"
      },
      {
        "type": "p",
        "text": "When the works finish, the contractor must remove the debris and construction waste (Local Order No. 3 of 1999, Article 24). Agree in advance what “cleared” means for your plot: whether foundations and ground slabs are removed, what level the ground is left at, and whether the boundary walls and hoarding stay for the next contractor."
      },
      {
        "type": "h2",
        "text": "How long does villa demolition take?"
      },
      {
        "type": "p",
        "text": "It depends on the size and structure of the villa, access to the plot, the amount of waste and how long approvals take. DDA estimates 5 working days for its demolition permit (checked December 2026), but NOCs, community approvals and utility disconnections can take longer. Ask each contractor for a programme with the main steps and their expected duration as part of the quote, allowing for the [summer midday break](/blog/midday-break-demolition-planning-dubai) if work runs between June and September."
      },
      {
        "type": "h2",
        "text": "Villa demolition checklist"
      },
      {
        "type": "ol",
        "items": [
          "Confirm what comes down, what stays, and which authority regulates the plot.",
          "Survey the villa, including for hazardous materials.",
          "Get the demolition permit, the NOCs and any community approval.",
          "Isolate all utilities, and agree who arranges each disconnection.",
          "Fence the site and plan access and loading.",
          "Strip out the inside, then demolish in the order set in the method statement.",
          "Remove the waste to designated facilities and keep the receipts.",
          "Clear the plot to the agreed level and hand it over."
        ]
      },
      {
        "type": "p",
        "text": "Planning a villa demolition? Call or WhatsApp us with the community, the size of the villa and whether it is a full or partial demolition. Our guide to [what to include in a demolition enquiry](/blog/what-to-include-in-a-demolition-enquiry) lists what helps, and [how to choose a demolition contractor in Dubai](/blog/how-to-choose-a-demolition-contractor-dubai) lists what to ask."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3, 4, 16, 19 and 24 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Demolition Permit",
            "url": "https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (18) of 2024 Regulating Waste Management in Dubai, Articles 7 and 16 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "remove-tiles-or-tile-over",
    "title": "Remove old tiles or tile over them? How to decide",
    "category": "Removal",
    "excerpt": "When tiling over old tiles can work, when the old tiles should come out, what an extra layer changes, and how deep tile removal should go.",
    "answer": "Tiling over old tiles can work only when the existing tiles are firmly bonded, flat, undamaged and dry, and when the makers of the new tiles and adhesive say their products suit a tiled surface. Remove the old tiles if any are loose, hollow-sounding, cracked or uneven, if the area is wet or the waterproofing is in doubt, or if the extra height will cause problems at doors and thresholds. If they come out, decide how deep removal goes: tiles only, tiles and adhesive, or down to the screed.",
    "image": "/media/svc-granite.jpg",
    "imageAlt": "Dark polished stone floor tiles ending at an exposed strip of bare screed",
    "publishedAt": "2026-12-11",
    "relatedServices": [
      "floor-and-wall-tile-removal",
      "marble-and-granite-removal",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for homeowners and landlords planning a flooring or bathroom refit who are not sure whether the old tiles need to come out. It sets out the usual questions to ask. The final answer for your floor depends on the condition of the surface and on the instructions of the tile and adhesive makers, so have your installer check it."
      },
      {
        "type": "p",
        "text": "If the tiles are coming out, see our [floor and wall tile removal service](/services/floor-and-wall-tile-removal)."
      },
      {
        "type": "h2",
        "text": "When can tiling over old tiles work?"
      },
      {
        "type": "p",
        "text": "Only when the existing surface is a sound base for the new one. As a general rule, the old tiles should be:"
      },
      {
        "type": "ul",
        "items": [
          "Firmly bonded, with no loose or hollow-sounding tiles when tapped",
          "Flat and level enough for the new tiles",
          "Free of cracks or signs of movement",
          "Clean, and in a dry area or over waterproofing you know is sound"
        ]
      },
      {
        "type": "p",
        "text": "The new tile and adhesive must also be suitable for laying over an existing tiled surface. Check the makers’ instructions: they usually say what preparation a glazed surface needs, and some products are not meant for it at all."
      },
      {
        "type": "h2",
        "text": "When is removing the old tiles the better choice?"
      },
      {
        "type": "p",
        "text": "When the base is not sound, or when an extra layer would cause more problems than it solves. Removal is usually the safer choice if:"
      },
      {
        "type": "ul",
        "items": [
          "Some tiles are loose, hollow-sounding, cracked or broken",
          "The floor is uneven or out of level",
          "The area is a shower, bathroom or other wet area with leaks, damp or waterproofing of unknown age",
          "You want to see and repair what is underneath, such as the screed or pipes",
          "The extra height would cause problems at doors, thresholds or fitted units"
        ]
      },
      {
        "type": "p",
        "text": "Tiling over a failing surface hides the problem rather than fixing it, and the new tiles can fail with the old ones. If some tiles already sound hollow or have lifted, see [hollow or loose floor tiles](/blog/hollow-loose-floor-tiles-removal) for how to judge how far the problem goes."
      },
      {
        "type": "h2",
        "text": "What does an extra layer change?"
      },
      {
        "type": "p",
        "text": "Height. A new layer of adhesive and tiles raises the floor, which affects everything that meets it:"
      },
      {
        "type": "ul",
        "items": [
          "Doors may need trimming to open over the new floor",
          "Thresholds and the joins with neighbouring floors may become steps",
          "Skirting may need to be removed and refitted: see [removing skirting and thresholds](/blog/skirting-and-threshold-removal)",
          "Kitchen units, appliances and worktops may no longer line up",
          "In bathrooms, the falls to drains and shower trays may need adjusting"
        ]
      },
      {
        "type": "p",
        "text": "Measure these points before deciding. On walls, an extra layer also brings tiles further forward around sockets, switches, windows and fixtures."
      },
      {
        "type": "h2",
        "text": "If the tiles come out, how deep should removal go?"
      },
      {
        "type": "p",
        "text": "Decide this before work starts, because it changes the time, the noise, the waste and the surface you are left with."
      },
      {
        "type": "h3",
        "text": "Tiles only"
      },
      {
        "type": "p",
        "text": "The tiles are lifted and most of the old adhesive stays on the surface. This is the lightest option, but the surface may need grinding or levelling before new tiles go down."
      },
      {
        "type": "h3",
        "text": "Tiles and adhesive"
      },
      {
        "type": "p",
        "text": "The tiles and the adhesive bed are removed, leaving the screed or wall surface underneath. This usually gives the new floor a sound, flat base when the screed itself is in good condition."
      },
      {
        "type": "h3",
        "text": "Down to the screed or slab"
      },
      {
        "type": "p",
        "text": "The screed is broken out as well, back to the structural slab. This is needed when the screed is cracked, hollow or at the wrong level, or when pipes beneath it need work. It is the noisiest option and produces the most waste."
      },
      {
        "type": "p",
        "text": "In an apartment building, building management may restrict breaking-out work and its hours, and the structural slab is not yours to cut into. See [renovating an apartment in Dubai: the approvals you need](/blog/apartment-renovation-approval-dubai)."
      },
      {
        "type": "h2",
        "text": "What about bathrooms and waterproofing?"
      },
      {
        "type": "p",
        "text": "In wet areas, the waterproofing under the tiles matters more than the tiles themselves. Tiling over leaves the old waterproofing in place and hides it. If there are signs of leaks, or you do not know how old the waterproofing is, removing the tiles lets the new waterproofing be done properly. For small tiles, see [removing mosaic tiles](/blog/mosaic-tile-removal)."
      },
      {
        "type": "p",
        "text": "Tell building management about bathroom work in an apartment, because a leak can affect the unit below. The same applies to [balconies and terraces](/blog/balcony-terrace-tile-removal). For the full order of work, see [bathroom strip-out before renovation](/blog/bathroom-strip-out-before-renovation)."
      },
      {
        "type": "h2",
        "text": "Quick guide: remove or tile over?"
      },
      {
        "type": "ul",
        "items": [
          "Tiles sound, flat, dry and the height works: tiling over may be possible, if the new products allow it (harder with [large-format tiles](/blog/large-format-porcelain-tile-removal)).",
          "Any loose, hollow or cracked tiles: remove them.",
          "Wet area with leaks or unknown waterproofing: remove the tiles.",
          "Height problems at doors, thresholds or units: remove the tiles.",
          "Screed cracked, hollow or at the wrong level: remove down to the screed or slab."
        ]
      },
      {
        "type": "h2",
        "text": "Marble and natural stone"
      },
      {
        "type": "p",
        "text": "Marble and granite raise their own questions, such as whether to restore the stone instead of replacing it. See [before marble and granite come up](/blog/before-marble-and-granite-come-up), [marble on stairs and walls](/blog/marble-stair-and-wall-cladding-removal) and our [marble and granite removal service](/services/marble-and-granite-removal)."
      },
      {
        "type": "h2",
        "text": "Planning tile removal?"
      },
      {
        "type": "p",
        "text": "Call or WhatsApp us with the location, which rooms and surfaces are involved, the approximate area, how deep removal should go, and photos. Old tiles become construction waste, so say whether you need [waste collection](/services/construction-waste-collection-transportation-disposal) as well. Our guide to [what to include in a demolition enquiry](/blog/what-to-include-in-a-demolition-enquiry) covers the rest."
      },
      {
        "type": "p",
        "text": "This guide is general guidance. The tile and adhesive makers’ instructions, and your installer’s check of the surface, should decide what is right for your floor."
      }
    ]
  },
  {
    "slug": "demolition-method-statement-dubai",
    "title": "Demolition method statement in Dubai: what it covers",
    "category": "Demolition",
    "excerpt": "What a demolition method statement in Dubai covers, when an authority asks for one, who prepares it, and what an owner should check before work starts.",
    "answer": "A demolition method statement explains how a demolition will be carried out safely: the order of work, the health, safety and environment (HSE) plan, the emergency plan, the risk assessments and how neighbouring buildings will be protected. In Dubai Development Authority (DDA) areas, it is one of the documents the contractor submits with the demolition permit application. Other authorities set their own document lists, so check the one for your plot.",
    "image": "/media/home-waste.jpg",
    "imageAlt": "Cleared, level site enclosed by temporary hoarding, with the Dubai skyline in haze behind",
    "publishedAt": "2026-12-09",
    "relatedServices": [
      "partial-and-complete-building-demolition",
      "interior-demolition-and-strip-out",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for owners, consultants, project managers and facility managers who are asked to review a contractor’s submission for a demolition in Dubai. It explains what a method statement covers, when one is requested, who prepares it and what to check. It does not reproduce a template: each statement should be written for the building in question."
      },
      {
        "type": "p",
        "text": "For the work itself, see our [partial and complete building demolition service](/services/partial-and-complete-building-demolition)."
      },
      {
        "type": "h2",
        "text": "When is a demolition method statement requested?"
      },
      {
        "type": "p",
        "text": "Most often, as part of a demolition permit application. On the Dubai Development Authority’s [demolition permit page](https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit), the documents listed include a method statement with an HSE plan, an emergency plan and risk assessments. The same list asks for a site setting-out plan, a fence or hoarding layout, a study of the impact on neighbouring buildings, site photographs and utility no-objection certificates (NOCs) (checked December 2026)."
      },
      {
        "type": "p",
        "text": "Other authorities, including Dubai Municipality, publish their own requirements, and the list can differ. Check the current list for the authority that regulates your plot rather than assuming another authority’s list applies. Our guide to the [demolition permit in Dubai](/blog/demolition-permit-dubai) covers the whole application."
      },
      {
        "type": "h2",
        "text": "What goes into a demolition method statement?"
      },
      {
        "type": "p",
        "text": "The detail depends on the building and the authority. Based on what DDA asks for and the duties set by Dubai law, expect the following parts."
      },
      {
        "type": "h3",
        "text": "The sequence of work"
      },
      {
        "type": "p",
        "text": "This is the core of the statement: the order in which the building comes down. It should say what is stripped out first, which parts are removed next, how the structure is taken down, and what equipment and access will be used. For a partial demolition, it should also show where the cut line is and how the part that stays will be supported. For where it fits in a whole job, see [how villa demolition works, step by step](/blog/villa-demolition-process-dubai) or, for warehouses, [industrial building demolition](/blog/industrial-building-demolition-planning-dubai)."
      },
      {
        "type": "h3",
        "text": "HSE plan, emergency plan and risk assessments"
      },
      {
        "type": "p",
        "text": "DDA asks for these as part of the method statement. The risk assessments identify the hazards of each activity and how they will be controlled. The emergency plan sets out what happens if something goes wrong, and who is responsible on site."
      },
      {
        "type": "h3",
        "text": "Protecting neighbours and the public"
      },
      {
        "type": "p",
        "text": "[Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html), which regulates construction works in Dubai, deals with the safety of workers, passers-by and neighbouring property, and makes the contractor and the supervising engineer jointly liable (Articles 16 and 19). DDA asks for a study of the impact on neighbouring buildings, which matters even more for a [building with a basement](/blog/demolishing-building-with-basement-dubai). The method statement should explain how adjoining buildings, boundary walls, roads and footpaths will be protected while the work is under way."
      },
      {
        "type": "h3",
        "text": "Hoarding and site set-up"
      },
      {
        "type": "p",
        "text": "DDA asks for a fence or hoarding layout. Separately, Dubai’s waste management law requires temporary fences around construction and demolition sites so that waste does not scatter beyond them ([Law No. (18) of 2024](https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html), Article 7). The set-up section usually also covers site access, vehicle movements and where materials and waste are held."
      },
      {
        "type": "h3",
        "text": "Isolating utilities"
      },
      {
        "type": "p",
        "text": "Services must be disconnected before the structure is touched. For mechanical demolition, DDA lists NOCs from the Dubai Electricity and Water Authority (DEWA) and the telecom provider. The method statement should confirm that services will be isolated, and by whom, before demolition starts. See [disconnecting utilities before demolition](/blog/disconnect-utilities-before-demolition-dubai)."
      },
      {
        "type": "h3",
        "text": "Waste handling"
      },
      {
        "type": "p",
        "text": "When the works finish, the contractor must remove the debris and construction waste (Local Order No. 3 of 1999, Article 24). Dubai Municipality’s [guidelines for construction and demolition waste](https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf) require it to be carried in registered, covered vehicles to facilities designated by Dubai Municipality. The statement should say how waste leaves the site and who carries it. See our [construction waste collection service](/services/construction-waste-collection-transportation-disposal) and [planning for construction waste](/blog/planning-for-construction-waste)."
      },
      {
        "type": "h3",
        "text": "Hazardous materials"
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it. The method statement should say what happens if suspect material is found."
      },
      {
        "type": "h2",
        "text": "Who prepares the method statement?"
      },
      {
        "type": "p",
        "text": "Usually the demolition contractor, sometimes with input from the consultant or supervising engineer. In DDA areas the contractor is the requester for the demolition permit, so the contractor submits the documents. Practice varies between authorities and contracts, so do not assume."
      },
      {
        "type": "p",
        "text": "Agree in writing who prepares the statement, who reviews it on the owner’s side, and who signs it off before it is submitted."
      },
      {
        "type": "h2",
        "text": "What should an owner check in a method statement?"
      },
      {
        "type": "ul",
        "items": [
          "It is written for your building, not copied from another job.",
          "The sequence matches the agreed scope, including exactly what stays.",
          "It names who is responsible on site and gives emergency contacts.",
          "It explains how neighbouring buildings, roads and the public are protected.",
          "The hoarding layout matches the real site and its access.",
          "It confirms utilities will be isolated, and by whom, before demolition.",
          "It says who carries the waste and where it goes.",
          "It sets out what happens if asbestos or another hazardous material is found.",
          "It matches the quote: no work in the statement that the price leaves out."
        ]
      },
      {
        "type": "p",
        "text": "A contractor who can explain its method statement clearly is easier to work with. Our checklist for [choosing a demolition contractor in Dubai](/blog/how-to-choose-a-demolition-contractor-dubai) lists other questions to ask."
      },
      {
        "type": "h2",
        "text": "Do interior strip-outs need a method statement?"
      },
      {
        "type": "p",
        "text": "Not usually as part of a demolition permit, because a [strip-out leaves the structure in place](/blog/strip-out-or-demolition). But building management may ask the contractor for a method statement or risk assessment before interior works start, and the rules vary from building to building. Ask what it needs before you book the work."
      },
      {
        "type": "p",
        "text": "Offices and shops may also need a permit for interior works: see our guide to the [decoration works permit](/blog/decoration-works-permit-dubai). For the work itself, see [interior demolition and strip-out](/services/interior-demolition-and-strip-out)."
      },
      {
        "type": "h2",
        "text": "Planning a demolition?"
      },
      {
        "type": "p",
        "text": "Call or WhatsApp us with the location, the type of building and whether it is a full or partial demolition. Our guide to [what to include in a demolition enquiry](/blog/what-to-include-in-a-demolition-enquiry) lists what helps. For part of a building, see [partial demolition: when part of a building stays](/blog/partial-demolition)."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Dubai Development Authority, Demolition Permit",
            "url": "https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit",
            "checked": "December 2026"
          },
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 16, 19 and 24 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (18) of 2024 Regulating Waste Management in Dubai, Article 7 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "restore-rented-apartment-original-condition-dubai",
    "title": "Moving out of a rental in Dubai: undoing your changes",
    "category": "Planning",
    "excerpt": "Do you have to restore a rented apartment in Dubai to its original condition before moving out? What the tenancy law says about changes and the deposit.",
    "answer": "When you move out of a rented apartment in Dubai, the law expects you to return it in the condition you received it, apart from ordinary wear and tear (Law No. 26 of 2007, Article 21). But you may not remove improvements you made unless this is agreed with the landlord (Article 23). So whether your changes stay or go is a question to settle with the landlord in writing, before any removal starts.",
    "image": "/media/home-removal.jpg",
    "imageAlt": "Polished white marble floor tiles ending at a strip of bare, scored screed",
    "publishedAt": "2026-12-08",
    "relatedServices": [
      "wall-and-partition-demolition",
      "interior-demolition-and-strip-out",
      "floor-and-wall-tile-removal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for residential tenants in Dubai who are about to move out and made changes to their apartment or villa, and for landlords checking a property that has been handed back. For offices, see the [office strip-out handback guide](/blog/office-strip-out-lease-end-dubai). It explains what the tenancy law says about the condition of the property, removing what you added, and the security deposit."
      },
      {
        "type": "p",
        "text": "If you agree that partitions or other additions should come out, see our [wall and partition demolition service](/services/wall-and-partition-demolition)."
      },
      {
        "type": "h2",
        "text": "What condition must the property be returned in?"
      },
      {
        "type": "p",
        "text": "[Law No. (26) of 2007](https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html), which governs rental relationships in Dubai, says the tenant must hand the property back to the landlord in the condition in which it was received, except for ordinary wear and tear (Article 21)."
      },
      {
        "type": "p",
        "text": "That is why the condition at the start of the lease matters. If you have move-in photos, a condition report or the original floor plan, find them now. They are the clearest evidence of what “original condition” means for your property."
      },
      {
        "type": "h2",
        "text": "Can you take out what you added?"
      },
      {
        "type": "p",
        "text": "Not automatically. Under Article 23, a tenant may not remove leasehold improvements they have made unless this has been agreed with the landlord. The law’s starting point is that an improvement, such as a fitted wardrobe or a new floor, stays."
      },
      {
        "type": "p",
        "text": "In practice, landlords often want some changes kept and others removed. Agree in writing, item by item, what stays, what comes out, and what the finished surfaces should look like. Check the tenancy contract first: it may already say what happens to alterations at the end of the lease."
      },
      {
        "type": "h3",
        "text": "Removal is still building work"
      },
      {
        "type": "p",
        "text": "Taking things out brings noise, dust, contractors and debris into the building. In a jointly owned building, occupiers must follow the building’s rules ([Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), Article 6), so ask building management about working hours, access and how debris can leave the building before you book anyone."
      },
      {
        "type": "h2",
        "text": "What if changes were made without approval?"
      },
      {
        "type": "p",
        "text": "A tenant may not make changes or carry out restoration works in the property without the landlord’s permission and the licences required by the competent authorities (Article 19). If you made changes without permission, raise them with the landlord before you move out rather than leaving them to be found at inspection."
      },
      {
        "type": "p",
        "text": "Changes that put the property’s safety at risk are treated seriously: the law allows a landlord to seek eviction before the lease ends if the tenant makes changes that make the property unsafe in a way that means it cannot be restored to its original state (Article 25). Our guide to [partition wall removal permission](/blog/partition-wall-removal-permission-dubai) explains who has to agree before one comes out."
      },
      {
        "type": "h2",
        "text": "How does this affect the security deposit?"
      },
      {
        "type": "p",
        "text": "Article 20 allows a landlord to take a security deposit to guarantee the maintenance of the property, and to refund it, or what is left of it, when the lease ends. If the property is not returned in the agreed condition, the cost of putting it right may be taken from the deposit."
      },
      {
        "type": "p",
        "text": "To avoid a dispute, agree the reinstatement scope with the landlord, keep it in writing, and take photos when the work is finished and when you hand over the keys."
      },
      {
        "type": "h2",
        "text": "What does reinstatement usually involve?"
      },
      {
        "type": "p",
        "text": "It depends on what was changed. Common items in apartments and villas include:"
      },
      {
        "type": "ul",
        "items": [
          "Partitions added to create an extra room or divide a space",
          "Built-in shelving, wardrobes or joinery fixed to walls (see [removing built-in joinery](/blog/kitchen-and-joinery-removal-before-refit))",
          "Flooring laid over or in place of the original tiles (see [remove old tiles or tile over them?](/blog/remove-tiles-or-tile-over))",
          "False ceiling features, [wall cladding](/blog/marble-stair-and-wall-cladding-removal) or [feature walls](/blog/wall-panelling-feature-wall-removal)",
          "Fixings, brackets and holes left behind by wall-mounted items"
        ]
      },
      {
        "type": "p",
        "text": "Removal is only half the job. The surfaces behind usually need making good, such as filling, plastering or repainting walls, or repairing the floor where a partition stood. Agree who does this, and to what standard, before work starts. See [what a removed partition leaves behind](/blog/making-good-after-partition-removal)."
      },
      {
        "type": "p",
        "text": "For the removal itself, see [interior demolition and strip-out](/services/interior-demolition-and-strip-out) and [floor and wall tile removal](/services/floor-and-wall-tile-removal). If the debris needs to go, we can arrange [construction waste collection](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "h2",
        "text": "If you and the landlord disagree"
      },
      {
        "type": "p",
        "text": "Go back to the documents: the tenancy contract, any written permission you were given, and your move-in records. If you still cannot agree, take advice on Dubai’s rental dispute process before the deposit is settled or the keys are handed over."
      },
      {
        "type": "h2",
        "text": "Move-out checklist"
      },
      {
        "type": "ol",
        "items": [
          "Find your tenancy contract, move-in photos and any written permissions.",
          "List every change you made to the property.",
          "Agree with the landlord, in writing, which changes stay and which come out.",
          "Ask building management about working hours, access and debris removal.",
          "Book the removal and making-good work early enough to finish before handover.",
          "Photograph the finished property at handover."
        ]
      },
      {
        "type": "p",
        "text": "To ask us about removal work, call or WhatsApp with the location, a list of what needs to come out and photos. Our guide to [what to include in a demolition enquiry](/blog/what-to-include-in-a-demolition-enquiry) shows what helps."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (26) of 2007 Regulating the Relationship between Landlords and Tenants in Dubai, Articles 19, 20, 21, 23 and 25 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Article 6 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "load-bearing-wall-dubai",
    "title": "Is that wall load-bearing? What Dubai owners should know",
    "category": "Planning",
    "excerpt": "How to find out whether a wall is load-bearing before removal work in Dubai, who can confirm it, and who owns structural walls in a shared building.",
    "answer": "You cannot reliably tell whether a wall is load-bearing by looking at it or knocking on it. Clues such as thickness, position and material are only hints. In Dubai, a structural engineer confirms it from the building’s drawings and a site check. In an apartment building, structural walls are common parts of the building under Law No. 6 of 2019, so a single owner or tenant cannot decide to remove one.",
    "image": "/media/svc-stripout.jpg",
    "imageAlt": "Empty concrete floor with columns and beams carrying the slab above, and a large window at the far end",
    "publishedAt": "2026-12-08",
    "relatedServices": [
      "wall-and-partition-demolition",
      "partial-and-complete-building-demolition",
      "interior-demolition-and-strip-out"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for apartment and villa owners in Dubai planning a layout change. It explains what a load-bearing wall does, why the usual clues are not enough, who can confirm whether a wall is structural, and what that means for your plans."
      },
      {
        "type": "p",
        "text": "Once a wall has been confirmed as a partition, see our [wall and partition demolition service](/services/wall-and-partition-demolition)."
      },
      {
        "type": "h2",
        "text": "What does a load-bearing wall do?"
      },
      {
        "type": "p",
        "text": "A load-bearing wall carries weight from above, such as a floor slab, a roof or the walls on the floors above, and passes it down to the foundations. Some walls also keep the building stable against sideways forces. Removing or cutting into one without a replacement support can cause cracking, sagging or worse."
      },
      {
        "type": "p",
        "text": "A partition, by contrast, only divides space. It carries its own weight and little else, which is why partitions can usually be taken out once the right approvals are in place."
      },
      {
        "type": "h2",
        "text": "Which clues suggest a wall may be structural?"
      },
      {
        "type": "p",
        "text": "Some features make it more likely that a wall carries load. Use them to decide which walls to ask an engineer about, not to decide which walls can come out."
      },
      {
        "type": "ul",
        "items": [
          "It is an external wall, or it sits directly above or below a wall on the next floor.",
          "It is noticeably thicker than the other internal walls.",
          "It is made of solid concrete or blockwork rather than gypsum board on a frame.",
          "Beams, slabs or roof members rest on it or end at it.",
          "It surrounds a lift, a stair or a shaft for services."
        ]
      },
      {
        "type": "h3",
        "text": "Clues are hints, never a decision"
      },
      {
        "type": "p",
        "text": "None of these clues is proof. A thin wall can carry load, and a thick one may not. A wall that sounds hollow may still contain structure, pipes, cables or ducts. Knocking on a wall, or a contractor’s opinion on quote day, is not a structural assessment."
      },
      {
        "type": "h2",
        "text": "Who can confirm whether a wall is load-bearing in Dubai?"
      },
      {
        "type": "p",
        "text": "A qualified structural engineer, usually working for a licensed engineering consultant. The engineer checks the building’s structural or as-built drawings and the wall itself, and confirms in writing whether it carries load."
      },
      {
        "type": "p",
        "text": "[Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) treats modifications and demolition as construction works that need a permit, requires the contractors who carry them out to be licensed (Articles 3 and 4), and makes the contractor and the supervising engineer jointly liable for the work (Article 19). Structural changes are therefore a job for licensed professionals, not a decision for the owner or the person doing the removal."
      },
      {
        "type": "h3",
        "text": "Where to find the drawings"
      },
      {
        "type": "p",
        "text": "Ask the building management, the developer or, if you rent, your landlord for the approved drawings of the unit. For a villa, the original consultant or the master developer may have them. Without drawings, the engineer may need to open up part of the wall to check."
      },
      {
        "type": "h2",
        "text": "Who owns the structural walls in an apartment building?"
      },
      {
        "type": "p",
        "text": "Not the individual owner. Under [Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), which governs jointly owned property in Dubai, the structural components of a building, including main supports, columns and structural walls, are common parts (Article 7), which matters most when [combining two apartments](/blog/combining-two-apartments-dubai). Your unit includes its non-load-bearing internal walls, but not the structure (Article 9)."
      },
      {
        "type": "p",
        "text": "Substantial alterations to the structure need approval from the Master Developer, the Dubai Land Department and the competent authority (Article 39). Our guide to [renovating an apartment in Dubai](/blog/apartment-renovation-approval-dubai) explains who approves what."
      },
      {
        "type": "p",
        "text": "If you rent, the landlord’s permission and any licences the authorities require come first ([Law No. (26) of 2007](https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html), Article 19), whether the wall is structural or not. If you are moving out, see [undoing your changes when you leave a rental](/blog/restore-rented-apartment-original-condition-dubai)."
      },
      {
        "type": "h2",
        "text": "Can a load-bearing wall ever be removed?"
      },
      {
        "type": "p",
        "text": "Sometimes, but only as an engineered change. An engineer designs a replacement support, such as a beam with columns or posts, and the change goes through the permit and approval process before anyone touches the wall. In a shared building, the approvals in Law No. 6 of 2019 apply as well, and the same is true of [making an opening in a structural wall](/blog/make-opening-in-wall-dubai)."
      },
      {
        "type": "p",
        "text": "It is never a do-it-yourself job, and it should not be priced or started on the strength of a site visit alone. For villas, our guide to the [villa modification permit in Dubai](/blog/villa-modification-permit-dubai) covers the permit route. Where larger parts of a structure are coming down, see [partial demolition: when part of a building stays](/blog/partial-demolition) and our [partial and complete building demolition](/services/partial-and-complete-building-demolition) service."
      },
      {
        "type": "h2",
        "text": "What about partitions?"
      },
      {
        "type": "p",
        "text": "Once an engineer has confirmed that a wall is a partition, removing it, for example to [open up a kitchen](/blog/open-plan-kitchen-wall-removal-dubai), is usually simpler, but it still needs the right permissions: from the landlord if you rent, from the building management in a shared building, and sometimes a permit. Our guide to [partition wall removal permission](/blog/partition-wall-removal-permission-dubai) sets these out, and [removing a non-structural block wall](/blog/non-structural-block-wall-removal) covers the work itself. For the repairs afterwards, see [making good after a partition is removed](/blog/making-good-after-partition-removal)."
      },
      {
        "type": "h2",
        "text": "Before you plan to remove a wall"
      },
      {
        "type": "ol",
        "items": [
          "Mark every wall you want to remove or open up on a plan or photo.",
          "Get the approved drawings for the unit or villa.",
          "Have a structural engineer confirm, in writing, which walls are structural.",
          "Get the approvals that apply: landlord, building management, master developer, authority.",
          "Only then ask for removal quotes, and share the engineer’s findings."
        ]
      },
      {
        "type": "p",
        "text": "When you contact us about removing a wall, tell us whether it has been checked by an engineer and send the drawings or photos you have. Our guide to [what to include in a demolition enquiry](/blog/what-to-include-in-a-demolition-enquiry) covers the rest."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Articles 7, 9 and 39 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3, 4 and 19 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (26) of 2007 Regulating the Relationship between Landlords and Tenants in Dubai, Article 19 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "villa-modification-permit-dubai",
    "title": "Villa modification permit in Dubai: removing walls and more",
    "category": "Planning",
    "excerpt": "When changes to a villa in Dubai need a permit, who applies, when the master developer must agree, and what to check before a wall comes out.",
    "answer": "Usually, yes: under Local Order No. 3 of 1999, additions and modifications to an existing building are construction works, and construction works need a permit (Articles 3 and 4). The permit comes from the authority that regulates your plot. In Dubai Development Authority (DDA) areas, the contractor requests a building modification permit once the building has its completion certificate. Your master developer or community may need to approve the change too.",
    "image": "/media/svc-roof.jpg",
    "imageAlt": "Concrete roof slab with a section cut away to expose the reinforcement, with the Dubai skyline in the distance",
    "publishedAt": "2026-12-08",
    "relatedServices": [
      "wall-and-partition-demolition",
      "partial-and-complete-building-demolition",
      "roof-demolition"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for villa owners in Dubai planning to change a layout, open up rooms, remove part of a structure or add to the building. It explains when a permit is needed, who applies, and who else may have to agree, based on the official sources listed at the end."
      },
      {
        "type": "p",
        "text": "If the approvals are already in place and you need walls taken out, see our [wall and partition demolition service](/services/wall-and-partition-demolition)."
      },
      {
        "type": "h2",
        "text": "Do villa modifications count as construction works?"
      },
      {
        "type": "p",
        "text": "Yes. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html), which regulates construction works in Dubai, defines construction works to include building, demolition, maintenance, additions and modifications (Article 3). It says no construction works may be carried out without a permit (Article 4). Owning the villa outright does not change this: the order applies to the work, not to who owns the property."
      },
      {
        "type": "p",
        "text": "In practice, this covers changes such as removing or moving internal walls, [enlarging openings](/blog/make-opening-in-wall-dubai), taking down part of a structure, or building an extension. Whether a small job needs a full permit depends on the authority, so ask before work starts rather than after."
      },
      {
        "type": "h2",
        "text": "Who applies for a villa modification permit?"
      },
      {
        "type": "p",
        "text": "It depends on the authority that regulates your plot. Dubai has more than one planning and building authority, and your consultant or master developer can confirm which applies."
      },
      {
        "type": "h3",
        "text": "The owner, through licensed professionals"
      },
      {
        "type": "p",
        "text": "Local Order No. 3 of 1999 describes the applicant for a permit as the owner or the owner’s legal representative, and requires the contractors who carry out construction works to be licensed (Article 3). In practice, an engineering consultant usually prepares the drawings and a licensed contractor carries out the work."
      },
      {
        "type": "h3",
        "text": "DDA areas: the building modification permit"
      },
      {
        "type": "p",
        "text": "For plots it regulates, the Dubai Development Authority lists a Building Modification Permit among its [construction permits and NOCs](https://dda.gov.ae/en/planning-development/construction/permits-nocs). The contractor requests it online, and it applies to buildings that already have a building completion certificate (checked December 2026). DDA’s fit-out permit is a separate service, and structural additions need a building modification request rather than a fit-out permit."
      },
      {
        "type": "h3",
        "text": "Dubai Municipality areas"
      },
      {
        "type": "p",
        "text": "If Dubai Municipality (DM) regulates your plot, check the current permit service and document list in [DM’s services](https://www.dm.gov.ae/dubai-municipality-services/), or ask your consultant, before you apply. We have not summarised DM’s villa procedure here, because it should be read from DM’s own current page."
      },
      {
        "type": "h2",
        "text": "Does your community need to approve it too?"
      },
      {
        "type": "p",
        "text": "Often, yes. Many villa communities are part of a master-planned development with its own rules on what owners can change, especially anything visible from outside."
      },
      {
        "type": "p",
        "text": "Where a villa is part of a jointly owned property or master community governed by [Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), owners and occupiers must comply with the Master Community Declaration and the community’s management rules (Article 6). Substantial alterations to the structure or the external appearance need approval from the Master Developer, the Dubai Land Department and the competent authority (Article 39)."
      },
      {
        "type": "p",
        "text": "Many master developers and community managers run their own approval process for home modifications, usually ending in a no-objection certificate (NOC). Ask yours what it needs, who may apply, and whether contractor access depends on the NOC. Get the NOC before you apply to the authority if the authority asks for it."
      },
      {
        "type": "h2",
        "text": "What if the wall is load-bearing?"
      },
      {
        "type": "p",
        "text": "Then it is a structural change, and it needs an engineer’s design before anything else. In a villa, the owner usually controls the whole structure, so there may be no co-owners to ask, but the structural question is the same as in an apartment: you cannot tell by looking whether a wall carries the floor or roof above."
      },
      {
        "type": "p",
        "text": "Have a structural engineer check the wall against the villa’s drawings before it is included in any permit application or quote. Our guide [is that wall load-bearing?](/blog/load-bearing-wall-dubai) explains what an engineer looks at and why clues alone are not enough."
      },
      {
        "type": "h2",
        "text": "Is it a modification or a demolition?"
      },
      {
        "type": "p",
        "text": "The line matters because the permit route can differ, and it is worth [weighing renovation against rebuilding](/blog/demolish-or-renovate-villa-dubai) before you choose. Opening up a few rooms is a modification. Taking down a whole wing, a roof or the [entire villa](/blog/villa-demolition-process-dubai) is demolition, and demolition has its own permit, [method statement](/blog/demolition-method-statement-dubai) and utility NOCs."
      },
      {
        "type": "p",
        "text": "If part of the villa is coming down, read our guide to the [demolition permit in Dubai](/blog/demolition-permit-dubai) and [partial demolition: when part of a building stays](/blog/partial-demolition). For roofs, see [roof demolition](/services/roof-demolition) and [removing part of a roof for an extension](/blog/roof-removal-for-extension-dubai), and for larger works, [partial and complete building demolition](/services/partial-and-complete-building-demolition)."
      },
      {
        "type": "h2",
        "text": "What happens if you modify a villa without a permit?"
      },
      {
        "type": "p",
        "text": "Local Order No. 3 of 1999 sets fines for construction works carried out in breach of its rules, doubled for a repeat breach, and allows utility services to be disconnected (Article 28). Where Law No. 6 of 2019 applies, an owner who makes substantial alterations without approval can be required to put things right at their own expense (Article 39)."
      },
      {
        "type": "p",
        "text": "It is simpler, and cheaper, to get the approvals before work starts than to put things right afterwards. If an extension was built without approval and now has to come down, see [removing an unauthorised extension](/blog/remove-unauthorised-extension-dubai)."
      },
      {
        "type": "h2",
        "text": "Villa modification checklist"
      },
      {
        "type": "ol",
        "items": [
          "Describe the change: which walls, openings or parts of the structure are affected.",
          "Have a structural engineer check any wall or element that might carry load.",
          "Confirm which authority regulates your plot.",
          "Ask your master developer or community manager whether an NOC is needed, and get it.",
          "Appoint a licensed contractor, and confirm who applies for the permit.",
          "Keep the permit and approvals on site, and agree how the debris will be removed."
        ]
      },
      {
        "type": "p",
        "text": "When the approvals are in place, call or WhatsApp us with the community, what needs to come out and photos of the area. Our guide to [what to include in a demolition enquiry](/blog/what-to-include-in-a-demolition-enquiry) shows what helps."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3, 4 and 28 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Construction permits and NOCs (Building Modification Permit, Fit-Out Permit)",
            "url": "https://dda.gov.ae/en/planning-development/construction/permits-nocs",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Articles 6 and 39 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, services list",
            "url": "https://www.dm.gov.ae/dubai-municipality-services/",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "how-to-choose-a-demolition-contractor-dubai",
    "title": "How to choose a demolition contractor in Dubai: a checklist",
    "category": "Planning",
    "excerpt": "What to check before you hire a demolition contractor in Dubai: licences, permits, waste handling, the contract, safety and hazardous materials.",
    "answer": "To choose a demolition contractor in Dubai, check five things: that the company is licensed for the work, that it can apply for or support the permit, how its waste will be carried and where it goes, what the written quote and contract include, and how it will protect the building and neighbours. Dubai law requires contractors to be licensed (Local Order No. 3 of 1999), and construction waste must travel in registered, covered vehicles to facilities designated by Dubai Municipality.",
    "image": "/media/home-demolition.jpg",
    "imageAlt": "Open interior after a partition wall has been removed",
    "publishedAt": "2026-12-07",
    "relatedServices": [
      "partial-and-complete-building-demolition",
      "interior-demolition-and-strip-out",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This checklist is for owners, landlords, facility managers and project managers comparing quotes for demolition, strip-out or removal work in Dubai. It sets out what to ask each contractor and why, based on the official sources listed at the end. It applies whoever you hire, us included."
      },
      {
        "type": "p",
        "text": "For an overview of the work we do, see our [demolition and removal services](/services)."
      },
      {
        "type": "h2",
        "text": "Is the company licensed for the work?"
      },
      {
        "type": "p",
        "text": "Start here, because everything else depends on it. Ask for a copy of the trade licence and check that its listed activities cover the work you need."
      },
      {
        "type": "h3",
        "text": "Contractors must be licensed"
      },
      {
        "type": "p",
        "text": "[Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) treats demolition, modifications and maintenance as construction works and requires the contractors who carry them out to be licensed (Article 3). No construction works may start without a permit (Article 4)."
      },
      {
        "type": "h3",
        "text": "Can they apply for the permit?"
      },
      {
        "type": "p",
        "text": "For demolition, the contractor may be the one who applies. On the Dubai Development Authority’s [demolition permit page](https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit), the requester is the contractor (checked December 2026). Ask each company which authority regulates your plot and whether it is registered to apply there. Our guide to the [demolition permit in Dubai](/blog/demolition-permit-dubai) explains the process."
      },
      {
        "type": "h3",
        "text": "Is the waste transport licensed?"
      },
      {
        "type": "p",
        "text": "Collecting and transporting construction and demolition waste is its own licensed activity. Dubai Municipality’s [technical guidelines](https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf) apply to companies licensed for activity 3811004, Construction and Demolition Waste Collection and Transportation Services. If the contractor does not hold it, ask who will carry the waste and check that company instead."
      },
      {
        "type": "h2",
        "text": "How will the waste be carried and disposed of?"
      },
      {
        "type": "p",
        "text": "Ask for a clear answer before you sign. Under Dubai Municipality’s guidelines, vehicles carrying construction and demolition waste must be registered in the company’s name, and unregistered open trucks and pick-ups are not allowed. Open loads must be covered."
      },
      {
        "type": "p",
        "text": "[Law No. (18) of 2024](https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html), Dubai’s waste management law, also requires waste to be taken to disposal sites in authorised vehicles (Article 8) and carriers to cover containers and open vehicles (Article 13). Waste goes to facilities designated by Dubai Municipality, and each trip produces a weight receipt and a waste manifest. Ask to see them. More detail is on our [construction waste collection service](/services/construction-waste-collection-transportation-disposal) page."
      },
      {
        "type": "h2",
        "text": "What should the quote and contract include?"
      },
      {
        "type": "p",
        "text": "A good quote describes the job well enough that two contractors could price the same thing. Compare quotes line by line, not just on the total: our guide to [demolition cost factors](/blog/demolition-cost-factors-dubai) explains why they differ."
      },
      {
        "type": "ul",
        "items": [
          "The scope: exactly what comes out, and what stays and must be protected",
          "Exclusions: anything not included, such as making good, hazardous materials or permit fees",
          "Access and working hours, especially in occupied buildings",
          "The programme: start date and expected duration",
          "Who applies for which permits and NOCs, and who pays the fees",
          "Waste: who collects it, how often, and where it goes"
        ]
      },
      {
        "type": "p",
        "text": "Local Order No. 3 of 1999 makes the contractor responsible for removing debris and construction waste when the works finish (Article 24), so the quote should say how this is handled. If waste collection is contracted separately, Dubai Municipality’s guidelines say the written contract must state at least the services, the schedule, the price basis, the container details, a 24-hour Dubai contact number, and the terms for renewal and termination."
      },
      {
        "type": "h2",
        "text": "How will they protect the building and neighbours?"
      },
      {
        "type": "p",
        "text": "Ask how the work will be done safely, not only how fast. Local Order No. 3 of 1999 deals with the safety of workers, passers-by and neighbouring property and with the joint liability of the contractor and the supervising engineer (Articles 16 and 19). For permitted demolition, the Dubai Development Authority asks for a [method statement](/blog/demolition-method-statement-dubai) with a health, safety and environment plan, an emergency plan, risk assessments and a study of the impact on neighbouring buildings."
      },
      {
        "type": "p",
        "text": "A contractor who can explain these documents clearly, and say who prepares them, is more likely to manage the work well."
      },
      {
        "type": "h2",
        "text": "What if hazardous material is found?"
      },
      {
        "type": "p",
        "text": "Agree this in advance. Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and it should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "p",
        "text": "Ask each contractor what they would do, and whether they hold the permits themselves or would bring in a specialist."
      },
      {
        "type": "h2",
        "text": "Red flags when comparing contractors"
      },
      {
        "type": "ul",
        "items": [
          "They will not put the scope and price in writing",
          "They cannot show a trade licence that covers the work",
          "They suggest starting before approvals or permits are in place",
          "They plan to carry waste in an unregistered open pick-up, or cannot say where it will go",
          "They are vague about who prepares the method statement or applies for the permit",
          "The quote is much lower than others with no explanation of what is left out"
        ]
      },
      {
        "type": "h2",
        "text": "Questions to ask before you sign"
      },
      {
        "type": "ol",
        "items": [
          "Can I see your trade licence, and which activities does it list?",
          "Which authority regulates my plot, and will you apply for the permit there?",
          "Who prepares the method statement and safety documents?",
          "Who carries the waste, in which vehicles, and to which facility? Will I get the weight receipts?",
          "What exactly is included, and what is excluded?",
          "What happens if you find asbestos or another hazardous material?",
          "What are the working hours, and how will you protect the building and neighbours?"
        ]
      },
      {
        "type": "p",
        "text": "You will get more useful answers if your own description of the job is clear. Our guide to [what to include in a demolition enquiry](/blog/what-to-include-in-a-demolition-enquiry) shows what to send. To ask us for a quote, call or WhatsApp, or use the [enquiry form](/contact). You can read more [about us](/about)."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3, 4, 16, 19 and 24 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Demolition Permit",
            "url": "https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (18) of 2024 Regulating Waste Management in Dubai, Articles 8 and 13 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "decoration-works-permit-dubai",
    "title": "Decoration works permit in Dubai: offices and shops",
    "category": "Planning",
    "excerpt": "When office and shop works in Dubai need a decoration works permit, who applies, which units are exempt, and what DDA areas use.",
    "answer": "In Dubai, decoration works in an office, shop or other commercial, professional or industrial unit larger than 100 square metres need a decoration works permit from Dubai Municipality (Administrative Resolution No. 85 of 2019). A contractor approved by Dubai Municipality applies through the Dubai Building Permit System, with the owner’s written consent. Units of 100 square metres or less, and units in a mall or trade centre, are exempt from the permit but not from the other rules. DDA areas have their own fit-out permit.",
    "image": "/media/svc-ceiling.jpg",
    "imageAlt": "Looking up at an office ceiling with part of the suspended ceiling removed, exposing services above",
    "publishedAt": "2026-12-07",
    "relatedServices": [
      "interior-demolition-and-strip-out",
      "wall-and-partition-demolition",
      "ceiling-and-false-ceiling-removal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for office and shop tenants, facility managers and project managers planning interior works in Dubai, including clearing out a space before a new fit-out. It explains when Dubai Municipality’s decoration works permit applies, who applies for it, and what is different in Dubai Development Authority (DDA) areas."
      },
      {
        "type": "p",
        "text": "If the space needs clearing first, see our [interior demolition and strip-out service](/services/interior-demolition-and-strip-out). Handing a unit back at the end of a lease? See our [office strip-out handback guide](/blog/office-strip-out-lease-end-dubai)."
      },
      {
        "type": "h2",
        "text": "What does Administrative Resolution No. 85 of 2019 cover?"
      },
      {
        "type": "p",
        "text": "[Administrative Resolution No. (85) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html), issued by Dubai Municipality (DM), says decoration works may not be carried out in a unit larger than 100 square metres without a permit (Article 2). Contractors apply through a “self-service” on DM’s permit system, and Gulf News has called it the self-decor permit."
      },
      {
        "type": "h3",
        "text": "Which units it applies to"
      },
      {
        "type": "p",
        "text": "The resolution applies to units used for commercial, professional, [industrial](/blog/warehouse-industrial-unit-strip-out-dubai) or office purposes, or for consultations or services, and licensed as an independent business unit (Article 1). Offices and shops are the most common examples."
      },
      {
        "type": "h3",
        "text": "Units that are exempt from the permit"
      },
      {
        "type": "p",
        "text": "Two kinds of unit do not need the permit or the completion certificate (Article 4(a)):"
      },
      {
        "type": "ul",
        "items": [
          "A unit of any size inside a trade centre, which the resolution defines as a commercial complex, shopping mall or similar building",
          "A unit of 100 square metres or less"
        ]
      },
      {
        "type": "h3",
        "text": "Rules that still apply to exempt units"
      },
      {
        "type": "p",
        "text": "Exempt does not mean unregulated. Under Article 4(b), work in an exempt unit must still:"
      },
      {
        "type": "ul",
        "items": [
          "be carried out by a contractor approved by Dubai Municipality",
          "follow the technical specifications and the planning and construction laws, including Local Order No. 3 of 1999",
          "stay within the unit’s boundaries as shown on the approved plans",
          "meet Civil Defence requirements",
          "have the written consent of the owner or the owner’s legal representative"
        ]
      },
      {
        "type": "p",
        "text": "DM also audits decoration works in exempt units and acts on violations (Article 5)."
      },
      {
        "type": "h2",
        "text": "Who applies for a decoration works permit, and how?"
      },
      {
        "type": "p",
        "text": "A contractor approved by Dubai Municipality applies, not the tenant. The application, with the decoration works plans, goes through the decoration works permit self-service on the Dubai Building Permit System (Article 2)."
      },
      {
        "type": "p",
        "text": "The other conditions in Article 2 are:"
      },
      {
        "type": "ul",
        "items": [
          "follow the planning and construction laws, including Local Order No. 3 of 1999",
          "keep the works within the unit’s boundaries on the approved plans, without adding, removing, combining or separating built-up area",
          "meet Civil Defence requirements",
          "obtain the written consent of the owner or legal representative",
          "pay the permit fees"
        ]
      },
      {
        "type": "p",
        "text": "When the works are finished, the completion certificate is also obtained through the Dubai Building Permit System (Article 3)."
      },
      {
        "type": "h2",
        "text": "Does a strip-out or partition removal need this permit?"
      },
      {
        "type": "p",
        "text": "The resolution does not say. It does not mention partitions, ceilings, flooring or demolition. Its only reference to removal is the rule that works must not add or remove built-up area."
      },
      {
        "type": "p",
        "text": "Two other points matter. Local Order No. 3 of 1999 treats demolition, modifications and maintenance as construction works that need a permit (Articles 3 and 4). And [Gulf News reported](https://gulfnews.com/uae/want-to-change-home-decor-in-dubai-you-may-need-this-permit-from-dubai-municipality-1.96093294) in 2023 that DM’s permit for units over 100 square metres covers suspended ceilings, flooring, shelves and internal partitions. So ask your contractor, or DM, before clearing a unit over 100 square metres; for who has to agree before a partition comes out, see [partition wall removal in Dubai](/blog/partition-wall-removal-permission-dubai)."
      },
      {
        "type": "h2",
        "text": "What if the unit is in a DDA area?"
      },
      {
        "type": "p",
        "text": "Then DDA’s own permits apply. According to DDA’s [construction permits and NOCs](https://dda.gov.ae/en/planning-development/construction/permits-nocs) pages (checked December 2026), the fit-out permit is applied for by the contractor, takes an estimated 2 working days and is valid for 6 months. Structural additions need a building modification request instead, and the building modification permit is also applied for by the contractor."
      },
      {
        "type": "h2",
        "text": "Mall and retail units"
      },
      {
        "type": "p",
        "text": "A shop inside a mall or trade centre is exempt from the DM permit whatever its size, but the Article 4(b) rules still apply. The mall operator will also have its own fit-out and strip-out rules, such as working hours, access and waste removal. Ask for them before you plan the programme: see [shop strip-out in a Dubai mall](/blog/mall-shop-strip-out-dubai)."
      },
      {
        "type": "h2",
        "text": "Checklist before work starts"
      },
      {
        "type": "ol",
        "items": [
          "Check the unit’s size and use, and whether it is inside a mall or trade centre.",
          "Check which authority regulates the building: DM, DDA or another.",
          "Get the owner’s written consent.",
          "Appoint a contractor approved by the relevant authority, and agree who applies for the permit.",
          "Get the building’s or mall’s own rules for working hours, access and waste.",
          "If walls or ceilings are coming out, confirm nothing structural is affected."
        ]
      },
      {
        "type": "p",
        "text": "Clearing an office or shop before a new fit-out? See our services for [walls and partitions](/services/wall-and-partition-demolition) and [ceilings](/services/ceiling-and-false-ceiling-removal), and the guides [strip-out or demolition](/blog/strip-out-or-demolition) and [taking down a false ceiling](/blog/taking-down-a-false-ceiling)."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Administrative Resolution No. (85) of 2019 Concerning the Licensing of Decoration Works, Articles 1 to 5 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Construction permits and NOCs (fit-out and building modification permits)",
            "url": "https://dda.gov.ae/en/planning-development/construction/permits-nocs",
            "checked": "December 2026"
          },
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3 and 4 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Gulf News, Dubai Municipality permit for units over 100 sqm (news context, 2023)",
            "url": "https://gulfnews.com/uae/want-to-change-home-decor-in-dubai-you-may-need-this-permit-from-dubai-municipality-1.96093294",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "apartment-renovation-approval-dubai",
    "title": "Renovating an apartment in Dubai: the approvals you need",
    "category": "Planning",
    "excerpt": "Which apartment renovation works in Dubai need approval, from whom, and what happens if you skip it. Based on Dubai’s jointly owned property and tenancy laws.",
    "answer": "Most apartment renovation work in Dubai needs some approval. Under Law No. 6 of 2019, the inside of your unit, including non-load-bearing internal walls, is yours, but structural walls, facades and shared services are common parts. Substantial changes to the structure or external appearance need approval from the Master Developer, the Dubai Land Department and the competent authority. Building management sets the procedure for everything else, and tenants also need the landlord’s permission.",
    "image": "/media/svc-tile.jpg",
    "imageAlt": "Wall with a section of white ceramic tiles removed, showing the rendered surface beneath",
    "publishedAt": "2026-12-07",
    "relatedServices": [
      "floor-and-wall-tile-removal",
      "ceiling-and-false-ceiling-removal",
      "wall-and-partition-demolition"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for apartment owners and landlords planning a renovation in Dubai, especially the removal work that comes first: tiles, ceilings, [kitchens](/blog/kitchen-and-joinery-removal-before-refit), [bathrooms](/blog/bathroom-strip-out-before-renovation) or internal walls. It explains which parts of the apartment you control, who else has to approve what, and what happens if approvals are skipped. For villas, see the [villa modification permit in Dubai](/blog/villa-modification-permit-dubai)."
      },
      {
        "type": "h2",
        "text": "Which parts of the apartment are yours to change?"
      },
      {
        "type": "p",
        "text": "[Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), which governs jointly owned property in Dubai, draws the line between your unit and the building’s common parts."
      },
      {
        "type": "h3",
        "text": "Your unit"
      },
      {
        "type": "p",
        "text": "Under Article 9, the unit includes its internal area, its non-load-bearing internal walls and its surrounding walls, the fixtures and fittings installed by the occupant, and additions, modifications and improvements made over time. It does not include utility services inside it that serve the common parts or other units."
      },
      {
        "type": "h3",
        "text": "The common parts"
      },
      {
        "type": "p",
        "text": "Under Article 7, the common parts include the structural components (main supports, foundations, columns and structural walls), lifts, tanks and pipes, water mains and sewer pipes, and any part outside the units needed for the building’s safety or operation. These are not yours to change."
      },
      {
        "type": "p",
        "text": "So floor tiles, a false ceiling or a non-load-bearing partition inside the unit are part of it, while a structural wall or a shared pipe is not. Only a structural engineer can confirm which walls carry load: see [is that wall load-bearing?](/blog/load-bearing-wall-dubai)"
      },
      {
        "type": "h2",
        "text": "When do the developer, DLD and authorities have to approve?"
      },
      {
        "type": "p",
        "text": "For substantial changes to the structure or the outside of the building. Article 39(a) says an occupant may make substantial alterations or modifications to the structure or external appearance of the unit, or to any part of the jointly owned property, only after approval from the Master Developer, the Dubai Land Department (DLD) and the competent authority. This applies on top of the construction laws, not instead of them. Joining two units is a common example: see [combining two apartments](/blog/combining-two-apartments-dubai)."
      },
      {
        "type": "p",
        "text": "Examples of work that touches the structure or appearance include removing or opening a structural wall, or changing external windows or the facade."
      },
      {
        "type": "h2",
        "text": "What does building management usually need?"
      },
      {
        "type": "p",
        "text": "Ask your building management for its procedure (see also [preparing an occupied building for demolition works](/blog/preparing-occupied-building-for-demolition-works)). Under Article 6(b), occupants must comply with the Master Community Declaration, the building’s statute and the Building Management Regulation. These differ from building to building, so there is no single list. Typical things to ask about:"
      },
      {
        "type": "ul",
        "items": [
          "whether you need a no-objection certificate (NOC), and what documents it requires",
          "contractor registration and access passes",
          "permitted working hours and noisy-work restrictions",
          "protection of lifts and corridors, and use of service lifts",
          "how and when debris can be taken out of the building"
        ]
      },
      {
        "type": "h2",
        "text": "Do removal-only jobs, like tiles or ceilings, need approval?"
      },
      {
        "type": "p",
        "text": "Usually you still need to tell building management, and often to get its approval. Local Order No. 3 of 1999 treats demolition, modifications and maintenance as construction works (Article 3), and building rules usually cover any work that brings noise, dust, contractors and debris into the building."
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s decoration works permit, as set out in [Administrative Resolution No. (85) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html), applies to commercial, office and similar units, not apartments. Gulf News did report in 2023 that DM requires a permit for interior works in units over 100 square metres, so for a large apartment ask DM or your contractor whether a permit applies."
      },
      {
        "type": "p",
        "text": "Not sure whether old tiles need to come out at all? See [remove old tiles or tile over them?](/blog/remove-tiles-or-tile-over) For what removal involves, see our [tile removal](/services/floor-and-wall-tile-removal) and [ceiling removal](/services/ceiling-and-false-ceiling-removal) services, and [taking down a false ceiling during a refit](/blog/taking-down-a-false-ceiling). For marble or granite, see [before marble and granite come up](/blog/before-marble-and-granite-come-up)."
      },
      {
        "type": "h2",
        "text": "What if you are a tenant?"
      },
      {
        "type": "p",
        "text": "Then the landlord comes first. Under [Law No. (26) of 2007](https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html), a tenant may not make changes or carry out restoration works without the landlord’s permission and the licences required by the competent authorities (Article 19). Our guide to [partition wall removal permission](/blog/partition-wall-removal-permission-dubai) covers the tenant’s position in more detail, and [moving out of a rental](/blog/restore-rented-apartment-original-condition-dubai) covers undoing changes at the end of a lease."
      },
      {
        "type": "h2",
        "text": "What happens if approvals are skipped?"
      },
      {
        "type": "p",
        "text": "Under Law No. 6 of 2019, an occupant who makes substantial alterations without approval must put right any damage at their own expense, in the way the Master Developer or the Real Estate Regulatory Agency (RERA) decides. If they do not, RERA or the Master Developer can appoint someone else to do it and recover the cost from the occupant (Article 39(b) and (c)). The law also provides for fines for violations (Article 44)."
      },
      {
        "type": "p",
        "text": "Separately, Local Order No. 3 of 1999 sets fines for construction works carried out in breach of its rules, doubled for repeat breaches, and allows utility services to be disconnected (Article 28). Building management can also act under the building’s own rules."
      },
      {
        "type": "h2",
        "text": "Approval checklist"
      },
      {
        "type": "ol",
        "items": [
          "If you rent: get the landlord’s written permission first.",
          "List the work and mark anything that touches structure, facades, windows or shared services.",
          "For those items: get structural advice and the Master Developer, DLD and authority approvals.",
          "Ask building management for its renovation procedure and NOC requirements.",
          "Check whether an authority permit applies to the unit.",
          "Agree working hours, access and how debris will leave the building."
        ]
      },
      {
        "type": "p",
        "text": "When you are ready, send us the details of the removal work. Our guide to [what to include in a demolition enquiry](/blog/what-to-include-in-a-demolition-enquiry) shows what helps. For internal walls, see [wall and partition demolition](/services/wall-and-partition-demolition)."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Articles 6, 7, 9, 39 and 44 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (26) of 2007 Regulating the Relationship between Landlords and Tenants in Dubai, Article 19 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
            "checked": "December 2026"
          },
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3 and 28 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Administrative Resolution No. (85) of 2019 Concerning the Licensing of Decoration Works, Article 1 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html",
            "checked": "December 2026"
          },
          {
            "label": "Gulf News, Dubai Municipality permit for units over 100 sqm (news context, 2023)",
            "url": "https://gulfnews.com/uae/want-to-change-home-decor-in-dubai-you-may-need-this-permit-from-dubai-municipality-1.96093294",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "partition-wall-removal-permission-dubai",
    "title": "Partition wall removal in Dubai: whose permission you need",
    "category": "Planning",
    "excerpt": "Before a partition wall comes out in Dubai, the landlord, the building and sometimes an authority must agree. Who approves what, based on Dubai law.",
    "answer": "In most cases, yes: you need permission before a partition wall is removed in Dubai. A tenant needs the landlord’s permission and any licence the competent authorities require (Law No. 26 of 2007, Article 19). Owners in shared buildings follow the building’s rules, and larger offices and shops may need a decoration works permit. First, have an engineer confirm the wall is a partition and not part of the structure.",
    "image": "/media/svc-partition.jpg",
    "imageAlt": "Open office floor where internal partitions have been taken down",
    "publishedAt": "2026-12-06",
    "relatedServices": [
      "wall-and-partition-demolition",
      "interior-demolition-and-strip-out",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for tenants who added partitions, landlords taking out partitions that were never approved, and owners of apartments, offices and shops. It explains whose agreement you need before a partition wall is removed in Dubai, based on the laws listed at the end."
      },
      {
        "type": "p",
        "text": "If you already have the approvals and need the work done, see our [wall and partition demolition service](/services/wall-and-partition-demolition)."
      },
      {
        "type": "h2",
        "text": "Who has to agree before a partition comes out?"
      },
      {
        "type": "p",
        "text": "It depends on whether you rent or own, and on the type of unit. Often more than one party has to agree."
      },
      {
        "type": "h3",
        "text": "If you rent: the landlord, and the authorities where required"
      },
      {
        "type": "p",
        "text": "[Law No. (26) of 2007](https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html), which governs rental relationships in Dubai, says a tenant may not make changes or carry out restoration works in the property without the landlord’s permission and the licences required by the competent official entities (Article 19). Taking a partition out is a change to the property, so get the landlord’s agreement in writing before anything is removed."
      },
      {
        "type": "p",
        "text": "The same law says the landlord provides the approvals a tenant needs for decoration works that do not affect the structure (Article 18). It asks the tenant to hand the property back in the condition it was received, apart from normal wear and tear (Article 21), and says a tenant may not remove improvements they have made unless this has been agreed with the landlord (Article 23). Together, these mean that whether a partition you added should stay or go is something to agree with the landlord, not to decide alone. If you are moving out, see [undoing your changes when you leave a rental](/blog/restore-rented-apartment-original-condition-dubai)."
      },
      {
        "type": "h3",
        "text": "If you own a unit in a shared building"
      },
      {
        "type": "p",
        "text": "In a jointly owned building, owners and occupiers must follow the building’s management rules ([Law No. (6) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html), Article 6). Structural walls, columns and other structural parts of the building are common parts, not part of an individual unit (Article 7). Substantial changes to the structure or the external appearance need approval from the Master Developer, the Dubai Land Department and the competent authority (Article 39)."
      },
      {
        "type": "p",
        "text": "For the wider picture, see [renovating an apartment in Dubai: the approvals you need](/blog/apartment-renovation-approval-dubai). Ask the building management or owners association what it needs from you before work starts, for example a no-objection certificate (NOC) or a contractor access permit, and which hours work is allowed."
      },
      {
        "type": "h3",
        "text": "Offices and shops: the decoration works permit"
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s [Administrative Resolution No. (85) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html) requires a permit for decoration works in commercial, professional, industrial and office units larger than 100 square metres. The application is made by a contractor approved by Dubai Municipality, through the Dubai Building Permit System (Articles 1 and 2). Units of 100 square metres or less, and units inside a trade centre or mall, do not need this permit, but other rules still apply, including owner consent and Civil Defence requirements (Article 4)."
      },
      {
        "type": "p",
        "text": "The resolution does not mention partitions by name. [Gulf News reported](https://gulfnews.com/uae/want-to-change-home-decor-in-dubai-you-may-need-this-permit-from-dubai-municipality-1.96093294) that Dubai Municipality’s permit for units over 100 square metres covers internal partitions, suspended ceilings and flooring. Ask your contractor or the authority whether your job falls under it. Our guide to the [decoration works permit](/blog/decoration-works-permit-dubai) explains who applies and which units are exempt."
      },
      {
        "type": "p",
        "text": "In areas regulated by the Dubai Development Authority (DDA), interior works go through DDA’s own [permits and NOCs](https://dda.gov.ae/en/planning-development/construction/permits-nocs). DDA’s fit-out permit is applied for by the contractor (checked December 2026). For glazed meeting rooms, see [removing glass office partitions](/blog/glass-office-partition-removal)."
      },
      {
        "type": "h2",
        "text": "Is removing a partition treated differently from adding one?"
      },
      {
        "type": "p",
        "text": "No. The tenancy law covers both changes and restoration works (Article 19), so taking a partition out needs the same agreement as putting one in. The work also affects neighbours through noise, dust and waste, which is why buildings set their own rules for it."
      },
      {
        "type": "h3",
        "text": "Partitions that were never approved"
      },
      {
        "type": "p",
        "text": "Partitions added without approval have been a focus of enforcement in Dubai. [Khaleej Times reported](https://www.khaleejtimes.com/uae/legal/are-dubai-tenants-allowed-to-add-partition) that tenants need approval from the landlord and the authorities even for partitions that are not permanent, and it has also reported on [landlords paying for restoration](https://www.khaleejtimes.com/uae/dubai-landlords-struggle-renovations-illegal-partitions) after illegal partitions were found. [Gulf News has covered](https://gulfnews.com/uae/toyota-building-demolition-what-dubai-tenants-need-to-know-about-partitions-and-eviction-1.500648070) what tenants should know about partitions and eviction after one building’s case."
      },
      {
        "type": "p",
        "text": "If you are a landlord or owner taking out partitions that someone else installed, the removal itself still has to follow the building’s rules and any permit requirement."
      },
      {
        "type": "h3",
        "text": "Restoring the approved layout"
      },
      {
        "type": "p",
        "text": "Find the approved drawings for the unit before work starts, so everyone agrees what the finished space should look like. Removing a partition usually leaves marks where it met the floor, walls and ceiling. Agree in advance who makes these good, and to what standard. Our guide to [making good after a partition is removed](/blog/making-good-after-partition-removal) covers the usual repairs, and [taking out a gypsum partition](/blog/gypsum-partition-removal-planning) covers the work itself."
      },
      {
        "type": "h2",
        "text": "Is it a partition or part of the structure?"
      },
      {
        "type": "p",
        "text": "Only a qualified structural engineer can confirm this. A wall that looks like a light partition may carry load, or hide pipes, cables or ducts. Under Law No. 6 of 2019, structural walls are common parts of the building, so removing one is never a decision for a single owner or tenant. Do not start removal until the wall has been checked: our guide [is that wall load-bearing?](/blog/load-bearing-wall-dubai) explains what an engineer looks at."
      },
      {
        "type": "h2",
        "text": "What should you have in writing before work starts?"
      },
      {
        "type": "ol",
        "items": [
          "If you rent: the landlord’s written permission. If you own: proof of ownership, which the building may ask for.",
          "The building management’s or developer’s approval, or written confirmation that none is needed.",
          "Any permit the authority requires, and who will apply for it. For a decoration works permit, the approved contractor applies.",
          "Confirmation that the wall is not structural.",
          "Agreed working hours, access arrangements and a plan for removing the waste."
        ]
      },
      {
        "type": "h2",
        "text": "What happens if work goes ahead without approval?"
      },
      {
        "type": "p",
        "text": "Several things can follow. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) treats demolition and modifications as construction works and says no construction works may be carried out without a permit (Articles 3 and 4). It sets fines for breaches, doubled for a repeat breach, and allows utility services to be disconnected (Article 28). Whether a particular job needs a permit depends on the unit and the authority, so ask before starting."
      },
      {
        "type": "p",
        "text": "For tenants, the tenancy law allows a landlord to seek eviction before the lease ends if the tenant makes changes that put the property’s safety at risk (Article 25). Building management can also act under the building’s own rules."
      },
      {
        "type": "h2",
        "text": "What this means for your project"
      },
      {
        "type": "ul",
        "items": [
          "Renting? Ask your landlord first, in writing.",
          "Own a unit in a shared building? Ask the building management what it needs.",
          "Office or shop over 100 square metres? Ask whether a decoration works permit applies.",
          "Not sure the wall is a partition? Have an engineer check it."
        ]
      },
      {
        "type": "p",
        "text": "Once the approvals are in place, send us the details: where the unit is, how many partitions need to come out, what they are made of if you know, and photos. Our guide to [what to include in a demolition enquiry](/blog/what-to-include-in-a-demolition-enquiry) covers the rest. We can also take away the waste through our [construction waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Law No. (26) of 2007 Regulating the Relationship between Landlords and Tenants in Dubai, Articles 18, 19, 21, 23 and 25 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property in Dubai, Articles 6, 7 and 39 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20%286%29%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html",
            "checked": "December 2026"
          },
          {
            "label": "Administrative Resolution No. (85) of 2019 Concerning the Licensing of Decoration Works, Articles 1, 2 and 4 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html",
            "checked": "December 2026"
          },
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3, 4 and 28 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Construction permits and NOCs",
            "url": "https://dda.gov.ae/en/planning-development/construction/permits-nocs",
            "checked": "December 2026"
          },
          {
            "label": "Khaleej Times, Are Dubai tenants allowed to add a partition? (news context)",
            "url": "https://www.khaleejtimes.com/uae/legal/are-dubai-tenants-allowed-to-add-partition",
            "checked": "December 2026"
          },
          {
            "label": "Khaleej Times, landlords and illegal partitions (news context)",
            "url": "https://www.khaleejtimes.com/uae/dubai-landlords-struggle-renovations-illegal-partitions",
            "checked": "December 2026"
          },
          {
            "label": "Gulf News, Dubai Municipality permit for units over 100 sqm (news context)",
            "url": "https://gulfnews.com/uae/want-to-change-home-decor-in-dubai-you-may-need-this-permit-from-dubai-municipality-1.96093294",
            "checked": "December 2026"
          },
          {
            "label": "Gulf News, partitions and eviction (news context)",
            "url": "https://gulfnews.com/uae/toyota-building-demolition-what-dubai-tenants-need-to-know-about-partitions-and-eviction-1.500648070",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "demolition-permit-dubai",
    "title": "Demolition permit in Dubai: who applies and what’s needed",
    "category": "Demolition",
    "excerpt": "How a demolition permit works in Dubai: which authority issues it, who applies, the documents and NOCs usually requested, and what to check before you start.",
    "answer": "You need a permit before any building, or part of one, is demolished in Dubai: demolition counts as construction works, and construction works need a permit (Local Order No. 3 of 1999). The permit comes from the authority that regulates the plot, such as Dubai Municipality or the Dubai Development Authority (DDA). In DDA areas the contractor applies, with site plans, a method statement, a neighbour impact study and utility NOCs.",
    "image": "/media/svc-building.jpg",
    "imageAlt": "Concrete building frame standing on a cleared plot with the Dubai skyline behind",
    "publishedAt": "2026-12-06",
    "relatedServices": [
      "partial-and-complete-building-demolition",
      "roof-demolition",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "This guide is for villa and building owners, developers, consultants and project managers planning a full or partial demolition in Dubai. For the whole sequence, see [how villa demolition works, step by step](/blog/villa-demolition-process-dubai) or [how a multi-storey building is demolished](/blog/building-demolition-process-dubai). It explains who issues a demolition permit, who applies and what is usually asked for, using the official sources listed at the end. Fees and processing times change, so check them on the authority’s website when you apply."
      },
      {
        "type": "p",
        "text": "For the work itself, see our [partial and complete building demolition service](/services/partial-and-complete-building-demolition)."
      },
      {
        "type": "h2",
        "text": "Does demolition need a permit in Dubai?"
      },
      {
        "type": "p",
        "text": "Yes. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) defines construction works to include demolition, as well as building, maintenance, additions and modifications (Article 3), and says no construction works may be carried out without a permit (Article 4). The order also requires contractors to be licensed. That includes taking down a structure that was built without approval: see [removing an unauthorised extension](/blog/remove-unauthorised-extension-dubai)."
      },
      {
        "type": "p",
        "text": "This covers partial demolition too. Dubai Municipality (DM) lists a “Permit to Carry Out Demolition Works” among [its services](https://www.dm.gov.ae/dubai-municipality-services/), described as covering full or partial demolition. Read the current service card on the DM portal before applying. If only part of a building is coming down, see [partial demolition: when part of a building stays](/blog/partial-demolition); for villa layout changes and extensions, which are modifications rather than demolition, see the [villa modification permit in Dubai](/blog/villa-modification-permit-dubai)."
      },
      {
        "type": "h2",
        "text": "Which authority issues the demolition permit?"
      },
      {
        "type": "p",
        "text": "The authority that regulates your plot. Dubai has more than one planning and building authority, so the route depends on where the property is."
      },
      {
        "type": "ul",
        "items": [
          "Dubai Municipality: its [services](https://www.dm.gov.ae/dubai-municipality-services/) include a permit to carry out demolition works and the renewal of building and demolition permits.",
          "Dubai Development Authority (DDA): for plots in the areas it regulates, DDA publishes its own [demolition permit service](https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit).",
          "Other authorities and master developers regulate some other areas of Dubai. Your consultant or the master developer can confirm which authority applies to your plot."
        ]
      },
      {
        "type": "h2",
        "text": "Who applies for a demolition permit: the owner or the contractor?"
      },
      {
        "type": "p",
        "text": "It depends on the authority. On DDA’s [demolition permit page](https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit), the requester is the contractor, and the application is made online through DDA’s e-services (checked December 2026). Local Order No. 3 of 1999 describes the applicant for a construction works permit as the owner or the owner’s legal representative (Article 3)."
      },
      {
        "type": "p",
        "text": "Either way, the owner stays involved: the drawings, the NOCs and the decision on what is demolished come from the owner’s side. Check with the authority which party submits, and make sure the contractor is licensed for demolition work."
      },
      {
        "type": "h2",
        "text": "What documents are usually requested?"
      },
      {
        "type": "p",
        "text": "DDA’s demolition permit page lists the following (checked December 2026). Other authorities’ lists can differ, so use the list for your authority."
      },
      {
        "type": "ul",
        "items": [
          "A site setting-out plan showing the area to be demolished",
          "A fence or hoarding layout",
          "A [method statement](/blog/demolition-method-statement-dubai), with a health, safety and environment (HSE) plan, an emergency plan and risk assessments",
          "A study of the impact on neighbouring buildings",
          "Photographs of the site",
          "No-objection certificates (NOCs): for mechanical demolition, from the Dubai Electricity and Water Authority (DEWA) and the telecom provider"
        ]
      },
      {
        "type": "p",
        "text": "Demolition by controlled explosion needs more: DDA also lists NOCs from Civil Defence, Dubai Police and the Roads and Transport Authority (RTA), and a vibration survey. DEWA runs its own [demolishing NOC](https://dewa.gov.ae/en/builder/master-plan-noc/demolishing-noc-application) process; read its current page for how to apply."
      },
      {
        "type": "h3",
        "text": "Fencing the site"
      },
      {
        "type": "p",
        "text": "Separately from the permit, Dubai’s waste management law requires temporary fences around construction and demolition sites so that waste does not scatter beyond them ([Law No. (18) of 2024](https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html), Article 7)."
      },
      {
        "type": "h2",
        "text": "How long does a demolition permit take, and how long is it valid?"
      },
      {
        "type": "p",
        "text": "DDA estimates 5 working days for its demolition permit (checked December 2026). Fees are published by each authority; check the current fee on the authority’s page when you apply rather than relying on a figure from an article."
      },
      {
        "type": "p",
        "text": "Under Local Order No. 3 of 1999, a construction works permit is valid for six months and can be renewed (Article 8), and Dubai Municipality lists a service to renew a building or demolition permit. Check the validity stated on your own permit."
      },
      {
        "type": "h2",
        "text": "Who is responsible if neighbouring property is damaged?"
      },
      {
        "type": "p",
        "text": "Local Order No. 3 of 1999 places clear duties on the people doing the work. Articles 12, 16 and 19 deal with a security deposit, the safety of workers, passers-by and neighbouring property, and the joint liability of the contractor and the supervising engineer. This is one reason authorities ask for a study of the impact on neighbouring buildings before demolition starts. Owners of older buildings should also read about the [building quality and safety certificate](/blog/building-quality-safety-certificate-dubai), which can lead to a decision to demolish."
      },
      {
        "type": "h2",
        "text": "What happens to the demolition waste?"
      },
      {
        "type": "p",
        "text": "When the works finish, the contractor must remove the debris and construction waste (Local Order No. 3 of 1999, Article 24). Dubai Municipality’s [guidelines for construction and demolition waste](https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf) require it to be carried in registered, covered vehicles to facilities designated by DM. See our [construction waste collection service](/services/construction-waste-collection-transportation-disposal) and [planning for construction waste](/blog/planning-for-construction-waste)."
      },
      {
        "type": "h2",
        "text": "What this means for your project"
      },
      {
        "type": "ol",
        "items": [
          "Confirm which authority regulates your plot.",
          "Choose a contractor licensed for demolition work with that authority.",
          "Prepare the drawings, method statement and neighbour impact study early.",
          "Arrange the utility NOCs, from DEWA and the telecom provider at least: see [disconnecting utilities](/blog/disconnect-utilities-before-demolition-dubai).",
          "Plan how the waste will be collected and where it will go."
        ]
      },
      {
        "type": "p",
        "text": "If you are planning a demolition in Dubai, call or WhatsApp us with the location, the type of building and whether it is a full or partial demolition. Our guide to [what to include in a demolition enquiry](/blog/what-to-include-in-a-demolition-enquiry) lists what helps. For roofs only, see [roof demolition](/services/roof-demolition)."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3, 4, 8, 12, 16, 19 and 24 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Demolition Permit",
            "url": "https://dda.gov.ae/planning-development/construction/permits-nocs/demolition-permit",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, services list (demolition works permit; permit renewal)",
            "url": "https://www.dm.gov.ae/dubai-municipality-services/",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Electricity and Water Authority, Demolishing NOC",
            "url": "https://dewa.gov.ae/en/builder/master-plan-noc/demolishing-noc-application",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (18) of 2024 Regulating Waste Management in Dubai, Article 7 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "what-to-include-in-a-demolition-enquiry",
    "title": "What to include in a demolition enquiry",
    "category": "Planning",
    "excerpt": "What to send when you ask for a demolition or removal quote in Dubai: location, scope, size, approvals, building rules, waste, timing and photos.",
    "answer": "A useful demolition enquiry covers where the property is in Dubai and what type it is, what needs to come out and what stays, roughly how big the area is, which approvals you already have, any building rules on access and working hours, whether the waste must be collected, and any date you are working to. Photos help most, and drawings are optional.",
    "image": "/media/blog-enquiry.jpg",
    "imageAlt": "Architectural floor plan and pencils on a concrete surface",
    "publishedAt": "2026-11-28",
    "updatedAt": "2026-12-10",
    "relatedServices": [
      "interior-demolition-and-strip-out",
      "partial-and-complete-building-demolition",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "A clear enquiry makes the first conversation about a demolition or removal job quicker and more useful. You do not need drawings to start. A few plain details go a long way, and the same details help whichever contractor you ask."
      },
      {
        "type": "p",
        "text": "For an overview of the work we do, see our [demolition and removal services](/services)."
      },
      {
        "type": "h2",
        "text": "Where the work is"
      },
      {
        "type": "p",
        "text": "Give the area or community in Dubai and the type of property: an apartment, a villa, an office, a shop or a whole building. Mention anything about access, such as work on an upper floor, in an occupied building, or on a site with little space for vehicles."
      },
      {
        "type": "h2",
        "text": "What needs to come out"
      },
      {
        "type": "p",
        "text": "Describe what should be removed and, just as importantly, what should stay. “Remove the floor tiles in the kitchen and both bathrooms, keep the wall tiles” is far more useful than “tile removal”, and it helps to say [whether the tiles must come out at all](/blog/remove-tiles-or-tile-over). For bathrooms, see [what comes out first](/blog/bathroom-strip-out-before-renovation). If you are not sure which kind of job it is, see [strip-out or demolition](/blog/strip-out-or-demolition)."
      },
      {
        "type": "p",
        "text": "If you are not sure whether a wall is a partition or part of the structure, say so rather than guessing. Our guide [is that wall load-bearing?](/blog/load-bearing-wall-dubai) explains why an engineer should check."
      },
      {
        "type": "h2",
        "text": "How big the job is"
      },
      {
        "type": "p",
        "text": "Rough room sizes, floor areas or the number of rooms all help. For a building, give the number of floors and the approximate footprint."
      },
      {
        "type": "h2",
        "text": "Which approvals do you already have?"
      },
      {
        "type": "p",
        "text": "Say what is already in place and what is still pending. Approvals often decide when work can start, so it helps to know early. Depending on the job, that might be:"
      },
      {
        "type": "ul",
        "items": [
          "The landlord’s written permission, if you rent: see [partition wall removal permission](/blog/partition-wall-removal-permission-dubai)",
          "Building management or developer approval for an apartment: see [renovating an apartment in Dubai](/blog/apartment-renovation-approval-dubai)",
          "A villa modification approval or community NOC: see [villa modification permit in Dubai](/blog/villa-modification-permit-dubai)",
          "A decoration works or fit-out permit for an office or shop: see [decoration works permit in Dubai](/blog/decoration-works-permit-dubai)",
          "A demolition permit, for structural work: see [demolition permit in Dubai](/blog/demolition-permit-dubai)"
        ]
      },
      {
        "type": "h3",
        "text": "Should you get approvals before asking for a quote?"
      },
      {
        "type": "p",
        "text": "Not necessarily. A quote can help you plan, and for some permits the contractor applies. But say what is still pending, so the quote can reflect who does what and the start date can be realistic."
      },
      {
        "type": "h2",
        "text": "Building rules and access"
      },
      {
        "type": "p",
        "text": "Many buildings and communities have rules that affect how work is done. Mention anything you know about:"
      },
      {
        "type": "ul",
        "items": [
          "Service lift and loading bay bookings",
          "Permitted working hours and noisy-work restrictions",
          "Contractor registration and access passes",
          "Protection of lifts, corridors and common areas",
          "Where vehicles can park and where waste can be held"
        ]
      },
      {
        "type": "h2",
        "text": "What happens to the waste"
      },
      {
        "type": "p",
        "text": "Removal and demolition produce construction waste. Say whether you need it collected, transported and disposed of as well, or whether someone else is handling it. See our [construction waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "h2",
        "text": "Timing"
      },
      {
        "type": "p",
        "text": "If you are working towards a handover, a fit-out start or a lease date, include it, along with any days or times when work cannot happen."
      },
      {
        "type": "h2",
        "text": "Photos to send"
      },
      {
        "type": "p",
        "text": "Photos are the quickest way to show a job. Send them by WhatsApp with your enquiry:"
      },
      {
        "type": "ul",
        "items": [
          "A wide shot of each room or area involved",
          "Close-ups of what comes out, such as the tiles, ceiling or wall",
          "The entrance, lift or access route, and where a vehicle could load",
          "Anything that must be protected or must stay"
        ]
      },
      {
        "type": "h2",
        "text": "A short checklist"
      },
      {
        "type": "ul",
        "items": [
          "Location in Dubai and type of property",
          "What comes out, and what stays",
          "Approximate size of the area",
          "Approvals already in place, and any still pending",
          "Building rules on access and working hours",
          "Whether waste collection is needed",
          "Any date you are working to",
          "Photos"
        ]
      },
      {
        "type": "p",
        "text": "When you are ready, call or WhatsApp us, or use the [enquiry form](/contact). To compare contractors, see [how to choose a demolition contractor in Dubai](/blog/how-to-choose-a-demolition-contractor-dubai), and for budgeting, [what affects the cost of demolition work](/blog/demolition-cost-factors-dubai)."
      }
    ]
  },
  {
    "slug": "strip-out-or-demolition",
    "title": "Strip-out or demolition: which does your project need?",
    "category": "Planning",
    "excerpt": "The difference between a strip-out and demolition, which approvals each usually needs in Dubai, and how to describe a job that is a bit of both.",
    "answer": "A strip-out removes what is fitted inside a space, such as finishes, ceilings, partitions and fixtures, and the building stays. Demolition takes down structure, such as a roof, a wing or a whole building, and in Dubai needs a demolition permit. Many projects need both. If you are unsure, describe the end result you need.",
    "image": "/media/blog-stripout.jpg",
    "imageAlt": "View through a doorway from a stripped concrete interior to open sky",
    "publishedAt": "2026-11-28",
    "updatedAt": "2026-12-10",
    "relatedServices": [
      "interior-demolition-and-strip-out",
      "wall-and-partition-demolition",
      "partial-and-complete-building-demolition"
    ],
    "body": [
      {
        "type": "p",
        "text": "The two words are often used loosely, but they describe different jobs, with different approvals and different amounts of waste. Using the right one in an enquiry saves time on both sides. This guide is for owners and tenants who are not sure which job they need."
      },
      {
        "type": "h2",
        "text": "A strip-out clears the inside"
      },
      {
        "type": "p",
        "text": "A strip-out removes what has been fitted inside a space: floor and wall finishes, [false ceilings](/blog/taking-down-a-false-ceiling), partitions, joinery and fittings. The building itself stays, including its columns, beams, slabs and structural walls. It is usually the first step before a [refit](/blog/strip-out-handover-to-fit-out), or before a space is [handed back at the end of a lease](/blog/office-strip-out-lease-end-dubai), whether an office or a [warehouse](/blog/warehouse-industrial-unit-strip-out-dubai). See our [interior demolition and strip-out service](/services/interior-demolition-and-strip-out)."
      },
      {
        "type": "h2",
        "text": "Demolition takes down structure"
      },
      {
        "type": "p",
        "text": "Demolition removes part of a building, such as a roof or a wing, or the whole structure. It changes the building rather than just emptying it, so it needs more planning: a permit, a method statement, utility isolation and protection for what stays nearby. See our [partial and complete building demolition service](/services/partial-and-complete-building-demolition)."
      },
      {
        "type": "h2",
        "text": "Strip-out vs demolition at a glance"
      },
      {
        "type": "ul",
        "items": [
          "What comes out: a strip-out removes fitted finishes, ceilings, partitions and fixtures; demolition removes structure, from one roof or wing to the whole building.",
          "Structure: a strip-out leaves it in place; demolition takes part or all of it down.",
          "Typical approvals: a strip-out goes through interior-works approvals, such as building management, the landlord and, for larger offices and shops, a decoration works or fit-out permit; demolition needs a demolition permit from the authority that regulates the plot.",
          "Planning documents: a strip-out may need a method statement or risk assessment for building management; demolition needs a method statement with safety and emergency plans, and utility NOCs.",
          "Waste: a strip-out produces lighter, mixed fit-out waste; demolition produces heavy structural debris such as concrete and blockwork."
        ]
      },
      {
        "type": "h2",
        "text": "Do the two need different approvals?"
      },
      {
        "type": "p",
        "text": "Usually, yes. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) treats demolition, modifications and maintenance as construction works that need a permit (Articles 3 and 4), but which permit applies depends on what the work touches."
      },
      {
        "type": "h3",
        "text": "Strip-outs and interior works"
      },
      {
        "type": "p",
        "text": "For offices, shops and other commercial units larger than 100 square metres, Dubai Municipality requires a decoration works permit ([Administrative Resolution No. (85) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html)), applied for by an approved contractor. In Dubai Development Authority (DDA) areas, interior works go through DDA’s [fit-out permit](https://dda.gov.ae/en/planning-development/construction/permits-nocs). Our guide to the [decoration works permit](/blog/decoration-works-permit-dubai) explains who applies and which units are exempt. Landlords and building management usually have their own approval too."
      },
      {
        "type": "h3",
        "text": "Structural demolition"
      },
      {
        "type": "p",
        "text": "Taking down structure needs a demolition permit. Dubai Municipality lists a “Permit to Carry Out Demolition Works” among [its services](https://www.dm.gov.ae/dubai-municipality-services/), described as covering full or partial demolition. Our guide to the [demolition permit in Dubai](/blog/demolition-permit-dubai) covers who applies and what is usually asked for."
      },
      {
        "type": "h3",
        "text": "Does a strip-out need a demolition permit?"
      },
      {
        "type": "p",
        "text": "A strip-out that leaves the structure untouched is normally handled through interior-works approvals rather than a demolition permit. If the job also removes or cuts into structure, it is no longer just a strip-out: check with the authority before work starts, and have an engineer confirm which walls carry load. See [is that wall load-bearing?](/blog/load-bearing-wall-dubai)"
      },
      {
        "type": "h2",
        "text": "When a job is both"
      },
      {
        "type": "p",
        "text": "Many projects combine the two: an interior is stripped out, then selected walls or a roof come down. If that is your situation, describe each part separately, because each may need its own approval and the structural part needs more planning."
      },
      {
        "type": "p",
        "text": "For walls, see [wall and partition demolition](/services/wall-and-partition-demolition). For work where part of the building stays, see [partial demolition: when part of a building stays](/blog/partial-demolition). For a whole home, see [villa strip-out before a full renovation](/blog/villa-strip-out-before-renovation)."
      },
      {
        "type": "h2",
        "text": "If you are not sure"
      },
      {
        "type": "p",
        "text": "Describe the end result you need, for example “an empty shell ready for a new fit-out” or “the rear extension removed”, and choose “Not sure yet” on the enquiry form. Our guide to [what to include in a demolition enquiry](/blog/what-to-include-in-a-demolition-enquiry) shows what else helps."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3 and 4 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Administrative Resolution No. (85) of 2019 Concerning the Licensing of Decoration Works, Articles 1 and 2 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Construction permits and NOCs (Fit-Out Permit)",
            "url": "https://dda.gov.ae/en/planning-development/construction/permits-nocs",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, services list (demolition works permit)",
            "url": "https://www.dm.gov.ae/dubai-municipality-services/",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "before-marble-and-granite-come-up",
    "title": "Before marble and granite come up",
    "category": "Removal",
    "excerpt": "What to decide before marble or granite is removed: whether to restore or replace it, what stays, which surfaces are involved and where the stone goes.",
    "answer": "Before marble or granite is removed, decide whether it needs replacing at all: sound stone with worn, dull or scratched surfaces can often be restored by a stone specialist, while cracked, loose or hollow stone, or a change of layout or level, usually means replacement. If it is coming up, settle what will replace it, exactly where removal stops, which surfaces are involved, and whether the removed stone should be collected and disposed of as part of the same job.",
    "image": "/media/blog-marble.jpg",
    "imageAlt": "White marble tile meeting a strip of bare screed",
    "publishedAt": "2026-11-28",
    "updatedAt": "2026-12-12",
    "relatedServices": [
      "marble-and-granite-removal",
      "floor-and-wall-tile-removal",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "Marble and granite are heavy, durable and usually well bonded. A few decisions made before work starts make the job simpler to plan, and the first is whether the stone needs to come up at all. This guide is for villa and apartment owners with stone floors, stairs or walls."
      },
      {
        "type": "p",
        "text": "If the stone is coming out, see our [marble and granite removal service](/services/marble-and-granite-removal)."
      },
      {
        "type": "h2",
        "text": "Remove or polish: which is right?"
      },
      {
        "type": "p",
        "text": "It depends on whether the problem is the surface of the stone or the stone itself. Restoration, such as grinding, honing and polishing, is specialist stone work and a different job from removal. Get an opinion from a stone specialist before deciding, and compare the two on the same area."
      },
      {
        "type": "h3",
        "text": "When restoring usually makes sense"
      },
      {
        "type": "ul",
        "items": [
          "The stone is firmly bonded, with no hollow-sounding or loose pieces",
          "The problems are on the surface: dullness, light scratches, wear paths or etching",
          "You like the stone and want to keep the same look and layout",
          "The floor is at the right level for doors, thresholds and neighbouring floors"
        ]
      },
      {
        "type": "h3",
        "text": "When replacement is usually the better choice"
      },
      {
        "type": "ul",
        "items": [
          "Pieces are cracked, broken, loose or hollow-sounding",
          "Deep stains or damage that restoration would not remove",
          "You are changing the layout, the floor level or the services beneath",
          "You want a different material or look",
          "Problems with the screed or bed underneath the stone"
        ]
      },
      {
        "type": "h2",
        "text": "What is being replaced?"
      },
      {
        "type": "p",
        "text": "Knowing what will go down afterwards helps define how far the removal needs to go and what condition the surface should be left in. A new stone floor, porcelain tiles and timber flooring each need a different base."
      },
      {
        "type": "h2",
        "text": "What stays?"
      },
      {
        "type": "p",
        "text": "Stone often continues from one area into another, for example from a hallway into a living room, or from a floor onto a step. Mark clearly where removal stops, and say how the edge of the stone that stays should be left. Thresholds need particular care: see [removing skirting and thresholds](/blog/skirting-and-threshold-removal)."
      },
      {
        "type": "h2",
        "text": "Floors, walls or both?"
      },
      {
        "type": "p",
        "text": "Stone on walls, stairs, skirting, window sills and thresholds is [handled differently from floor slabs](/blog/marble-stair-and-wall-cladding-removal). List every surface involved, because each one changes the time and the amount of waste."
      },
      {
        "type": "h2",
        "text": "Can marble come up without damaging the screed?"
      },
      {
        "type": "p",
        "text": "Sometimes, but not always. Stone is often laid on a thick mortar bed, and lifting it can break up the surface underneath. Decide in advance whether removal stops at the stone, includes its bed, or goes down to the screed or slab, and what condition the new installer needs. Our guide [remove old tiles or tile over them?](/blog/remove-tiles-or-tile-over) explains the removal depths, which apply to stone too."
      },
      {
        "type": "p",
        "text": "In an apartment building, building management may restrict breaking-out work and its hours. See [renovating an apartment in Dubai: the approvals you need](/blog/apartment-renovation-approval-dubai)."
      },
      {
        "type": "h2",
        "text": "Where does the stone go?"
      },
      {
        "type": "p",
        "text": "Removed stone becomes heavy construction waste. Decide early whether it should be collected and disposed of as part of the same job: see our [construction waste collection service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "h2",
        "text": "Before the stone comes up: checklist"
      },
      {
        "type": "ul",
        "items": [
          "Restore or replace: get a specialist opinion if the stone is sound",
          "What will replace it, and what base the new floor needs",
          "Where removal stops, and how the remaining edge is left",
          "Every surface involved: floors, walls, stairs, sills, thresholds",
          "How deep removal goes: stone only, its bed, or down to the screed",
          "Who collects the waste"
        ]
      },
      {
        "type": "p",
        "text": "Call or WhatsApp us with the location, the surfaces involved, the approximate area and photos. For tiles rather than stone, see [floor and wall tile removal](/services/floor-and-wall-tile-removal). Our guide to [what to include in a demolition enquiry](/blog/what-to-include-in-a-demolition-enquiry) covers the rest."
      },
      {
        "type": "p",
        "text": "This guide is general guidance. A stone specialist’s inspection should decide whether your stone can be restored."
      }
    ]
  },
  {
    "slug": "planning-for-construction-waste",
    "title": "Planning for construction waste before work starts",
    "category": "Construction waste",
    "excerpt": "How to plan construction waste before demolition in Dubai: who removes it, what a licensed carrier should give you, and which waste needs special care.",
    "answer": "Plan construction waste before demolition starts. Under Dubai’s Local Order No. 3 of 1999, the contractor must remove debris and construction waste when the works finish. Agree who collects it, check that the carrier uses registered, covered vehicles and takes the waste to a facility designated by Dubai Municipality, and ask for the weight receipts. Hazardous material such as asbestos needs a specialist.",
    "image": "/media/blog-waste.jpg",
    "imageAlt": "Small pile of broken concrete on a swept floor inside an empty building",
    "publishedAt": "2026-11-28",
    "updatedAt": "2026-12-09",
    "relatedServices": [
      "construction-waste-collection-transportation-disposal",
      "interior-demolition-and-strip-out",
      "partial-and-complete-building-demolition"
    ],
    "body": [
      {
        "type": "p",
        "text": "Every removal or demolition job leaves material behind. Deciding how it will be handled before work starts avoids delays once it does. This guide is for owners and managers planning any removal or demolition job in Dubai, and explains who is responsible for the waste, what to expect from a licensed carrier and which waste needs special handling."
      },
      {
        "type": "p",
        "text": "To have the waste collected, see our [construction waste collection, transportation and disposal service](/services/construction-waste-collection-transportation-disposal)."
      },
      {
        "type": "h2",
        "text": "Decide who is responsible"
      },
      {
        "type": "p",
        "text": "The waste can be collected by the same team that carries out the demolition, or by someone else. Either way, agree it up front and write it into the quote: who collects it, how often, and where it goes."
      },
      {
        "type": "h2",
        "text": "Who must remove the debris when the work finishes?"
      },
      {
        "type": "p",
        "text": "The contractor. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html), which regulates construction works in Dubai, says the contractor must remove the debris and construction waste when the works are completed (Article 24). If it is left behind, the order allows the cost of removing it to be recovered from the contractor, with 20% added (Article 26)."
      },
      {
        "type": "p",
        "text": "So debris should not be left on site, in a building’s corridors or on the street once the job is done. Check that your quote says how it will be cleared."
      },
      {
        "type": "h2",
        "text": "What should a licensed waste carrier give you?"
      },
      {
        "type": "p",
        "text": "Dubai Municipality’s [technical guidelines](https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf) apply to companies licensed for activity 3811004, Construction and Demolition Waste Collection and Transportation Services. Whoever carries your waste, this is what the guidelines lead you to expect:"
      },
      {
        "type": "ul",
        "items": [
          "Vehicles registered in the company’s name. Unregistered open trucks and pick-ups are not allowed to carry construction and demolition waste.",
          "Open loads covered, and vehicles marked with the company name, a 24-hour phone number and a vehicle ID.",
          "Containers labelled with the company name, its Dubai Municipality permit number and contact details.",
          "Waste taken only to facilities designated by Dubai Municipality.",
          "A weight receipt for each trip, and each transfer recorded in a waste manifest."
        ]
      },
      {
        "type": "p",
        "text": "If waste collection is contracted on its own, the guidelines say the written contract must state at least the services, the schedule, the price basis, the container details, a 24-hour Dubai contact number, and the terms for renewal and termination. Ask to see the weight receipts."
      },
      {
        "type": "h2",
        "text": "What does Dubai’s 2024 waste law add for a building job?"
      },
      {
        "type": "p",
        "text": "[Law No. (18) of 2024](https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html), Dubai’s waste management law, sets duties that apply on construction and demolition jobs:"
      },
      {
        "type": "ul",
        "items": [
          "Temporary fences around construction and demolition sites, so waste does not scatter beyond them (Article 7)",
          "Waste taken to disposal sites in authorised vehicles (Article 8)",
          "Carriers using vehicles authorised for the type of waste, with containers and open vehicles covered (Article 13)",
          "Disposal only at permitted sites or sites designated by Dubai Municipality (Article 14)",
          "Dubai Municipality may require waste to be segregated, sorted or recycled (Article 16)"
        ]
      },
      {
        "type": "h2",
        "text": "Which waste needs special handling?"
      },
      {
        "type": "p",
        "text": "Hazardous waste. Dubai Municipality’s guidelines list asbestos-containing construction materials as hazardous construction waste, which needs a hazardous waste transport vehicle permit. If material suspected to contain asbestos is found, work in that area should stop and the material should not be disturbed until a specialist has surveyed it. A specialist then removes it."
      },
      {
        "type": "p",
        "text": "Agree in advance what the contractor will do if suspect material is found, and whether they hold the permits themselves or will bring in a specialist."
      },
      {
        "type": "h2",
        "text": "Think about the site"
      },
      {
        "type": "p",
        "text": "Access, space for loading and building rules all affect how waste leaves a site. Towers usually require a booked service lift and loading bay, and communities may have rules on vehicle access and where waste can be stored. Mention anything you know about these in your enquiry."
      },
      {
        "type": "p",
        "text": "On the day, the guidelines expect the client to have the waste ready at the collection point and to give the carrier access to the site."
      },
      {
        "type": "h2",
        "text": "Give a rough idea of volume"
      },
      {
        "type": "p",
        "text": "A description of what is being removed, such as “three bathrooms of wall and floor tiles” or “a two-storey rear extension”, is enough to start the conversation. Photos are the quickest way to show it."
      },
      {
        "type": "h2",
        "text": "Set a date"
      },
      {
        "type": "p",
        "text": "If the site needs to be clear by a particular date, include it, so collections can be planned around the work."
      },
      {
        "type": "h2",
        "text": "Waste planning checklist"
      },
      {
        "type": "ul",
        "items": [
          "Who collects the waste, written into the quote",
          "The carrier’s vehicles: registered and covered",
          "Where the waste goes, and the weight receipts",
          "What happens if hazardous material is found",
          "Access, loading and building rules",
          "The date the site must be clear"
        ]
      },
      {
        "type": "p",
        "text": "To compare contractors on how they handle waste, see [how to choose a demolition contractor in Dubai](/blog/how-to-choose-a-demolition-contractor-dubai). When you are ready, call or WhatsApp us, or see [what to include in a demolition enquiry](/blog/what-to-include-in-a-demolition-enquiry). For clearing interiors, see [interior demolition and strip-out](/services/interior-demolition-and-strip-out)."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 24 and 26 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, Technical Guidelines on Construction and Demolition Waste Collection and Transportation Services (2024)",
            "url": "https://dmpmedia.dm.gov.ae/uploads/2026/06/3-CD-Waste-Collection-and-Transportation.pdf",
            "checked": "December 2026"
          },
          {
            "label": "Law No. (18) of 2024 Regulating Waste Management in Dubai, Articles 7, 8, 13, 14 and 16 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2024/Law%20No.%20%2818%29%20of%202024%20Regulating%20Waste%20Management.html",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "partial-demolition",
    "title": "Partial demolition: when part of a building stays",
    "category": "Demolition",
    "excerpt": "How to plan a partial demolition in Dubai: what stays, where the boundary sits, the permit, protecting the remaining structure and the waste.",
    "answer": "For partial demolition, describe what stays as clearly as what goes: where the boundary sits, how the remaining part will be supported and protected, and whether it stays in use during the work. Partial demolition is construction work, so in Dubai it needs a permit, just like a full demolition. Plan the waste from the start.",
    "image": "/media/blog-partial.jpg",
    "imageAlt": "Concrete building with one wing removed beside an open, level plot",
    "publishedAt": "2026-11-28",
    "updatedAt": "2026-12-09",
    "relatedServices": [
      "partial-and-complete-building-demolition",
      "roof-demolition",
      "construction-waste-collection-transportation-disposal"
    ],
    "body": [
      {
        "type": "p",
        "text": "Partial demolition removes one part of a building while the rest remains: an extension, a wing, an [outbuilding](/blog/villa-outbuilding-demolition-planning), an upper floor, a roof or a section of structure. (For whole older buildings, see the [building quality and safety certificate](/blog/building-quality-safety-certificate-dubai).) Because something is being kept, the planning matters more than usual. This guide is for owners and managers of buildings where part of the structure will stay, and often stay in use."
      },
      {
        "type": "p",
        "text": "For the work itself, see our [partial and complete building demolition service](/services/partial-and-complete-building-demolition), or [roof demolition](/services/roof-demolition) if only the roof is coming off. Opening a roof for an extension? See [removing part of a roof](/blog/roof-removal-for-extension-dubai). Replacing a failing slab? See [replacing a damaged concrete roof](/blog/replace-damaged-concrete-roof-dubai)."
      },
      {
        "type": "h2",
        "text": "Name what stays"
      },
      {
        "type": "p",
        "text": "Describe the part of the building that must remain, not just the part that is coming down. “Remove the first-floor extension, keep the ground-floor slab and the boundary walls” is far more useful than “demolish the extension”."
      },
      {
        "type": "p",
        "text": "List anything else that must survive the work: finishes in the retained part, services that pass through the area, or neighbouring structures close to the cut."
      },
      {
        "type": "h2",
        "text": "Describe the boundary"
      },
      {
        "type": "p",
        "text": "Where does the removed part meet the part that stays? A wall, a floor level or a column line? Drawings help if you have them. The boundary is where most of the planning goes, because the part that stays has to be left stable and closed off once its neighbour has gone."
      },
      {
        "type": "h2",
        "text": "Say how the building is used"
      },
      {
        "type": "p",
        "text": "Tell us whether the remaining part will be occupied or in use while work is under way. That affects working hours, access routes, protection against dust and noise, and the order in which the work is done."
      },
      {
        "type": "h2",
        "text": "Does partial demolition need a permit in Dubai?"
      },
      {
        "type": "p",
        "text": "Yes. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) treats demolition as construction works and says no construction works may be carried out without a permit (Articles 3 and 4). It makes no exception for demolishing only part of a building. Dubai Municipality lists a “Permit to Carry Out Demolition Works” among [its services](https://www.dm.gov.ae/dubai-municipality-services/), described as covering full or partial demolition."
      },
      {
        "type": "p",
        "text": "The permit comes from the authority that regulates your plot. Our guide to the [demolition permit in Dubai](/blog/demolition-permit-dubai) explains who applies and what is usually asked for. The same applies when [removing an unauthorised extension](/blog/remove-unauthorised-extension-dubai)."
      },
      {
        "type": "h2",
        "text": "How is the part that stays protected?"
      },
      {
        "type": "p",
        "text": "Through planning before anything comes down. A structural engineer should assess how the remaining structure will stay stable once the adjoining part is removed, and whether temporary supports are needed during the work. The cut line, the sequence and the protection measures then go into the method statement. Below ground, see [demolishing a building with a basement](/blog/demolishing-building-with-basement-dubai)."
      },
      {
        "type": "p",
        "text": "Local Order No. 3 of 1999 deals with the safety of workers, passers-by and neighbouring property, and makes the contractor and the supervising engineer jointly liable for the work (Articles 16 and 19). Our guide to the [demolition method statement](/blog/demolition-method-statement-dubai) explains what that document covers."
      },
      {
        "type": "h2",
        "text": "Include the waste"
      },
      {
        "type": "p",
        "text": "Say whether construction waste collection, transportation and disposal should be part of the job. When the works finish, the contractor must remove the debris and construction waste (Local Order No. 3 of 1999, Article 24). See our [construction waste collection service](/services/construction-waste-collection-transportation-disposal) and [planning for construction waste](/blog/planning-for-construction-waste)."
      },
      {
        "type": "h2",
        "text": "Partial demolition checklist"
      },
      {
        "type": "ul",
        "items": [
          "What comes down, and what stays",
          "Where the boundary sits: a wall, a floor level or a column line",
          "Whether the remaining part will be in use during the work",
          "An engineer’s assessment of how the remaining structure stays stable",
          "The permit, from the authority that regulates the plot",
          "Who collects the waste, and when the site must be clear"
        ]
      },
      {
        "type": "p",
        "text": "Call or WhatsApp us with the location, photos and a description of what stays and what goes. Our guide to [what to include in a demolition enquiry](/blog/what-to-include-in-a-demolition-enquiry) covers the rest."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Local Order No. (3) of 1999 Regulating Construction Works, Articles 3, 4, 16, 19 and 24 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Municipality, services list (demolition works permit)",
            "url": "https://www.dm.gov.ae/dubai-municipality-services/",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
  {
    "slug": "taking-down-a-false-ceiling",
    "title": "Taking down a false ceiling during a refit",
    "category": "Removal",
    "excerpt": "What to plan when a false ceiling comes down during a refit: how much is removed, what sits above it, the ceiling type and whether approval is needed.",
    "answer": "When a false ceiling comes down during a refit, say whether all of it or only some areas are being removed, what sits above it, such as lighting, ducts, sprinklers and detectors, and whether any of that stays, and what other interior work follows. In larger offices and shops in Dubai, ceiling works may fall under a decoration works or fit-out permit, so check before work starts.",
    "image": "/media/blog-ceiling.jpg",
    "imageAlt": "Exposed concrete ceiling slab with part of a suspended ceiling grid still in place",
    "publishedAt": "2026-11-28",
    "updatedAt": "2026-12-10",
    "relatedServices": [
      "ceiling-and-false-ceiling-removal",
      "interior-demolition-and-strip-out",
      "wall-and-partition-demolition"
    ],
    "body": [
      {
        "type": "p",
        "text": "False ceilings are often one of the first things to come down in a refit. A little planning makes the rest of the work easier (for cornices and decorative ceilings, see [removing decorative gypsum](/blog/decorative-gypsum-ceiling-cornice-removal)). This guide is for office tenants, facility managers and homeowners replacing or removing a ceiling."
      },
      {
        "type": "p",
        "text": "For the work itself, see our [ceiling and false ceiling removal service](/services/ceiling-and-false-ceiling-removal)."
      },
      {
        "type": "h2",
        "text": "All of it, or part of it?"
      },
      {
        "type": "p",
        "text": "Say whether the whole ceiling is being removed or only certain areas, and mark where removal stops. A plan or a photo with the area marked is the clearest way to show it. For tall rooms and stairwells, see [removing ceilings in double-height spaces](/blog/double-height-ceiling-removal)."
      },
      {
        "type": "p",
        "text": "If part of the ceiling stays, say what condition its edge should be left in, so the new ceiling can meet it."
      },
      {
        "type": "h2",
        "text": "What is above it?"
      },
      {
        "type": "p",
        "text": "If the ceiling is coming down because of a leak, see [removing a water-damaged false ceiling](/blog/water-damaged-false-ceiling-removal) first. Otherwise, mention anything you know about what sits above or in the ceiling, or inside [bulkheads and coves](/blog/gypsum-bulkhead-cove-ceiling-removal): lighting, air-conditioning ducts and diffusers, cabling, and fire-safety equipment such as sprinklers and smoke detectors. Say whether any of it should stay in place."
      },
      {
        "type": "h3",
        "text": "Can a ceiling come down without touching the services above?"
      },
      {
        "type": "p",
        "text": "Often, but only if they are identified first. Items fixed to or through the ceiling, such as lights, diffusers, sprinkler heads and detectors, have to be disconnected, supported or removed by the right trade before the ceiling around them comes down. Tell building management before any fire-safety equipment is affected."
      },
      {
        "type": "h2",
        "text": "Do gypsum and grid ceilings come down differently?"
      },
      {
        "type": "p",
        "text": "They are built differently, so say which you have. A [grid ceiling](/blog/tile-and-grid-ceiling-removal-planning) has lay-in tiles sitting in a suspended metal grid. A gypsum ceiling, also called plasterboard or drywall, is made of boards fixed to a hidden frame and finished to a smooth surface. Many spaces have both, for example a grid in open areas and gypsum around the edges or in feature areas; kitchens and bathrooms often have [metal or PVC panel ceilings](/blog/timber-metal-pvc-panel-ceiling-removal)."
      },
      {
        "type": "p",
        "text": "A photo of the ceiling, ideally with one tile lifted or an access panel open, is the quickest way to show what is there."
      },
      {
        "type": "h2",
        "text": "Does an office ceiling change need a permit?"
      },
      {
        "type": "p",
        "text": "It can. For offices, shops and other commercial units larger than 100 square metres, Dubai Municipality requires a decoration works permit for decoration works ([Administrative Resolution No. (85) of 2019](https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html)), applied for by an approved contractor. The resolution does not list ceilings by name, but [Gulf News reported](https://gulfnews.com/uae/want-to-change-home-decor-in-dubai-you-may-need-this-permit-from-dubai-municipality-1.96093294) in 2023 that the permit covers suspended ceilings. In Dubai Development Authority (DDA) areas, interior works go through DDA’s [fit-out permit](https://dda.gov.ae/en/planning-development/construction/permits-nocs)."
      },
      {
        "type": "p",
        "text": "Our guide to the [decoration works permit](/blog/decoration-works-permit-dubai) explains who applies and which units are exempt. In apartments, building management sets the procedure: see [renovating an apartment in Dubai: the approvals you need](/blog/apartment-renovation-approval-dubai)."
      },
      {
        "type": "h2",
        "text": "What comes next?"
      },
      {
        "type": "p",
        "text": "If partitions, floors or other finishes are also being removed, describe the whole job so it can be planned together. If the ceiling is not being replaced, see [removing a false ceiling for an exposed ceiling](/blog/false-ceiling-removal-exposed-ceiling). See [interior demolition and strip-out](/services/interior-demolition-and-strip-out) and [wall and partition demolition](/services/wall-and-partition-demolition)."
      },
      {
        "type": "h2",
        "text": "False ceiling checklist"
      },
      {
        "type": "ul",
        "items": [
          "Which areas come down, and where removal stops",
          "What sits above or in the ceiling, and what stays",
          "Whether the ceiling is a grid, gypsum or both",
          "Any permit or building management approval needed",
          "What other interior work follows",
          "Whether the waste should be collected"
        ]
      },
      {
        "type": "p",
        "text": "Call or WhatsApp us with the location, the approximate area and photos of the ceiling. Our guide to [what to include in a demolition enquiry](/blog/what-to-include-in-a-demolition-enquiry) covers the rest."
      },
      {
        "type": "p",
        "text": "This guide is general information, not legal advice. Laws and procedures change, so confirm the current position with your landlord, building management or the relevant authority before work starts."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "sources",
        "items": [
          {
            "label": "Administrative Resolution No. (85) of 2019 Concerning the Licensing of Decoration Works, Articles 1 and 2 (Dubai Legislation Portal)",
            "url": "https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Administrative%20Resolution%20No.%20%2885%29%20of%202019.html",
            "checked": "December 2026"
          },
          {
            "label": "Dubai Development Authority, Construction permits and NOCs (Fit-Out Permit)",
            "url": "https://dda.gov.ae/en/planning-development/construction/permits-nocs",
            "checked": "December 2026"
          },
          {
            "label": "Gulf News, Dubai Municipality permit for units over 100 sqm (news context, 2023)",
            "url": "https://gulfnews.com/uae/want-to-change-home-decor-in-dubai-you-may-need-this-permit-from-dubai-municipality-1.96093294",
            "checked": "December 2026"
          }
        ]
      }
    ]
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function readingMinutes(post: Post) {
  const words = post.body
    .map((b) => (b.type === 'ul' || b.type === 'ol' ? b.items.map(plainText).join(' ') : b.type === 'sources' ? '' : plainText(b.text)))
    .join(' ')
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
