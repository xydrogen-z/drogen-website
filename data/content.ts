export interface PipelineStage {
  id: string
  num: string
  name: string
  path: string
  output: string
  guarantee: string
  summary: string
}

export interface CodeExample {
  id: string
  label: string
  file: string
  command: string
  description: string
  code: string
}

export interface DocLink {
  path: string
  title: string
  desc: string
  url: string
}

export interface ReleaseAsset {
  name: string
  platform: string
  note: string
  url: string
}

export interface RoadmapItem {
  issue: string
  title: string
  url: string
  summary: string
  points: string[]
}

export const releaseVersion = 'v0.3.0'
export const releaseUrl = `https://github.com/xydrogen-z/drogen/releases/tag/${releaseVersion}`
export const releaseDownloadBase = `https://github.com/xydrogen-z/drogen/releases/download/${releaseVersion}`

export const releaseAssets: ReleaseAsset[] = [
  {
    name: 'drogen-windows-x64.exe',
    platform: 'Windows (x64)',
    note: 'Standalone native compiler executable',
    url: `${releaseDownloadBase}/drogen-windows-x64.exe`
  },
  {
    name: 'drogen-linux-x64',
    platform: 'Linux (x86_64)',
    note: 'Standalone native compiler binary',
    url: `${releaseDownloadBase}/drogen-linux-x64`
  },
  {
    name: 'drogen-macos-arm64',
    platform: 'macOS (build from source)',
    note: 'Built when GitHub macOS runner is available; brew install sbcl',
    url: 'https://github.com/xydrogen-z/drogen#run-from-source-sbcl'
  },
  {
    name: 'drogen_rt.h',
    platform: 'All platforms',
    note: 'Portable C99 runtime header (-I path)',
    url: `${releaseDownloadBase}/drogen_rt.h`
  },
  {
    name: 'SHA256SUMS.txt',
    platform: 'All platforms',
    note: 'SHA-256 checksums for every release asset',
    url: `${releaseDownloadBase}/SHA256SUMS.txt`
  }
]

export const stats = [
  { value: 'v0.3.0', label: 'Self-hosting stage-1/2 release' },
  { value: '4,472', label: 'Automated SBCL & fuzz checks' },
  { value: '871', label: 'Bit-exact Wasm vs C99 vectors' },
  { value: '742', label: 'Self-host differential assertions' }
]

export const features = [
  {
    icon: '{ }',
    title: 'Generics, Closures & Modules',
    desc: 'Monomorphized parametric generics, explicit capture-list closures, first-class call-indirect, multi-module imports, structs, arrays, enums, and opt/res/try.'
  },
  {
    icon: '! ()',
    title: 'Capabilities, Contracts & Budgets',
    desc: 'Explicit pure/alloc/panic/io/ffi/fs/env effects (DRG-E3004), pre/post/invariant contracts, dynamic memory.grow (--max-mem), and deterministic --max-fuel metering.'
  },
  {
    icon: 'mcp',
    title: 'Built for AI Agents & Tooling',
    desc: 'Zero-dependency drogen mcp server (7 JSON-RPC tools), drogen fix --apply auto-repair, inline def-test runner, query AST hashes, and --emit-sourcemap backtraces.'
  },
  {
    icon: 'sh',
    title: 'Stage-1/2 Self-Hosted Pipeline',
    desc: 'Pure Drogen selfhost/reader.drg, printer.drg, checker.drg, and wasm.drg match the SBCL bootstrap byte-for-byte across 742 differential assertions.'
  },
  {
    icon: 'std',
    title: 'Zero-Dependency Stdlib',
    desc: 'Includes stdlib/core, math, str (UTF-8), collections (vec, ring-buffer, hash-map), and codecs (FNV-1a, SHA-256, JSON, S-exp), all verified on Wasm and C99.'
  },
  {
    icon: '-> C',
    title: 'Dual Cleanroom Backends & FFI',
    desc: 'WebAssembly MVP + strict C99 emission with def-extern C ABI linking, content-addressed build cache, and byte-identical SHA-256 reproducibility.'
  }
]

