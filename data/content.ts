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

export const stats = [
  { value: 'v0.1.0', label: 'Tagged release on GitHub' },
  { value: '42 / 42', label: 'Byte-identical SHA-256 artifacts' },
  { value: '2,117+', label: 'Automated SBCL & fuzz checks' },
  { value: '2 Targets', label: 'WebAssembly MVP & strict C99' }
]

export const features = [
  {
    icon: '( )',
    title: 'Unambiguous Canonical Syntax',
    desc: 'Prefix-only S-expressions with exact source spans, typed literals (42i32, 1.5f64), and zero read-time magic or precedence traps.'
  },
  {
    icon: '! ()',
    title: 'Explicit Effects & Capabilities',
    desc: 'Every function declares its exact capabilities (pure, alloc, io, panic). Undeclared side effects fail statically with DRG-E3004.'
  },
  {
    icon: '#sha',
    title: 'Byte-Identical Determinism',
    desc: 'Identical sources emit identical SHA-256 outputs across runs and directories, verified continuously in CI across wasm, wat, and c.'
  },
  {
    icon: '{ }',
    title: 'Machine-Readable Diagnostics',
    desc: 'Stable error codes (DRG-E1xxx to E4xxx) serialized as JSON or S-expressions validated against a draft 2020-12 schema for repair loops.'
  },
  {
    icon: '-> C',
    title: 'Dual Cleanroom Backends',
    desc: 'Zero-dependency WebAssembly MVP emitter (with WAT text) and portable C99 emitter backed by include/drogen_rt.h under -Wall -Wextra -Werror.'
  },
  {
    icon: 'mem',
    title: 'Full-Width Memory & Arena',
    desc: 'Bounds-checked load/store across i32, u32, i64, u64, f32, f64, and u8 bytes plus a deterministic 8-byte-aligned arena bump allocator.'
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
      'Applies deterministic hygienic macro expansion with per-step scope marks and reproducible expansion traces via drogen expand --trace.'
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
      'Statically enforces scalar types, conversion signatures, arity, loop/recur scope, memory safety, and capability gates before any backend executes.'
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
    path: 'docs/CLEANROOM.md',
    title: 'Cleanroom Policy',
    desc: 'Original-implementation provenance rules and GNU AGPLv3 licensing commitment.',
    url: 'https://github.com/xydrogen-z/drogen/blob/main/docs/CLEANROOM.md'
  }
]
