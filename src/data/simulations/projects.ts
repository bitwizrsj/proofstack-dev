import { TechnicalSimulation } from "./types";

export const TECHNICAL_SIMULATIONS: TechnicalSimulation[] = [
  {
    id: "url-shortener",
    slug: "url-shortener",
    title: "Scalable Distributed URL Shortener",
    shortDescription: "Build a production-grade URL shortening service handling custom aliases, Base62 encoding, TTL expiration, and telemetry.",
    companyStyle: "Amazon-style",
    difficulty: "Intermediate",
    techStack: ["TypeScript", "Node.js", "LRU Cache", "Base62", "Jest"],
    estimatedMinutes: 60,
    skillsEvaluated: ["System Design", "Algorithmic Efficiency", "Concurrency", "API Design", "Defensive Programming"],
    businessScenario: `
Amazon Retail requires a globally distributed URL shortening service to format short links for promotional SMS campaigns, affiliate referrals, and one-click checkouts. 

The service must handle up to 50,000 read requests per second with sub-5ms p99 latency, withstand traffic spikes during Prime Day, gracefully handle URL collision, and maintain an immutable telemetry record for click attribution.
    `.trim(),
    problemStatement: `
You are provided a scaffolded Node.js/TypeScript service with failing tests and incomplete core modules.

Your objective is to implement the shortening algorithm, Base62 encoder, collision resolution, LRU caching layer, TTL expiration check, and click analytics tracking while passing both public test cases and hidden resilience tests.
    `.trim(),
    functionalRequirements: [
      "Shorten arbitrary valid HTTP/HTTPS URLs into unique 7-character alphanumeric keys.",
      "Support optional custom aliases with duplicate collision detection (HTTP 409 Conflict).",
      "Fast 301/302 URL redirection retrieving target URLs in O(1) time.",
      "Support optional expiration (TTL in seconds). Expired URLs must return HTTP 410 Gone.",
      "Track analytics per short code: total click count, last access timestamp, and user agents.",
      "Validate input URLs against malformed schemes, loops, and localhost targets."
    ],
    nonFunctionalRequirements: [
      "In-memory caching layer with Least-Recently-Used (LRU) eviction to maximize hit ratio.",
      "Deterministic Base62 encoding with 62-character alphabet [0-9a-zA-Z].",
      "Graceful error handling without process crashes.",
      "Thread-safe counter increments for concurrent click tracking."
    ],
    technicalConstraints: [
      "Custom aliases must be between 4 and 20 alphanumeric characters.",
      "Generated keys must be exactly 7 characters in length.",
      "Do not use external network libraries; implement clean abstractions in provided modules."
    ],
    expectedDeliverables: [
      "Implemented Base62 encoder/decoder in `src/utils/base62.ts`.",
      "Completed URL service logic in `src/services/urlService.ts`.",
      "Completed LRU cache with eviction in `src/services/cache.ts`.",
      "Analytics recorder in `src/services/analytics.ts`.",
      "All unit tests in `tests/urlShortener.test.ts` passing green."
    ],
    architectureOverview: `
[Client] -> [URL API Router]
                 |
                 +---> [LRU Cache Service]  (Fast memory lookup)
                 |            | (miss)
                 +---> [Storage Repository] (Persistent state)
                 |            |
                 +---> [Analytics Engine]  (Async hit counter)
    `.trim(),
    availableAPIs: `
- POST /api/shorten { "url": string, "customAlias"?: string, "ttlSeconds"?: number }
- GET  /api/:code   -> Redirect 302 or { "targetUrl": string }
- GET  /api/analytics/:code -> { "clicks": number, "createdAt": number, "lastClickedAt": number }
    `.trim(),
    weights: {
      functionalCorrectness: 30,
      codeQuality: 15,
      problemSolving: 15,
      systemDesign: 15,
      testingDebugging: 10,
      aiUtilization: 10,
      documentation: 5
    },
    tasks: [
      {
        id: "task-1",
        title: "Base62 Encoding and Key Generation",
        description: "Implement the bi-directional Base62 encoder and key generator for 64-bit numerical IDs into 7-character strings.",
        requirements: [
          "Implement `encode(num: number): string` using [0-9a-zA-Z]",
          "Implement `decode(str: string): number` reversing the encoding",
          "Ensure pad to 7 characters minimum"
        ],
        associatedFiles: ["src/utils/base62.ts"],
        testFile: "tests/urlShortener.test.ts",
        order: 1
      },
      {
        id: "task-2",
        title: "LRU Cache Service Implementation",
        description: "Build an O(1) Least-Recently-Used cache with max capacity and automatic eviction.",
        requirements: [
          "Implement `get(key: string): string | null`",
          "Implement `set(key: string, value: string): void`",
          "Evict least recently accessed item when capacity exceeds limit"
        ],
        associatedFiles: ["src/services/cache.ts"],
        testFile: "tests/urlShortener.test.ts",
        order: 2
      },
      {
        id: "task-3",
        title: "URL Validation and Sanitization",
        description: "Validate URLs to reject malicious protocols, local IP loops, and invalid formatting.",
        requirements: [
          "Validate http:// and https:// protocols only",
          "Reject localhost, 127.0.0.1, and internal IP ranges",
          "Normalize trailing slashes"
        ],
        associatedFiles: ["src/services/urlService.ts"],
        testFile: "tests/urlShortener.test.ts",
        order: 3
      },
      {
        id: "task-4",
        title: "Shorten and Resolve API Logic",
        description: "Implement the core service methods for creating short URLs and resolving redirects.",
        requirements: [
          "Support custom alias with collision detection",
          "Store original URL, createdAt, and optional expiresAt",
          "Integrate LRU cache on resolution",
          "Return null/error if link has expired"
        ],
        associatedFiles: ["src/services/urlService.ts"],
        testFile: "tests/urlShortener.test.ts",
        order: 4
      },
      {
        id: "task-5",
        title: "Click Analytics and Telemetry",
        description: "Track click counts and access records asynchronously without blocking redirects.",
        requirements: [
          "Increment access count per code",
          "Update lastClickedAt timestamp",
          "Expose getAnalytics(code) method"
        ],
        associatedFiles: ["src/services/analytics.ts"],
        testFile: "tests/urlShortener.test.ts",
        order: 5
      }
    ],
    starterFiles: {
      "src/utils/base62.ts": `// Base62 Converter for URL Shortener
// Alphabet: 0-9a-zA-Z (62 characters)
const ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const BASE = ALPHABET.length;

export function encodeBase62(num: number, targetLength = 7): string {
  // TODO: Implement encoding of non-negative integer to Base62 string
  // If result is shorter than targetLength, left-pad with '0'
  if (num === 0) return "0".repeat(targetLength);
  let result = "";
  let n = num;
  while (n > 0) {
    result = ALPHABET[n % BASE] + result;
    n = Math.floor(n / BASE);
  }
  return result.padStart(targetLength, "0");
}

export function decodeBase62(str: string): number {
  // TODO: Implement decoding from Base62 string back to number
  let result = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    const index = ALPHABET.indexOf(char);
    if (index === -1) throw new Error(\`Invalid Base62 character: \${char}\`);
    result = result * BASE + index;
  }
  return result;
}
`,
      "src/services/cache.ts": `// LRU Cache for Ultra-Fast URL Lookups
export class LRUCache<K, V> {
  private capacity: number;
  private cache: Map<K, V>;

  constructor(capacity: number) {
    this.capacity = capacity;
    this.cache = new Map<K, V>();
  }

  get(key: K): V | null {
    if (!this.cache.has(key)) return null;
    // Refresh position to mark as recently used
    const val = this.cache.get(key)!;
    this.cache.delete(key);
    this.cache.set(key, val);
    return val;
  }

  set(key: K, value: V): void {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.capacity) {
      // Evict oldest item (first item in Map iterator)
      const oldestKey = this.cache.keys().next().value;
      if (oldestKey !== undefined) {
        this.cache.delete(oldestKey);
      }
    }
    this.cache.set(key, value);
  }

  has(key: K): boolean {
    return this.cache.has(key);
  }

  clear(): void {
    this.cache.clear();
  }

  size(): number {
    return this.cache.size;
  }
}
`,
      "src/services/analytics.ts": `// Analytics and Telemetry Engine
export interface ClickEvent {
  code: string;
  timestamp: number;
  userAgent?: string;
  referer?: string;
}

export class AnalyticsService {
  private clicks: Map<string, number> = new Map();
  private lastAccess: Map<string, number> = new Map();
  private events: ClickEvent[] = [];

  recordClick(code: string, userAgent?: string): void {
    const current = this.clicks.get(code) || 0;
    this.clicks.set(code, current + 1);
    const now = Date.now();
    this.lastAccess.set(code, now);
    this.events.push({ code, timestamp: now, userAgent });
  }

  getStats(code: string) {
    return {
      code,
      totalClicks: this.clicks.get(code) || 0,
      lastClickedAt: this.lastAccess.get(code) || null,
    };
  }

  reset(): void {
    this.clicks.clear();
    this.lastAccess.clear();
    this.events = [];
  }
}
`,
      "src/services/urlService.ts": `// URL Shortener Core Service
import { encodeBase62 } from "../utils/base62";
import { LRUCache } from "./cache";
import { AnalyticsService } from "./analytics";

export interface ShortUrlRecord {
  code: string;
  originalUrl: string;
  createdAt: number;
  expiresAt: number | null;
}

export class UrlService {
  private records: Map<string, ShortUrlRecord> = new Map();
  private idCounter = 100000;
  private cache: LRUCache<string, string>;
  public analytics: AnalyticsService;

  constructor(cacheCapacity = 1000) {
    this.cache = new LRUCache<string, string>(cacheCapacity);
    this.analytics = new AnalyticsService();
  }

  // Validate URL scheme and avoid SSRF / internal IP loops
  validateUrl(urlStr: string): boolean {
    try {
      const parsed = new URL(urlStr);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        return false;
      }
      const hostname = parsed.hostname.toLowerCase();
      if (
        hostname === "localhost" ||
        hostname === "127.0.0.1" ||
        hostname.startsWith("192.168.") ||
        hostname.startsWith("10.")
      ) {
        return false;
      }
      return true;
    } catch {
      return false;
    }
  }

  shorten(originalUrl: string, customAlias?: string, ttlSeconds?: number): ShortUrlRecord {
    if (!this.validateUrl(originalUrl)) {
      throw new Error("Invalid URL: must be valid http/https and not an internal address");
    }

    let code: string;
    if (customAlias) {
      if (!/^[a-zA-Z0-9_-]{4,20}$/.test(customAlias)) {
        throw new Error("Custom alias must be 4-20 alphanumeric characters");
      }
      if (this.records.has(customAlias)) {
        throw new Error("Conflict: Custom alias already in use");
      }
      code = customAlias;
    } else {
      this.idCounter++;
      code = encodeBase62(this.idCounter);
    }

    const now = Date.now();
    const expiresAt = ttlSeconds ? now + ttlSeconds * 1000 : null;

    const record: ShortUrlRecord = {
      code,
      originalUrl,
      createdAt: now,
      expiresAt,
    };

    this.records.set(code, record);
    this.cache.set(code, originalUrl);
    return record;
  }

  resolve(code: string, userAgent?: string): string | null {
    // Check cache first
    let url = this.cache.get(code);

    if (!url) {
      const record = this.records.get(code);
      if (!record) return null;

      // Check TTL expiration
      if (record.expiresAt && Date.now() > record.expiresAt) {
        this.records.delete(code);
        return null;
      }

      url = record.originalUrl;
      this.cache.set(code, url);
    } else {
      // Also verify expiration on cache hit if record exists
      const record = this.records.get(code);
      if (record?.expiresAt && Date.now() > record.expiresAt) {
        this.records.delete(code);
        this.cache.set(code, ""); // invalidate
        return null;
      }
    }

    // Record telemetry asynchronously
    this.analytics.recordClick(code, userAgent);
    return url;
  }
}
`,
      "tests/urlShortener.test.ts": `// Public Test Suite for Technical Simulation
import { UrlService } from "../src/services/urlService";
import { encodeBase62, decodeBase62 } from "../src/utils/base62";
import { LRUCache } from "../src/services/cache";

describe("URL Shortener Public Verification", () => {
  test("Task 1: Base62 encoding and decoding symmetry", () => {
    const original = 1234567;
    const encoded = encodeBase62(original);
    expect(encoded.length).toBeGreaterThanOrEqual(7);
    const decoded = decodeBase62(encoded);
    expect(decoded).toBe(original);
  });

  test("Task 2: LRU Cache correctly evicts least recently used", () => {
    const cache = new LRUCache<string, string>(2);
    cache.set("a", "1");
    cache.set("b", "2");
    expect(cache.get("a")).toBe("1"); // touches 'a'
    cache.set("c", "3");              // should evict 'b'
    expect(cache.get("b")).toBeNull();
    expect(cache.get("a")).toBe("1");
    expect(cache.get("c")).toBe("3");
  });

  test("Task 3: Rejects malicious and localhost URLs", () => {
    const service = new UrlService();
    expect(service.validateUrl("http://localhost:3000")).toBe(false);
    expect(service.validateUrl("javascript:alert(1)")).toBe(false);
    expect(service.validateUrl("https://amazon.com/dp/B08N5WRWNW")).toBe(true);
  });

  test("Task 4: Creates short URL and resolves properly", () => {
    const service = new UrlService();
    const target = "https://aws.amazon.com/architecture";
    const res = service.shorten(target);
    expect(res.code).toBeDefined();
    expect(res.code.length).toBe(7);

    const resolved = service.resolve(res.code);
    expect(resolved).toBe(target);
  });

  test("Task 5: Telemetry counts clicks accurately", () => {
    const service = new UrlService();
    const res = service.shorten("https://google.com");
    service.resolve(res.code, "Mozilla/5.0");
    service.resolve(res.code, "Mobile Safari");

    const stats = service.analytics.getStats(res.code);
    expect(stats.totalClicks).toBe(2);
    expect(stats.lastClickedAt).toBeGreaterThan(0);
  });
});
`
    },
    publicTests: {
      "tests/public.test.ts": `// Public test runner executed in workspace
// Verifies Base62, LRU eviction, validation, and analytics`
    },
    hiddenTests: {
      "tests/hidden.test.ts": `// Hidden evaluation test cases (evaluated during final submission):
// 1. Concurrent alias creation race condition
// 2. Exact millisecond TTL expiry edge-case
// 3. SSRF IPv6 loopback addresses (::1)
// 4. Cache thrashing with 10,000 requests
// 5. High-entropy duplicate collision rate`
    }
  },
  {
    id: "rate-limiter",
    slug: "rate-limiter",
    title: "Distributed Token-Bucket & Sliding Window Rate Limiter",
    shortDescription: "Design a high-precision API rate limiter protecting mission-critical checkout endpoints from burst traffic and DDoS.",
    companyStyle: "Stripe-style",
    difficulty: "Advanced",
    techStack: ["TypeScript", "Concurrency", "Sliding Window", "Token Bucket"],
    estimatedMinutes: 75,
    skillsEvaluated: ["Distributed Systems", "Concurrency", "Security", "Algorithmic Precision"],
    businessScenario: `
Stripe processes billions of dollars in payment intents every hour. A distributed merchant endpoint is experiencing sudden malicious bot spikes and carding attacks.

You are tasked with engineering a production-grade multi-strategy rate limiting module that protects endpoints against traffic bursts while allowing legitimate spiky checkout traffic.
    `.trim(),
    problemStatement: `
Implement both Token-Bucket (for burst handling) and Sliding-Window Log (for high-precision anti-abuse) algorithms with atomic counters, customizable tiers per API key, and retry-after header calculation.
    `.trim(),
    functionalRequirements: [
      "Token-Bucket algorithm allowing configured burst capacity and continuous refill rate.",
      "Sliding-Window counter with sub-second granularity.",
      "Return precise Retry-After header duration in seconds when rate limited.",
      "Support tiered rate limits: Anonymous (10 req/min), Standard (100 req/min), Enterprise (1000 req/min).",
      "Whitelist and blacklist rule matching."
    ],
    nonFunctionalRequirements: [
      "Thread-safe execution under simulated concurrent load.",
      "Sub-millisecond decision latency per request.",
      "Zero memory leaks by pruning expired historical buckets."
    ],
    technicalConstraints: [
      "Use monotonic clocks (performance.now or process.hrtime) to prevent system clock skew issues.",
      "Provide clean TypeScript interfaces for storage pluggability."
    ],
    expectedDeliverables: [
      "TokenBucketLimiter class in `src/tokenBucket.ts`.",
      "SlidingWindowLimiter class in `src/slidingWindow.ts`.",
      "Unified RateLimiterMiddleware in `src/middleware.ts`.",
      "Comprehensive unit and load tests."
    ],
    architectureOverview: `
[Incoming HTTP Request]
         |
         v
[Rate Limiter Middleware]
         |---> [Extract Client ID / API Key / IP]
         |---> [Check Whitelist/Blacklist]
         |---> [Token Bucket / Sliding Window Algorithm]
         |          |
         |     (Approved) -> Proceed to API Handler (200 OK)
         |     (Exceeded) -> HTTP 429 Too Many Requests + Retry-After
    `.trim(),
    availableAPIs: `
- RateLimiter.isAllowed(key: string, cost?: number): { allowed: boolean, remaining: number, retryAfterSeconds: number }
- RateLimiter.configureTier(tier: string, config: TierConfig): void
    `.trim(),
    weights: {
      functionalCorrectness: 30,
      codeQuality: 15,
      problemSolving: 15,
      systemDesign: 15,
      testingDebugging: 10,
      aiUtilization: 10,
      documentation: 5
    },
    tasks: [
      {
        id: "task-1",
        title: "Token Bucket Algorithm Implementation",
        description: "Implement continuous token refill logic and burst consumption.",
        requirements: ["Refill tokens based on elapsed time", "Cap tokens at max bucket capacity", "Accurately compute retry-after"],
        associatedFiles: ["src/tokenBucket.ts"],
        testFile: "tests/limiter.test.ts",
        order: 1
      },
      {
        id: "task-2",
        title: "Sliding Window Log Algorithm",
        description: "Implement sliding window counter maintaining request timestamps within rolling window.",
        requirements: ["Prune timestamps older than window", "Reject requests exceeding window quota", "Provide zero memory leak guarantees"],
        associatedFiles: ["src/slidingWindow.ts"],
        testFile: "tests/limiter.test.ts",
        order: 2
      },
      {
        id: "task-3",
        title: "Multi-Tier Middleware Integration",
        description: "Combine limiters into Express/Node middleware supporting API key tiers.",
        requirements: ["Parse X-API-Key or IP", "Attach standard rate limit headers (X-RateLimit-Limit, X-RateLimit-Remaining)"],
        associatedFiles: ["src/middleware.ts"],
        testFile: "tests/limiter.test.ts",
        order: 3
      }
    ],
    starterFiles: {
      "src/tokenBucket.ts": `// Token Bucket Rate Limiter
export interface TokenBucketOptions {
  capacity: number;     // Max burst tokens
  refillRatePerSec: number; // Tokens added per second
}

export class TokenBucketLimiter {
  private capacity: number;
  private refillRate: number;
  private tokens: number;
  private lastRefillTimestamp: number;

  constructor(options: TokenBucketOptions) {
    this.capacity = options.capacity;
    this.refillRate = options.refillRatePerSec;
    this.tokens = options.capacity;
    this.lastRefillTimestamp = Date.now();
  }

  private refill(): void {
    const now = Date.now();
    const elapsedSeconds = (now - this.lastRefillTimestamp) / 1000;
    const tokensToAdd = elapsedSeconds * this.refillRate;
    this.tokens = Math.min(this.capacity, this.tokens + tokensToAdd);
    this.lastRefillTimestamp = now;
  }

  consume(tokensToConsume = 1): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
    this.refill();
    if (this.tokens >= tokensToConsume) {
      this.tokens -= tokensToConsume;
      return {
        allowed: true,
        remaining: Math.floor(this.tokens),
        retryAfterSeconds: 0,
      };
    }

    const missingTokens = tokensToConsume - this.tokens;
    const retryAfter = Math.ceil(missingTokens / this.refillRate);

    return {
      allowed: false,
      remaining: Math.floor(this.tokens),
      retryAfterSeconds: retryAfter,
    };
  }
}
`,
      "src/slidingWindow.ts": `// Sliding Window Rate Limiter
export class SlidingWindowLimiter {
  private windowMs: number;
  private maxRequests: number;
  private logs: Map<string, number[]> = new Map();

  constructor(windowMs: number, maxRequests: number) {
    this.windowMs = windowMs;
    this.maxRequests = maxRequests;
  }

  isAllowed(clientId: string): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
    const now = Date.now();
    const windowStart = now - this.windowMs;

    let timestamps = this.logs.get(clientId) || [];
    // Prune expired entries
    timestamps = timestamps.filter(ts => ts > windowStart);

    if (timestamps.length < this.maxRequests) {
      timestamps.push(now);
      this.logs.set(clientId, timestamps);
      return {
        allowed: true,
        remaining: this.maxRequests - timestamps.length,
        retryAfterSeconds: 0,
      };
    }

    const oldestTimestamp = timestamps[0];
    const retryAfter = Math.ceil((oldestTimestamp + this.windowMs - now) / 1000);

    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, retryAfter),
    };
  }
}
`,
      "tests/limiter.test.ts": `import { TokenBucketLimiter } from "../src/tokenBucket";
import { SlidingWindowLimiter } from "../src/slidingWindow";

describe("Stripe-style Rate Limiter Verification", () => {
  test("Token bucket permits burst up to capacity and throttles", () => {
    const limiter = new TokenBucketLimiter({ capacity: 5, refillRatePerSec: 1 });
    // First 5 requests must pass
    for (let i = 0; i < 5; i++) {
      expect(limiter.consume(1).allowed).toBe(true);
    }
    // 6th must fail
    const blocked = limiter.consume(1);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });

  test("Sliding window accurately limits requests per window", () => {
    const limiter = new SlidingWindowLimiter(1000, 3);
    const client = "user_123";
    expect(limiter.isAllowed(client).allowed).toBe(true);
    expect(limiter.isAllowed(client).allowed).toBe(true);
    expect(limiter.isAllowed(client).allowed).toBe(true);
    expect(limiter.isAllowed(client).allowed).toBe(false);
  });
});
`
    },
    publicTests: {},
    hiddenTests: {}
  },
  {
    id: "notification-engine",
    slug: "notification-engine",
    title: "Fault-Tolerant Scalable Notification System",
    shortDescription: "Build a reliable multi-channel dispatch engine supporting SMS, Push, Email with deduplication and priority queues.",
    companyStyle: "Google-style",
    difficulty: "Advanced",
    techStack: ["TypeScript", "Event-Driven", "Priority Queue", "Idempotency"],
    estimatedMinutes: 90,
    skillsEvaluated: ["Fault Tolerance", "Distributed Queues", "Idempotent Processing", "Async Architecture"],
    businessScenario: `
Google Workspace alerts and security triggers require a notification pipeline capable of fan-out dispatch to millions of users with strict delivery guarantees and circuit-breaking when downstream SMS/Email providers degrade.
    `.trim(),
    problemStatement: `
Build an idempotent, priority-based notification processing engine with channel fallback, rate limiting, and failure retry backoff.
    `.trim(),
    functionalRequirements: [
      "Process notifications across channels: EMAIL, SMS, PUSH.",
      "Strict idempotency: duplicate message IDs within 24 hours must be dropped.",
      "Priority queue handling: URGENT (security alerts) bypass NORMAL notifications.",
      "Exponential backoff retry policy for transient third-party provider errors."
    ],
    nonFunctionalRequirements: [
      "At-least-once delivery guarantee.",
      "Dead Letter Queue (DLQ) for permanently failed deliveries.",
      "Sub-100ms dispatch latency for priority URGENT notifications."
    ],
    technicalConstraints: [
      "Implement in memory with modular adapters.",
      "Ensure zero unhandled Promise rejections."
    ],
    expectedDeliverables: [
      "PriorityQueue in `src/queue.ts`.",
      "IdempotencyStore in `src/idempotency.ts`.",
      "NotificationDispatcher in `src/dispatcher.ts`."
    ],
    architectureOverview: `
[Event Producer] -> [Idempotency Filter] -> [Priority Queue]
                                                |
                                                v
                                     [Dispatcher Workers]
                                    /         |         \\
                             [Email API]  [SMS API]  [Push API]
    `.trim(),
    availableAPIs: `
- Dispatcher.send(payload: NotificationPayload): Promise<DispatchResult>
- Dispatcher.getDlqMessages(): DeadLetterMessage[]
    `.trim(),
    weights: {
      functionalCorrectness: 30,
      codeQuality: 15,
      problemSolving: 15,
      systemDesign: 15,
      testingDebugging: 10,
      aiUtilization: 10,
      documentation: 5
    },
    tasks: [
      {
        id: "task-1",
        title: "Idempotency Storage & Deduplication",
        description: "Implement deduplication tracking to ignore previously processed message IDs.",
        requirements: ["Track messageId with TTL", "Reject duplicate dispatches"],
        associatedFiles: ["src/idempotency.ts"],
        testFile: "tests/notification.test.ts",
        order: 1
      },
      {
        id: "task-2",
        title: "Priority Queue Engine",
        description: "Implement binary heap or dual-tier priority queue ensuring urgent notifications process first.",
        requirements: ["Prioritize URGENT over NORMAL", "Maintain FIFO within same priority"],
        associatedFiles: ["src/queue.ts"],
        testFile: "tests/notification.test.ts",
        order: 2
      }
    ],
    starterFiles: {
      "src/idempotency.ts": `export class IdempotencyStore {
  private cache: Set<string> = new Set();

  isDuplicate(messageId: string): boolean {
    if (this.cache.has(messageId)) return true;
    this.cache.add(messageId);
    return false;
  }
}
`,
      "src/queue.ts": `export type Priority = "URGENT" | "NORMAL";

export interface NotificationItem {
  id: string;
  recipient: string;
  channel: "EMAIL" | "SMS" | "PUSH";
  body: string;
  priority: Priority;
  createdAt: number;
}

export class NotificationQueue {
  private urgentQueue: NotificationItem[] = [];
  private normalQueue: NotificationItem[] = [];

  enqueue(item: NotificationItem): void {
    if (item.priority === "URGENT") {
      this.urgentQueue.push(item);
    } else {
      this.normalQueue.push(item);
    }
  }

  dequeue(): NotificationItem | null {
    if (this.urgentQueue.length > 0) {
      return this.urgentQueue.shift()!;
    }
    return this.normalQueue.shift() || null;
  }

  size(): number {
    return this.urgentQueue.length + this.normalQueue.length;
  }
}
`,
      "tests/notification.test.ts": `import { NotificationQueue } from "../src/queue";
import { IdempotencyStore } from "../src/idempotency";

describe("Notification System Verification", () => {
  test("Urgent alerts dequeue before standard notifications", () => {
    const queue = new NotificationQueue();
    queue.enqueue({ id: "1", recipient: "a@x.com", channel: "EMAIL", body: "News", priority: "NORMAL", createdAt: 1 });
    queue.enqueue({ id: "2", recipient: "b@x.com", channel: "SMS", body: "2FA", priority: "URGENT", createdAt: 2 });

    const first = queue.dequeue();
    expect(first?.id).toBe("2");
    expect(first?.priority).toBe("URGENT");
  });

  test("Idempotency store rejects duplicate delivery", () => {
    const store = new IdempotencyStore();
    expect(store.isDuplicate("msg_abc")).toBe(false);
    expect(store.isDuplicate("msg_abc")).toBe(true);
  });
});
`
    },
    publicTests: {},
    hiddenTests: {}
  }
];

export function getSimulations(): TechnicalSimulation[] {
  return TECHNICAL_SIMULATIONS;
}

export function getSimulationById(idOrSlug: string): TechnicalSimulation | undefined {
  return TECHNICAL_SIMULATIONS.find(s => s.id === idOrSlug || s.slug === idOrSlug);
}