export const pipelineStages: PipelineStage[] = [
  {
    id: 'reader',
    num: '01',
    name: 'Reader',
    path: 'src/reader/',
    output: 'AST + spans',
    guarantee: 'No read-time eval',
    summary:
      'Parses canonical S-expressions into immutable AST nodes with exact line/column spans. Rejects bare integer literals (DRG-E1005) and malformed tokens deterministically.'
  },
  {
    id: 'expander',
    num: '02',
    name: 'Expander',
    path: 'src/expander/',
    output: 'Expanded AST',
    guarantee: 'Hygienic marks',
    summary:
      'Applies deterministic multi-clause hygienic macro expansion with per-step scope marks and JSON or S-expression traces via drogen expand --trace.'
  },
  {
    id: 'lower',
    num: '03',
    name: 'Lowering',
    path: 'src/lower/',
    output: 'ANF Core IR',
    guarantee: 'Monotonic %tN temps',
    summary:
      'Lowers surface (module ...) programs into flat Typed Core IR with explicit loop/recur headers, typed operators, and deterministic temporary numbering.'
  },
  {
    id: 'core-ir',
    num: '04',
    name: 'Core IR',
    path: 'docs/CORE_IR.md',
    output: 'Validated IR',
    guarantee: 'Explicit types',
    summary:
      'A compact, auditable intermediate representation carrying exact types, layouts, effects, and capabilities with zero implicit coercions.'
  },
  {
    id: 'checker',
    num: '05',
    name: 'Checker',
    path: 'src/checker/',
    output: 'Typed IR / JSON',
    guarantee: 'Zero undeclared IO',
    summary:
      'Statically enforces scalar/struct/array/enum types, exhaustive match (DRG-E3005), conversion rules, loop/recur scope, and capability gates.'
  },
  {
    id: 'backends',
    num: '06',
    name: 'Wasm / C99',
    path: 'src/backend/',
    output: '.wasm | .wat | .c',
    guarantee: 'Bit-identical semantics',
    summary:
      'Emits cleanroom WebAssembly MVP binaries and strict portable C99 translation units using unsigned wrapping helpers and bounds-checked memory access.'
  }
]

