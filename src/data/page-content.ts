import type { FaqItem } from "@/lib/seo";
import type { RelatedLink } from "@/components/related-links";

export type CapabilityDetail = {
  title: string;
  description: string;
};

export const serviceSummaries: Record<string, string> = {
  "/ai-solutions":
    "We design and implement production AI systems: generative AI applications, LLM integrations, AI agents, retrieval-augmented generation, intelligent search, and workflow automation. Engagements start with the business use case, then cover data readiness, architecture, secure implementation, and operational measurement so intelligence can run inside real teams rather than remain a prototype. Delivery can be a scoped build, a dedicated team, or specialists added to your existing product group.",
  "/cybersecurity":
    "We help organizations reduce technology risk through security assessments, application and cloud security, vulnerability management, security architecture, and compliance support. Security is treated as an engineering discipline from the first design decision through deployment, monitoring, and improvement, so applications, infrastructure, endpoints, and data stay aligned with business priorities. Findings are written so engineering and operations teams can act on them.",
  "/software-engineering":
    "We design and build custom software for web, mobile, SaaS, enterprise platforms, APIs, and cloud-native systems. Delivery covers discovery, architecture, design, development, testing, deployment, DevOps, and ongoing optimization, including legacy modernization when existing systems need to support new products, integrations, or operating models. The result is software your internal team can operate, extend, and release with confidence after launch.",
  "/data-analytics":
    "We turn fragmented operational data into reliable pipelines, modern data platforms, dashboards, and AI-assisted insights. Work typically includes data strategy, engineering, warehouse or lakehouse modeling, quality and governance practices, and reporting that leadership and product teams can use to make faster, better-informed decisions. The emphasis is trusted numbers, documented metric definitions, and maintainable pipelines that internal teams can extend.",
  "/staff-augmentation":
    "We provide skilled engineers and technology specialists who extend internal teams across AI, security, software, and data work. Engagements can add individual contributors or a dedicated pod, with onboarding that fits your tools, time zones, and delivery cadence so capacity can scale up or down without changing your core organization. You keep product ownership and day-to-day direction of the work.",
  "/software-engineering#legacy-modernization":
    "We modernize legacy systems, optimize workflows, adopt cloud technologies, and integrate intelligent automation. Digital transformation work is delivered through software engineering, data platforms, security architecture, and AI implementation, with a clear path from current-state assessment to a production operating model your teams can sustain. Change is staged so critical operations continue while the technology estate is improved over time.",
};

export type IndustryDetail = {
  title: string;
  description: string;
  href: string;
  linkLabel: string;
  contactHref: string;
};

