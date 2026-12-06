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
        "text": "The same law says the landlord provides the approvals a tenant needs for decoration works that do not affect the structure (Article 18). It asks the tenant to hand the property back in the condition it was received, apart from normal wear and tear (Article 21), and says a tenant may not remove improvements they have made unless this has been agreed with the landlord (Article 23). Together, these mean that whether a partition you added should stay or go is something to agree with the landlord, not to decide alone."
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
        "text": "Ask the building management or owners association what it needs from you before work starts, for example a no-objection certificate (NOC) or a contractor access permit, and which hours work is allowed."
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
        "text": "The resolution does not mention partitions by name. [Gulf News reported](https://gulfnews.com/uae/want-to-change-home-decor-in-dubai-you-may-need-this-permit-from-dubai-municipality-1.96093294) that Dubai Municipality’s permit for units over 100 square metres covers internal partitions, suspended ceilings and flooring. Ask your contractor or the authority whether your job falls under it."
      },
      {
        "type": "p",
        "text": "In areas regulated by the Dubai Development Authority (DDA), interior works go through DDA’s own [permits and NOCs](https://dda.gov.ae/en/planning-development/construction/permits-nocs). DDA’s fit-out permit is applied for by the contractor (checked December 2026)."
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
        "text": "Find the approved drawings for the unit before work starts, so everyone agrees what the finished space should look like. Removing a partition usually leaves marks where it met the floor, walls and ceiling. Agree in advance who makes these good, and to what standard."
      },
      {
        "type": "h2",
        "text": "Is it a partition or part of the structure?"
      },
      {
        "type": "p",
        "text": "Only a qualified structural engineer can confirm this. A wall that looks like a light partition may carry load, or hide pipes, cables or ducts. Under Law No. 6 of 2019, structural walls are common parts of the building, so removing one is never a decision for a single owner or tenant. Do not start removal until the wall has been checked."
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
        "text": "This guide is for villa and building owners, developers, consultants and project managers planning a full or partial demolition in Dubai. It explains who issues a demolition permit, who applies and what is usually asked for, using the official sources listed at the end. Fees and processing times change, so check them on the authority’s website when you apply."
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
        "text": "Yes. [Local Order No. (3) of 1999](https://dlp.dubai.gov.ae/Legislation%20Reference/Local%20Order%20No.%20%283%29%20of%201999%20Regulating%20Construction%20Works.html) defines construction works to include demolition, as well as building, maintenance, additions and modifications (Article 3), and says no construction works may be carried out without a permit (Article 4). The order also requires contractors to be licensed."
      },
      {
        "type": "p",
        "text": "This covers partial demolition too. Dubai Municipality (DM) lists a “Permit to Carry Out Demolition Works” among [its services](https://www.dm.gov.ae/dubai-municipality-services/), described as covering full or partial demolition. Read the current service card on the DM portal before applying. If only part of a building is coming down, see [partial demolition: when part of a building stays](/blog/partial-demolition)."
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
          "A method statement, with a health, safety and environment (HSE) plan, an emergency plan and risk assessments",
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
        "text": "Local Order No. 3 of 1999 places clear duties on the people doing the work. Articles 12, 16 and 19 deal with a security deposit, the safety of workers, passers-by and neighbouring property, and the joint liability of the contractor and the supervising engineer. This is one reason authorities ask for a study of the impact on neighbouring buildings before demolition starts."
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
          "Arrange the utility NOCs, from DEWA and the telecom provider at least.",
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
    slug: 'what-to-include-in-a-demolition-enquiry',
    title: 'What to include in a demolition enquiry',
    category: 'Planning',
    excerpt: 'The plain details that make a first conversation about demolition or removal quicker and more useful.',
    answer: "A useful demolition enquiry covers five things: where the property is in Dubai and what type it is, what needs to come out and what stays, roughly how big the area is, whether the waste must be collected, and any date you are working to. Photos help, and drawings are optional.",
    image: '/media/blog-enquiry.jpg',
    imageAlt: 'Architectural floor plan and pencils on a concrete surface',
    publishedAt: '2026-11-28',
    updatedAt: '2026-12-02',
    relatedServices: ['interior-demolition-and-strip-out', 'partial-and-complete-building-demolition', 'construction-waste-collection-transportation-disposal'],
    body: [
      { type: 'p', text: 'A clear enquiry makes the first conversation about a demolition or removal job quicker and more useful. You do not need drawings to start. A few plain details go a long way.' },
      { type: 'h2', text: 'Where the work is' },
      { type: 'p', text: 'Give the area or community in Dubai and the type of property: an apartment, a villa, an office, a shop or a whole building. Mention anything about access, such as work on an upper floor, in an occupied building, or on a site with little space for vehicles.' },
      { type: 'h2', text: 'What needs to come out' },
      { type: 'p', text: 'Describe what should be removed and, just as importantly, what should stay. “Remove the floor tiles in the kitchen and both bathrooms, keep the wall tiles” is far more useful than “tile removal”.' },
      { type: 'p', text: 'If you are not sure whether a wall is a partition or part of the structure, say so rather than guessing.' },
      { type: 'h2', text: 'How big the job is' },
      { type: 'p', text: 'Rough room sizes, floor areas or the number of rooms all help. If you have photos, mention it in your enquiry.' },
      { type: 'h2', text: 'What happens to the waste' },
      { type: 'p', text: 'Removal and demolition produce construction waste. Say whether you need it collected, transported and disposed of as well, or whether someone else is handling it.' },
      { type: 'h2', text: 'Timing' },
      { type: 'p', text: 'If you are working towards a handover, a fit-out start or a lease date, include it.' },
      { type: 'h2', text: 'A short checklist' },
      { type: 'ul', items: ['Location in Dubai and type of property', 'What comes out, and what stays', 'Approximate size of the area', 'Whether waste collection is needed', 'Any date you are working to'] },
    ],
  },
  {
    slug: 'strip-out-or-demolition',
    title: 'Strip-out or demolition: which does your project need?',
    category: 'Planning',
    excerpt: 'The difference between clearing an interior and taking down structure, and why it matters when you describe a job.',
    answer: "A strip-out removes what is fitted inside a space, such as finishes, ceilings, partitions and fixtures, and the building stays. Demolition takes down structure, such as a roof, a wing or a whole building. Many projects need both. If you are unsure, describe the end result you need.",
    image: '/media/blog-stripout.jpg',
    imageAlt: 'View through a doorway from a stripped concrete interior to open sky',
    publishedAt: '2026-11-28',
    updatedAt: '2026-12-02',
    relatedServices: ['interior-demolition-and-strip-out', 'wall-and-partition-demolition', 'partial-and-complete-building-demolition'],
    body: [
      { type: 'p', text: 'The two words are often used loosely, but they describe different jobs. Using the right one in an enquiry saves time on both sides.' },
      { type: 'h2', text: 'A strip-out clears the inside' },
      { type: 'p', text: 'A strip-out removes what has been fitted inside a space: finishes, ceilings, partitions and fittings. The building itself stays. It is usually the first step before a refit or before a space is handed back.' },
      { type: 'h2', text: 'Demolition takes down structure' },
      { type: 'p', text: 'Demolition removes part of a building, such as a roof or a wing, or the whole structure. It changes the building rather than just emptying it.' },
      { type: 'h2', text: 'When a job is both' },
      { type: 'p', text: 'Many projects combine the two: an interior is stripped out, then selected walls or a roof come down. If that is your situation, describe each part separately.' },
      { type: 'h2', text: 'If you are not sure' },
      { type: 'p', text: 'Describe the end result you need, for example “an empty shell ready for a new fit-out” or “the rear extension removed”, and choose “Not sure yet” on the enquiry form.' },
    ],
  },
  {
    slug: 'before-marble-and-granite-come-up',
    title: 'Before marble and granite come up',
    category: 'Removal',
    excerpt: 'Questions worth settling before natural stone is removed: what is being replaced, what stays, and where the stone goes.',
    answer: "Before marble or granite is removed, settle four things: what will replace it, exactly where removal stops, which surfaces are involved (floors, walls, stairs, thresholds), and whether the removed stone should be collected and disposed of as part of the same job.",
    image: '/media/blog-marble.jpg',
    imageAlt: 'White marble tile meeting a strip of bare screed',
    publishedAt: '2026-11-28',
    updatedAt: '2026-12-02',
    relatedServices: ['marble-and-granite-removal', 'floor-and-wall-tile-removal', 'construction-waste-collection-transportation-disposal'],
    body: [
      { type: 'p', text: 'Marble and granite are heavy, durable and usually well bonded. A few decisions made before work starts make the job simpler to plan.' },
      { type: 'h2', text: 'What is being replaced?' },
      { type: 'p', text: 'Knowing what will go down afterwards helps define how far the removal needs to go and what condition the surface should be left in.' },
      { type: 'h2', text: 'What stays?' },
      { type: 'p', text: 'Stone often continues from one area into another, for example from a hallway into a living room. Mark clearly where removal stops.' },
      { type: 'h2', text: 'Floors, walls or both?' },
      { type: 'p', text: 'Stone on walls, stairs and thresholds is handled differently from floor slabs. List every surface involved.' },
      { type: 'h2', text: 'Where does the stone go?' },
      { type: 'p', text: 'Removed stone becomes construction waste. Decide early whether it should be collected and disposed of as part of the same job.' },
    ],
  },
  {
    slug: 'planning-for-construction-waste',
    title: 'Planning for construction waste before work starts',
    category: 'Construction waste',
    excerpt: 'Why it helps to decide early who collects, transports and disposes of the waste a demolition produces.',
    answer: "Plan demolition waste before work starts. Decide who collects it, check site access and building rules for loading, give a rough idea of the volume by describing what is being removed, and set the date the site must be clear by.",
    image: '/media/blog-waste.jpg',
    imageAlt: 'Small pile of broken concrete on a swept floor inside an empty building',
    publishedAt: '2026-11-28',
    updatedAt: '2026-12-02',
    relatedServices: ['construction-waste-collection-transportation-disposal', 'interior-demolition-and-strip-out', 'partial-and-complete-building-demolition'],
    body: [
      { type: 'p', text: 'Every removal or demolition job leaves material behind. Deciding how it will be handled before work starts avoids delays once it does.' },
      { type: 'h2', text: 'Decide who is responsible' },
      { type: 'p', text: 'The waste can be collected by the same team that carries out the demolition, or by someone else. Either way, agree it up front.' },
      { type: 'h2', text: 'Think about the site' },
      { type: 'p', text: 'Access, space for loading and building rules all affect how waste leaves a site. Mention anything you know about these in your enquiry.' },
      { type: 'h2', text: 'Give a rough idea of volume' },
      { type: 'p', text: 'A description of what is being removed, such as “three bathrooms of wall and floor tiles” or “a two-storey rear extension”, is enough to start the conversation.' },
      { type: 'h2', text: 'Set a date' },
      { type: 'p', text: 'If the site needs to be clear by a particular date, include it.' },
    ],
  },
  {
    slug: 'partial-demolition',
    title: 'Partial demolition: when part of a building stays',
    category: 'Demolition',
    excerpt: 'How to describe a job where some of a structure is kept and the rest comes down.',
    answer: "For partial demolition, describe what stays as clearly as what goes. Say where the boundary sits (a wall, a floor level or a column line), whether the remaining part will be in use during the work, and whether the waste should be collected.",
    image: '/media/blog-partial.jpg',
    imageAlt: 'Concrete building with one wing removed beside an open, level plot',
    publishedAt: '2026-11-28',
    updatedAt: '2026-12-02',
    relatedServices: ['partial-and-complete-building-demolition', 'roof-demolition', 'construction-waste-collection-transportation-disposal'],
    body: [
      { type: 'p', text: 'Partial demolition removes one part of a building while the rest remains. Because something is being kept, the description of the job matters more than usual.' },
      { type: 'h2', text: 'Name what stays' },
      { type: 'p', text: 'Describe the part of the building that must remain, not just the part that is coming down.' },
      { type: 'h2', text: 'Describe the boundary' },
      { type: 'p', text: 'Where does the removed part meet the part that stays? A wall, a floor level or a column line? Drawings help if you have them.' },
      { type: 'h2', text: 'Say how the building is used' },
      { type: 'p', text: 'Tell us whether the remaining part will be occupied or in use while work is under way.' },
      { type: 'h2', text: 'Include the waste' },
      { type: 'p', text: 'Say whether construction waste collection, transportation and disposal should be part of the job.' },
    ],
  },
  {
    slug: 'taking-down-a-false-ceiling',
    title: 'Taking down a false ceiling during a refit',
    category: 'Removal',
    excerpt: 'What to think about when a false ceiling is removed as part of a wider interior project.',
    answer: "When a false ceiling comes down during a refit, say whether all of it or only some areas are being removed, what sits above it (lighting, ducts and other services) and whether any of that stays, and what other interior work follows, so everything can be planned together.",
    image: '/media/blog-ceiling.jpg',
    imageAlt: 'Exposed concrete ceiling slab with part of a suspended ceiling grid still in place',
    publishedAt: '2026-11-28',
    updatedAt: '2026-12-02',
    relatedServices: ['ceiling-and-false-ceiling-removal', 'interior-demolition-and-strip-out', 'wall-and-partition-demolition'],
    body: [
      { type: 'p', text: 'False ceilings are often one of the first things to come down in a refit. A little planning makes the rest of the work easier.' },
      { type: 'h2', text: 'All of it, or part of it?' },
      { type: 'p', text: 'Say whether the whole ceiling is being removed or only certain areas, and mark where removal stops.' },
      { type: 'h2', text: 'What is above it?' },
      { type: 'p', text: 'Mention anything you know about what sits above the ceiling, such as lighting, ducts or other services, and whether any of it should stay.' },
      { type: 'h2', text: 'What comes next?' },
      { type: 'p', text: 'If partitions, floors or other finishes are also being removed, describe the whole job so it can be planned together.' },
    ],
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