export const examples: CodeExample[] = [
  {
    id: 'math',
    label: 'math_utils.drg',
    file: 'examples/math_utils.drg',
    command: 'drogen build examples/math_utils.drg --target wasm -o math_utils.wasm',
    description: 'Pure i32 functions with let bindings, conditionals, and dotted typed operators.',
    code: `(module math-utils
  (version "0.1")
  (exports square clamp-positive sum-of-squares)
  (imports)
  (def-fn square ((x i32)) -> i32 ! (pure)
    (i32.mul x x))
  (def-fn clamp-positive ((x i32)) -> i32 ! (pure)
    (if (i32.lt x 0i32) 0i32 x))
  (def-fn sum-of-squares ((a i32) (b i32)) -> i32 ! (pure)
    (let [(sa i32 (square a))
          (sb i32 (square b))]
      (i32.add sa sb))))`
  },
  {
    id: 'loops',
    label: 'loops.drg',
    file: 'examples/loops.drg',
    command: 'drogen build examples/loops.drg --target c -o loops.c',
    description: 'Structured loop/recur lowering to real Wasm loop back-edges and C99 for(;;) blocks.',
    code: `(module loops
  (version "0.1")
  (exports sum-to fact)
  (imports)
  (def-fn sum-to ((n i32)) -> i32 ! (pure)
    (loop [(i i32 0i32) (acc i32 0i32)]
      (if (i32.gt i n)
          acc
          (recur (i32.add i 1i32) (i32.add acc i)))))
  (def-fn fact ((n i32)) -> i32 ! (pure)
    (loop [(i i32 1i32) (acc i32 1i32)]
      (if (i32.gt i n)
          acc
          (recur (i32.add i 1i32) (i32.mul acc i))))))`
  },
  {
    id: 'bitwise',
    label: 'bitwise_ops.drg',
    file: 'examples/bitwise_ops.drg',
    command: 'drogen check examples/bitwise_ops.drg --diag-format json',
    description: 'Masked shifts matching Wasm semantics and explicit ! (panic) on remainder ops.',
    code: `(module bitwise-ops
  (version "0.1")
  (exports shl-masked shr-signed rem-signed bool-combo)
  (imports)
  (def-fn shl-masked ((x i32) (s i32)) -> i32 ! (pure)
    (i32.shl x s))
  (def-fn shr-signed ((x i32) (s i32)) -> i32 ! (pure)
    (i32.shr-s x s))
  (def-fn rem-signed ((a i32) (b i32)) -> i32 ! (panic)
    (i32.rem-s a b))
  (def-fn bool-combo ((a bool) (b bool)) -> bool ! (pure)
    (bool.and (bool.or a b) (bool.not (bool.and a b)))))`
  },
  {
    id: 'enums',
    label: 'enums_demo.drg',
    file: 'examples/enums_demo.drg',
    command: 'drogen build examples/enums_demo.drg --target wasm -o enums_demo.wasm',
    description: 'Tagged-union enum layout and exhaustive match verified across 25 Wasm and 17 C99 assertions.',
    code: `(ir-type shape
  (enum (empty) (square i32) (rectwide i64))
  (layout (size 16i32) (align 8i32)))

(ir-fn shape-area
  (params (which i32) (wide i32))
  (ret i32)
  (effects alloc)
  (body
    (let m i32 (arena-mark))
    (let p i32 (alloc-bytes (enum-size shape)))
    (match p shape
      (empty _ (let r i32 0i32))
      (square v (let r i32 (i32.add v 100i32)))
      (rectwide q (let w2 i32 (i64.to-i32-wrap q))
                  (let r i32 (i32.add w2 1000i32))))
    (arena-reset m)
    (return r)))`
  },
  {
    id: 'crc32',
    label: 'crc32.drg',
    file: 'examples/crc32.drg',
    command: 'drogen build examples/crc32.drg --target wasm -o crc32.wasm',
    description: 'Full IEEE 802.3 CRC-32 checksum executing identically across Wasm and C99 (0xCBF43926).',
    code: `(module crc32
  (version "0.1")
  (exports write-byte crc32-step crc32-range)
  (imports)
  (def-fn write-byte ((addr i32) (b u32)) -> unit ! (alloc)
    (mem-store-u8 addr b))
  (def-fn crc32-step ((crc u32) (byte u32)) -> u32 ! (pure)
    (loop [(c u32 (u32.xor crc byte)) (k i32 0i32)]
      (if (i32.ge k 8i32)
          c
          (if (u32.eq (u32.and c 1u32) 1u32)
              (recur (u32.xor (u32.shr-u c 1u32) 3988292384u32)
                     (i32.add k 1i32))
              (recur (u32.shr-u c 1u32)
                     (i32.add k 1i32)))))))`
  },
  {
    id: 'stdlib',
    label: 'stdlib/core.drg',
    file: 'stdlib/core.drg',
    command: 'drogen query stdlib/core.drg --format json',
    description: 'Zero-dependency pure helper library tested with 96 Wasm and 78 C99 assertions.',
    code: `(module stdlib-core
  (version "0.1")
  (exports i32-min i32-max i32-abs i32-clamp is-pow2)
  (imports)
  (def-fn i32-min ((a i32) (b i32)) -> i32 ! (pure)
    (if (i32.lt a b) a b))
  (def-fn i32-abs ((x i32)) -> i32 ! (pure)
    (if (i32.lt x 0i32) (i32.sub 0i32 x) x))
  (def-fn is-pow2 ((x i32)) -> bool ! (pure)
    (bool.and (i32.gt x 0i32)
              (i32.eq (i32.and x (i32.sub x 1i32)) 0i32))))`
  }
]

export const diagOk = `{
  "schema_version": "0.1",
  "status": "ok",
  "diagnostics": []
}`

export const diagError = `{
  "schema_version": "0.1",
  "status": "error",
  "diagnostics": [
    {
      "code": "DRG-E3004",
      "stage": "checker",
      "span": {
        "file": "examples/bitwise_ops.drg",
        "line_start": 36,
        "col_start": 5,
        "line_end": 36,
        "col_end": 20
      },
      "expected": ["panic"],
      "found": null,
      "message": "The operator i32.rem-s requires the panic effect, which rem-signed does not declare.",
      "repair_hint": {
        "summary": "add panic to the effect list of rem-signed"
      }
    }
  ]
}`