export const industryDetails: IndustryDetail[] = [
  {
    title: "FinTech",
    description:
      "Financial products need reliable transactions, careful data handling, and software that can stand up to customer and partner scrutiny. Teams often struggle with aging cores, fragmented reporting, and security reviews that slow every release. Good As Gold supports FinTech organizations with custom software, application and cloud security, data platforms, and AI features that fit regulated operating environments. The work is designed to improve control without freezing delivery.",
    href: "/cybersecurity",
    linkLabel: "Explore cybersecurity for FinTech",
    contactHref: "/contact?industry=FinTech&service=Cybersecurity",
  },
  {
    title: "Healthcare",
    description:
      "Healthcare organizations depend on systems that protect sensitive information while remaining usable for clinicians, operators, and patients. Common challenges include legacy applications, disconnected data, and the need to modernize without disrupting care delivery. We help with secure software engineering, data integration, and security assessments that respect the sensitivity of the environment. Modernization is staged so operational continuity stays intact throughout delivery.",
    href: "/software-engineering",
    linkLabel: "Explore software for healthcare",
    contactHref: "/contact?industry=Healthcare&service=Software+Engineering",
  },
  {
    title: "Cybersecurity",
    description:
      "Security-focused organizations and internal security teams need platforms, assessments, and engineering support that keep pace with changing threats. The work often includes product security, monitoring design, and the software required to operate a security program. Good As Gold provides cybersecurity services and the engineering capacity to implement the resulting architecture. Assessments, remediation, and secure delivery can be combined in one program.",
    href: "/cybersecurity",
    linkLabel: "Explore cybersecurity services",
    contactHref: "/contact?industry=Cybersecurity&service=Cybersecurity",
  },
  {
    title: "SaaS",
    description:
      "SaaS companies need product engineering that can add customers, features, and integrations without accumulating unmanageable complexity. Growth often exposes gaps in architecture, observability, security, and data. We support SaaS teams with custom software, cloud-native delivery, AI product features, and staff augmentation when the roadmap needs more capacity. The aim is a platform that can keep shipping after the first wave of growth.",
    href: "/software-engineering",
    linkLabel: "Explore SaaS software engineering",
    contactHref: "/contact?industry=SaaS&service=Software+Engineering",
  },
  {
    title: "E-commerce",
    description:
      "E-commerce operations depend on performance, catalog and order data, payments-adjacent workflows, and customer experience at scale. Teams frequently need better integrations, more reliable reporting, and automation that reduces manual operations work. Good As Gold helps with software platforms, data and analytics, AI-assisted operations, and security for customer-facing systems. Reporting and operations tooling are treated as part of the same delivery.",
    href: "/data-analytics",
    linkLabel: "Explore data and analytics for e-commerce",
    contactHref: "/contact?industry=E-commerce&service=Data+%26+Analytics",
  },
  {
    title: "Education",
    description:
      "Education providers need digital learning systems, administrative platforms, and engagement tools that remain reliable across terms and user groups. Challenges include aging applications, uneven data, and the desire to use AI without compromising privacy or supportability. We help with custom software, data platforms, and practical AI implementation. Solutions are built so staff can operate them after launch, not only during a pilot term.",
    href: "/ai-solutions",
    linkLabel: "Explore AI solutions for education",
    contactHref: "/contact?industry=Education&service=AI+Solution+Building+%26+Implementation",
  },
  {
    title: "Logistics",
    description:
      "Logistics organizations need visibility across shipments, partners, and operational exceptions. Disconnected systems and delayed reporting make it harder to act when conditions change. Good As Gold supports logistics teams with data engineering, custom operational software, integrations, and analytics that improve day-to-day decisions. The focus is timely operational information that planners and customer teams can actually use in the moment.",
    href: "/data-analytics",
    linkLabel: "Explore data platforms for logistics",
    contactHref: "/contact?industry=Logistics&service=Data+%26+Analytics",
  },
  {
    title: "Manufacturing",
    description:
      "Manufacturers often run a mix of modern and legacy systems across production, quality, supply, and finance. Modernization requires careful integration, better operational data, and automation that fits plant and enterprise workflows. We help with software engineering, data platforms, and digital transformation that keeps operations running during change. Legacy replacement is planned in stages rather than as a single disruptive cutover.",
    href: "/software-engineering#legacy-modernization",
    linkLabel: "Explore modernization for manufacturing",
    contactHref: "/contact?industry=Manufacturing&service=Digital+Transformation",
  },
  {
    title: "Professional Services",
    description:
      "Consulting and professional services firms need efficient delivery operations, knowledge access, and client-facing systems. Manual processes and scattered documents slow teams and make quality harder to sustain. Good As Gold helps with workflow software, intelligent search and AI assistance, data reporting, and staff augmentation when delivery capacity is the constraint. The goal is less operational friction for the people doing the client work.",
    href: "/staff-augmentation",
    linkLabel: "Explore staff augmentation",
    contactHref: "/contact?industry=Professional+Services&service=IT+Staff+Augmentation",
  },
  {
    title: "Technology",
    description:
      "Technology companies need high-velocity product development, secure platforms, and the ability to adopt AI without sacrificing reliability. Internal teams often need extra engineering capacity, stronger data foundations, or a partner for a specialized build. We support technology organizations with software engineering, AI development, cybersecurity, and dedicated or augmented teams. Engagements are shaped around the product roadmap rather than a generic delivery template.",
    href: "/ai-solutions",
    linkLabel: "Explore AI development for technology teams",
    contactHref: "/contact?industry=Technology&service=AI+Solution+Building+%26+Implementation",
  },
];

export const engagementModels = [
  {
    title: "Project Delivery",
    description:
      "A scoped engagement with defined outcomes, architecture, and a delivery plan. We take a product, platform, security, data, or AI initiative from discovery through production, with clear milestones and handover to your team.",
  },
  {
    title: "Dedicated Team",
    description:
      "A stable engineering group that works as an extension of your organization. The team follows your priorities and rituals while bringing Good As Gold practices for architecture, security, quality, and documentation.",
  },
  {
    title: "Staff Augmentation",
    description:
      "Individual specialists or a small group added to an existing team. You keep product ownership and day-to-day direction; we supply the skills, onboarding support, and flexibility to increase or reduce capacity as the roadmap changes.",
  },
];

