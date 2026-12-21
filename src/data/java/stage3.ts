import { buildJavaQuestions, type JavaQuestionSeed } from "./helpers";
import type { ZeroToHeroQuestion } from "../zeroToHeroJava";

// ── Module 12: Classes, Objects & Constructors (212–229) ──
const MODULE_12_SEEDS: JavaQuestionSeed[] = [
  {
    title: "Student Class With Constructor & Grade Report",
    diff: "easy",
    desc: "Create a `Student` class with `name`, `rollNo`, and `marks`. Read `name rollNo marks` and print `Roll:<rollNo> Name:<name> Result:<PASS/FAIL>` (pass >= 40).",
    expected: "Instantiate `Student` using a parameterized constructor and print formatted status.",
    tests: [
      { input: "Ananya 101 78", expectedOutput: "Roll:101 Name:Ananya Result:PASS" },
      { input: "Rohan 102 35", expectedOutput: "Roll:102 Name:Rohan Result:FAIL" },
    ],
  },
  {
    title: "Constructor Chaining Using this()",
    diff: "easy",
    desc: "Define class `Box` with `(int w, int h, int d)`, `(int side)` chaining `this(side, side, side)`, and `()` chaining `this(1)`. Read `mode` (`default`, `cube`, `rect`) + dimensions and print volume.",
    expected: "Use constructor chaining with `this(...)` and compute `w * h * d`.",
    tests: [
      { input: "default", expectedOutput: "1" },
      { input: "cube 4", expectedOutput: "64" },
      { input: "rect 2 3 5", expectedOutput: "30" },
    ],
  },
  {
    title: "Copy Constructor & Independent Mutation",
    diff: "easy",
    desc: "Define `Point(int x, int y)` and a copy constructor `Point(Point other)`. Read `x y dx`. Clone the point, shift only the clone by `dx`, and print `Original:(x,y) Clone:(x+dx,y)`.",
    expected: "Verify deep/independent copy without mutating original.",
    tests: [{ input: "3 4 5", expectedOutput: "Original:(3,4) Clone:(8,4)" }],
  },
  {
    title: "Static Instance Counter Across Objects",
    diff: "easy",
    desc: "Create `SessionToken` with a `private static int count = 0` incremented in its constructor and `static int getCount()`. Read `n`, create `n` instances, and print `getCount()`.",
    expected: "Track total instantiated objects using a `static` field.",
    tests: [
      { input: "5", expectedOutput: "5" },
      { input: "0", expectedOutput: "0" },
    ],
  },
  {
    title: "Immutable Class With Final Fields",
    diff: "medium",
    desc: "Design an immutable `Money` class with `private final String currency; private final long amount;` and a `Money add(long delta)` returning a new instance. Read `cur amt delta` and print `<origAmt> <newAmt>`.",
    expected: "Ensure original object remains unchanged after `add(delta)`.",
    tests: [{ input: "INR 500 250", expectedOutput: "500 750" }],
  },
  {
    title: "Builder Pattern Fluent Configuration",
    diff: "medium",
    desc: "Implement `HttpRequest` with a static nested `Builder` supporting `.method(m).url(u).timeout(t).build()`. Read `method url timeout` and print `<METHOD> <url> timeout=<t>ms`.",
    expected: "Chain builder methods returning `this` and construct immutable `HttpRequest`.",
    tests: [{ input: "get /api/users 3000", expectedOutput: "GET /api/users timeout=3000ms" }],
  },
  {
    title: "Defensive Copy in Constructor",
    diff: "medium",
    desc: "Create `Schedule(int[] slots)` that copies `slots` via `Arrays.copyOf`. Read `n`, `n` slots, create `Schedule`, mutate the caller's input array `slots[0] = -999`, and print `schedule.getFirst()`.",
    expected: "Print original first slot proving encapsulation via defensive copy.",
    tests: [{ input: "3\n9 11 14", expectedOutput: "9" }],
  },
  {
    title: "Complex Number Arithmetic Class",
    diff: "medium",
    desc: "Create `Complex(double real, double imag)` with `add(Complex)` and `multiply(Complex)`. Read `r1 i1 r2 i2` and print sum and product formatted as `%.1f+%.1fi` (or `-` when imag < 0).",
    expected: "Return new `Complex` results for addition and multiplication.",
    tests: [{ input: "1 2 3 4", expectedOutput: "4.0+6.0i\n-5.0+10.0i" }],
  },
  {
    title: "Static Initializer Block & Config Registry",
    diff: "easy",
    desc: "Create class `AppConfig` with a `static` block initializing `DEFAULT_TIMEOUT = 5000` and `ENV = \"PROD\"`. Read an optional override timeout (`<= 0` means use default) and print `<ENV>:<effectiveTimeout>`.",
    expected: "Use static initializer values when override is non-positive.",
    tests: [
      { input: "0", expectedOutput: "PROD:5000" },
      { input: "1500", expectedOutput: "PROD:1500" },
    ],
  },
  {
    title: "Fraction Simplification Class",
    diff: "medium",
    desc: "Create `Fraction(int num, int den)` that reduces to lowest terms on construction (using GCD and keeping denominator positive). Read `n1 d1 n2 d2`, add them, and print `num/den`.",
    expected: "Normalize signs and reduce by GCD.",
    tests: [
      { input: "1 2 1 3", expectedOutput: "5/6" },
      { input: "1 4 1 4", expectedOutput: "1/2" },
    ],
  },
  {
    title: "BankAccount Transaction Log",
    diff: "easy",
    desc: "Create `BankAccount(double initial)`. Read `n` commands (`DEP x`, `WD x`). Reject withdrawals exceeding balance (leave unchanged). Print final balance formatted to 2 decimals.",
    expected: "Guard balance invariants inside `withdraw`.",
    tests: [{ input: "1000\n3\nDEP 500\nWD 2000\nWD 300", expectedOutput: "1200.00" }],
  },
  {
    title: "Method Chaining StringProcessor Class",
    diff: "easy",
    desc: "Create `TextPipeline` with `.trim()`, `.toLower()`, `.replaceSpaces(String sep)`, and `.result()`. Read a line and `sep`, apply chain, and print result.",
    expected: "Return `this` from each fluent method.",
    tests: [{ input: "  Hello Java World  \n-", expectedOutput: "hello-java-world" }],
  },
  {
    title: "Static Factory Method Pattern",
    diff: "medium",
    desc: "Give class `Temperature` a private constructor and static factories `fromCelsius(double)` and `fromFahrenheit(double)`. Read `<C/F> <val>`, construct via factory, and print `<C:.2f>C / <F:.2f>F`.",
    expected: "Enforce creation strictly through static factory methods.",
    tests: [
      { input: "C 0", expectedOutput: "0.00C / 32.00F" },
      { input: "F 212", expectedOutput: "100.00C / 212.00F" },
    ],
  },
  {
    title: "Counter Class With Step & Reset",
    diff: "easy",
    desc: "Create `StepCounter(int step)` with `inc()`, `dec()`, `reset()`, and `getValue()`. Read `step`, `k` commands (`INC`, `DEC`, `RST`), and print final value.",
    expected: "Maintain state across operations.",
    tests: [{ input: "5\n4\nINC\nINC\nDEC\nINC", expectedOutput: "10" }],
  },
  {
    title: "Object Array Sorting by Field (Manual / Constructor)",
    diff: "medium",
    desc: "Create `Product(String name, double price)`. Read `n`, `n` products, find and print the name of the cheapest product (first on tie).",
    expected: "Store objects in `Product[]` and scan minimum price.",
    tests: [{ input: "3\nLaptop 999\nMouse 25\nKeyboard 45", expectedOutput: "Mouse" }],
  },
  {
    title: "Library Book Availability Tracker",
    diff: "easy",
    desc: "Create `Book(String title)` with `borrow()` returning boolean and `giveBack()`. Read `title`, `k` ops (`BORROW`, `RETURN`), and print `OK`/`DENIED` per `BORROW` plus final `AVAILABLE`/`ISSUED`.",
    expected: "Prevent double borrowing of an already issued book.",
    tests: [{ input: "CleanCode\n3\nBORROW\nBORROW\nRETURN", expectedOutput: "OK\nDENIED\nAVAILABLE" }],
  },
  {
    title: "Time24 Addition & Rollover Class",
    diff: "medium",
    desc: "Create `Time24(int hour, int minute)` with `addMinutes(int mins)` rolling over 24-hour clock. Read `h m add` and print `HH:MM`.",
    expected: "Normalize total minutes mod 1440.",
    tests: [
      { input: "23 45 30", expectedOutput: "00:15" },
      { input: "10 20 125", expectedOutput: "12:25" },
    ],
  },
  {
    title: "Singleton Pattern (Thread-Safe Lazy Holder)",
    diff: "medium",
    desc: "Implement `IdGenerator` as a static-holder singleton with `getInstance()` and `nextId()`. Read `n`, obtain two references `g1`, `g2`, print `<g1==g2>` and `n` sequential IDs `1..n`.",
    expected: "Verify single instance identity and sequential generation.",
    tests: [{ input: "3", expectedOutput: "true\n1 2 3" }],
  },
];