// Everything below shipped on `main` AFTER the v0.3.0 tag. It is not part of the
// v0.3.0 binaries hosted under releases/tag/v0.3.0.
export const mainMerged: RoadmapItem[] = [
  {
    issue: '#169',
    title: 'Typed pointers',
    url: 'https://github.com/xydrogen-z/drogen/issues/169',
    summary:
      'Flat linear-memory pointers with explicit null-safety instead of implicit casts.',
    points: [
      'ptr T and mut-ptr T types',
      'opt null-safety instead of raw null',
      'addr-of, ptr-read, and ptr-write primitives'
    ]
  },
  {
    issue: '#170',
    title: 'Stack-allocated structs and fixed-size arrays',
    url: 'https://github.com/xydrogen-z/drogen/issues/170',
    summary:
      'Stack-allocated structs and fixed-size arrays with value semantics; pure functions need no alloc effect.',
    points: [
      'Stack-allocated structs and fixed-size arrays with value semantics',
      'Pure functions with zero alloc effect; Wasm shadow stack and C99 automatic frames',
      'Strict C99 verified (PRs #210, #255)'
    ]
  },
  {
    issue: '#171',
    title: 'Allocator interface and pools',
    url: 'https://github.com/xydrogen-z/drogen/issues/171',
    summary:
      'Allocator interface (alloc, realloc, free) with pool, slab, and general-purpose runtime implementations.',
    points: [
      'Allocator interface with explicit alloc, realloc, and free contracts',
      'Pool, slab, and general-purpose runtime implementations',
      'Wasm and C99 CI harnesses (PRs #223, #237, #243)'
    ]
  },
  {
    issue: '#172',
    title: 'Pointer arithmetic and slice sub-ranging',
    url: 'https://github.com/xydrogen-z/drogen/issues/172',
    summary:
      'Element-scaled pointer arithmetic and slice sub-ranging with matching Wasm and C99 behavior.',
    points: [
      'Element-scaled pointer arithmetic',
      'Slice sub-ranging',
      'Wasm and C99 parity (PRs #229, #244, #250)'
    ]
  },
  {
    issue: '#173',
    title: 'Traits and bounded generic parameters',
    url: 'https://github.com/xydrogen-z/drogen/issues/173',
    summary:
      'Static def-trait and def-impl declarations with bounded generic parameters, orphan rules, and cross-module coherence.',
    points: [
      'Stage-1/2 traits pass with [t: Trait] bounds and zero runtime vtable overhead',
      'Cross-module visibility, orphan rules, and overlapping-impl coherence (DRG-E3003, DRG-E3004)',
      'docs/SPEC.md 4.12 and docs/TRAITS.md updated (PRs #257, #258)'
    ]
  },
  {
    issue: '#174',
    title: 'Dynamic trait objects and fat-pointer vtables',
    url: 'https://github.com/xydrogen-z/drogen/issues/174',
    summary:
      'Runtime polymorphism via (dyn Trait) fat-pointer vtables with deterministic slot layout across Wasm and C99.',
    points: [
      '(dyn Trait) value type, to-dyn coercion, and dyn-call dispatch with 5 object-safety rules (DRG-E3003)',
      'Sorted traits/vtables sections sharing the funcref table across Wasm and C99 with copy semantics',
      'docs/DYN_TRAITS.md, docs/SPEC.md, and docs/DIAGNOSTICS.md updated (PR #263)'
    ]
  },
  {
    issue: '#175',
    title: 'Explicit associated functions',
    url: 'https://github.com/xydrogen-z/drogen/issues/175',
    summary:
      'Explicit associated functions via impl blocks and qualified Type/method syntax, with DRG-E8001..E8005 diagnostics.',
    points: [
      'impl Type declarations with def-fn members, explicit self receivers, and Type/name exports',
      'Qualified Type/method and mod/Type/method calls; selfhost reader sync of qualified names',
      'DRG-E8001..E8005 diagnostics and docs/SPEC.md 4.11 (PRs #218, #254)'
    ]
  },
  {
    issue: '#176',
    title: 'Compile-time evaluation',
    url: 'https://github.com/xydrogen-z/drogen/issues/176',
    summary:
      'Compile-time evaluation via const-fn, (comptime expr), and (static-assert cond msg) with a deterministic fuel bound.',
    points: [
      'const-fn functions and (comptime expr) evaluation',
      '(static-assert cond msg) checks',
      'Deterministic fuel bound and DRG-E7001..E7004 diagnostics (PRs #213, #253)'
    ]
  },
  {
    issue: '#177',
    title: 'Extended parametric generics',
    url: 'https://github.com/xydrogen-z/drogen/issues/177',
    summary:
      'Parametric generics extended across enums, closures, traits, and multi-module imports with deterministic specialization.',
    points: [
      'Generic def-enum templates, nested instantiation mangling, and generic closures',
      'Trait-generic integration and deduplicated cross-module generic exports/imports',
      'DRG-E3011..E3015, DRG-E3017 diagnostics and docs updated (PR #262)'
    ]
  },
  {
    issue: '#178',
    title: 'Complete pattern matching',
    url: 'https://github.com/xydrogen-z/drogen/issues/178',
    summary:
      'Complete pattern matching: wildcards, literals, when guards, and nested enum/struct/opt/res/tuple patterns.',
    points: [
      'Wildcards, literals, when guards, and nested enum/struct/opt/res/tuple patterns',
      'Complete pattern matching with DRG-E3005 exhaustiveness and DRG-E3010 unreachable-arm detection',
      'docs/SPEC.md 4.4 and Wasm/C99 parity tests (PRs #219, #241, #245, #256)'
    ]
  },
  {
    issue: '#179',
    title: 'Explicit defer scope cleanup',
    url: 'https://github.com/xydrogen-z/drogen/issues/179',
    summary:
      'Lexical defer now runs LIFO cleanup on every return, try, and loop exit path.',
    points: [
      'LIFO ordering across nested scopes',
      'Cleanup on normal return, try, and loop exits',
      'Wasm and C99 parity tests for every exit path'
    ]
  },
  {
    issue: '#180',
    title: 'Linear own/borrow move checking',
    url: 'https://github.com/xydrogen-z/drogen/issues/180',
    summary:
      'Single-owner (own T) linear/affine move checking and static (borrow T)/(borrow-mut T) borrowing with zero runtime overhead.',
    points: [
      'Move tracking, affine reverse-order scope disposal, and exclusivity/escape checks',
      'Preserved across generics, let, loop/recur, match, try, and LIFO defer',
      'Zero-cost Wasm/C99 unwrapping with DRG-E3003/E3004 diagnostics (PR #260)'
    ]
  },
  {
    issue: '#181',
    title: 'Explicit unsafe capability blocks',
    url: 'https://github.com/xydrogen-z/drogen/issues/181',
    summary:
      'Raw casts and unchecked indexing now require explicit unsafe blocks and are gated statically.',
    points: [
      'Explicit unsafe capability blocks around raw casts and unchecked indexing',
      'Static gating of unsafe operations',
      'DRG-E3004 diagnostics (PRs #220, #240, #249)'
    ]
  },
  {
    issue: '#182',
    title: 'Extended def-extern FFI',
    url: 'https://github.com/xydrogen-z/drogen/issues/182',
    summary:
      'Extended C ABI FFI for structs, typed/nullable pointers, slices, UTF-8 strings, and callback function pointers.',
    points: [
      'C-compatible struct passing with leading sret returns and { ptr, len } view descriptors',
      'def-callback trampolines in C99 and Wasm __indirect_function_table export',
      'RFC 3629 UTF-8 and C-string helpers in drogen_rt.h; DRG-E3002..E3004 (PR #261)'
    ]
  },
  {
    issue: '#183',
    title: 'drogen bindgen and C library export',
    url: 'https://github.com/xydrogen-z/drogen/issues/183',
    summary:
      'C header generator for foreign libraries plus a drogen --target c-lib exporter, verified with C++ extern "C" code.',
    points: [
      'C header generation for foreign libraries',
      'drogen build --target c-lib exporter',
      'C++ extern "C" verification (PRs #222, #239, #246)'
    ]
  },
  {
    issue: '#184',
    title: 'Capability-gated fd and directory I/O',
    url: 'https://github.com/xydrogen-z/drogen/issues/184',
    summary:
      'Capability-gated POSIX and Win32 file descriptor and directory I/O primitives keeping existing whole-file shims unchanged.',
    points: [
      '11 Core IR built-ins (fs-open..fs-remove) gated by fs/alloc with DRG-E3004/E4001/E7001',
      '64-slot generational handle table and portable io-error mapping in drogen_rt.h',
      'Canonical Wasm env.fs_* imports, strict C99 harness, and docs/FS_IO.md updated (PR #264)'
    ]
  },
  {
    issue: '#185',
    title: 'Capability-gated TCP/UDP sockets and polling',
    url: 'https://github.com/xydrogen-z/drogen/issues/185',
    summary:
      'Capability-gated TCP/UDP sockets and deterministic non-blocking polling behind the net effect (rank 8).',
    points: [
      '10 Core IR built-ins (tcp-listen..poll, sock-close) gated by net/alloc; DRG-E3004/E7001',
      '32-slot handle table, DRG_ENABLE_NET gate, and POSIX/Winsock2 helpers in drogen_rt.h',
      'Default-deny Wasm DRG-E4001 refusal, C99 loopback harness, and docs/NET_IO.md (PR #265)'
    ]
  },
  {
    issue: '#186',
    title: 'Clocks, timers, process spawning, and signals',
    url: 'https://github.com/xydrogen-z/drogen/issues/186',
    summary:
      'Capability-gated monotonic/wall clocks, timers, child processes, signals, and portable os-err mapping (clock rank 9, proc rank 10).',
    points: [
      '13 Core IR built-ins (clock-monotonic-ns..signal-unwatch) gated by clock/proc/alloc',
      'DRG_ENABLE_OS POSIX/Win32 runtime in drogen_rt.h with no fork/shell and ordered exit cleanup',
      'Default-deny Wasm DRG-E4001 refusal, C99 ON/OFF harness, and docs/OS_RUNTIME.md (PR #266)'
    ]
  },
  {
    issue: '#189',
    title: 'Deterministic SSA Core IR optimizer',
    url: 'https://github.com/xydrogen-z/drogen/issues/189',
    summary:
      'SSA Core IR optimizer with CFG, dominance, and SSA passes plus constant propagation, DCE, GVN/CSE, inlining, LICM, and UFE.',
    points: [
      'CFG, dominance, and SSA construction',
      'Constant propagation, DCE, GVN/CSE, inlining, LICM, and UFE',
      '-O0, -O1, -O2, and -Os levels plus an -O0/-O2 benchmark (PRs #232, #242, #251, #252)'
    ]
  },
  {
    issue: '#190',
    title: 'Bounds-check elimination and escape analysis',
    url: 'https://github.com/xydrogen-z/drogen/issues/190',
    summary:
      'Interval-based bounds-check elimination, arena-to-stack escape promotion, and deterministic --opt-report JSON output.',
    points: [
      '64-bit interval range analysis eliding provably safe array accesses while preserving traps',
      'Intraprocedural escape analysis promoting eligible alloc sites to stack-alloc at -O2/-Os',
      'Deterministic --opt-report JSON output and docs/BCE_ESCAPE.md (PR #259)'
    ]
  },
  {
    issue: '#194',
    title: 'Standard library expansion',
    url: 'https://github.com/xydrogen-z/drogen/issues/194',
    summary:
      'Six new zero-dependency stdlib modules, each verified on Wasm and C99.',
    points: [
      'stdlib/bitset.drg, stdlib/algo.drg (i32 sorting and search)',
      'stdlib/heap.drg binary min-heap and stdlib/btree.drg ordered map',
      'stdlib/bufio.drg buffered I/O and stdlib/regex.drg Thompson NFA matcher'
    ]
  },
  {
    issue: '#195',
    title: 'drogen lsp language server',
    url: 'https://github.com/xydrogen-z/drogen/issues/195',
    summary:
      'Stdio JSON-RPC language server with diagnostics, hover, definition, and document symbols, plus docs/LSP_SETUP.md.',
    points: [
      'Diagnostics, hover, definition, and document symbols',
      'Stdio JSON-RPC server for editor and agent integration',
      'docs/LSP_SETUP.md setup guide (PRs #216, #235, #247, #248)'
    ]
  },
  {
    issue: '#196',
    title: 'Developer tooling',
    url: 'https://github.com/xydrogen-z/drogen/issues/196',
    summary:
      'Three new subcommands that keep agent and human feedback loop deterministic.',
    points: [
      'drogen lint with DRG-W5001 and DRG-W5002 checks',
      'drogen doc deterministic Markdown generator',
      'drogen test --coverage deterministic JSON reports'
    ]
  }
]