export const aiCapabilityDetails: CapabilityDetail[] = [
  {
    title: "Generative AI",
    description:
      "We build generative AI features that draft, summarize, classify, and assist inside products and internal tools. Work includes prompt and evaluation design, content controls, and integration with the systems your teams already use, so generated output is useful, reviewable, and appropriate for the workflow.",
  },
  {
    title: "Large Language Models",
    description:
      "LLM development covers model selection, application design, context management, and production operations. We connect models to business data and user interfaces, then put guardrails, logging, and fallback behavior in place so the application remains reliable when a model response is incomplete or uncertain.",
  },
  {
    title: "AI Agents",
    description:
      "AI agents can plan multi-step work, call tools, and complete tasks with human oversight. We design agent workflows around permissions, audit trails, and clear handoff points, so automation supports operators instead of acting without accountability.",
  },
  {
    title: "Retrieval-Augmented Generation",
    description:
      "RAG systems ground model answers in your documents, knowledge bases, and operational records. We design ingestion, chunking, retrieval, citation, and evaluation so users can see where an answer came from and teams can keep source content current.",
  },
  {
    title: "AI Automation",
    description:
      "We automate repetitive knowledge work such as intake, routing, extraction, and status updates. Each automation is mapped to an existing process, with exception handling and human review where accuracy or compliance requires a person in the loop.",
  },
  {
    title: "Intelligent Search",
    description:
      "Intelligent search helps employees and customers find the right information across structured and unstructured sources. We combine keyword, semantic, and filtered retrieval with ranking that reflects how your organization actually uses the content.",
  },
  {
    title: "AI-Powered Applications",
    description:
      "We build full applications where AI is part of the product experience, not a side panel. That includes user flows, APIs, data stores, observability, and the surrounding software needed to ship and operate the feature.",
  },
  {
    title: "Custom AI Integrations",
    description:
      "Many organizations already have CRMs, ERPs, ticketing tools, and data platforms. We integrate AI into those systems through APIs and event flows, keeping identity, access control, and data residency requirements in view.",
  },
  {
    title: "AI Strategy & Implementation",
    description:
      "Strategy work identifies which use cases are worth building, what data and controls they need, and how success will be measured. Implementation then follows a practical sequence so early releases create operational value and later work can scale.",
  },
];

export const securityCapabilityDetails: CapabilityDetail[] = [
  {
    title: "Security assessment",
    description:
      "Assessments review applications, cloud environments, identity, and operational practices against the risks that matter to the business. Findings are prioritized by impact and exploitability, with a practical remediation path rather than a generic checklist.",
  },
  {
    title: "Application security",
    description:
      "We review how software is designed, built, and released, including authentication, authorization, input handling, secrets, and dependency risk. Secure coding guidance and testing are built into delivery so issues are found before production.",
  },
  {
    title: "Cloud security",
    description:
      "Cloud security work covers identity, network boundaries, configuration, logging, and workload protection. We help teams reduce overly broad access, misconfiguration, and unclear ownership across the environments they actually run.",
  },
  {
    title: "Infrastructure security",
    description:
      "Infrastructure reviews look at servers, networks, endpoints of trust, and the controls that protect them. The goal is a hardened, observable foundation that engineering and operations teams can maintain.",
  },
  {
    title: "Endpoint security",
    description:
      "Endpoint practices protect the devices and workloads people and services use every day. We help define baseline controls, monitoring expectations, and response steps that fit the organization’s operating model.",
  },
  {
    title: "Vulnerability management",
    description:
      "Vulnerability management is a continuous process: discover, prioritize, remediate, and verify. We help teams connect scanning results to owners, SLAs, and engineering work so risk actually declines over time.",
  },
  {
    title: "Security architecture",
    description:
      "Architecture work embeds security into system design, including identity, segmentation, encryption, secrets, and trust boundaries. We favor designs that engineering teams can implement and operate, not controls that exist only on paper.",
  },
  {
    title: "Compliance support",
    description:
      "We help organizations map technical controls to the compliance obligations they already have, such as customer security questionnaires and internal policy. This is practical control alignment and evidence support. It is not a claim that Good As Gold itself holds a particular certification.",
  },
  {
    title: "Security monitoring",
    description:
      "Monitoring work defines what should be logged, how alerts are triaged, and who responds. The aim is useful signal for the systems you run, with playbooks that operations and engineering teams can follow.",
  },
];

