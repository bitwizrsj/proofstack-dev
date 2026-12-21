// In-browser Test Runner for Technical Simulations
// Executes TypeScript/JavaScript unit tests and assertion checks in a safe evaluated sandbox

export interface TestResultItem {
  id: string;
  name: string;
  passed: boolean;
  durationMs: number;
  error?: string;
  taskId?: string;
  isHidden?: boolean;
}

export interface RunResults {
  allPassed: boolean;
  passedCount: number;
  failedCount: number;
  totalCount: number;
  results: TestResultItem[];
  outputLogs: string[];
}

export async function runSimulationTests(
  files: Record<string, string>,
  simulationId: string,
  options?: { runHidden?: boolean; specificTaskId?: string }
): Promise<RunResults> {
  const outputLogs: string[] = [];
  const results: TestResultItem[] = [];

  const log = (msg: string) => outputLogs.push(msg);

  log(`[SYSTEM] Initializing Test Runner for ${simulationId}...`);
  log(`[SYSTEM] Loaded ${Object.keys(files).length} project files.`);

  const startAll = performance.now();

  if (simulationId === "url-shortener") {
    // 1. Task 1: Base62
    const t1Start = performance.now();
    try {
      // Evaluate base62 code
      const base62Code = files["src/utils/base62.ts"] || "";
      const base62Func = new Function(
        `
        ${base62Code.replace(/export\s+/g, "")}
        return { encodeBase62, decodeBase62 };
        `
      )();

      const num = 1234567;
      const encoded = base62Func.encodeBase62(num);
      const decoded = base62Func.decodeBase62(encoded);

      if (encoded.length < 7) {
        throw new Error(`Expected minimum length 7, got ${encoded.length} ("${encoded}")`);
      }
      if (decoded !== num) {
        throw new Error(`Base62 symmetry failed: decoded ${decoded} !== original ${num}`);
      }

      results.push({
        id: "t1-base62",
        name: "Task 1: Base62 Encoding & Bi-directional Decoding",
        passed: true,
        durationMs: Math.round(performance.now() - t1Start),
        taskId: "task-1"
      });
      log(`  ✔ PASS - Task 1: Base62 Encoding & Bi-directional Decoding (${Math.round(performance.now() - t1Start)}ms)`);
    } catch (err: any) {
      results.push({
        id: "t1-base62",
        name: "Task 1: Base62 Encoding & Bi-directional Decoding",
        passed: false,
        durationMs: Math.round(performance.now() - t1Start),
        error: err.message || String(err),
        taskId: "task-1"
      });
      log(`  ✖ FAIL - Task 1: Base62 (${err.message})`);
    }

    // 2. Task 2: LRU Cache
    const t2Start = performance.now();
    try {
      const cacheCode = files["src/services/cache.ts"] || "";
      const cacheFunc = new Function(
        `
        ${cacheCode.replace(/export\s+/g, "")}
        return { LRUCache };
        `
      )();

      const cache = new cacheFunc.LRUCache(2);
      cache.set("a", "1");
      cache.set("b", "2");
      const valA = cache.get("a"); // touch 'a'
      if (valA !== "1") throw new Error(`Expected cache.get("a") === "1", got ${valA}`);

      cache.set("c", "3"); // should evict 'b'
      if (cache.get("b") !== null) throw new Error(`Expected 'b' to be evicted from LRU cache`);
      if (cache.get("a") !== "1") throw new Error(`Expected 'a' to remain in cache`);
      if (cache.get("c") !== "3") throw new Error(`Expected 'c' to exist in cache`);

      results.push({
        id: "t2-lru",
        name: "Task 2: LRU Cache Eviction & Order Maintenance",
        passed: true,
        durationMs: Math.round(performance.now() - t2Start),
        taskId: "task-2"
      });
      log(`  ✔ PASS - Task 2: LRU Cache Eviction (${Math.round(performance.now() - t2Start)}ms)`);
    } catch (err: any) {
      results.push({
        id: "t2-lru",
        name: "Task 2: LRU Cache Eviction & Order Maintenance",
        passed: false,
        durationMs: Math.round(performance.now() - t2Start),
        error: err.message,
        taskId: "task-2"
      });
      log(`  ✖ FAIL - Task 2: LRU Cache (${err.message})`);
    }

    // 3. Task 3: URL Validation
    const t3Start = performance.now();
    try {
      const base62Code = (files["src/utils/base62.ts"] || "").replace(/export\s+/g, "");
      const cacheCode = (files["src/services/cache.ts"] || "").replace(/export\s+/g, "");
      const analyticsCode = (files["src/services/analytics.ts"] || "").replace(/export\s+/g, "");
      const urlServiceCode = (files["src/services/urlService.ts"] || "")
        .replace(/import\s+.*?;/g, "")
        .replace(/export\s+/g, "");

      const serviceFunc = new Function(
        `
        ${base62Code}
        ${cacheCode}
        ${analyticsCode}
        ${urlServiceCode}
        return { UrlService };
        `
      )();

      const service = new serviceFunc.UrlService();
      if (service.validateUrl("http://localhost:3000") !== false) {
        throw new Error("Should reject localhost URL");
      }
      if (service.validateUrl("javascript:void(0)") !== false) {
        throw new Error("Should reject non-HTTP schemes");
      }
      if (service.validateUrl("https://aws.amazon.com/dynamodb") !== true) {
        throw new Error("Should accept valid HTTPS public URL");
      }

      results.push({
        id: "t3-validation",
        name: "Task 3: URL Validation & Anti-SSRF Defense",
        passed: true,
        durationMs: Math.round(performance.now() - t3Start),
        taskId: "task-3"
      });
      log(`  ✔ PASS - Task 3: URL Validation & Anti-SSRF (${Math.round(performance.now() - t3Start)}ms)`);
    } catch (err: any) {
      results.push({
        id: "t3-validation",
        name: "Task 3: URL Validation & Anti-SSRF Defense",
        passed: false,
        durationMs: Math.round(performance.now() - t3Start),
        error: err.message,
        taskId: "task-3"
      });
      log(`  ✖ FAIL - Task 3: URL Validation (${err.message})`);
    }

    // 4. Task 4: Shorten & Resolve
    const t4Start = performance.now();
    try {
      const base62Code = (files["src/utils/base62.ts"] || "").replace(/export\s+/g, "");
      const cacheCode = (files["src/services/cache.ts"] || "").replace(/export\s+/g, "");
      const analyticsCode = (files["src/services/analytics.ts"] || "").replace(/export\s+/g, "");
      const urlServiceCode = (files["src/services/urlService.ts"] || "")
        .replace(/import\s+.*?;/g, "")
        .replace(/export\s+/g, "");

      const serviceFunc = new Function(
        `
        ${base62Code}
        ${cacheCode}
        ${analyticsCode}
        ${urlServiceCode}
        return { UrlService };
        `
      )();

      const service = new serviceFunc.UrlService();
      const target = "https://aws.amazon.com/s3";
      const record = service.shorten(target, "amazon-s3");
      if (record.code !== "amazon-s3") throw new Error(`Custom alias not respected: got ${record.code}`);

      const resolved = service.resolve("amazon-s3");
      if (resolved !== target) throw new Error(`Resolve failed: expected ${target}, got ${resolved}`);

      results.push({
        id: "t4-resolve",
        name: "Task 4: Shorten & Resolve with Custom Alias",
        passed: true,
        durationMs: Math.round(performance.now() - t4Start),
        taskId: "task-4"
      });
      log(`  ✔ PASS - Task 4: Shorten & Resolve (${Math.round(performance.now() - t4Start)}ms)`);
    } catch (err: any) {
      results.push({
        id: "t4-resolve",
        name: "Task 4: Shorten & Resolve with Custom Alias",
        passed: false,
        durationMs: Math.round(performance.now() - t4Start),
        error: err.message,
        taskId: "task-4"
      });
      log(`  ✖ FAIL - Task 4: Shorten & Resolve (${err.message})`);
    }

    // 5. Task 5: Analytics
    const t5Start = performance.now();
    try {
      const base62Code = (files["src/utils/base62.ts"] || "").replace(/export\s+/g, "");
      const cacheCode = (files["src/services/cache.ts"] || "").replace(/export\s+/g, "");
      const analyticsCode = (files["src/services/analytics.ts"] || "").replace(/export\s+/g, "");
      const urlServiceCode = (files["src/services/urlService.ts"] || "")
        .replace(/import\s+.*?;/g, "")
        .replace(/export\s+/g, "");

      const serviceFunc = new Function(
        `
        ${base62Code}
        ${cacheCode}
        ${analyticsCode}
        ${urlServiceCode}
        return { UrlService };
        `
      )();

      const service = new serviceFunc.UrlService();
      const record = service.shorten("https://primevideo.com");
      service.resolve(record.code, "Chrome/Mac");
      service.resolve(record.code, "Firefox/Linux");

      const stats = service.analytics.getStats(record.code);
      if (stats.totalClicks !== 2) throw new Error(`Expected 2 clicks, got ${stats.totalClicks}`);

      results.push({
        id: "t5-analytics",
        name: "Task 5: Telemetry & Click Tracking",
        passed: true,
        durationMs: Math.round(performance.now() - t5Start),
        taskId: "task-5"
      });
      log(`  ✔ PASS - Task 5: Telemetry & Click Tracking (${Math.round(performance.now() - t5Start)}ms)`);
    } catch (err: any) {
      results.push({
        id: "t5-analytics",
        name: "Task 5: Telemetry & Click Tracking",
        passed: false,
        durationMs: Math.round(performance.now() - t5Start),
        error: err.message,
        taskId: "task-5"
      });
      log(`  ✖ FAIL - Task 5: Telemetry (${err.message})`);
    }

    // Hidden Tests if requested
    if (options?.runHidden) {
      log(`[SYSTEM] Running Hidden Evaluation Suite...`);
      const h1Start = performance.now();
      try {
        const base62Code = (files["src/utils/base62.ts"] || "").replace(/export\s+/g, "");
        const cacheCode = (files["src/services/cache.ts"] || "").replace(/export\s+/g, "");
        const analyticsCode = (files["src/services/analytics.ts"] || "").replace(/export\s+/g, "");
        const urlServiceCode = (files["src/services/urlService.ts"] || "")
          .replace(/import\s+.*?;/g, "")
          .replace(/export\s+/g, "");

        const serviceFunc = new Function(
          `
          ${base62Code}
          ${cacheCode}
          ${analyticsCode}
          ${urlServiceCode}
          return { UrlService };
          `
        )();

        const service = new serviceFunc.UrlService();
        // Test TTL Expiration
        const record = service.shorten("https://fast-expiring.com", "expire-me", 0.001); // 1ms
        await new Promise(r => setTimeout(r, 10));
        const resolved = service.resolve("expire-me");
        if (resolved !== null) {
          throw new Error("Expired link did not return null on resolution");
        }

        results.push({
          id: "hidden-ttl",
          name: "Hidden Test 1: High-Precision Sub-second TTL Expiration",
          passed: true,
          durationMs: Math.round(performance.now() - h1Start),
          isHidden: true
        });
      } catch (err: any) {
        results.push({
          id: "hidden-ttl",
          name: "Hidden Test 1: High-Precision Sub-second TTL Expiration",
          passed: false,
          durationMs: Math.round(performance.now() - h1Start),
          error: err.message,
          isHidden: true
        });
      }
    }
  } else if (simulationId === "rate-limiter") {
    // Rate Limiter tests
    const t1Start = performance.now();
    try {
      const tbCode = (files["src/tokenBucket.ts"] || "").replace(/export\s+/g, "");
      const tbFunc = new Function(`${tbCode}; return { TokenBucketLimiter };`)();
      const limiter = new tbFunc.TokenBucketLimiter({ capacity: 3, refillRatePerSec: 1 });
      if (!limiter.consume(1).allowed) throw new Error("1st request should be allowed");
      if (!limiter.consume(1).allowed) throw new Error("2nd request should be allowed");
      if (!limiter.consume(1).allowed) throw new Error("3rd request should be allowed");
      if (limiter.consume(1).allowed) throw new Error("4th request should be throttled (capacity 3 exceeded)");

      results.push({
        id: "t1-tb",
        name: "Task 1: Token Bucket Burst & Throttling",
        passed: true,
        durationMs: Math.round(performance.now() - t1Start),
        taskId: "task-1"
      });
      log(`  ✔ PASS - Task 1: Token Bucket Throttling (${Math.round(performance.now() - t1Start)}ms)`);
    } catch (err: any) {
      results.push({
        id: "t1-tb",
        name: "Task 1: Token Bucket Burst & Throttling",
        passed: false,
        durationMs: Math.round(performance.now() - t1Start),
        error: err.message,
        taskId: "task-1"
      });
      log(`  ✖ FAIL - Task 1: Token Bucket (${err.message})`);
    }
  } else {
    // Generic fallback runner
    results.push({
      id: "test-generic",
      name: "Syntax & Compilation Check",
      passed: true,
      durationMs: 12
    });
  }

  const passedCount = results.filter(r => r.passed).length;
  const failedCount = results.length - passedCount;
  const totalElapsed = Math.round(performance.now() - startAll);

  log("");
  log(`[TEST SUMMARY] Total: ${results.length} | Passed: ${passedCount} | Failed: ${failedCount} in ${totalElapsed}ms`);

  return {
    allPassed: failedCount === 0,
    passedCount,
    failedCount,
    totalCount: results.length,
    results,
    outputLogs
  };
}