// ── Module 13: Encapsulation, Inheritance & Polymorphism (230–247) ──
const MODULE_13_SEEDS: JavaQuestionSeed[] = [
  {
    title: "Encapsulated User Profile With Validated Setters",
    diff: "easy",
    desc: "Create `Account` with private `age` (`0..120`) and `email` (must contain `@`). Read `age email`, apply setters ignoring invalid updates (default `age=18`, `email=\"unset\"`), and print `<age> <email>`.",
    expected: "Reject invalid setter values via validation.",
    tests: [
      { input: "25 dev@site.com", expectedOutput: "25 dev@site.com" },
      { input: "-5 badmail", expectedOutput: "18 unset" },
    ],
  },
  {
    title: "Single Inheritance & super() Constructor Call",
    diff: "easy",
    desc: "Create `Vehicle(String brand)` and subclass `Car extends Vehicle` adding `int seats` via `super(brand)`. Read `brand seats` and print `<brand> (<seats> seats)`.",
    expected: "Invoke superclass constructor using `super(brand)`.",
    tests: [{ input: "Toyota 5", expectedOutput: "Toyota (5 seats)" }],
  },
  {
    title: "Runtime Polymorphism: Shape Area Dispatch",
    diff: "easy",
    desc: "Create base `Shape` with `double area()`. Subclasses `Circle(r)` and `Rectangle(w, h)` override `area()`. Read `n` shapes into `Shape[]` and print total area to 2 decimals.",
    expected: "Compute total via dynamic method dispatch on `Shape` array.",
    tests: [{ input: "2\ncircle 2\nrect 3 4", expectedOutput: "24.57" }],
  },
  {
    title: "Method Overriding & Calling super.method()",
    diff: "easy",
    desc: "Create `Employee` with `double bonus(double base)` returning `base * 0.10`, and `Manager extends Employee` returning `super.bonus(base) + 500`. Read `role base` and print bonus to 2 decimals.",
    expected: "Extend base calculation using `super.bonus(base)`.",
    tests: [
      { input: "emp 5000", expectedOutput: "500.00" },
      { input: "mgr 5000", expectedOutput: "1000.00" },
    ],
  },
  {
    title: "Override equals() and hashCode() Correctly",
    diff: "medium",
    desc: "Create `OrderKey(String code, int year)` overriding `equals` and `hashCode`. Read two pairs `c1 y1 c2 y2` and print `<k1.equals(k2)> <k1.hashCode()==k2.hashCode()>`.",
    expected: "Ensure equal value objects produce identical hash codes.",
    tests: [
      { input: "ORD1 2026 ORD1 2026", expectedOutput: "true true" },
      { input: "ORD1 2026 ORD2 2026", expectedOutput: "false false" },
    ],
  },
  {
    title: "Custom toString() Formatting",
    diff: "easy",
    desc: "Override `toString()` in `ServerNode(String host, int port)` to return `host:port`. Read `host port` and print `node` directly via `System.out.println(node)`.",
    expected: "Print `host:port` via overridden `toString()`.",
    tests: [{ input: "localhost 8080", expectedOutput: "localhost:8080" }],
  },
  {
    title: "Multilevel Inheritance: Animal -> Mammal -> Dog",
    diff: "easy",
    desc: "Create 3-level hierarchy `Animal -> Mammal -> Dog`, each overriding `describe()` and calling `super.describe()`. Read dog `name` and print `<name>:Animal>Mammal>Dog`.",
    expected: "Chain `super.describe()` across 3 levels.",
    tests: [{ input: "Rex", expectedOutput: "Rex:Animal>Mammal>Dog" }],
  },
  {
    title: "Covariant Return Type in Overridden Method",
    diff: "medium",
    desc: "Define `NotificationFactory` returning `Notification create()`, and `EmailFactory extends NotificationFactory` returning `EmailNotification create()`. Read `msg` and print `EMAIL:<msg>`.",
    expected: "Use a covariant subtype return in the overriding method.",
    tests: [{ input: "Welcome", expectedOutput: "EMAIL:Welcome" }],
  },
  {
    title: "instanceof Pattern Matching & Safe Downcasting",
    diff: "medium",
    desc: "Create `Payment` base class with `CardPayment(String last4)` and `UpiPayment(String vpa)`. Read `n` payments, inspect via `instanceof`, and print `CARD:****<last4>` or `UPI:<vpa>`.",
    expected: "Safely downcast without `ClassCastException`.",
    tests: [{ input: "2\ncard 4242\nupi user@okaxis", expectedOutput: "CARD:****4242\nUPI:user@okaxis" }],
  },
  {
    title: "Prevent Overriding & Subclassing with final",
    diff: "easy",
    desc: "Create `SecurityPolicy` with a `final boolean verifyPin(String pin)` checking exact 4-digit numeric PIN. Read `pin` and print `VALID` or `INVALID`.",
    expected: "Use `final` method to lock critical validation behavior.",
    tests: [
      { input: "4821", expectedOutput: "VALID" },
      { input: "12a4", expectedOutput: "INVALID" },
    ],
  },
  {
    title: "Polymorphic Payroll Engine (Salaried & Hourly)",
    diff: "medium",
    desc: "Base `Worker(String name)` has `double pay()`. `Salaried(name, monthly)` and `Hourly(name, rate, hours)` override `pay()`. Read `n` workers and print each `<name>:<pay:.2f>` plus total.",
    expected: "Process mixed worker subtypes polymorphically.",
    tests: [{ input: "2\nsalaried Alice 4000\nhourly Bob 50 30", expectedOutput: "Alice:4000.00\nBob:1500.00\nTotal:5500.00" }],
  },
  {
    title: "Composition Over Inheritance: Car Has Engine",
    diff: "easy",
    desc: "Create `Engine(int hp)` and `Car(String model, Engine engine)` delegating `car.specs()` to `engine.getHp()`. Read `model hp` and print `<model> [<hp>HP]`.",
    expected: "Model has-a relationship via composition.",
    tests: [{ input: "Civic 158", expectedOutput: "Civic [158HP]" }],
  },
  {
    title: "Deep Copy vs Shallow Copy in Nested Objects",
    diff: "medium",
    desc: "Create `Address(String city)` inside `Customer(String name, Address addr)` with a deep-copy constructor. Read `name city1 city2`, clone customer, change clone's city to `city2`, and print `<origCity> <cloneCity>`.",
    expected: "Ensure changing clone's `Address` does not affect original.",
    tests: [{ input: "Riya Delhi Mumbai", expectedOutput: "Delhi Mumbai" }],
  },
  {
    title: "Protected Member Access in Subclass",
    diff: "easy",
    desc: "Define `LoggerBase` with `protected String prefix = \"[LOG]\";` and subclass `TimestampLogger` reading `prefix`. Read `ts msg` and print `[LOG] <ts>: <msg>`.",
    expected: "Access `protected` superclass member cleanly from subclass.",
    tests: [{ input: "10:00 ServerStarted", expectedOutput: "[LOG] 10:00: ServerStarted" }],
  },
  {
    title: "Bank Account Hierarchy: Savings Interest vs Checking Fee",
    diff: "medium",
    desc: "`Account(balance)` has `applyMonthly()`. `Savings` adds 4% interest; `Checking` deducts `10` if balance < 500. Read `type balance`, apply once, and print to 2 decimals.",
    expected: "Override monthly adjustment logic cleanly.",
    tests: [
      { input: "savings 1000", expectedOutput: "1040.00" },
      { input: "checking 300", expectedOutput: "290.00" },
    ],
  },
  {
    title: "Compile-Time Overloading vs Runtime Overriding",
    diff: "easy",
    desc: "Create `Printer` with `print(int)` and `print(String)` (overloaded), and subclass `FancyPrinter` overriding `print(String)` to wrap in `[...]`. Read `n s` and call via `Printer` ref.",
    expected: "Demonstrate static overload selection + dynamic override dispatch.",
    tests: [{ input: "7 hello", expectedOutput: "7\n[hello]" }],
  },
  {
    title: "Template Method Pattern in Base Class",
    diff: "medium",
    desc: "Abstract/base `DataExporter` defines `final String export(String raw)` calling `validate(raw)` -> `format(raw)`. Implement `CsvExporter` and `JsonExporter`. Read `<csv/json> <val>` and print formatted result.",
    expected: "Fix algorithm skeleton in base class and vary formatting step in subclasses.",
    tests: [
      { input: "csv hello", expectedOutput: "\"hello\"" },
      { input: "json hello", expectedOutput: "{\"value\":\"hello\"}" },
    ],
  },
  {
    title: "Discount Strategy Polymorphism",
    diff: "medium",
    desc: "`Discount` base/interface has `double apply(double price)`: `NoDiscount`, `PercentDiscount(p)`, `FlatDiscount(f)` (floor at 0). Read `price type val` and print final price to 2 decimals.",
    expected: "Apply polymorphic discount and clamp minimum at `0.00`.",
    tests: [
      { input: "100 percent 20", expectedOutput: "80.00" },
      { input: "50 flat 80", expectedOutput: "0.00" },
    ],
  },
];

