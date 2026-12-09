export type Level = 'Beginner' | 'Intermediate' | 'Advanced'
export type Topic = { title: string; slug: string; level: Level }
export type Category = { title: string; slug: string; description: string; accent: string; topics: Topic[] }

export const slugify = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

const makeTopics = (items: string[]): Topic[] =>
  items.map((title, index) => ({
    title,
    slug: slugify(title),
    level: index < Math.ceil(items.length * .35) ? 'Beginner' : index < Math.ceil(items.length * .75) ? 'Intermediate' : 'Advanced',
  }))

const category = (title: string, slug: string, description: string, accent: string, topics: string[]): Category => ({
  title, slug, description, accent, topics: makeTopics(topics),
})

export const categories: Category[] = [
  category('Fundamentals', 'fundamentals', 'The language, constraints, and building blocks used in every system design.', '#2563eb', [
    'What is System Design?', 'Why System Design Matters', 'High-Level Design (HLD)', 'Low-Level Design (LLD)', 'Functional Requirements',
    'Non-Functional Requirements', 'Client-Server Architecture', 'Request-Response Lifecycle', 'System Architecture Basics', 'Monolithic vs Distributed Systems',
  ]),
  category('Architecture Patterns', 'architecture', 'Proven ways to organize services, code, data, and team boundaries.', '#7c3aed', [
    'Monolithic Architecture', 'Layered Architecture', 'Microservices Architecture', 'Event-Driven Architecture', 'Serverless Architecture',
    'Service-Oriented Architecture', 'Hexagonal Architecture', 'Clean Architecture', 'Modular Monolith', 'Peer-to-Peer Architecture',
  ]),
  category('Networking', 'networking', 'How clients, services, and networks find each other and exchange data.', '#0891b2', [
    'Internet Fundamentals', 'DNS', 'HTTP and HTTPS', 'TCP and UDP', 'TLS/SSL', 'IP Addressing', 'Domain Names', 'Reverse Proxy',
    'Forward Proxy', 'WebSockets', 'REST APIs', 'GraphQL', 'gRPC', 'API Gateway', 'Webhooks',
  ]),
  category('Database Engineering', 'databases', 'Model, store, query, replicate, and scale application data safely.', '#059669', [
    'Relational Databases', 'SQL vs NoSQL', 'PostgreSQL Architecture', 'MySQL Architecture', 'MongoDB', 'Database Schema Design',
    'Primary Keys', 'Foreign Keys', 'Normalization', 'Denormalization', 'Database Indexing', 'Composite Indexes', 'Database Transactions',
    'ACID Properties', 'Isolation Levels', 'Database Replication', 'Database Sharding', 'Partitioning', 'Connection Pooling', 'Read Replicas',
    'Database Consistency', 'Query Optimization',
  ]),
  category('Scalability', 'scalability', 'Techniques for serving more traffic while protecting latency and reliability.', '#ea580c', [
    'What is Scalability?', 'Vertical Scaling', 'Horizontal Scaling', 'Load Balancing', 'Round Robin', 'Least Connections', 'Sticky Sessions',
    'Stateless Architecture', 'Stateful Architecture', 'Caching', 'Redis', 'Cache-Aside', 'Write-Through Cache', 'Write-Behind Cache',
    'Cache Invalidation', 'CDN', 'Rate Limiting', 'Token Bucket', 'Leaky Bucket', 'Consistent Hashing', 'Database Bottlenecks', 'Traffic Spikes',
  ]),
  category('Distributed Systems', 'distributed-systems', 'Reason about correctness, coordination, and failure across many machines.', '#dc2626', [
    'Distributed System Fundamentals', 'CAP Theorem', 'PACELC Theorem', 'Strong Consistency', 'Eventual Consistency', 'Distributed Transactions',
    'Two-Phase Commit', 'Saga Pattern', 'Distributed Locking', 'Leader Election', 'Consensus', 'Quorum', 'Replication Strategies',
    'Fault Tolerance', 'Fault Isolation', 'Circuit Breaker', 'Retry Mechanisms', 'Timeouts', 'Idempotency', 'Backpressure', 'Service Discovery',
    'Heartbeats', 'Split Brain', 'Distributed Tracing',
  ]),
  category('Messaging & Event Processing', 'messaging', 'Decouple work with queues, streams, events, and asynchronous consumers.', '#c026d3', [
    'Message Queues', 'Message Brokers', 'RabbitMQ', 'Apache Kafka', 'AWS SQS', 'Pub/Sub', 'Producers and Consumers', 'Event Streaming',
    'Dead Letter Queues', 'Message Acknowledgements', 'At-Most-Once Delivery', 'At-Least-Once Delivery', 'Exactly-Once Semantics',
    'Background Workers', 'Outbox Pattern', 'Event Sourcing',
  ]),
  category('Backend Architecture', 'backend', 'Design maintainable APIs, identity boundaries, jobs, and service layers.', '#4f46e5', [
    'Backend Architecture Fundamentals', 'API Design', 'REST API Best Practices', 'API Versioning', 'Pagination', 'Authentication', 'Authorization',
    'Session Management', 'JWT', 'OAuth 2.0', 'OpenID Connect', 'Role-Based Access Control', 'Multi-Tenant Architecture',
    'File Upload Architecture', 'Background Processing', 'Dependency Injection', 'Database Access Layers', 'Repository Pattern',
  ]),
  category('Security', 'security', 'Build layered defenses for users, data, software, and infrastructure.', '#be123c', [
    'Security Fundamentals', 'HTTPS and TLS', 'Password Hashing', 'Encryption', 'Authentication vs Authorization', 'SQL Injection',
    'Cross-Site Scripting', 'CSRF', 'CORS', 'Rate Limiting', 'Secrets Management', 'API Security', 'OWASP Top 10',
    'Secure File Uploads', 'Access Control', 'Security Monitoring',
  ]),
  category('Cloud & DevOps', 'cloud-devops', 'Package, deploy, operate, and recover production software.', '#0284c7', [
    'Cloud Computing Fundamentals', 'AWS Architecture', 'EC2', 'S3', 'RDS', 'CloudFront', 'Load Balancers', 'VPC', 'IAM', 'Docker',
    'Docker Compose', 'Kubernetes', 'Containers', 'CI/CD', 'GitHub Actions', 'Infrastructure as Code', 'Terraform', 'Deployment Strategies',
    'Blue-Green Deployment', 'Canary Deployment', 'Auto Scaling', 'High Availability', 'Disaster Recovery',
  ]),
  category('Performance & Observability', 'performance', 'Measure system behavior and turn production signals into action.', '#0f766e', [
    'Performance Optimization', 'Latency', 'Throughput', 'Requests Per Second', 'Response Time', 'Bottleneck Identification', 'Logging',
    'Monitoring', 'Metrics', 'Distributed Tracing', 'Prometheus', 'Grafana', 'OpenTelemetry', 'SLIs', 'SLOs', 'SLAs', 'Error Budgets',
  ]),
  category('Advanced Architecture', 'advanced', 'Patterns for complex domains, migrations, resilience, and global systems.', '#4338ca', [
    'CQRS', 'Saga Pattern', 'Strangler Pattern', 'Sidecar Pattern', 'Bulkhead Pattern', 'Circuit Breaker Pattern', 'Backend for Frontend',
    'API Composition', 'Service Mesh', 'Data Mesh', 'Multi-Region Architecture', 'Active-Active Architecture', 'Active-Passive Architecture',
    'Disaster Recovery Architecture', 'Multi-Tenant Systems',
  ]),
]

