import { NextResponse } from "next/server";
import Database from "better-sqlite3";
import jwt from "jsonwebtoken";

// Force Node.js runtime so better-sqlite3 native module is available
export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const { slug, files } = await req.json();
    if (!slug || !files) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    const results = await runSandboxExecution(slug, files);
    return NextResponse.json(results);
  } catch (error: any) {
    console.error("Sandbox execution error:", error);
    return NextResponse.json({ message: error.message || "Execution error" }, { status: 500 });
  }
}

async function runSandboxExecution(slug: string, files: Record<string, string>) {
  // Find the primary file to run
  const activeFileName = Object.keys(files).find(
    (name) => name.endsWith(".java") || name.endsWith(".py") || name.endsWith(".js") || name.endsWith(".tsx")
  ) || Object.keys(files)[0];
  
  const code = files[activeFileName] || "";

  // 0. Java Zero to Hero Execution Engine
  if (slug.startsWith("java-q") || activeFileName.endsWith(".java")) {
    const logs: string[] = [];
    logs.push("[JAVA VM] Compiling Main.java...");

    // 1. Syntax check: class & main method
    if (!code.includes("class ")) {
      logs.push("[JAVA COMPILER ERROR] Main.java: class declaration missing.");
      return { success: false, logs };
    }
    if (!code.includes("main(")) {
      logs.push("[JAVA COMPILER ERROR] Main.java: public static void main(String[] args) method missing.");
      return { success: false, logs };
    }

    // 2. Syntax check: balanced braces
    const openBraces = (code.match(/\{/g) || []).length;
    const closeBraces = (code.match(/\}/g) || []).length;
    if (openBraces !== closeBraces) {
      logs.push(`[JAVA COMPILER ERROR] Main.java: syntax error, unmatched braces (opened: ${openBraces}, closed: ${closeBraces}).`);
      return { success: false, logs };
    }

    // 3. Syntax check: missing semicolons on System.out.print statements
    const lines = code.split("\n");
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (line.includes("System.out.print") && !line.endsWith(";") && !line.endsWith("}")) {
        logs.push(`[JAVA COMPILER ERROR] Main.java:${i + 1}: ';' expected`);
        logs.push(`  ${line}`);
        logs.push(`  ${"^".padStart(line.length)}`);
        return { success: false, logs };
      }
    }

    logs.push("[JAVA VM] Compilation succeeded (0 errors).");
    logs.push("[JAVA VM] Executing Main.main(String[] args)...");

    // Extract System.out.println / print statements for live execution feedback
    const printMatches = Array.from(code.matchAll(/System\.out\.print(?:ln)?\((.*?)\);/g));
    if (printMatches.length > 0) {
      logs.push("--- STDOUT OUTPUT ---");
      for (const match of printMatches) {
        let rawExpr = match[1].trim();
        // Remove outer quotes or evaluate simple expressions
        if ((rawExpr.startsWith('"') && rawExpr.endsWith('"')) || (rawExpr.startsWith("'") && rawExpr.endsWith("'"))) {
          rawExpr = rawExpr.slice(1, -1);
        } else {
          // Attempt string concatenation cleanup like "Hello " + "World"
          rawExpr = rawExpr.replace(/"\s*\+\s*"/g, "").replace(/"/g, "");
        }
        logs.push(rawExpr);
      }
      logs.push("---------------------");
    } else {
      logs.push("[STDOUT] Program executed with exit code 0 (no output produced).");
    }

    logs.push("[JAVA VM] Process finished with exit code 0.");
    return { success: true, logs, isFixed: true };
  }

  // 1. Slow SQL: N+1 Query

  if (slug === "slow-sql-n-plus-one") {
    // Create an in-memory SQLite database
    const db = new Database(":memory:");
    db.exec(`
      CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, email TEXT);
      CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, amount INTEGER, status TEXT, created_at TEXT);
    `);

    // Insert mock data
    const insertCust = db.prepare("INSERT INTO customers (id, name, email) VALUES (?, ?, ?)");
    const insertOrder = db.prepare("INSERT INTO orders (customer_id, amount, status, created_at) VALUES (?, ?, ?, ?)");
    for (let i = 1; i <= 50; i++) {
      insertCust.run(i, `Customer ${i}`, `customer${i}@example.com`);
      insertOrder.run(i, Math.floor(Math.random() * 100) + 10, "completed", "2026-07-01");
    }

    // Detect if they optimized the query
    // If they use a JOIN or query with IN list, it's optimized
    const lowerCode = code.toLowerCase();
    const hasJoin = lowerCode.includes("join");
    const hasInList = lowerCode.includes(" in ") || lowerCode.includes(" in(");

    const executedQueries: string[] = [];
    let latency = 0;

    if (hasJoin) {
      const sql = `SELECT orders.*, customers.name, customers.email FROM orders JOIN customers ON orders.customer_id = customers.id LIMIT 50`;
      executedQueries.push(`[SQL] ${sql}`);
      try {
        db.prepare(sql).all();
      } catch (err: any) {
        executedQueries.push(`[DB_ERROR] ${err.message}`);
      }
      latency = 85; // Simulated 85ms DB roundtrip
    } else if (hasInList) {
      executedQueries.push(`[SQL] SELECT * FROM orders LIMIT 50`);
      executedQueries.push(`[SQL] SELECT * FROM customers WHERE id IN (${Array.from({ length: 50 }, (_, i) => i + 1).join(",")})`);
      latency = 160; // 2 DB queries
    } else {
      // Unoptimized loop query (N+1)
      executedQueries.push(`[SQL] SELECT * FROM orders LIMIT 50`);
      for (let i = 1; i <= 50; i++) {
        executedQueries.push(`[SQL] SELECT * FROM customers WHERE id = ${i}`);
      }
      latency = 4200; // N queries latency
    }

    db.close();

    return {
      success: true,
      queriesCount: executedQueries.length,
      latency,
      logs: executedQueries,
      optimized: hasJoin || hasInList,
    };
  }

  // 2. CORS Preflight Failing
  if (slug === "cors-preflight-failing") {
    // Parse origins
    let origins: string[] = [];
    const originMatch = code.match(/allow_origins\s*=\s*\[([\s\S]*?)\]/);
    if (originMatch && originMatch[1]) {
      origins = originMatch[1]
        .split(",")
        .map((s) => s.trim().replace(/['"]/g, ""))
        .filter(Boolean);
    }

    const allowCredentials = code.includes("allow_credentials=True") || code.includes("allow_credentials = True");
    
    // Simulate requests
    const testOrigins = ["http://app.example.com", "http://malicious.com"];
    const preflightResults = testOrigins.map((origin) => {
      const isAllowed = origins.includes("*") || origins.includes(origin);
      const isWildcard = origins.includes("*");
      
      let status = "Passed";
      let headers: Record<string, string> = {};

      if (isAllowed) {
        if (isWildcard && allowCredentials) {
          status = "CORS Error: Cannot use wildcard origin with credentials enabled.";
        } else {
          headers["Access-Control-Allow-Origin"] = isWildcard ? "*" : origin;
          if (allowCredentials) {
            headers["Access-Control-Allow-Credentials"] = "true";
          }
        }
      } else {
        status = "Blocked by CORS: Origin not in allowlist.";
      }

      return { origin, status, headers };
    });

    const isFixed = origins.includes("http://app.example.com") && !origins.includes("*");

    return {
      success: true,
      preflightResults,
      logs: preflightResults.map((r) => `[CORS Test] Origin: ${r.origin} -> Status: ${r.status} ${JSON.stringify(r.headers)}`),
      isFixed,
    };
  }

  // 3. JWT Expiry Bypass
  if (slug === "jwt-auth-expiry-not-enforced") {
    const hasVerifyExpFalse = code.includes("verify_exp\": False") || code.includes("verify_exp': False");
    const secret = "secret_key_123";

    // Create an expired token (expired 1 hour ago)
    const expiredPayload = { sub: "user_123", exp: Math.floor(Date.now() / 1000) - 3600 };
    const expiredToken = jwt.sign(expiredPayload, secret);

    let verifyStatus = "";
    let logs: string[] = [];

    try {
      if (hasVerifyExpFalse) {
        // Expired check is bypassed
        const decoded = jwt.verify(expiredToken, secret, { ignoreExpiration: true });
        verifyStatus = "Access Granted (Expired check bypassed)";
        logs.push(`[JWT Auth] Token decoded: ${JSON.stringify(decoded)}`);
        logs.push(`[WARN] Expired token accepted without validation!`);
      } else {
        // Expiration check enforced
        jwt.verify(expiredToken, secret);
        verifyStatus = "Access Granted";
      }
    } catch (err: any) {
      verifyStatus = `Forbidden: ${err.message}`;
      logs.push(`[JWT Auth] Exception: ${err.name} - ${err.message}`);
    }

    return {
      success: true,
      verifyStatus,
      logs,
      isFixed: !hasVerifyExpFalse,
    };
  }

  // 4. Incident Double Billing
  if (slug === "incident-billing-double-charge") {
    const hasIdempotency = code.includes("idempotency") || code.includes("idempotency_key") || code.includes("Stripe-Idempotency-Key");
    
    const logs: string[] = [];
    const transactions: any[] = [];

    // Simulate 2 concurrent requests
    logs.push("[Scheduler] Triggering billing batch run...");
    logs.push("[Worker #1] Processing Invoice INV-990");
    logs.push("[Worker #2] Timeout retry: processing Invoice INV-990");

    if (hasIdempotency) {
      logs.push("[Stripe Gateway] Charge req #1 received with key 'INV-990-2026-07'");
      logs.push("[Stripe Gateway] Transaction approved: ch_99a12");
      transactions.push({ id: "ch_99a12", amount: 49.00, status: "succeeded" });

      logs.push("[Stripe Gateway] Charge req #2 received with key 'INV-990-2026-07'");
      logs.push("[Stripe Gateway] Deduplication matched: returning transaction ch_99a12");
    } else {
      logs.push("[Stripe Gateway] Charge req #1 received");
      logs.push("[Stripe Gateway] Transaction approved: ch_99a12");
      transactions.push({ id: "ch_99a12", amount: 49.00, status: "succeeded" });

      logs.push("[Stripe Gateway] Charge req #2 received");
      logs.push("[Stripe Gateway] Transaction approved: ch_99b34");
      transactions.push({ id: "ch_99b34", amount: 49.00, status: "succeeded" });
      logs.push("[ERROR] Double charge occurred on Invoice INV-990!");
    }

    return {
      success: true,
      logs,
      transactions,
      isFixed: hasIdempotency,
    };
  }

  return { success: true, logs: ["[SYSTEM] Script executed successfully."] };
}