export const softwareCapabilityDetails: CapabilityDetail[] = [
  {
    title: "Web applications",
    description:
      "We design and build web applications for customers, partners, and internal teams. Delivery covers information architecture, accessible interfaces, APIs, authentication, and the operational concerns required to run the product after launch.",
  },
  {
    title: "Mobile applications",
    description:
      "Mobile work includes customer and workforce apps that need reliable performance, secure data handling, and a maintainable release process. We plan for device constraints, offline or intermittent connectivity, and store or enterprise distribution as the product requires.",
  },
  {
    title: "SaaS platforms",
    description:
      "SaaS engineering covers multi-tenant product design, billing-ready account models, admin tooling, and the reliability expected of a subscription service. We help teams move from an early product to a platform that can add customers without rewriting the core.",
  },
  {
    title: "Enterprise software",
    description:
      "Enterprise systems often need to fit existing identity, data, and approval processes. We build software that respects those constraints while replacing brittle workflows with clearer, more maintainable applications.",
  },
  {
    title: "APIs",
    description:
      "API design focuses on stable contracts, authentication, versioning, and documentation that other teams can use. Well-built APIs make later integrations, mobile clients, and partner connections less expensive.",
  },
  {
    title: "Cloud-native systems",
    description:
      "Cloud-native delivery uses managed services, infrastructure as code, and environment design that supports scaling and recovery. Architecture choices stay tied to the product’s actual load, security, and operating needs.",
  },
  {
    title: "DevOps",
    description:
      "DevOps work establishes repeatable build, test, and release paths. We help teams reduce manual deployment risk with pipelines, environment parity, and observability that makes production issues diagnosable.",
  },
  {
    title: "QA & automation",
    description:
      "Quality practices include test strategy, automated checks for critical paths, and release criteria the team can apply consistently. Automation is aimed at the defects that would otherwise reach users or block delivery.",
  },
];

export const dataCapabilityDetails: CapabilityDetail[] = [
  {
    title: "Data strategy",
    description:
      "Data strategy connects architecture to the decisions the business actually needs to make. We identify source systems, ownership, quality gaps, and the reporting or product use cases that should drive the platform, then sequence work so early delivery is useful.",
  },
  {
    title: "Data engineering",
    description:
      "We build reliable pipelines that ingest, transform, and serve data for operations, analytics, and AI. Engineering work includes scheduling, failure handling, schema evolution, and documentation so the platform can be maintained after the initial build.",
  },
  {
    title: "Data platform modernization",
    description:
      "Modernization replaces fragile extracts, duplicated reports, and undocumented warehouses with a clearer platform. We migrate in stages, preserve the reports people already trust, and introduce models that new products and dashboards can share.",
  },
  {
    title: "Analytics & dashboards",
    description:
      "Dashboards and reporting systems turn operational data into consistent views for leadership and teams. We define metrics carefully, reduce conflicting numbers, and design reports that answer specific questions rather than displaying every available field.",
  },
  {
    title: "AI-powered insights",
    description:
      "When the underlying data is reliable, AI can help surface anomalies, forecasts, and recommendations. We combine historical data with model intelligence and human review so insights support decisions instead of creating a second, unexplained source of truth.",
  },
  {
    title: "Governance & quality",
    description:
      "Quality and governance practices cover definitions, access, lineage, and checks that catch broken pipelines. The goal is data people can trust, with enough control for sensitive information and enough openness for the teams who need to use it.",
  },
];

export const staffCapabilityDetails: CapabilityDetail[] = [
  {
    title: "Engineering talent",
    description:
      "We provide developers, engineers, and technical specialists across AI, cybersecurity, software, data, and cloud. People are matched to the stack, seniority, and collaboration style the engagement needs, then onboarded into your tools and delivery process.",
  },
  {
    title: "Flexible scaling",
    description:
      "Capacity can increase for a product push, a security program, or a data platform build, then reduce when the work stabilizes. The model is designed so your core team and architecture ownership stay intact while extra delivery capacity is in place.",
  },
  {
    title: "Project support",
    description:
      "Augmented specialists can join active initiatives rather than waiting for a new program to start. They plug into existing backlogs, codebases, and stakeholder groups, with enough context to contribute without resetting the work already underway.",
  },
];