const caseStudyNames = [
  'YouTube', 'WhatsApp', 'Instagram', 'Netflix', 'Uber', 'Amazon E-commerce', 'Google Drive', 'Twitter/X', 'URL Shortener',
  'Food Delivery Platform', 'Banking Application', 'Payment System', 'Notification System', 'Chat Application',
  'Online Ticket Booking System', 'Search Engine', 'AI Chatbot', 'AI RAG Knowledge Platform', 'Video Streaming Platform', 'Social Media Feed',
]

export const caseStudies = caseStudyNames.map((name, index) => ({
  title: `Design ${name}`, name, slug: slugify(name),
  level: (index < 3 ? 'Intermediate' : 'Advanced') as Level,
  summary: `A production-focused walkthrough of ${name}, from requirements and capacity assumptions to failure handling and trade-offs.`,
}))

export const allLessons = categories.flatMap((category) =>
  category.topics.map((topic) => ({ ...topic, category: category.title, categorySlug: category.slug })),
)

export const glossary = [
  ['API', 'A contract that lets software programs communicate.', 'A mobile app calls a weather API to get today’s forecast.'],
  ['API Gateway', 'A single entry point that routes and protects requests to backend services.', 'An e-commerce gateway sends cart calls to Cart Service and order calls to Order Service.'],
  ['Availability', 'The percentage of time a system can serve valid requests.', 'A highly available checkout keeps working when one server fails.'],
  ['Bandwidth', 'The amount of data a connection can move per unit of time.', 'A 1 Gbps link can carry more video traffic than a 100 Mbps link.'],
  ['Cache', 'Fast temporary storage for data that is expensive to fetch or compute.', 'Redis stores a popular product record for 60 seconds.'],
  ['CDN', 'A global network of edge servers that serves content near users.', 'A user in Tokyo downloads an image from a Tokyo edge location.'],
  ['CAP', 'A model explaining the consistency and availability trade-off during a network partition.', 'A partitioned cart may accept writes or reject them to preserve one view.'],
  ['Consistency', 'The rules that determine when readers see a completed write.', 'Strong consistency makes a new bank balance visible immediately.'],
  ['Container', 'A portable process package containing an application and its runtime dependencies.', 'A Docker image runs the same API on a laptop and in a cluster.'],
  ['Database', 'An organized system for storing and retrieving data.', 'PostgreSQL stores users, products, and orders.'],
  ['Distributed System', 'A system whose components run on multiple networked computers.', 'A streaming platform uses separate services across many machines.'],
  ['DNS', 'The naming system that maps domains to network addresses.', 'DNS maps academy.example to an IP address.'],
  ['Event', 'A durable statement that something happened.', 'OrderPlaced records that checkout completed.'],
  ['Fault Tolerance', 'The ability to keep operating when a component fails.', 'Traffic moves to another replica when one server crashes.'],
  ['Horizontal Scaling', 'Adding more machines or instances to increase capacity.', 'An API grows from four instances to twelve.'],
  ['Idempotency', 'A property where repeating the same operation has no additional effect.', 'Retrying a payment with the same key creates only one charge.'],
  ['Latency', 'The time required to complete an operation.', 'A search request returns in 120 milliseconds.'],
  ['Load Balancer', 'A component that distributes traffic across healthy servers.', 'Requests are spread across six API instances.'],
  ['Microservices', 'Small independently deployable services organized around business capabilities.', 'Catalog and Payments deploy separately.'],
  ['Message Queue', 'A buffer that stores work until consumers process it.', 'Email jobs wait in a queue for background workers.'],
  ['Replication', 'Keeping copies of data on multiple machines.', 'A primary database streams changes to two replicas.'],
  ['RPS', 'Requests per second, a measure of traffic or processing rate.', 'An API handling 2,000 RPS receives 2,000 requests each second.'],
  ['Scalability', 'The ability to handle growth without unacceptable performance loss.', 'A service adds instances as traffic rises.'],
  ['Sharding', 'Splitting a dataset across independent database partitions.', 'Customer data is assigned to shards by customer ID.'],
  ['Throughput', 'The amount of useful work completed per unit of time.', 'Workers process 50,000 events per minute.'],
  ['Vertical Scaling', 'Increasing the CPU, memory, or storage of one machine.', 'A database moves from 8 GB to 32 GB of RAM.'],
].map(([term, definition, example]) => ({ term, slug: slugify(term), definition, example }))

export const getCategory = (slug: string) => categories.find((item) => item.slug === slug)
export const getLesson = (categorySlug: string, lessonSlug: string) => {
  const category = getCategory(categorySlug)
  const topic = category?.topics.find((item) => item.slug === lessonSlug)
  return category && topic ? { category, topic } : undefined
}
export const getCaseStudy = (slug: string) => caseStudies.find((item) => item.slug === slug)
export const lessonHref = (categorySlug: string, lessonSlug: string) => `/learn/${categorySlug}/${lessonSlug}`
