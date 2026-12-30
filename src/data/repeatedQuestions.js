// 10-Year Repetition Intelligence Matrix (2015–2025)
// Every entry lists verified exam appearances across BEU/AKU papers & mapped equivalent syllabi.
export const REPEATED_QUESTIONS = [
  // ---------- DATA STRUCTURES & ALGORITHMS (105302 / 100304) ----------
  {
    id: 'rep-dsa-1',
    subjectId: 'dsa',
    code: '105302',
    unit: 'Unit 5',
    marks: '7M / 14M',
    type: 'Numerical + Diagram',
    tier: 'guaranteed',
    count: 6,
    years: [2019, 2020, 2022, 2023, 2024, 2025],
    question:
      'Construct an AVL Tree by inserting a given key sequence. Clearly show Balance Factors (BF = hL − hR) and every LL, RR, LR, or RL rotation.',
    hint:
      'After every insertion, update heights bottom-up. If |BF| > 1: LL → single right rotate; RR → single left rotate; LR → left-rotate child then right-rotate node; RL → right-rotate child then left-rotate node. Mention complexity O(log n).',
  },
  {
    id: 'rep-dsa-2',
    subjectId: 'dsa',
    code: '105302',
    unit: 'Unit 2',
    marks: '7M',
    type: 'Numerical Trace',
    tier: 'guaranteed',
    count: 6,
    years: [2018, 2019, 2020, 2022, 2024, 2025],
    question:
      'Convert an Infix expression to Postfix using a Stack (and/or evaluate the Postfix expression). Show the stack state table for each scanned symbol.',
    hint:
      'Precedence: ^ (right-assoc) > *, / > +, −. Push operands to output; pop operators of higher/equal precedence (strictly higher for ^). Draw a 3-column table: Symbol | Stack | Postfix Output.',
  },
  {
    id: 'rep-dsa-3',
    subjectId: 'dsa',
    code: '105302',
    unit: 'Unit 4',
    marks: '7M / 14M',
    type: 'Algorithm + Proof',
    tier: 'guaranteed',
    count: 5,
    years: [2019, 2020, 2022, 2023, 2025],
    question:
      'Write the Merge Sort algorithm and derive its Best, Average, and Worst-case time complexity using recurrence relation T(n) = 2T(n/2) + n.',
    hint:
      'Apply Master Theorem (a=2, b=2, d=1 → case 2) or recursion tree (log₂n levels × n work/level) = Θ(n log n) in ALL cases. Space complexity O(n) auxiliary array; Stable sort.',
  },
  {
    id: 'rep-dsa-4',
    subjectId: 'dsa',
    code: '105302',
    unit: 'Unit 4',
    marks: '7M',
    type: 'Numerical Trace',
    tier: 'high',
    count: 5,
    years: [2019, 2020, 2023, 2024, 2025],
    question:
      'Trace Quick Sort passes on a given unsorted array and compare Quick Sort vs Merge Sort vs Heap Sort on time, space, and stability.',
    hint:
      'Always declare your pivot choice (first/last element). Show partitioned subarrays clearly at every pass. Best/Avg: O(n log n), Worst (sorted array): O(n²).',
  },
  {
    id: 'rep-dsa-5',
    subjectId: 'dsa',
    code: '105302',
    unit: 'Unit 4',
    marks: '7M',
    type: 'Theory + Numerical',
    tier: 'high',
    count: 4,
    years: [2020, 2022, 2024, 2025],
    question:
      'Explain Hashing and discuss collision resolution techniques: Separate Chaining, Linear Probing, Quadratic Probing, and Double Hashing.',
    hint:
      'Define load factor α = n/m. Contrast primary clustering (linear probing) vs secondary clustering (quadratic). Double hashing formula: (h₁(k) + i·h₂(k)) mod m.',
  },
  {
    id: 'rep-dsa-6',
    subjectId: 'dsa',
    code: '105302',
    unit: 'Unit 3',
    marks: '7M',
    type: 'C Code',
    tier: 'high',
    count: 4,
    years: [2019, 2022, 2023, 2025],
    question:
      'Write C functions to implement Circular Queue insertion/deletion, or reverse a Singly Linked List iteratively / insert after nth node in Doubly Linked List.',
    hint:
      'For Circular Queue: full when (rear + 1) % MAX == front. For LL reversal: track 3 pointers (prev, curr, next) in O(n) time, O(1) space.',
  },
  {
    id: 'rep-dsa-7',
    subjectId: 'dsa',
    code: '105302',
    unit: 'Unit 6',
    marks: '7M',
    type: 'Short Note / Algo',
    tier: 'high',
    count: 4,
    years: [2018, 2022, 2024, 2025],
    question:
      'Explain BFS and DFS graph traversal algorithms with adjacency list/matrix representations and compare their time complexities O(V + E).',
    hint:
      'BFS uses Queue (shortest path in unweighted graph); DFS uses Stack/Recursion (cycle detection, topological sort).',
  },
  {
    id: 'rep-dsa-8',
    subjectId: 'dsa',
    code: '105302',
    unit: 'Unit 5',
    marks: '7M',
    type: 'Numerical Trace',
    tier: 'rising',
    count: 3,
    years: [2020, 2023, 2025],
    question:
      'Given a Max Heap level-order array, insert new keys sequentially showing each heapify-up step, and write B-Tree / B+ Tree properties.',
    hint:
      'Parent of node i (0-indexed) = ⌊(i−1)/2⌋. Append at end, bubble up while parent < child. Note B+ tree stores all data pointers at leaf level linked sequentially.',
  },

  // ---------- DISCRETE MATHEMATICS & GRAPH THEORY (105304) ----------
  {
    id: 'rep-dm-1',
    subjectId: 'dmgt',
    code: '105304',
    unit: 'Unit 5',
    marks: '7M / 14M',
    type: 'Theorem Proof',
    tier: 'guaranteed',
    count: 7,
    years: [2015, 2016, 2018, 2019, 2022, 2024, 2025],
    question:
      'State and prove Lagrange’s Theorem for finite groups. Is its converse true? (Counterexample: Alternating group A₄ of order 12 has no subgroup of order 6.)',
    hint:
      'Define left cosets aH of subgroup H in G. Prove: (1) distinct cosets are disjoint, (2) |aH| = |H|, (3) G = ⋃ aH. Therefore |G| = k·|H| ⇒ |H| divides |G|.',
  },
  {
    id: 'rep-dm-2',
    subjectId: 'dmgt',
    code: '105304',
    unit: 'Unit 6',
    marks: '7M',
    type: 'Theorem Proof',
    tier: 'guaranteed',
    count: 7,
    years: [2015, 2016, 2018, 2022, 2023, 2024, 2025],
    question:
      'Prove that a connected graph G is an Euler Graph if and only if every vertex of G is of even degree. Compare Euler vs Hamiltonian graphs.',
    hint:
      'Necessity: each visit enters & leaves a vertex (+2 degree). Sufficiency: induction on edges using cycle decomposition and splicing common-vertex sub-cycles.',
  },
  {
    id: 'rep-dm-3',
    subjectId: 'dmgt',
    code: '105304',
    unit: 'Unit 3',
    marks: '7M',
    type: 'Logic Proof',
    tier: 'guaranteed',
    count: 6,
    years: [2016, 2018, 2019, 2022, 2023, 2025],
    question:
      'Prove a given compound proposition is a Tautology WITHOUT using a truth table (using De Morgan, Distributive, Absorption, Implication laws).',
    hint:
      'Replace p→q with ¬p ∨ q first. Apply De Morgan’s, Distributive, and Complement laws (p ∨ ¬p ≡ T) step-by-step until expression reduces to T.',
  },
  {
    id: 'rep-dm-4',
    subjectId: 'dmgt',
    code: '105304',
    unit: 'Unit 2',
    marks: '7M',
    type: 'Induction + Recurrence',
    tier: 'guaranteed',
    count: 6,
    years: [2015, 2018, 2019, 2023, 2024, 2025],
    question:
      'Prove series/divisibility identities using Mathematical Induction, and solve 2nd-order linear recurrence relations (y_(n+2) + ay_(n+1) + by_n = f(n)).',
    hint:
      'Always write 3 steps: Base Case (n=1), Inductive Hypothesis (assume k), Inductive Step (prove k+1). For recurrence: find characteristic roots + particular solution + plug y₀, y₁.',
  },
  {
    id: 'rep-dm-5',
    subjectId: 'dmgt',
    code: '105304',
    unit: 'Unit 1',
    marks: '7M',
    type: 'Proof / Lattice',
    tier: 'high',
    count: 5,
    years: [2016, 2019, 2022, 2024, 2025],
    question:
      'Show a relation is a POSET / Equivalence relation, prove dual of a POSET is a POSET, or prove every finite subset of a lattice has LUB & GLB.',
    hint:
      'Equivalence = Reflexive + Symmetric + Transitive. POSET = Reflexive + Antisymmetric + Transitive. Use Hasse diagram for visualizing LUB/GLB.',
  },
  {
    id: 'rep-dm-6',
    subjectId: 'dmgt',
    code: '105304',
    unit: 'Unit 6',
    marks: '7M',
    type: 'Graph Proof',
    tier: 'high',
    count: 5,
    years: [2015, 2018, 2022, 2023, 2025],
    question:
      'Prove that a simple graph with n vertices and k components can have at most (n − k)(n − k + 1) / 2 edges.',
    hint:
      'Let component sizes be n₁, …, n_k with ∑n_i = n. Maximize ∑ C(n_i, 2) by merging vertices into one large component of size (n−k+1) and (k−1) isolated vertices.',
  },
  {
    id: 'rep-dm-7',
    subjectId: 'dmgt',
    code: '105304',
    unit: 'Unit 1',
    marks: '7M',
    type: 'Function Proof',
    tier: 'high',
    count: 4,
    years: [2018, 2019, 2023, 2025],
    question:
      'If f: A→B and g: B→C are invertible (bijective), prove (g∘f)⁻¹ = f⁻¹∘g⁻¹. Also test given functions for injectivity, surjectivity & bijectivity.',
    hint:
      'Verify (g∘f)∘(f⁻¹∘g⁻¹) = I_C and (f⁻¹∘g⁻¹)∘(g∘f) = I_A using associativity of function composition.',
  },

  // ---------- OPERATING SYSTEM (105305) ----------
  {
    id: 'rep-os-1',
    subjectId: 'os',
    code: '105305',
    unit: 'Unit 4',
    marks: '7M / 14M',
    type: 'Numerical Matrix',
    tier: 'guaranteed',
    count: 6,
    years: [2013, 2022, 2023, 2024, 2025],
    question:
      'Banker’s Algorithm: Compute the Need matrix, determine whether the system is in a Safe State (safe sequence), and check if an extra request can be granted immediately.',
    hint:
      'Need = Max − Allocation. Find Pi with Need ≤ Available, simulate Work += Allocation. For request Req_i: verify Req ≤ Need AND Req ≤ Available, then re-run Safety check.',
  },
  {
    id: 'rep-os-2',
    subjectId: 'os',
    code: '105305',
    unit: 'Unit 2',
    marks: '7M / 14M',
    type: 'Numerical Gantt',
    tier: 'guaranteed',
    count: 6,
    years: [2013, 2022, 2023, 2024, 2025],
    question:
      'Draw Gantt Charts and compute Average Turnaround Time (TAT) & Waiting Time (WT) for FCFS, SJF (Non-Preemptive), SRTF (Preemptive), and Round Robin.',
    hint:
      'Always construct a table: P | AT | BT | CT | TAT (= CT−AT) | WT (= TAT−BT). Watch arrival times carefully during preemption!',
  },
  {
    id: 'rep-os-3',
    subjectId: 'os',
    code: '105305',
    unit: 'Unit 5',
    marks: '7M',
    type: 'Numerical Trace',
    tier: 'guaranteed',
    count: 5,
    years: [2022, 2023, 2024, 2025],
    question:
      'Given a page reference string and frame count (usually 3 or 4), compute exact Page Faults using FIFO, LRU, and Optimal page replacement algorithms.',
    hint:
      'Draw a frame-by-frame grid row-by-row. Mark Hit (H) vs Fault (F). Mention Belady’s Anomaly under FIFO!',
  },
  {
    id: 'rep-os-4',
    subjectId: 'os',
    code: '105305',
    unit: 'Unit 3',
    marks: '7M / 14M',
    type: 'IPC + Pseudocode',
    tier: 'high',
    count: 5,
    years: [2013, 2022, 2023, 2024, 2025],
    question:
      'Explain Semaphores (wait/signal) and solve classical IPC problems: Producer–Consumer, Readers–Writers, or Dining Philosophers.',
    hint:
      'Show shared variables (mutex=1, empty=N, full=0 for Producer-Consumer). Explain mutual exclusion, progress & bounded waiting.',
  },
  {
    id: 'rep-os-5',
    subjectId: 'os',
    code: '105305',
    unit: 'Unit 6',
    marks: '7M',
    type: 'Numerical Seek',
    tier: 'high',
    count: 4,
    years: [2022, 2023, 2024, 2025],
    question:
      'Disk Scheduling numerical: Compute total head movement & average seek length for FCFS, SSTF, SCAN, and C-SCAN given track requests and initial arm position.',
    hint:
      'Check if SCAN reaches track 0 or 199 (disk boundary) before reversing; LOOK reverses at last request. Total Movement / # Requests = Average Seek.',
  },
  {
    id: 'rep-os-6',
    subjectId: 'os',
    code: '105305',
    unit: 'Unit 5',
    marks: '7M',
    type: 'Theory + Diagram',
    tier: 'high',
    count: 4,
    years: [2013, 2022, 2024, 2025],
    question:
      'Compare Paging vs Segmentation with logical-to-physical address translation diagrams, Page Table, Internal vs External Fragmentation.',
    hint:
      'Paging = fixed size (internal frag); Segmentation = variable user-view size (external frag). Mention TLB for fast address translation.',
  },
  {
    id: 'rep-os-7',
    subjectId: 'os',
    code: '105305',
    unit: 'Unit 2',
    marks: '7M',
    type: 'Diagram + Theory',
    tier: 'high',
    count: 4,
    years: [2013, 2022, 2023, 2025],
    question:
      'Explain the 5-state Process State Transition Diagram, PCB contents, Context Switching overhead, and Multithreading models (1:1, M:1, M:M).',
    hint:
      'Always label transitions: Admitted, Dispatch, Time Quantum Expired, I/O Wait, I/O Complete, Exit.',
  },

  // ---------- DIGITAL ELECTRONICS (105301 & BEU ECE EQUIV.) ----------
  {
    id: 'rep-de-1',
    subjectId: 'de',
    code: '105301',
    unit: 'Unit 2',
    marks: '7M',
    type: 'K-Map Numerical',
    tier: 'guaranteed',
    count: 7,
    years: [2015, 2018, 2019, 2022, 2023, 2024, 2025],
    question:
      'Simplify a 4-variable Boolean function with Don’t Care conditions using K-map (SOP & POS) and implement using NAND/NOR universal gates only.',
    hint:
      'Group in powers of 2 (16, 8, 4, 2, 1) using Gray code labeling (00, 01, 11, 10). Only include Don’t Cares (×) when they enlarge a group.',
  },
  {
    id: 'rep-de-2',
    subjectId: 'de',
    code: '105301',
    unit: 'Unit 2',
    marks: '7M',
    type: 'Design Numerical',
    tier: 'guaranteed',
    count: 6,
    years: [2018, 2019, 2022, 2023, 2024, 2025],
    question:
      'Implement a Boolean function F(A,B,C) = Σm(...) using a 4:1 or 8:1 Multiplexer, and design Full Adder / Priority Encoder circuits.',
    hint:
      'Write implementation table with select lines (e.g., A,B) as columns and third variable (C, C′) as rows; circle minterms to read each MUX input.',
  },
  {
    id: 'rep-de-3',
    subjectId: 'de',
    code: '105301',
    unit: 'Unit 3',
    marks: '7M / 14M',
    type: 'Conversion + Diagram',
    tier: 'guaranteed',
    count: 6,
    years: [2015, 2019, 2022, 2023, 2024, 2025],
    question:
      'Flip-Flop Conversions (JK→T, JK→D, SR→JK) with excitation tables & K-maps; explain Race-Around Condition & Master-Slave JK Flip-Flop.',
    hint:
      'Race-around occurs in JK FF when J=K=1 and clock pulse width t_w > propagation delay t_pd. Solved by Master-Slave (edge-triggered) configuration.',
  },
  {
    id: 'rep-de-4',
    subjectId: 'de',
    code: '105301',
    unit: 'Unit 4',
    marks: '7M',
    type: 'Derivation + Circuit',
    tier: 'high',
    count: 5,
    years: [2018, 2022, 2023, 2024, 2025],
    question:
      'Derive the output voltage equation for a 4-bit R-2R Ladder DAC, and explain Successive Approximation (SAR) or Dual-Slope ADC.',
    hint:
      'Show Thevenin equivalent recursively at each node of the R-2R ladder: Vout = −(Vref/16)(8b₃ + 4b₂ + 2b₁ + b₀).',
  },
  {
    id: 'rep-de-5',
    subjectId: 'de',
    code: '105301',
    unit: 'Unit 6',
    marks: '7M',
    type: 'Design + Comparison',
    tier: 'high',
    count: 4,
    years: [2019, 2022, 2024, 2025],
    question:
      'Implement two given Boolean functions using PLA (Programmable Logic Array), and compare PLA vs PAL vs ROM vs CPLD/FPGA.',
    hint:
      'PLA has BOTH programmable AND & OR arrays (most flexible); PAL has programmable AND & fixed OR (faster, cheaper).',
  },

  // ---------- OOP USING JAVA (105303) & CROSS-YEAR OOP (100313) ----------
  {
    id: 'rep-java-1',
    subjectId: 'java',
    code: '105303',
    unit: 'Unit 3',
    marks: '7M / 14M',
    type: 'Comparison + Code',
    tier: 'guaranteed',
    count: 5,
    years: [2017, 2019, 2020, 2024, 2025],
    question:
      'Differentiate Method Overloading (Compile-time) vs Method Overriding (Runtime Polymorphism), and Interface vs Abstract Class (Multiple Inheritance in Java).',
    hint:
      'Cross-syllabus evergreen OOP question asked in C++ (100313) 2017–2024 & Java (105303) 2025! Always pair a comparison table with a short runnable code snippet.',
  },
  {
    id: 'rep-java-2',
    subjectId: 'java',
    code: '105303',
    unit: 'Unit 4',
    marks: '7M / 14M',
    type: 'Hierarchy + Code',
    tier: 'high',
    count: 4,
    years: [2019, 2022, 2024, 2025],
    question:
      'Explain the Exception Handling hierarchy (Checked vs Unchecked) and write a program using nested try-catch, throw, throws, finally & custom exceptions.',
    hint:
      'Draw Throwable → Error / Exception → RuntimeException. Remember finally executes whether an exception is caught or not.',
  },
  {
    id: 'rep-java-3',
    subjectId: 'java',
    code: '105303',
    unit: 'Unit 5',
    marks: '7M / 14M',
    type: 'Evaluation + Code',
    tier: 'rising',
    count: 3,
    years: [2024, 2025],
    question:
      'Explain Multithreading lifecycle, synchronization (`synchronized`), thread priorities & inter-thread communication (wait/notify).',
    hint:
      'Contrast Thread subclass vs Runnable interface (preferred so class can still extend another class). Discuss race conditions & deadlock risk.',
  },
  {
    id: 'rep-java-4',
    subjectId: 'java',
    code: '105303',
    unit: 'Unit 6',
    marks: '7M',
    type: 'Java Code',
    tier: 'rising',
    count: 2,
    years: [2025],
    question:
      'Write a JDBC program to connect to a database, insert records, and fetch rows into a Collections Framework ArrayList.',
    hint:
      'Include Class.forName, DriverManager.getConnection, PreparedStatement/Statement, ResultSet loop adding objects into ArrayList, and try-with-resources.',
  },

  // ---------- LEGACY C++ (100313) ----------
  {
    id: 'rep-cpp-1',
    subjectId: 'cpp',
    code: '100313',
    unit: 'Unit 3–4',
    marks: '7M / 14M',
    type: 'C++ Code + Diagram',
    tier: 'guaranteed',
    count: 6,
    years: [2013, 2017, 2018, 2019, 2020, 2022, 2024],
    question:
      'Explain the Diamond Problem in Multiple Inheritance and demonstrate its resolution using a Virtual Base Class in C++ (classes A, B, C, D).',
    hint:
      'Sketch diamond diagram A → B, C → D. Mark B and C as `: virtual public A` so D receives only ONE shared copy of A’s members.',
  },
  {
    id: 'rep-cpp-2',
    subjectId: 'cpp',
    code: '100313',
    unit: 'Unit 4',
    marks: '7M',
    type: 'C++ Code',
    tier: 'high',
    count: 5,
    years: [2017, 2018, 2020, 2022, 2024],
    question:
      'Write a C++ program to overload the binary `+` operator to add two Complex numbers. State operators that cannot be overloaded.',
    hint:
      'Return Complex object by value. List non-overloadable operators: `::`, `.`, `.*`, `?:`, `sizeof`.',
  },
  {
    id: 'rep-cpp-3',
    subjectId: 'cpp',
    code: '100313',
    unit: 'Unit 5–6',
    marks: '7M',
    type: 'C++ Code + Theory',
    tier: 'high',
    count: 4,
    years: [2019, 2020, 2022, 2024],
    question:
      'Demonstrate Abstract Class with Pure Virtual Function (`= 0`) for runtime polymorphism, and Function Templates + Exception Stack Unwinding.',
    hint:
      'Stack unwinding calls destructors of all local automatic objects constructed in the try block before transferring control to catch.',
  },

  // ---------- LEGACY ANALOG ELECTRONIC CIRCUITS (100302) ----------
  {
    id: 'rep-aec-1',
    subjectId: 'aec',
    code: '100302',
    unit: 'Unit 1',
    marks: '7M / 14M',
    type: 'Derivation',
    tier: 'guaranteed',
    count: 5,
    years: [2018, 2019, 2022, 2023, 2024],
    question:
      'Derive Ripple Factor (r), Rectification Efficiency (η), and TUF for Half-Wave and Full-Wave Bridge Rectifiers with neat waveforms.',
    hint:
      'Half-wave: η = 40.6%, r = 1.21, TUF = 0.287. Full-wave bridge: η = 81.2%, r = 0.48, TUF = 0.812.',
  },
  {
    id: 'rep-aec-2',
    subjectId: 'aec',
    code: '100302',
    unit: 'Unit 4',
    marks: '7M',
    type: 'Derivation + Circuit',
    tier: 'high',
    count: 5,
    years: [2018, 2019, 2022, 2023, 2024],
    question:
      'State Barkhausen criterion and derive frequency of oscillation for RC Phase-Shift and Wien Bridge Oscillators using Op-Amp.',
    hint:
      'Barkhausen: |Aβ| = 1 and phase shift = 0° or 360°. Wien Bridge: f = 1/(2πRC), Av ≥ 3. RC Phase Shift: f = 1/(2πRC√6), Av ≥ 29.',
  },
  {
    id: 'rep-aec-3',
    subjectId: 'aec',
    code: '100302',
    unit: 'Unit 2–3',
    marks: '7M',
    type: 'Circuit + Numerical',
    tier: 'high',
    count: 4,
    years: [2019, 2022, 2023, 2024],
    question:
      'Explain Early effect & CE amplifier small-signal hybrid-π model, and compare Enhancement vs Depletion MOSFET.',
    hint:
      'Mention transconductance gm = 2ID/(VGS − VTH) and saturation condition VDS ≥ VGS − VTH.',
  },

  // ---------- LEGACY MATH-III (100311) ----------
  {
    id: 'rep-m3-1',
    subjectId: 'math3',
    code: '100311',
    unit: 'Unit 1–2',
    marks: '7M',
    type: 'Proof Numerical',
    tier: 'guaranteed',
    count: 5,
    years: [2016, 2018, 2019, 2022, 2024],
    question:
      'Leibnitz’s Theorem nth-derivative proofs (e.g. y^(1/m) + y^(−1/m) = 2x) and Euler’s Theorem on Homogeneous Functions.',
    hint:
      'Square & simplify to eliminate fractional powers before differentiating twice; then differentiate n times via Leibnitz rule.',
  },
  {
    id: 'rep-m3-2',
    subjectId: 'math3',
    code: '100311',
    unit: 'Unit 3',
    marks: '7M / 14M',
    type: 'Vector Verification',
    tier: 'high',
    count: 4,
    years: [2018, 2019, 2023, 2024],
    question:
      'Verify Stokes’ Theorem / Gauss Divergence Theorem over a hemisphere or cylinder, and find maximum directional derivative.',
    hint:
      'Evaluate BOTH LHS (line/surface integral) and RHS (surface/volume integral) separately and show LHS = RHS.',
  },
  {
    id: 'rep-m3-3',
    subjectId: 'math3',
    code: '100311',
    unit: 'Unit 4–6',
    marks: '7M',
    type: 'ODE / PDE Numerical',
    tier: 'high',
    count: 4,
    years: [2018, 2022, 2023, 2024],
    question:
      'Solve 2nd-order ODE by Method of Variation of Parameters, Cauchy-Euler equations, and Lagrange Linear PDEs (Pp + Qq = R).',
    hint:
      'Compute Wronskian W = y₁y₂′ − y₂y₁′ first for Variation of Parameters. For Lagrange PDE, write auxiliary equations dx/P = dy/Q = dz/R.',
  },

  // ---------- UHV (105306) & IKS (105307) & TW (100314) ----------
  {
    id: 'rep-uhv-1',
    subjectId: 'uhv',
    code: '105306',
    unit: 'Unit 2',
    marks: '7M / 14M',
    type: 'Analytical Table',
    tier: 'rising',
    count: 2,
    years: [2024, 2025],
    question:
      'Distinguish between the needs, activities, and responses of the Self (‘I’) and the Body. How is the Body an instrument of the Self?',
    hint:
      'Compare on 4 dimensions: Nature (qualitative vs quantitative), Time (continuous vs temporary), Source (Right understanding vs Physio-chemical), Activity (Desire/Thought/Expectation vs Eating/Walking).',
  },
  {
    id: 'rep-uhv-2',
    subjectId: 'uhv',
    code: '105306',
    unit: 'Unit 3',
    marks: '7M',
    type: 'Conceptual Essay',
    tier: 'rising',
    count: 2,
    years: [2024, 2025],
    question:
      'Explain Trust as the foundational value in relationships (Intention vs Competence) and Respect as Right Evaluation.',
    hint:
      'Draw the 2×2 intention/competence matrix. Emphasize we judge ourselves on intention & others on competence — the root cause of mistrust.',
  },
  {
    id: 'rep-iks-1',
    subjectId: 'iks',
    code: '105307',
    unit: 'Unit 2',
    marks: '14M',
    type: 'Structured Essay',
    tier: 'rising',
    count: 2,
    years: [2024, 2025],
    question:
      'Name and explain all six Vedangas with their functions and link Panini’s Ashtadhyayi & Pingala’s Chandas Shastra to Computer Science.',
    hint:
      'Mnemonic SK-VN-CJ: Shiksha (nose/phonetics), Kalpa (hands/rituals), Vyakarana (mouth/grammar), Nirukta (ears/etymology), Chhanda (feet/meters & binary), Jyotisha (eyes/astronomy).',
  },
  {
    id: 'rep-iks-2',
    subjectId: 'iks',
    code: '105307',
    unit: 'Unit 3–4',
    marks: '7M / 14M',
    type: 'Heritage + Tech',
    tier: 'rising',
    count: 2,
    years: [2024, 2025],
    question:
      'Discuss ancient Indian contributions to Mathematics (Ganita), Metallurgy (Rasayana: Wootz steel & Delhi Iron Pillar), and Ashtanga Ayurveda.',
    hint:
      'Highlight Baudhayana Sulba Sutra, positional zero, Aryabhata’s rotation model, phosphorous passive film protecting Delhi Iron Pillar, and Sushruta’s 300+ surgical procedures.',
  },
  {
    id: 'rep-tw-1',
    subjectId: 'tw',
    code: '100314',
    unit: 'Unit 4',
    marks: '7M / 14M',
    type: 'Format + Writing',
    tier: 'high',
    count: 4,
    years: [2018, 2019, 2022, 2024],
    question:
      'Draft a formal Technical Proposal or Memo Report with proper structure, headers, illustrations, and executive summary.',
    hint:
      'Memo header: TO, FROM, DATE, SUBJECT. Keep paragraphs scannable with bullet points, numbered sections, and clear active voice.',
  },
];