export const aiFaqs: FaqItem[] = [
  {
    question: "What AI and LLM development services does Good As Gold provide?",
    answer:
      "We design and implement production AI systems, including generative AI applications, LLM integrations, AI agents, retrieval-augmented generation, intelligent search, custom integrations, and workflow automation. Engagements can start with strategy or with a specific product or operations use case.",
  },
  {
    question: "How do you move an AI idea from prototype to production?",
    answer:
      "We start with the business outcome, data sources, and risk constraints, then design architecture, evaluation, security controls, and the surrounding application. Production work includes integration, testing, monitoring, and a plan for operating the system after launch.",
  },
  {
    question: "Can you work with our existing data and software systems?",
    answer:
      "Yes. Most AI work has to connect to documents, databases, CRMs, ticketing tools, or internal APIs. We design retrieval, integration, and access control around the systems you already run rather than requiring a full platform replacement first.",
  },
  {
    question: "How do you handle security and sensitive information in AI systems?",
    answer:
      "Security is part of architecture: identity, least-privilege access, data handling, logging, and human review where needed. We do not treat a model endpoint as a substitute for application security, and we avoid putting sensitive data into workflows that lack appropriate controls.",
  },
  {
    question: "Do you only build chatbots?",
    answer:
      "No. Conversational interfaces are one pattern. We also build search, extraction, classification, agent workflows, and AI features embedded in existing products. The right interface depends on the task and the people who will use it.",
  },
  {
    question: "How can we start an AI engagement?",
    answer:
      "Share the use case, current systems, and constraints through the contact form. We can then discuss whether a discovery sprint, a production build, or staff augmentation is the better first step.",
  },
];

export const securityFaqs: FaqItem[] = [
  {
    question: "What cybersecurity services does Good As Gold offer?",
    answer:
      "Services include security assessments, application security, cloud and infrastructure security, endpoint security, vulnerability management, security architecture, compliance support, and security monitoring. Work can be advisory, hands-on engineering, or a combination of both.",
  },
  {
    question: "What does a security assessment typically cover?",
    answer:
      "An assessment reviews the systems and practices in scope, such as applications, cloud configuration, identity, and operational controls. Findings are prioritized by business impact, and the output is a remediation plan your team can execute.",
  },
  {
    question: "Do you help with compliance programs?",
    answer:
      "We provide compliance support by mapping technical controls, identifying gaps, and helping teams prepare evidence. We do not claim that Good As Gold itself is certified to a particular framework unless that certification is stated elsewhere in our materials.",
  },
  {
    question: "Can security work run alongside software or AI delivery?",
    answer:
      "Yes. Security by design is most effective when architecture, code, cloud, and AI features are reviewed as they are built. We often pair cybersecurity work with software engineering, data platforms, or AI implementation.",
  },
  {
    question: "How do engagements usually start?",
    answer:
      "Many organizations begin with an assessment or architecture review, then move into remediation, secure delivery, or ongoing improvement. We can also add security specialists to an existing team through staff augmentation.",
  },
];

export const softwareFaqs: FaqItem[] = [
  {
    question: "What kinds of custom software do you build?",
    answer:
      "We build web and mobile applications, SaaS platforms, enterprise software, APIs, and cloud-native systems. Engagements cover the full lifecycle from discovery and architecture through testing, deployment, DevOps, and later optimization.",
  },
  {
    question: "Do you modernize legacy systems?",
    answer:
      "Yes. Legacy system modernization and digital transformation are part of our software engineering practice. We assess the current estate, identify what to retain, replace, or wrap, and deliver a staged path that keeps the business running during change.",
  },
  {
    question: "How do you approach architecture and quality?",
    answer:
      "Architecture is chosen for the product’s scale, security, and operating model. Quality includes code review, testing, and release practices. We aim for systems that your team can maintain, not a one-time delivery that is difficult to change.",
  },
  {
    question: "Can you work with our internal engineering team?",
    answer:
      "Yes. We can deliver a project, provide a dedicated team, or augment your staff with engineers who join your rituals and repositories. The engagement model depends on how much ownership and capacity you want to keep in-house.",
  },
  {
    question: "How do software projects typically start?",
    answer:
      "Most projects start with discovery: goals, users, constraints, and the current systems involved. That produces a delivery plan, architecture direction, and a first release scope before full build-out begins.",
  },
];