export const mainInProgress: RoadmapItem[] = []

export const mainSpecNote =
  '26/26 normative specification documents merged for the issues above, covering pointers, ownership, patterns, allocators, unsafe, traits, generics, actors, threads, sockets, file I/O, OS runtime, debug info, native codegen, BCE/escape analysis, and the SSA optimizer. After the 23 closed issues above (Track A, Track C, and Track D 100% closed), 5 open issues remain.'

export const docLinks: DocLink[] = [
  {
    path: 'docs/SPEC.md',
    title: 'Language Specification',
    desc: 'Canonical grammar, scalar types, operators, casts, and IEEE-754 edge policy.',
    url: 'https://github.com/xydrogen-z/drogen/blob/main/docs/SPEC.md'
  },
  {
    path: 'docs/DIAGNOSTICS.md',
    title: 'Diagnostics Schema',
    desc: 'Draft 2020-12 JSON Schema, S-expression mirror, and full 19-code coverage matrix.',
    url: 'https://github.com/xydrogen-z/drogen/blob/main/docs/DIAGNOSTICS.md'
  },
  {
    path: 'docs/ABI.md',
    title: 'Memory Layout & ABI',
    desc: 'Scalar alignment, linear memory map, struct/enum layouts, fat pointers, and host ABI.',
    url: 'https://github.com/xydrogen-z/drogen/blob/main/docs/ABI.md'
  },
  {
    path: 'docs/AI_COOKBOOK.md',
    title: 'AI Agent Cookbook',
    desc: 'Token-efficient reference sheet with cheat-sheet, error repair table, and verified patterns.',
    url: 'https://github.com/xydrogen-z/drogen/blob/main/docs/AI_COOKBOOK.md'
  },
  {
    path: 'docs/CORE_IR.md',
    title: 'Typed Core IR',
    desc: 'Explicit ANF intermediate representation and capability/effect lattice.',
    url: 'https://github.com/xydrogen-z/drogen/blob/main/docs/CORE_IR.md'
  },
  {
    path: 'docs/SELF_HOSTING.md',
    title: 'Self-Hosting Plan',
    desc: 'Stage-0 to Stage-3 bootstrap roadmap and SHA-256 fixed-point verification gate.',
    url: 'https://github.com/xydrogen-z/drogen/blob/main/docs/SELF_HOSTING.md'
  },
  {
    path: 'docs/CONCURRENCY.md',
    title: 'Structured Concurrency',
    desc: 'Proposed isolated-arena actor model, typed channels, and deterministic scheduler.',
    url: 'https://github.com/xydrogen-z/drogen/blob/main/docs/CONCURRENCY.md'
  },
  {
    path: 'SECURITY.md',
    title: 'Security & Supply Chain',
    desc: 'Zero-dependency cleanroom supply chain, Wasm vs C99 threat model, and reporting.',
    url: 'https://github.com/xydrogen-z/drogen/blob/main/SECURITY.md'
  },
  {
    path: 'docs/ROADMAP.md',
    title: 'Roadmap',
    desc: 'Open post-v0.3.0 work: pointers, ownership, patterns, allocators, actors, and codegen.',
    url: 'https://github.com/xydrogen-z/drogen/blob/main/docs/ROADMAP.md'
  },
  {
    path: 'docs/CLEANROOM.md',
    title: 'Cleanroom Policy',
    desc: 'Original-implementation provenance rules and GNU AGPLv3 licensing commitment.',
    url: 'https://github.com/xydrogen-z/drogen/blob/main/docs/CLEANROOM.md'
  }
]
