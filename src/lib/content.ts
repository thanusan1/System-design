import type { Category, Topic } from './curriculum'

const specials: Record<string, { definition: string; example: string; diagram: string }> = {
  DNS: {
    definition: 'DNS is the distributed naming system that translates human-readable domain names into IP addresses.',
    example: 'When a browser opens academy.example, a recursive resolver follows cached or authoritative records until it finds the server address.',
    diagram: `flowchart LR\nBrowser["Browser"] --> Resolver["Recursive resolver"]\nResolver --> Root["Root DNS"]\nRoot --> TLD["Top-level domain"]\nTLD --> Auth["Authoritative DNS"]\nAuth --> Resolver\nResolver --> Browser`,
  },
  'Load Balancing': {
    definition: 'Load balancing distributes incoming work across multiple healthy service instances.',
    example: 'A public API uses a Layer 7 load balancer to route requests across three stateless application servers.',
    diagram: `flowchart LR\nUsers["Clients"] --> LB["Load balancer"]\nLB --> A["API instance A"]\nLB --> B["API instance B"]\nLB --> C["API instance C"]\nA --> DB[("Database")]\nB --> DB\nC --> DB`,
  },
  Caching: {
    definition: 'Caching stores reusable data in a faster layer so future requests avoid expensive work.',
    example: 'A product service keeps frequently viewed product records in Redis with a short time-to-live.',
    diagram: `sequenceDiagram\nparticipant C as Client\nparticipant A as API\nparticipant R as Cache\nparticipant D as Database\nC->>A: GET /products/42\nA->>R: GET product:42\nalt Cache hit\nR-->>A: Product\nelse Cache miss\nA->>D: SELECT product\nD-->>A: Product\nA->>R: SET product:42 TTL 60s\nend\nA-->>C: 200 Product`,
  },
  'CAP Theorem': {
    definition: 'CAP says that during a network partition, a distributed data system must choose between consistent responses and available responses.',
    example: 'A banking ledger may reject a write when replicas cannot coordinate, while a social counter may accept it and reconcile later.',
    diagram: `flowchart TB\nP["Network partition occurs"] --> Choice{"System policy"}\nChoice --> C["Consistency: reject uncertain operations"]\nChoice --> A["Availability: accept and reconcile"]\nC --> T1["Single agreed value"]\nA --> T2["Possible temporary divergence"]`,
  },
  'Database Replication': {
    definition: 'Database replication maintains copies of data on multiple nodes for availability, read scale, or disaster recovery.',
    example: 'An application writes to a primary PostgreSQL node and sends read-only reporting queries to replicas.',
    diagram: `flowchart LR\nApp["Application"] -->|writes| Primary[("Primary")]\nPrimary -->|change stream| R1[("Replica A")]\nPrimary -->|change stream| R2[("Replica B")]\nReaders["Read traffic"] --> R1\nReaders --> R2`,
  },
}

export function lessonContent(topic: Topic, category: Category) {
  const special = specials[topic.title]
  const definition = special?.definition ?? `${topic.title} is a ${category.title.toLowerCase()} concept used to make software systems more predictable, maintainable, scalable, or reliable. It defines a clear way to organize responsibility and reason about trade-offs.`
  return {
    definition,
    example: special?.example ?? `Imagine an online store applying ${topic.title.toLowerCase()} while processing checkout. The team defines ownership, failure behavior, and measurable limits before adding infrastructure.`,
    diagram: special?.diagram ?? `flowchart LR\nClient["Client request"] --> Entry["${topic.title} boundary"]\nEntry --> Logic["Processing / policy"]\nLogic --> Data[("Data or downstream service")]\nData --> Logic\nLogic --> Client`,
    easy: `${definition} In simple terms, it gives engineers a shared rule for how part of a system should behave. The important question is not only “does it work?” but also “what happens under load, during failure, and as the product changes?”`,
    importance: `${topic.title} matters because production systems operate with limited CPU, memory, network capacity, and engineering time. A clear design reduces surprises, makes incidents easier to diagnose, and lets teams change the system without breaking unrelated parts.`,
    workflow: ['Start from the user action and define the expected result.', 'Identify the component that owns the decision or data.', 'Describe the normal request path and every network boundary.', 'Set limits for latency, throughput, consistency, and cost.', 'Plan timeouts, retries, monitoring, and a safe failure mode.', 'Measure the result and revise the design using production evidence.'],
    advantages: ['Creates an explicit engineering boundary', 'Improves reasoning about scale and failure', 'Supports clearer operational ownership'],
    disadvantages: ['Adds design and operational complexity', 'Can be over-engineered before requirements are known', 'Introduces trade-offs rather than a universal best answer'],
    useWhen: [`The requirement addressed by ${topic.title} is measurable`, 'The team understands the operational cost', 'A simpler design no longer meets reliability or scale needs'],
    avoidWhen: ['The system is small and the added boundary has no measurable benefit', 'The team cannot operate the added components', 'The design is based only on hypothetical future scale'],
    mistakes: ['Choosing technology before defining requirements', 'Ignoring failure and recovery paths', 'Treating a vendor product as the architecture itself', 'Optimizing averages while ignoring tail latency'],
  }
}

export function caseStudyProfile(name: string) {
  const lower = name.toLowerCase()
  const streaming = /youtube|netflix|video/.test(lower)
  const realtime = /whatsapp|chat|uber|notification/.test(lower)
  const financial = /bank|payment/.test(lower)
  const storage = /drive|rag/.test(lower)
  return {
    domain: streaming ? 'media objects and metadata' : realtime ? 'messages and presence' : financial ? 'financial transactions and ledger entries' : storage ? 'documents, metadata, and embeddings' : 'application records and user activity',
    availability: financial ? '99.99% for read paths; correctness takes priority for money movement' : '99.95% for core user paths',
    consistency: financial ? 'Strong consistency for ledger state; eventual consistency for derived views' : 'Strong consistency for ownership changes; eventual consistency for feeds, counters, and analytics',
    diagram: `flowchart LR\nUsers["Web / mobile clients"] --> Edge["CDN + WAF"]\nEdge --> Gateway["API gateway"]\nGateway --> Core["Core ${name} services"]\nCore --> Cache[("Distributed cache")]\nCore --> DB[("Primary data store")]\nCore --> Queue[["Event stream / queue"]]\nQueue --> Workers["Async workers"]\nWorkers --> Search[("Search / analytics")]\nCore --> Objects[("Object storage")]`,
  }
}