export const dataFaqs: FaqItem[] = [
  {
    question: "What data engineering and analytics services do you provide?",
    answer:
      "We provide data strategy, pipeline engineering, platform modernization, dashboards, governance and quality practices, and AI-powered insights. The work is aimed at faster, more reliable decisions for operators, product teams, and leadership.",
  },
  {
    question: "Can you modernize an existing warehouse or reporting stack?",
    answer:
      "Yes. Modernization usually starts by mapping sources, current reports, and pain points. We then migrate in stages so critical reporting continues while pipelines, models, and dashboards become more reliable and easier to extend.",
  },
  {
    question: "How do dashboards stay trustworthy?",
    answer:
      "Trust comes from agreed metric definitions, quality checks, and a single path from source systems to the report. We spend time on those foundations so leadership is not reconciling conflicting numbers from different extracts.",
  },
  {
    question: "When does AI belong in an analytics program?",
    answer:
      "AI is useful after the data is reliable enough to support it. We add forecasting, anomaly detection, or assisted analysis where it improves a decision, and we keep the underlying metrics visible so teams can inspect the result.",
  },
  {
    question: "Do data projects connect to software or AI delivery?",
    answer:
      "Often yes. Product analytics, operational platforms, and AI systems all depend on well-engineered data. We can deliver the data platform on its own or as part of a broader software, AI, or modernization program.",
  },
];

export const staffFaqs: FaqItem[] = [
  {
    question: "What is IT staff augmentation at Good As Gold?",
    answer:
      "Staff augmentation adds skilled engineers and technology specialists to your existing team. You keep product ownership and day-to-day direction. We supply people who can contribute across AI, security, software, and data work.",
  },
  {
    question: "What engagement models are available?",
    answer:
      "You can add individual specialists, a small pod, or a dedicated team. Capacity can scale up or down as the roadmap changes. Project delivery is also available when you want Good As Gold to own a scoped outcome.",
  },
  {
    question: "How does onboarding work?",
    answer:
      "Onboarding covers access, tools, architecture context, security expectations, and the first set of deliverables. We aim for specialists to become productive inside your process rather than imposing a separate operating model.",
  },
  {
    question: "How do you collaborate across time zones?",
    answer:
      "Teams work with organizations across the Americas, Europe, Australia, the Middle East, and Asia-Pacific. Collaboration uses overlapping hours where possible, written handoffs, and a delivery cadence that fits the client’s working day. Our hubs are in New York and Kathmandu.",
  },
  {
    question: "How do you handle quality and security for augmented staff?",
    answer:
      "Augmented engineers follow the client’s access, code review, and security practices, with Good As Gold expectations for professional delivery. Access is granted for the work required, and sensitive systems are treated according to the client’s controls.",
  },
  {
    question: "Which roles can you provide?",
    answer:
      "Typical needs include AI and LLM engineers, cybersecurity specialists, full-stack and cloud engineers, and data platform professionals. We match people to the skills and seniority the engagement requires rather than filling a generic headcount request.",
  },
];

export const homeFaqs: FaqItem[] = [
  {
    question: "What does Good As Gold Cyber Technologies Inc. do?",
    answer:
      "Good As Gold builds production AI and LLM systems, cybersecurity programs, custom software, and data platforms, and provides IT staff augmentation. Engineering teams are delivered for organizations in the Americas, Europe, Australia, the Middle East, and Asia-Pacific.",
  },
  {
    question: "Which services can we engage?",
    answer:
      "Core services are AI and LLM development, cybersecurity, custom software engineering, data engineering and analytics, IT staff augmentation, and digital transformation through legacy modernization. Details are on the Services page and each dedicated service page.",
  },
  {
    question: "Where are your teams located?",
    answer:
      "Good As Gold has offices in New York and Kathmandu and works with organizations across five global regions. See Global Presence for how delivery and time-zone collaboration are organized.",
  },
  {
    question: "How do we start a conversation?",
    answer:
      "Use the contact form to describe the service, industry, and outcome you need. We will follow up to discuss scope, engagement model, and next steps.",
  },
];