// ── Module 14: Abstraction, Interfaces & Inner Classes (248–263) ──
const MODULE_14_SEEDS: JavaQuestionSeed[] = [
  {
    title: "Abstract Class Shape With Concrete Helper",
    diff: "easy",
    desc: "Define `abstract class Figure` with `abstract double area()` and concrete `String summary()` returning `Area=<%.2f>`. Implement `Square(side)` and print `summary()`.",
    expected: "Combine abstract and concrete methods in an abstract class.",
    tests: [{ input: "6", expectedOutput: "Area=36.00" }],
  },
  {
    title: "Multiple Interface Implementation",
    diff: "easy",
    desc: "Create interfaces `Flyable` (`fly()`) and `Swimmable` (`swim()`). Class `Duck` implements both. Read `name` and print `<name> flies` and `<name> swims`.",
    expected: "Implement multiple interfaces in a single class.",
    tests: [{ input: "Donald", expectedOutput: "Donald flies\nDonald swims" }],
  },
  {
    title: "Interface Default & Static Methods",
    diff: "medium",
    desc: "Define `interface TaxRule` with `double tax(double amt)`, `default double total(double amt)` returning `amt + tax(amt)`, and `static boolean isValid(double amt)`. Implement `GstRule(18%)` and print total to 2 decimals (or `INVALID` if amt < 0).",
    expected: "Use both `default` and `static` interface methods.",
    tests: [
      { input: "1000", expectedOutput: "1180.00" },
      { input: "-10", expectedOutput: "INVALID" },
    ],
  },
  {
    title: "Resolving Diamond Default Method Conflict",
    diff: "medium",
    desc: "Interfaces `Alpha` and `Beta` both define `default String ping()`. Class `Service implements Alpha, Beta` overrides `ping()` combining `Alpha.super.ping() + \"+\" + Beta.super.ping()`. Print `new Service().ping()`.",
    expected: "Disambiguate conflicting default methods using `Interface.super.method()`.",
    inputStyle: "none",
    tests: [{ input: "", expectedOutput: "Alpha+Beta" }],
  },
  {
    title: "Strategy Pattern With PaymentGateway Interface",
    diff: "medium",
    desc: "Define `interface PaymentGateway { String pay(double amt); }`. Implement `StripeGateway` (`USD`) and `RazorpayGateway` (`INR`). Read `gateway amt` and print receipt string.",
    expected: "Decouple checkout processor from concrete payment implementations.",
    tests: [
      { input: "stripe 15", expectedOutput: "Paid $15.00 via Stripe" },
      { input: "razorpay 799", expectedOutput: "Paid ₹799.00 via Razorpay" },
    ],
  },
  {
    title: "Static Nested Class (TreeNode / Entry)",
    diff: "easy",
    desc: "Create `OuterMap` containing `public static class Entry { String key; int val; }`. Read `key val`, construct `new OuterMap.Entry(...)`, and print `key=val`.",
    expected: "Instantiate static nested class without outer instance.",
    tests: [{ input: "port 3000", expectedOutput: "port=3000" }],
  },
  {
    title: "Non-Static Member Inner Class Accessing Outer State",
    diff: "medium",
    desc: "Create `Playlist(String name)` with inner class `Track(String title)` whose `info()` accesses `Playlist.this.name`. Read `playlist track` and print `<playlist> -> <track>`.",
    expected: "Access enclosing outer instance field from inner class.",
    tests: [{ input: "Favorites JavaMix", expectedOutput: "Favorites -> JavaMix" }],
  },
  {
    title: "Anonymous Inner Class Comparator / Callback",
    diff: "easy",
    desc: "Define `interface Formatter { String apply(String s); }`. Pass an anonymous inner class reversing and uppercasing the input string.",
    expected: "Implement single-method interface using an anonymous class.",
    inputStyle: "line",
    tests: [{ input: "java", expectedOutput: "AVAJ" }],
  },
  {
    title: "Observer / EventListener Interface",
    diff: "medium",
    desc: "Create `interface Listener { void onEvent(String e); }` and `Button` storing listeners. Register 2 listeners (`Log` and `Alert`), click once with label `Submit`, and print both notifications.",
    expected: "Broadcast event to registered interface listeners in order.",
    tests: [{ input: "Submit", expectedOutput: "Log:Submit\nAlert:Submit" }],
  },
  {
    title: "Comparable Interface for Natural Ordering",
    diff: "medium",
    desc: "Create `Task(String name, int priority) implements Comparable<Task>` sorting by lower `priority` number first, then `name` alphabetically. Read `n` tasks and print sorted names.",
    expected: "Implement `compareTo(Task other)` consistently.",
    tests: [{ input: "3\nWriteTests 2\nFixBug 1\nDeploy 2", expectedOutput: "FixBug\nDeploy\nWriteTests" }],
  },
  {
    title: "Functional Interface @FunctionalInterface",
    diff: "easy",
    desc: "Declare `@FunctionalInterface interface IntOp { int run(int a, int b); }`. Read `a b op` (`add`/`sub`/`mul`) and evaluate via `IntOp` implementations.",
    expected: "Use a custom `@FunctionalInterface`.",
    tests: [
      { input: "9 4 sub", expectedOutput: "5" },
      { input: "6 7 mul", expectedOutput: "42" },
    ],
  },
  {
    title: "AutoCloseable Interface With try-with-resources",
    diff: "medium",
    desc: "Create `MockResource implements AutoCloseable` whose `use()` prints `USED` and `close()` prints `CLOSED`. Use it inside `try (MockResource r = ...)` (read `fail` flag: if true throw before close finishes).",
    expected: "Verify `close()` runs automatically even if an exception occurs.",
    tests: [
      { input: "false", expectedOutput: "USED\nCLOSED" },
      { input: "true", expectedOutput: "USED\nCLOSED\nCAUGHT" },
    ],
  },
  {
    title: "Interface Segregation: Readable & Writable",
    diff: "easy",
    desc: "Split `Readable` (`read()`) and `Writable` (`write(String)`). `ReadOnlyStore` implements only `Readable`; `MemoryStore` implements both. Read `text`, write to `MemoryStore`, and print `read()`.",
    expected: "Avoid forcing read-only types to implement `write`.",
    inputStyle: "line",
    tests: [{ input: "CacheValue", expectedOutput: "CacheValue" }],
  },
  {
    title: "Cloneable / Custom Prototype Interface",
    diff: "medium",
    desc: "Define `interface Copyable<T> { T copy(); }`. Implement on `Document(String title, int version)` so `copy()` produces a fresh copy with version bumped by 1. Print `<origV> <copyV>`.",
    expected: "Return new cloned instance without altering original.",
    tests: [{ input: "Spec 1", expectedOutput: "1 2" }],
  },
  {
    title: "Local Inner Class Inside Method",
    diff: "medium",
    desc: "Inside a method `checkRange(int min, int max, int val)`, define a local class `RangeValidator` using effectively final `min` and `max`. Print `IN_RANGE` or `OUT_OF_RANGE`.",
    expected: "Demonstrate local class capturing effectively final variables.",
    tests: [
      { input: "10 20 15", expectedOutput: "IN_RANGE" },
      { input: "10 20 25", expectedOutput: "OUT_OF_RANGE" },
    ],
  },
  {
    title: "Iterator & Iterable Custom Range Class",
    diff: "medium",
    desc: "Create `IntRange implements Iterable<Integer>` yielding integers `[start..end]` inclusive step `1` in an enhanced `for (int x : new IntRange(s, e))` loop.",
    expected: "Implement `iterator()` returning `Iterator<Integer>`.",
    tests: [{ input: "3 7", expectedOutput: "3 4 5 6 7" }],
  },
];

