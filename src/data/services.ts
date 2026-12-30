import type { ServiceItem, ServiceSlug } from '@/types/services';

export const SERVICES: ServiceItem[] = [
  {
    id: 'corporate-branding',
    index: '01',
    slug: 'corporate-branding',
    name: 'Corporate Branding',
    shortName: 'Branding',
    headline: 'Architectural Brand Presence Across Spaces & Fleets.',
    tagline: 'Indoor, outdoor, retail, mall & vehicle branding engineered for visual continuity.',
    shortDescription:
      'Complete indoor and outdoor corporate branding from reception walls and glass graphics to retail rollouts and commercial vehicle wraps.',
    overview:
      'Physical branding translates an organisation’s visual identity into the environments where customers, partners, and teams interact every day. From IT office interiors and retail storefronts along Pune’s commercial corridors to multi-site promotional rollouts, Umesh Enterprises manages material selection, colour matching, print production, and clean on-site execution under one workflow.',
    artDirectionTheme: 'architectural',
    heroImage: '/media/services/corporate-branding.webp',
    heroImageAlt: 'Architectural corporate office branding and environmental wall graphics concept visual',
    previewCaption: 'Concept Visual — Environmental Office & Retail Branding',
    isConceptVisual: true,
    offerings: [
      'Corporate office branding',
      'Indoor branding',
      'Outdoor branding',
      'Retail store branding',
      'Mall branding',
      'Vehicle branding',
      'Window graphics',
      'Promotional branding'
    ],
    applications: [
      'Corporate receptions, boardrooms & workplace corridors',
      'Retail storefronts, display windows & seasonal promotions',
      'Shopping mall atriums, pillar wraps & directional totems',
      'Commercial fleet, delivery vans & service vehicle graphics',
      'Frosted, perforated (one-way vision) & full-colour glass films'
    ],
    materials: [
      'Cast & polymeric vinyl films',
      'Frosted & etched architectural glass vinyl',
      'One-way vision perforated media',
      'Rigid ACP & foam board substrates'
    ],
    industries: ['Corporate & IT', 'Retail', 'Real Estate', 'Hospitality', 'Advertising & Events'],
    process: [
      {
        step: '01',
        title: 'Site Assessment & Measurement',
        description: 'Inspect wall surfaces, glass spans, lighting angles, and viewing distances before specifying substrates.'
      },
      {
        step: '02',
        title: 'Visual Layout & Colour Calibration',
        description: 'Scale brand guidelines accurately to physical elevations with Pantone/CMYK test proofs.'
      },
      {
        step: '03',
        title: 'Print & Finishing',
        description: 'Produce high-resolution graphics with protective matte or gloss lamination suited to indoor or outdoor exposure.'
      },
      {
        step: '04',
        title: 'Clean Site Execution',
        description: 'Install bubble-free, edge-sealed graphics scheduled around your office or store operating hours.'
      }
    ],
    faqs: [
      {
        question: 'Do you handle both design adaptation and physical installation for office branding?',
        answer:
          'Yes. We support the complete workflow—taking existing brand guidelines or creating new visual concepts, printing and fabricating components, and completing on-site installation in Pune and surrounding areas.'
      },
      {
        question: 'Can window graphics allow daylight inside while showing branding outside?',
        answer:
          'Yes. Depending on privacy and visibility needs, we use frosted films, cut vinyl lettering, or perforated one-way vision films tailored to glass facades.'
      },
      {
        question: 'Are fleet and vehicle graphics suitable for Pune weather conditions?',
        answer:
          'We match film grade and protective overlaminate to vehicle contours and outdoor sun exposure so edges remain secure and colours stay legible.'
      }
    ],
    relatedSlugs: ['signage-solutions', 'graphic-design', 'installation'],
    seoTitle: 'Corporate Branding Services in Pune | Office, Retail & Vehicle Branding',
    seoDescription:
      'End-to-end corporate office branding, retail and mall branding, window graphics, and vehicle branding in Pune by Umesh Enterprises since 2011.'
  },
  {
    id: 'signage-solutions',
    index: '02',
    slug: 'signage-solutions',
    name: 'Signage Solutions',
    shortName: 'Signage',
    headline: 'Dimensional Signage Built for Daylight Clarity & Night Illumination.',
    tagline: '2D, 3D, LED, acrylic, industrial safety & reflective signage fabricated with precision.',
    shortDescription:
      'Custom 2D, 3D, and LED illuminated signage, acrylic displays, commercial boards, and compliant industrial safety and reflective signage.',
    overview:
      'Signage is physical architecture in miniature: structural returns, light diffusion, edge finishing, and weatherproof mounting must work together seamlessly. Whether fabricating glowing 3D reception letters, external commercial fascia boards, or high-visibility industrial safety and reflective signs, we engineer each assembly for long-term structural clarity.',
    artDirectionTheme: 'illumination',
    heroImage: '/media/hero/hero-signage.webp',
    heroImageAlt: 'Backlit 3D brushed metal and acrylic architectural signage concept visual',
    previewCaption: 'Concept Visual — 3D LED & Brushed Metal Signage',
    isConceptVisual: true,
    offerings: [
      '2D signage',
      '3D signage',
      'LED signage',
      'Acrylic signage',
      'Industrial safety signage',
      'Reflective signage',
      'Commercial signage'
    ],
    applications: [
      'Corporate lobby 3D logos and dimensional reception lettering',
      'Illuminated exterior fascia & showroom name boards',
      'Wayfinding, floor directories & architectural door plates',
      'Factory floor hazard, PPE & directional safety signage',
      'High-visibility reflective perimeter and campus signage'
    ],
    materials: [
      'Cast acrylic sheets (clear, opal & pigmented)',
      'Aluminium Composite Panel (ACP) backing',
      'Brushed stainless steel & metal returns',
      'Engineering & high-intensity reflective vinyl'
    ],
    industries: ['Corporate & IT', 'Manufacturing', 'Real Estate', 'Retail', 'Education'],
    process: [
      {
        step: '01',
        title: 'Elevation & Proportion Study',
        description: 'Determine letter stroke weight, depth, viewing height, and daytime/evening contrast.'
      },
      {
        step: '02',
        title: 'Precision Cutting & Forming',
        description: 'Laser-cut faces and route backing substrates to exact vector tolerances.'
      },
      {
        step: '03',
        title: 'LED Integration & Bench Test',
        description: 'Assemble lighting modules and test uniform diffusion, brightness, and wiring safety.'
      },
      {
        step: '04',
        title: 'Structural Wall Mounting',
        description: 'Install using template jigs, concealed studs, or standoffs for dead-level alignment.'
      }
    ],
    faqs: [
      {
        question: 'What is the difference between front-lit and backlit (halo) LED signage?',
        answer:
          'Front-lit letters illuminate through a translucent acrylic face for maximum visibility from afar, while backlit halo signage casts light behind solid metal or opaque faces onto the wall for an architectural glow.'
      },
      {
        question: 'Do you fabricate industrial safety and reflective signs for factories?',
        answer:
          'Yes. We produce durable hazard, mandatory PPE, fire exit, and reflective yard signage tailored for manufacturing plants and warehouses.'
      },
      {
        question: 'Can you match custom brand typography in 3D acrylic or metal?',
        answer:
          'Yes. Using vector artwork, our laser cutting and routing workflows reproduce custom logotypes and letterforms accurately.'
      }
    ],
    relatedSlugs: ['routing-laser-cutting', 'corporate-branding', 'installation'],
    seoTitle: '3D, LED & Acrylic Signage Manufacturers in Pune | Umesh Enterprises',
    seoDescription:
      'Custom 2D, 3D, LED, acrylic, commercial, reflective, and industrial safety signage in Pune manufactured and installed by Umesh Enterprises.'
  },
  {
    id: 'printing-solutions',
    index: '03',
    slug: 'printing-solutions',
    name: 'Printing Solutions',
    shortName: 'Printing',
    headline: 'Commercial Print From Single-Batch Digital to High-Volume Offset.',
    tagline: 'UV, latex, eco-solvent, offset, sublimation, digital colour & variable data printing.',
    shortDescription:
      'Comprehensive commercial printing covering rigid UV boards, eco-solvent & latex displays, small-quantity digital colour print, offset runs, and variable data.',
    overview:
      'Umesh Enterprises bridges large-format display printing and precision commercial print under one roof. From urgent small-quantity digital colour brochures and business cards to crisp UV flatbed prints, latex indoor graphics, sublimation, offset stationery, newsletters, and personalised variable-data runs, we calibrate paper stocks and substrates to match your communication purpose.',
    artDirectionTheme: 'printflow',
    heroImage: '/media/hero/hero-printing.webp',
    heroImageAlt: 'Large-format commercial UV printing on rigid substrate concept visual',
    previewCaption: 'Concept Visual — Wide-Format UV & Commercial Print',
    isConceptVisual: true,
    offerings: [
      'UV printing',
      'Latex printing',
      'Eco-solvent printing',
      'Offset printing',
      'Sublimation printing',
      'Digital colour printing',
      'Variable data printing',
      'Brochure printing',
      'Business card printing',
      'Newsletter printing',
      'Banner printing',
      'Promotional printing'
    ],
    applications: [
      'Short-run & high-volume corporate brochures, catalogues & newsletters',
      'Business cards, letterheads, forms & customised print collateral',
      'Personalised certificates, IDs, mailers & serialised variable data print',
      'Rigid board UV prints, exhibition backdrops & indoor latex wall media',
      'Outdoor banners, hoardings, standees & promotional displays'
    ],
    materials: [
      'Coated art paper, matte cards & textured stocks',
      'Self-adhesive vinyl, backlit film & canvas',
      'Sunboard, foamex, acrylic & rigid display panels',
      'Sublimation transfer media & promotional textiles'
    ],
    industries: ['Corporate & IT', 'Education', 'Hospitality', 'Retail', 'Advertising & Events'],
    process: [
      {
        step: '01',
        title: 'Pre-Press Artwork Audit',
        description: 'Verify bleed, colour space, DPI resolution, and overprint settings before production.'
      },
      {
        step: '02',
        title: 'Technology & Stock Matching',
        description: 'Select digital, offset, UV, latex, or eco-solvent output based on run size, surface, and durability.'
      },
      {
        step: '03',
        title: 'Controlled Production',
        description: 'Run calibrated colour output with consistent registration across every sheet or roll.'
      },
      {
        step: '04',
        title: 'Finishing & Dispatch',
        description: 'Complete trimming, creasing, lamination, binding, or rigid mounting ready for delivery or installation.'
      }
    ],
    faqs: [
      {
        question: 'Do you support small-quantity digital printing as well as bulk offset orders?',
        answer:
          'Yes. Small-quantity digital colour printing is ideal for urgent pitches, custom newsletters, and short runs, while offset printing optimises cost per unit for large volumes.'
      },
      {
        question: 'When should I choose UV or latex printing over eco-solvent printing?',
        answer:
          'UV printing excels directly on rigid sheets and textured display boards with instant curing, latex suits odour-sensitive indoor corporate environments, and eco-solvent delivers vibrant flexible outdoor and vehicle vinyls.'
      },
      {
        question: 'What is variable data printing used for?',
        answer:
          'Variable data printing allows names, serial numbers, QR codes, or personalised details to change on every printed piece without slowing down production.'
      }
    ],
    relatedSlugs: ['graphic-design', 'corporate-branding', 'signage-solutions'],
    seoTitle: 'Commercial, UV, Offset & Digital Printing Services in Pune',
    seoDescription:
      'UV printing, latex, eco-solvent, offset, sublimation, digital colour, variable data, brochures & business card printing in Pune.'
  },
  {
    id: 'graphic-design',
    index: '04',
    slug: 'graphic-design',
    name: 'Graphic Design',
    shortName: 'Design',
    headline: 'Visual Systems Engineered to Print & Fabricate Cleanly.',
    tagline: 'Logos, brochures, stationery & print-ready artwork built with production discipline.',
    shortDescription:
      'Brand identity graphics, brochure and leaflet layouts, corporate stationery, and print-ready vector artwork engineered for real-world fabrication.',
    overview:
      'Great design fails if it breaks on press or cannot be cut cleanly in acrylic and metal. Because our design desk sits beside our printing and fabrication floor, every logo, brochure grid, stationery suite, and large-format campaign layout is crafted with true bleed tolerances, vector precision, material contrast, and ink behaviour built in from the very first sketch.',
    artDirectionTheme: 'stationery',
    heroImage: '/media/services/graphic-design.webp',
    heroImageAlt: 'Print design specimens, stationery and material swatch samples concept visual',
    previewCaption: 'Concept Visual — Identity & Print-Ready Artwork',
    isConceptVisual: true,
    offerings: [
      'Logo designing',
      'Brochure designing',
      'Leaflet designing',
      'Business card designing',
      'Office stationery designing',
      'Corporate branding artwork',
      'Print-ready artwork preparation'
    ],
    applications: [
      'Company logotypes & scalable vector identity marks',
      'Multi-page corporate profiles, product catalogues & sales brochures',
      'Promotional flyers, event leaflets & retail inserts',
      'Cohesive business cards, letterheads, envelopes & folders',
      'Pre-press conversion and die-line setup for existing client files'
    ],
    materials: [
      'Vector cut-paths & CNC/laser die-lines',
      'CMYK print-calibrated layout specifications',
      'Physical paper & finish mockups'
    ],
    industries: ['Corporate & IT', 'Real Estate', 'Architecture & Interiors', 'Retail', 'Education'],
    process: [
      {
        step: '01',
        title: 'Brief & Brand Understanding',
        description: 'Align on audience, tone, physical formats, and printing or signage end-use.'
      },
      {
        step: '02',
        title: 'Typographic & Layout Exploration',
        description: 'Develop structured visual directions with clear hierarchy and optical alignment.'
      },
      {
        step: '03',
        title: 'Refinement & Proofing',
        description: 'Iterate layouts, verify copy accuracy, and check material/finish contrast.'
      },
      {
        step: '04',
        title: 'Production File Handoff',
        description: 'Deliver outlined vector masters, bleed-ready PDFs, and cut-ready fabrication files.'
      }
    ],
    faqs: [
      {
        question: 'Can you prepare print-ready artwork from our existing drafts or low-res logos?',
        answer:
          'Yes. We redraw and vectorise artwork where needed, set proper bleeds, colour profiles, and die-lines so files print and cut cleanly without distortion.'
      },
      {
        question: 'Do you design both digital brand collateral and physical signage artwork?',
        answer:
          'Yes. Our graphic design work spans stationery and brochures as well as scaled environmental wall graphics and 3D signage elevation drawings.'
      }
    ],
    relatedSlugs: ['printing-solutions', 'corporate-branding', 'routing-laser-cutting'],
    seoTitle: 'Graphic Design & Print-Ready Artwork Services in Pune',
    seoDescription:
      'Logo design, brochures, leaflets, business cards, office stationery, and production-ready branding artwork in Pune by Umesh Enterprises.'
  },
  {
    id: 'routing-laser-cutting',
    index: '05',
    slug: 'routing-laser-cutting',
    name: 'Routing & Laser Cutting',
    shortName: 'Routing & Laser',
    headline: 'Micron-Level Cut Geometry for Dimensional Fabrication.',
    tagline: 'Precision CNC routing, laser cutting, custom cutouts & signage component fabrication.',
    shortDescription:
      'Accurate CNC routing and laser cutting for custom shapes, intricate jaali or stencil profiles, acrylic letter faces, and signage components.',
    overview:
      'Clean edges separate ordinary signs from architectural installations. Our routing and laser cutting services convert digital CAD and vector paths into repeatable, burr-free dimensional components—whether intricate acrylic letterforms, thick structural backplates, custom decorative panels, or exact jig templates for on-site mounting.',
    artDirectionTheme: 'precision',
    heroImage: '/media/hero/hero-laser.webp',
    heroImageAlt: 'Precision CNC laser cutting head slicing acrylic sheet concept visual',
    previewCaption: 'Concept Visual — Precision Laser & CNC Routing',
    isConceptVisual: true,
    offerings: [
      'Routing services',
      'Laser cutting',
      'Custom cut-out shapes',
      'Signage component cutting',
      'Precision design cutting'
    ],
    applications: [
      '3D signage letter faces, returns & structural backing plates',
      'Custom architectural screens, decorative panels & interior dividers',
      'Display stand components, POS holders & product risers',
      'Engraved nameplates, serial tags & precision mounting templates'
    ],
    materials: [
      'Cast & extruded acrylic sheets',
      'Aluminium Composite Panels (ACP)',
      'MDF, PVC foam board & wood composites',
      'Select non-metallic sheet substrates'
    ],
    industries: ['Architecture & Interiors', 'Manufacturing', 'Retail', 'Real Estate', 'Corporate & IT'],
    process: [
      {
        step: '01',
        title: 'Vector Path & Tolerance Check',
        description: 'Clean closed vector contours, corner radii, and kerf allowances for interlocking parts.'
      },
      {
        step: '02',
        title: 'Sheet Nesting & Tool Selection',
        description: 'Optimise material yield and select laser optics or router bit geometry for edge finish.'
      },
      {
        step: '03',
        title: 'Precision Cutting & Edge Quality',
        description: 'Execute flame-polished laser acrylic edges or clean routed structural profiles.'
      },
      {
        step: '04',
        title: 'Deburring & Assembly Prep',
        description: 'Inspect dimensional fit, protective mask removal, and readiness for finishing or LED assembly.'
      }
    ],
    faqs: [
      {
        question: 'What file formats work best for routing and laser cutting jobs?',
        answer:
          'Clean 1:1 scale vector files (AI, CDR, EPS, DXF, or vector PDF) with outlined fonts and closed paths ensure accurate, rapid cutting.'
      },
      {
        question: 'Do you accept custom job-work cutting as well as complete signage fabrication?',
        answer:
          'Yes. Architects, interior designers, and fabricators can send vector files for custom cutouts, or engage us for end-to-end signage manufacturing.'
      }
    ],
    relatedSlugs: ['signage-solutions', 'corporate-branding', 'installation'],
    seoTitle: 'CNC Routing & Laser Cutting Services in Pune | Umesh Enterprises',
    seoDescription:
      'Precision laser cutting, CNC routing, custom cut-out shapes, and signage component fabrication in Pune by Umesh Enterprises.'
  },
  {
    id: 'installation',
    index: '06',
    slug: 'installation',
    name: 'Installation Services',
    shortName: 'Installation',
    headline: 'Disciplined Site Execution That Respects Architecture.',
    tagline: 'On-site signage mounting, indoor/outdoor branding & turnkey graphics installation.',
    shortDescription:
      'Reliable on-site installation across Pune for indoor graphics, exterior signage, corporate spaces, and multi-element branding projects.',
    overview:
      'Even the finest print or dimensional sign loses impact if mounted crooked, poorly sealed, or misaligned with architectural lines. Our dedicated installation teams handle surface preparation, laser-level alignment, concealed electrical routing for LED signs, safe elevation mounting, and site clean-up—closing the loop from initial concept to finished real-world presence.',
    artDirectionTheme: 'execution',
    heroImage: '/media/services/installation.webp',
    heroImageAlt: 'Technicians installing architectural brushed-metal signage on site concept visual',
    previewCaption: 'Concept Visual — Precision On-Site Execution',
    isConceptVisual: true,
    offerings: [
      'On-site installation',
      'Indoor branding installation',
      'Outdoor branding installation',
      'Signage installation',
      'Graphics installation',
      'Project execution'
    ],
    applications: [
      'Office reception logos, glass frosting & interior wall murals',
      'Exterior commercial fascia boards & illuminated LED signs',
      'Retail store campaign swaps & mall promotional rollouts',
      'Campus wayfinding & industrial safety signage mounting'
    ],
    materials: [
      'Concealed stainless standoffs & architectural fasteners',
      'Outdoor weather-rated sealants & structural brackets',
      'Precision mounting jigs & laser alignment tools'
    ],
    industries: ['Corporate & IT', 'Retail', 'Real Estate', 'Manufacturing', 'Hospitality'],
    process: [
      {
        step: '01',
        title: 'Pre-Install Site Survey',
        description: 'Confirm substrate condition, power points for illuminated signs, and safe site access.'
      },
      {
        step: '02',
        title: 'Surface Prep & Layout Marking',
        description: 'Clean surfaces thoroughly and mark level baselines with templates and laser guides.'
      },
      {
        step: '03',
        title: 'Secure Mounting & Finishing',
        description: 'Apply graphics bubble-free or anchor 3D signage securely with concealed hardware.'
      },
      {
        step: '04',
        title: 'Final Inspection & Handover',
        description: 'Verify lighting uniformity, edge adhesion, clean surfaces, and complete visual sign-off.'
      }
    ],
    faqs: [
      {
        question: 'Can installation be scheduled outside regular office or retail hours?',
        answer:
          'Yes. We regularly coordinate evening or weekend installations for active corporate offices, retail stores, and malls to minimise disruption.'
      },
      {
        question: 'Do you install signage and graphics across Pune and nearby industrial belts?',
        answer:
          'Yes. Based in Kharadi (Old Mundhwa Road), we serve commercial hubs, IT parks, retail corridors, and industrial zones across Pune and surrounding areas.'
      }
    ],
    relatedSlugs: ['signage-solutions', 'corporate-branding', 'printing-solutions'],
    seoTitle: 'Signage & Branding Installation Services in Pune | Umesh Enterprises',
    seoDescription:
      'Professional indoor & outdoor branding installation, LED signage mounting, and graphics execution across Pune by Umesh Enterprises.'
  }
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getRelatedServices(slugs: ServiceSlug[]): ServiceItem[] {
  return slugs
    .map((slug) => SERVICES.find((s) => s.slug === slug))
    .filter((s): s is ServiceItem => Boolean(s));
}