export const aiRelatedLinks: RelatedLink[] = [
  {
    href: "/cybersecurity",
    label: "Cybersecurity",
    description: "Secure AI applications, data access, and the infrastructure they run on.",
  },
  {
    href: "/data-analytics",
    label: "Data & Analytics",
    description: "Prepare the pipelines and trusted data that production AI systems depend on.",
  },
  {
    href: "/software-engineering",
    label: "Software Engineering",
    description: "Ship AI features inside maintainable products, APIs, and platforms.",
  },
  {
    href: "/staff-augmentation",
    label: "IT Staff Augmentation",
    description: "Add AI engineers and specialists to an existing product or platform team.",
  },
  {
    href: "/industries",
    label: "Industries",
    description: "See how AI, security, and software work apply across FinTech, healthcare, SaaS, and more.",
  },
  {
    href: "/services",
    label: "All services",
    description: "Compare project delivery, dedicated teams, and staff augmentation.",
  },
];

export const securityRelatedLinks: RelatedLink[] = [
  {
    href: "/ai-solutions",
    label: "AI Solutions",
    description: "Apply security architecture and review to generative AI and LLM systems.",
  },
  {
    href: "/software-engineering",
    label: "Software Engineering",
    description: "Build and modernize applications with security included from the first design decision.",
  },
  {
    href: "/data-analytics",
    label: "Data & Analytics",
    description: "Protect the pipelines, warehouses, and reports that carry sensitive operational data.",
  },
  {
    href: "/staff-augmentation",
    label: "IT Staff Augmentation",
    description: "Add security specialists to an internal engineering or risk team.",
  },
  {
    href: "/industries",
    label: "Industries",
    description: "Review security and technology needs in regulated and high-stakes sectors.",
  },
  {
    href: "/services",
    label: "All services",
    description: "See how cybersecurity fits with the rest of the delivery portfolio.",
  },
];

export const softwareRelatedLinks: RelatedLink[] = [
  {
    href: "/ai-solutions",
    label: "AI Solutions",
    description: "Add production AI features to new or existing software products.",
  },
  {
    href: "/cybersecurity",
    label: "Cybersecurity",
    description: "Pair application delivery with assessments, secure architecture, and vulnerability management.",
  },
  {
    href: "/data-analytics",
    label: "Data & Analytics",
    description: "Connect products and operations to reliable pipelines and decision reporting.",
  },
  {
    href: "/staff-augmentation",
    label: "IT Staff Augmentation",
    description: "Extend an internal engineering team with additional software delivery capacity.",
  },
  {
    href: "/industries",
    label: "Industries",
    description: "See software and modernization needs across the sectors we serve.",
  },
  {
    href: "/software-engineering#legacy-modernization",
    label: "Legacy modernization",
    description: "Digital transformation through staged replacement, integration, and cloud adoption.",
  },
];

export const dataRelatedLinks: RelatedLink[] = [
  {
    href: "/ai-solutions",
    label: "AI Solutions",
    description: "Use trusted data platforms as the foundation for LLM, RAG, and automation work.",
  },
  {
    href: "/software-engineering",
    label: "Software Engineering",
    description: "Deliver the applications and APIs that produce and consume operational data.",
  },
  {
    href: "/cybersecurity",
    label: "Cybersecurity",
    description: "Protect data platforms, access paths, and reporting environments.",
  },
  {
    href: "/staff-augmentation",
    label: "IT Staff Augmentation",
    description: "Add data engineers and analytics specialists to an internal team.",
  },
  {
    href: "/industries",
    label: "Industries",
    description: "See how data and analytics support FinTech, logistics, manufacturing, and other sectors.",
  },
  {
    href: "/services",
    label: "All services",
    description: "Compare engagement models for data programs and related delivery.",
  },
];

export const staffRelatedLinks: RelatedLink[] = [
  {
    href: "/ai-solutions",
    label: "AI Solutions",
    description: "Add AI and LLM engineers to a product, research, or automation initiative.",
  },
  {
    href: "/cybersecurity",
    label: "Cybersecurity",
    description: "Bring in security specialists for assessments, architecture, or remediation work.",
  },
  {
    href: "/software-engineering",
    label: "Software Engineering",
    description: "Scale software delivery with engineers who join your repositories and rituals.",
  },
  {
    href: "/data-analytics",
    label: "Data & Analytics",
    description: "Augment data engineering, analytics, and platform modernization teams.",
  },
  {
    href: "/industries",
    label: "Industries",
    description: "Match talent to the sector context your internal team already works in.",
  },
  {
    href: "/global-presence",
    label: "Global Presence",
    description: "See how New York and Kathmandu hubs support collaboration across regions.",
  },
];