// ── Module 15: Enums, Records & Modern OOP (264–277) ──
const MODULE_15_SEEDS: JavaQuestionSeed[] = [
  {
    title: "Enum With Fields and Method",
    diff: "easy",
    desc: "Define `enum Planet` (`MERCURY(0.38)`, `EARTH(1.0)`, `MARS(0.38)`, `JUPITER(2.34)`) with surface gravity multiplier. Read `<PLANET> <earthWeight>` and print weight on that planet to 2 decimals.",
    expected: "Store field in enum constructor and compute `weight * gravity`.",
    tests: [
      { input: "MARS 70", expectedOutput: "26.60" },
      { input: "JUPITER 70", expectedOutput: "163.80" },
    ],
  },
  {
    title: "Enum With Abstract Per-Constant Behavior",
    diff: "medium",
    desc: "Define `enum Operation` (`PLUS`, `MINUS`, `TIMES`, `DIV`) overriding `double apply(double a, double b)` on each constant. Read `op a b` and print result to 2 decimals.",
    expected: "Use constant-specific method implementations in enum.",
    tests: [
      { input: "TIMES 4 2.5", expectedOutput: "10.00" },
      { input: "DIV 9 4", expectedOutput: "2.25" },
    ],
  },
  {
    title: "Safe Enum Lookup Ignoring Case",
    diff: "easy",
    desc: "Define `enum Role { ADMIN, MODERATOR, USER }`. Read string `r`, safely resolve case-insensitively (without crashing on invalid input), and print enum name or `UNKNOWN`.",
    expected: "Parse enum safely without uncaught `IllegalArgumentException`.",
    inputStyle: "line",
    tests: [
      { input: "admin", expectedOutput: "ADMIN" },
      { input: "guest", expectedOutput: "UNKNOWN" },
    ],
  },
  {
    title: "EnumSet Permission Bitmask Replacement",
    diff: "medium",
    desc: "Define `enum Perm { READ, WRITE, EXEC }`. Read `n` permission strings into `EnumSet<Perm>`, then query `checkPerm`. Print `ALLOWED` or `DENIED`.",
    expected: "Use `EnumSet.noneOf(Perm.class)` for clean type-safe flags.",
    tests: [
      { input: "2 READ WRITE\nWRITE", expectedOutput: "ALLOWED" },
      { input: "1 READ\nEXEC", expectedOutput: "DENIED" },
    ],
  },
  {
    title: "EnumMap Frequency Counter",
    diff: "medium",
    desc: "Define `enum Level { LOW, MED, HIGH }`. Read `n` levels, count occurrences using `EnumMap<Level, Integer>`, and print `LOW:<c1> MED:<c2> HIGH:<c3>`.",
    expected: "Initialize all keys in `EnumMap` and increment counts.",
    tests: [{ input: "4 HIGH LOW HIGH MED", expectedOutput: "LOW:1 MED:1 HIGH:2" }],
  },
  {
    title: "Java Record With Compact Constructor Validation",
    diff: "easy",
    desc: "Define `record Point(int x, int y)` and `record Range(int low, int high)` with a compact constructor throwing `IllegalArgumentException` if `low > high`. Read `low high` and print `Range[low=..., high=...]` or `INVALID_RANGE`.",
    expected: "Use Java `record` with compact constructor guard.",
    tests: [
      { input: "2 10", expectedOutput: "Range[low=2, high=10]" },
      { input: "10 2", expectedOutput: "INVALID_RANGE" },
    ],
  },
  {
    title: "Record Derived Method & Equality",
    diff: "easy",
    desc: "Define `record Product(String sku, double price)` with method `Product withDiscount(double pct)`. Read `sku price pct`, compute discounted copy, and print `<orig.equals(copy)> <copy.price():%.2f>`.",
    expected: "Verify structural equality (`equals`/`hashCode`) and immutable derived record.",
    tests: [
      { input: "SKU1 100 20", expectedOutput: "false 80.00" },
      { input: "SKU1 100 0", expectedOutput: "true 100.00" },
    ],
  },
  {
    title: "Traffic Light State Machine Enum",
    diff: "easy",
    desc: "Define `enum Light { RED, GREEN, YELLOW }` with `Light next()` cycling `RED -> GREEN -> YELLOW -> RED`. Read initial light and `steps`, print resulting light.",
    expected: "Advance state using `ordinal()` or explicit `switch`.",
    tests: [
      { input: "RED 2", expectedOutput: "YELLOW" },
      { input: "GREEN 3", expectedOutput: "GREEN" },
    ],
  },
  {
    title: "Order Status Transitions With Enum Validation",
    diff: "medium",
    desc: "`OrderStatus` allows `CREATED -> PAID -> SHIPPED -> DELIVERED` (or `CREATED/PAID -> CANCELLED`). Read `from to` and print `ALLOWED` or `BLOCKED`.",
    expected: "Enforce valid state transition table inside enum.",
    tests: [
      { input: "PAID SHIPPED", expectedOutput: "ALLOWED" },
      { input: "SHIPPED CANCELLED", expectedOutput: "BLOCKED" },
    ],
  },
  {
    title: "Nested Records for API Response Modeling",
    diff: "easy",
    desc: "Define `record Address(String city, String zip)` and `record UserDTO(String name, Address address)`. Read `name city zip` and print `<name> @ <city> (<zip>)`.",
    expected: "Compose nested Java `record` accessors.",
    tests: [{ input: "Kiran Bengaluru 560001", expectedOutput: "Kiran @ Bengaluru (560001)" }],
  },
  {
    title: "Switch Over Enum Returning Yield Value",
    diff: "easy",
    desc: "Define `enum Tier { FREE, PRO, ENTERPRISE }` and use a `switch` expression returning monthly quota (`10`, `500`, `10000`). Read tier and print quota.",
    expected: "Use exhaustive `switch` over enum.",
    inputStyle: "line",
    tests: [
      { input: "PRO", expectedOutput: "500" },
      { input: "ENTERPRISE", expectedOutput: "10000" },
    ],
  },
  {
    title: "Record Implementing Interface",
    diff: "medium",
    desc: "Define `interface Measurable { double size(); }` and `record Circle(double r) implements Measurable`. Read `r` and print `size()` (`PI*r*r`) to 2 decimals.",
    expected: "Implement interface on a Java `record`.",
    tests: [{ input: "2", expectedOutput: "12.57" }],
  },
  {
    title: "HTTP Status Code Enum Lookup",
    diff: "easy",
    desc: "Define `enum HttpCode` (`OK(200)`, `BAD_REQUEST(400)`, `UNAUTHORIZED(401)`, `NOT_FOUND(404)`, `SERVER_ERROR(500)`). Read integer code and print enum name or `OTHER`.",
    expected: "Reverse-lookup enum constant by numeric field.",
    tests: [
      { input: "404", expectedOutput: "NOT_FOUND" },
      { input: "418", expectedOutput: "OTHER" },
    ],
  },
  {
    title: "Immutable Vector2D Record With Dot Product",
    diff: "easy",
    desc: "Create `record Vec2(double x, double y)` with `dot(Vec2 other)` and `norm()`. Read `x1 y1 x2 y2` and print `<dot:.2f> <norm1:.2f>`.",
    expected: "Implement pure mathematical methods on a `record`.",
    tests: [{ input: "3 4 1 2", expectedOutput: "11.00 5.00" }],
  },
];

