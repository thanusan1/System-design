import type { Category, Topic } from './curriculum'
import type { Locale } from './translations'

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

export function lessonContent(topic: Topic, category: Category, locale: Locale = 'en') {
  const special = specials[topic.title]
  const definition = special?.definition ?? `${topic.title} is a ${category.title.toLowerCase()} concept used to make software systems more predictable, maintainable, scalable, or reliable. It defines a clear way to organize responsibility and reason about trade-offs.`
  if (locale === 'ta') {
    const tamilSpecials: Record<string, { definition: string; example: string }> = {
      DNS: {
        definition: 'DNS (Domain Name System) என்பது மனிதர்கள் படிக்கக்கூடிய இணையதளப் பெயர்களை IP முகவரிகளாக மாற்றும் பெயரிடும் அமைப்பு.',
        example: 'உலாவி academy.example என்ற முகவரியைத் திறக்கும்போது, DNS resolver அதன் பதிவுகளைத் தேடி சரியான சேவையக முகவரியைக் கண்டறிகிறது.',
      },
      'Load Balancing': {
        definition: 'Load Balancing என்பது வரும் கோரிக்கைகளை ஆரோக்கியமாக இயங்கும் பல சேவை நிகழ்வுகளுக்குப் பகிர்ந்தளிக்கும் முறை.',
        example: 'ஒரு பொது API, கோரிக்கைகளை மூன்று stateless application சேவையகங்களுக்கு பகிர்ந்தளிக்கிறது.',
      },
      Caching: {
        definition: 'Caching என்பது மீண்டும் தேவைப்படும் தரவை வேகமான சேமிப்பில் வைத்திருந்து, அடுத்த கோரிக்கைகளின் செயலாக்க நேரத்தைக் குறைக்கும் முறை.',
        example: 'ஒரு பொருள் சேவை அடிக்கடி பார்க்கப்படும் பதிவுகளை Redis-ல் குறுகிய காலத்திற்கு வைத்திருக்கிறது.',
      },
      'CAP Theorem': {
        definition: 'CAP கோட்பாட்டின்படி, வலையமைப்புப் பிரிவு ஏற்பட்டபோது பகிர்ந்தளிக்கப்பட்ட தரவு அமைப்பு ஒத்திசைவான பதில்களுக்கும் கிடைப்புத்தன்மைக்கும் இடையே தேர்வு செய்ய வேண்டும்.',
        example: 'பிரதி சேவையகங்கள் ஒருங்கிணைக்க முடியாதபோது வங்கி ledger ஒரு எழுதுதலை மறுக்கலாம்; சமூக ஊடக எண்ணிக்கை பின்னர் ஒத்திசைக்க அனுமதிக்கலாம்.',
      },
      'Database Replication': {
        definition: 'Database Replication என்பது கிடைப்புத்தன்மை, வாசிப்பு அளவாக்கம் அல்லது பேரிடர் மீட்புக்காக பல முனைகளில் தரவின் பிரதிகளை பராமரிப்பது.',
        example: 'ஒரு பயன்பாடு முதன்மை PostgreSQL தரவுத்தளத்தில் எழுதுகிறது; அறிக்கை வாசிப்புகளை replicas கையாளுகின்றன.',
      },
    }
    const localized = tamilSpecials[topic.title]
    const tamilDefinition = localized?.definition ?? `${topic.title} என்பது ${category.title} பகுதியில் பயன்படும் ஒரு முக்கிய கருத்து. மென்பொருள் அமைப்பை நம்பகமாகவும் பராமரிக்க எளிதாகவும் அளவாக்கக் கூடியதாகவும் அமைக்க இது உதவுகிறது.`
    return {
      definition: tamilDefinition,
      example: localized?.example ?? `ஒரு இணையக் கடையில் checkout செயல்முறையை நினைத்துப் பாருங்கள். ${topic.title} பயன்படுத்தும்போது, குழு பொறுப்பு, கோளாறு நேர நடத்தை, அளவிடக்கூடிய வரம்புகள் ஆகியவற்றை முன்கூட்டியே வரையறுக்கிறது.`,
      diagram: special?.diagram ?? `flowchart LR\nClient["பயனர் கோரிக்கை"] --> Entry["${topic.title} எல்லை"]\nEntry --> Logic["செயலாக்கம் / கொள்கை"]\nLogic --> Data[("தரவு அல்லது சார்பு சேவை")]\nData --> Logic\nLogic --> Client`,
      easy: `${tamilDefinition} எளிமையாகச் சொன்னால், அமைப்பின் ஒரு பகுதி எவ்வாறு நடக்க வேண்டும் என்பதைப் பொறியாளர்கள் ஒரே விதமாகப் புரிந்துகொள்ள இது உதவுகிறது. சாதாரண நேரத்தில் மட்டுமல்லாமல், அதிகச் சுமை, கோளாறு, தயாரிப்பு மாற்றம் ஆகிய நேரங்களிலும் என்ன நடக்கும் என்பதைப் புரிந்துகொள்வது அவசியம்.`,
      importance: `${topic.title} முக்கியமானது; ஏனெனில் உற்பத்தி அமைப்புகள் CPU, நினைவகம், வலையமைப்பு திறன் மற்றும் பொறியியல் நேரம் போன்ற வரம்புகளுக்குள் இயங்குகின்றன. தெளிவான வடிவமைப்பு எதிர்பாராத சிக்கல்களைக் குறைத்து, கோளாறுகளை கண்டறியவும் அமைப்பை பாதுகாப்பாக மாற்றவும் உதவுகிறது.`,
      workflow: [
        'பயனர் செய்யும் செயலைத் தொடக்கமாகக் கொண்டு எதிர்பார்க்கப்படும் முடிவை வரையறுக்கவும்.',
        'முடிவு அல்லது தரவுக்குப் பொறுப்பான கூறை அடையாளம் காணவும்.',
        'சாதாரண கோரிக்கைப் பாதையையும் ஒவ்வொரு வலையமைப்பு எல்லையையும் விவரிக்கவும்.',
        'தாமதம், செயலாக்க அளவு, ஒத்திசைவு மற்றும் செலவுக்கான வரம்புகளை அமைக்கவும்.',
        'Timeout, மீள்முயற்சி, கண்காணிப்பு மற்றும் பாதுகாப்பான தோல்வி முறையைத் திட்டமிடவும்.',
        'உற்பத்தி தரவின் அடிப்படையில் முடிவை அளந்து வடிவமைப்பை மேம்படுத்தவும்.',
      ],
      advantages: ['பொறுப்புகளுக்குத் தெளிவான எல்லையை உருவாக்குகிறது', 'அளவாக்கம் மற்றும் கோளாறுகளைப் புரிந்துகொள்ள உதவுகிறது', 'செயல்பாட்டு பொறுப்பைத் தெளிவாக்குகிறது'],
      disadvantages: ['வடிவமைப்பு மற்றும் செயல்பாட்டு சிக்கலை அதிகரிக்கலாம்', 'தேவைகள் தெரியுமுன் மிகையாக வடிவமைக்கப்படலாம்', 'எல்லா இடங்களுக்கும் பொருந்தும் ஒரே பதிலை வழங்காது'],
      useWhen: [`${topic.title} தீர்க்கும் தேவையை அளவிட முடியும்`, 'செயல்பாட்டு செலவை குழு புரிந்திருக்கிறது', 'எளிய வடிவமைப்பு நம்பகத்தன்மை அல்லது அளவாக்கத் தேவையை நிறைவேற்றவில்லை'],
      avoidWhen: ['கூடுதல் கூறால் அளவிடக்கூடிய பயன் இல்லாத சிறிய அமைப்பு', 'கூடுதல் கூறுகளை இயக்கும் திறன் குழுவிடம் இல்லை', 'எதிர்கால வளர்ச்சி பற்றிய ஊகத்தை மட்டுமே அடிப்படையாகக் கொண்ட வடிவமைப்பு'],
      mistakes: ['தேவைகளை வரையறுக்கும் முன் தொழில்நுட்பத்தைத் தேர்வு செய்தல்', 'கோளாறு மற்றும் மீட்பு பாதைகளைப் புறக்கணித்தல்', 'ஒரு தயாரிப்பையே முழுக் கட்டமைப்பாகக் கருதுதல்', 'சராசரியை மட்டும் மேம்படுத்தி மிகைத் தாமதத்தைப் புறக்கணித்தல்'],
    }
  }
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