// ── Module 16: Exception Handling & Validation (278–293) ──
const MODULE_16_SEEDS: JavaQuestionSeed[] = [
  {
    title: "Safe Integer Division With ArithmeticException",
    diff: "easy",
    desc: "Read two integers `a` and `b`. Divide `a / b` inside `try-catch(ArithmeticException)` and print result or `CANNOT_DIVIDE_BY_ZERO`.",
    expected: "Catch `ArithmeticException` specifically.",
    tests: [
      { input: "20 4", expectedOutput: "5" },
      { input: "10 0", expectedOutput: "CANNOT_DIVIDE_BY_ZERO" },
    ],
  },
  {
    title: "NumberFormatException Guarded Parser",
    diff: "easy",
    desc: "Read `n` string tokens. Sum only valid integers (catching `NumberFormatException` on non-integers) and print `<validSum> <invalidCount>`.",
    expected: "Handle malformed numeric tokens gracefully without crashing.",
    tests: [{ input: "4\n10 abc 25 3.5", expectedOutput: "35 2" }],
  },
  {
    title: "Custom Checked Exception: InsufficientFundsException",
    diff: "medium",
    desc: "Create `class InsufficientFundsException extends Exception` storing shortfall amount. Read `balance withdraw`. Print remaining balance (`%.2f`) or `SHORTFALL:<%.2f>`.",
    expected: "Throw and catch custom checked exception.",
    tests: [
      { input: "500 200", expectedOutput: "300.00" },
      { input: "500 650", expectedOutput: "SHORTFALL:150.00" },
    ],
  },
  {
    title: "Multi-Catch Block Handling",
    diff: "easy",
    desc: "Given array `[10, 20, 30]`, read `indexStr divisorStr`. Parse both, compute `arr[idx] / div`, and catch `NumberFormatException | ArrayIndexOutOfBoundsException | ArithmeticException` returning `ERROR:<SimpleClassName>`.",
    expected: "Use Java 7+ pipe `|` multi-catch syntax.",
    tests: [
      { input: "1 2", expectedOutput: "10" },
      { input: "5 2", expectedOutput: "ERROR:ArrayIndexOutOfBoundsException" },
      { input: "0 0", expectedOutput: "ERROR:ArithmeticException" },
    ],
  },
  {
    title: "Finally Block Execution Order Trace",
    diff: "easy",
    desc: "Read boolean `shouldThrow`. In `try`: print `TRY`; if `shouldThrow`, throw `RuntimeException`; in `catch`: print `CATCH`; in `finally`: print `FINALLY`.",
    expected: "Verify `finally` always runs regardless of exception.",
    tests: [
      { input: "false", expectedOutput: "TRY\nFINALLY" },
      { input: "true", expectedOutput: "TRY\nCATCH\nFINALLY" },
    ],
  },
  {
    title: "Custom Unchecked Validation Exception",
    diff: "easy",
    desc: "Create `InvalidAgeException extends RuntimeException`. Method `register(int age)` throws if `age < 18 || age > 100`. Read `age` and print `REGISTERED` or `REJECTED:<message>`.",
    expected: "Throw custom unchecked exception with descriptive message.",
    tests: [
      { input: "22", expectedOutput: "REGISTERED" },
      { input: "15", expectedOutput: "REJECTED:Age must be 18-100" },
    ],
  },
  {
    title: "Exception Chaining With Cause",
    diff: "medium",
    desc: "Read a string token. Parse it inside helper `loadPort(String s)` wrapping `NumberFormatException` into `IllegalStateException(\"Invalid config\", e)`. Catch outer and print `<outerMsg> <- <causeClass>`.",
    expected: "Preserve root cause with `new IllegalStateException(msg, cause)` and `.getCause()`.",
    inputStyle: "line",
    tests: [
      { input: "8080", expectedOutput: "PORT:8080" },
      { input: "xyz", expectedOutput: "Invalid config <- NumberFormatException" },
    ],
  },
  {
    title: "NullPointerException Guard vs Objects.requireNonNull",
    diff: "easy",
    desc: "Read token `s` (`\"NULL\"` represents `null`). Call `Objects.requireNonNull(val, \"Name required\")` inside `try-catch` and print uppercase value or `ERR:Name required`.",
    expected: "Use `Objects.requireNonNull` for fail-fast null checks.",
    inputStyle: "line",
    tests: [
      { input: "java", expectedOutput: "JAVA" },
      { input: "NULL", expectedOutput: "ERR:Name required" },
    ],
  },
  {
    title: "Retry Mechanism on Transient Exception",
    diff: "medium",
    desc: "Read `failCount maxRetries`. Simulate service throwing `RuntimeException` for the first `failCount` attempts then succeeding. Print `SUCCESS_ON_ATTEMPT_<k>` or `FAILED_AFTER_<maxRetries>`.",
    expected: "Retry up to `maxRetries` times inside loop with `try-catch`.",
    tests: [
      { input: "2 3", expectedOutput: "SUCCESS_ON_ATTEMPT_3" },
      { input: "4 3", expectedOutput: "FAILED_AFTER_3" },
    ],
  },
  {
    title: "Suppressed Exceptions With Try-With-Resources",
    diff: "hard",
    desc: "Create `CloseableBuggy` that throws `IllegalStateException(\"WORK\")` in `work()` and `IOException(\"CLOSE\")` in `close()`. Catch primary `Exception` and print `<primary>|<suppressedCount>|<firstSuppressed>`.",
    expected: "Inspect `e.getSuppressed()` preserved by try-with-resources.",
    inputStyle: "none",
    tests: [{ input: "", expectedOutput: "WORK|1|CLOSE" }],
  },
  {
    title: "Bounds-Checked Fixed Stack With Exceptions",
    diff: "medium",
    desc: "Implement `BoundedStack(int cap)` throwing `IllegalStateException(\"FULL\")` on overflow and `NoSuchElementException(\"EMPTY\")` on pop when empty. Read `cap`, `n` ops (`PUSH x`, `POP`), print popped values or error tags.",
    expected: "Enforce capacity and underflow with domain exceptions.",
    tests: [{ input: "2\n5\nPUSH 10\nPUSH 20\nPUSH 30\nPOP\nPOP", expectedOutput: "FULL\n20\n10" }],
  },
  {
    title: "InputMismatch-Safe Scanner Reader",
    diff: "easy",
    desc: "Read `n` space-separated tokens from a line. Count valid integers, valid doubles (non-int), and non-numeric strings (`I:<a> D:<b> S:<c>`).",
    expected: "Classify tokens safely using exception handling or strict parsing.",
    inputStyle: "line",
    tests: [{ input: "10 3.14 hello -5 2.0", expectedOutput: "I:2 D:2 S:1" }],
  },
  {
    title: "Rethrowing After Logging",
    diff: "easy",
    desc: "Method `inner(int x)` throws `IllegalArgumentException` if `x < 0`. `middle(int x)` catches, prints `LOGGED`, and rethrows `e`. `main` catches and prints `HANDLED` (or `OK:<x>` if `x >= 0`).",
    expected: "Demonstrate clean catch-log-rethrow propagation.",
    tests: [
      { input: "-1", expectedOutput: "LOGGED\nHANDLED" },
      { input: "5", expectedOutput: "OK:5" },
    ],
  },
  {
    title: "Date Format ParseException Handling",
    diff: "easy",
    desc: "Read a date token and parse strictly as `yyyy-MM-dd` using `LocalDate.parse`. Print `VALID:<YEAR>` or `INVALID_DATE` on `DateTimeParseException`.",
    expected: "Catch `DateTimeParseException` cleanly.",
    inputStyle: "line",
    tests: [
      { input: "2026-12-20", expectedOutput: "VALID:2026" },
      { input: "2026-02-30", expectedOutput: "INVALID_DATE" },
    ],
  },
  {
    title: "Optional vs Throwing OrElseThrow",
    diff: "medium",
    desc: "Look up user by ID (`1->Alice`, `2->Bob`). Using `Optional.ofNullable(...).orElseThrow(...)`, read `id` and print name or `NOT_FOUND:<id>`.",
    expected: "Combine `Optional` with custom exception supplier.",
    tests: [
      { input: "1", expectedOutput: "Alice" },
      { input: "9", expectedOutput: "NOT_FOUND:9" },
    ],
  },
  {
    title: "Circuit Breaker Error Counter",
    diff: "medium",
    desc: "Simulate circuit breaker with failure threshold `T`. Read `T`, `n` outcomes (`OK` or `ERR`). Once consecutive `ERR`s hit `T`, circuit becomes `OPEN` and rejects all remaining calls without executing them. Print final state and rejected count.",
    expected: "Track consecutive failures and trip breaker state.",
    tests: [
      { input: "2\n5\nOK ERR ERR OK OK", expectedOutput: "OPEN 2" },
      { input: "3\n4\nERR OK ERR ERR", expectedOutput: "CLOSED 0" },
    ],
  },
];

export const JAVA_STAGE_3_QUESTIONS: ZeroToHeroQuestion[] = [
  ...buildJavaQuestions(12, "Classes, Objects & Constructors", "oop", 212, MODULE_12_SEEDS),
  ...buildJavaQuestions(13, "Encapsulation, Inheritance & Polymorphism", "oop", 230, MODULE_13_SEEDS),
  ...buildJavaQuestions(14, "Abstraction, Interfaces & Inner Classes", "interfaces", 248, MODULE_14_SEEDS),
  ...buildJavaQuestions(15, "Enums, Records & Modern OOP", "enums", 264, MODULE_15_SEEDS),
  ...buildJavaQuestions(16, "Exception Handling & Validation", "exceptions", 278, MODULE_16_SEEDS),
];
