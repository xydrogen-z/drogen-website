<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import {
  diagError,
  diagOk,
  docLinks,
  examples,
  features,
  mainInProgress,
  mainMerged,
  mainSpecNote,
  pipelineStages,
  releaseAssets,
  releaseUrl,
  releaseVersion,
  stats
} from '~/data/content'

const config = useRuntimeConfig()
const base = config.app.baseURL || '/'
const logoUrl = `${base}drogen-logo.svg`
const bannerUrl = `${base}drogen-banner.jpg`

const activeStageId = ref('checker')
const activeExampleId = ref('math')
const activeInstallTab = ref<'windows' | 'unix' | 'downloads' | 'source'>('unix')
const diagMode = ref<'ok' | 'error'>('error')
const copiedKey = ref<string | null>(null)

onMounted(() => {
  if (typeof navigator !== 'undefined' && /Windows/i.test(navigator.userAgent)) {
    activeInstallTab.value = 'windows'
  }
})

const activeStage = computed(
  () => pipelineStages.find((s) => s.id === activeStageId.value) ?? pipelineStages[0]
)
const activeExample = computed(
  () => examples.find((e) => e.id === activeExampleId.value) ?? examples[0]
)
const activeDiag = computed(() => (diagMode.value === 'ok' ? diagOk : diagError))

async function copyText(key: string, text: string) {
  try {
    await navigator.clipboard.writeText(text)
    copiedKey.value = key
    window.setTimeout(() => {
      if (copiedKey.value === key) copiedKey.value = null
    }, 1600)
  } catch {
    copiedKey.value = null
  }
}

const unixInstallCmd =
  'curl -fsSL https://raw.githubusercontent.com/xydrogen-z/drogen/main/scripts/install.sh | sh'
const winScriptCmd =
  'Invoke-WebRequest -UseBasicParsing https://raw.githubusercontent.com/xydrogen-z/drogen/main/scripts/install.ps1 -OutFile install.ps1\npowershell -ExecutionPolicy Bypass -File .\\install.ps1'
const sourceQuickStart = `sbcl --non-interactive \\
  --eval '(require :asdf)' \\
  --eval '(push (truename ".") asdf:*central-registry*)' \\
  --eval '(asdf:load-system "drogen")' \\
  --eval '(asdf:test-system "drogen")'`

const cliQuickStart = `drogen version
drogen run examples/math_utils.drg --fn square --args 5
drogen test examples/tested_math.drg --target wasm
drogen fix examples/bad.drg --apply
drogen query examples/math_utils.drg --format json
drogen mcp`
</script>

<template>
  <div class="bg-grid" aria-hidden="true" />

  <div class="page-shell">
    <header class="nav">
      <div class="container nav-inner">
        <a href="#" class="brand">
          <img :src="logoUrl" alt="Drogen logo">
          <span>drogen</span>
        </a>

        <nav class="nav-links" aria-label="Primary navigation">
          <a href="#features">Features</a>
          <a href="#pipeline">Pipeline</a>
          <a href="#examples">Examples</a>
          <a href="#roadmap">Roadmap</a>
          <a href="#quickstart">Quick start</a>
          <a href="#docs">Docs</a>
        </nav>

        <div class="nav-cta">
          <a
            class="btn btn-sm"
            :href="releaseUrl"
            target="_blank"
            rel="noopener"
          >
            {{ releaseVersion }}
          </a>
          <a
            class="btn btn-primary btn-sm"
            href="https://github.com/xydrogen-z/drogen"
            target="_blank"
            rel="noopener"
          >
            GitHub
          </a>
        </div>
      </div>
    </header>

    <main>
      <!-- Hero -->
      <section class="hero">
        <div class="container">
          <a
            class="hero-badge"
            :href="releaseUrl"
            target="_blank"
            rel="noopener"
          >
            <span class="hero-dot" />
            Drogen {{ releaseVersion }} released &middot; Linux &amp; Windows binaries
          </a>

          <div class="hero-logo-wrap">
            <div class="hero-logo-glow" aria-hidden="true" />
            <img class="hero-logo" :src="logoUrl" alt="Drogen emblem">
          </div>

          <h1>
            Lisp built for
            <span class="grad-text">AI agents</span>.
          </h1>

          <p class="hero-sub">
            A cleanroom, deterministic programming language with canonical S-expressions, explicit
            types and effects, machine-readable diagnostics, and WebAssembly + C99 backends.
          </p>

          <div class="hero-actions">
            <a href="#quickstart" class="btn btn-primary">Get started</a>
            <a
              href="https://github.com/xydrogen-z/drogen"
              target="_blank"
              rel="noopener"
              class="btn"
            >
              Explore source
            </a>
            <a
              href="https://github.com/xydrogen-z/drogen/blob/main/docs/AI_COOKBOOK.md"
              target="_blank"
              rel="noopener"
              class="btn"
            >
              AI Cookbook
            </a>
          </div>

          <div class="cmd-pill">
            <span class="cmd-prompt">$</span>
            <code>drogen run examples/math_utils.drg --fn square --args 5</code>
            <button
              type="button"
              class="copy-btn"
              :class="{ copied: copiedKey === 'hero' }"
              @click="
                copyText(
                  'hero',
                  'drogen run examples/math_utils.drg --fn square --args 5'
                )
              "
            >
              {{ copiedKey === 'hero' ? 'Copied' : 'Copy' }}
            </button>
          </div>
        </div>
      </section>

      <!-- Stats -->
      <div class="container">
        <section class="stats" aria-label="Project metrics">
          <div v-for="item in stats" :key="item.label" class="stat-card">
            <div class="stat-value grad-text">{{ item.value }}</div>
            <div class="stat-label">{{ item.label }}</div>
          </div>
        </section>
      </div>

      <!-- Features -->
      <section id="features" class="section">
        <div class="container">
          <div class="section-head">
            <div class="section-eyebrow">Design Principles</div>
            <h2>Built for verification, not guesswork.</h2>
            <p>
              Every design choice removes ambiguity for automated code generation, static
              checking, and reproducible cross-backend compilation.
            </p>
          </div>

          <div class="features-grid">
            <article v-for="feat in features" :key="feat.title" class="feature-card">
              <div class="feature-icon">{{ feat.icon }}</div>
              <h3>{{ feat.title }}</h3>
              <p>{{ feat.desc }}</p>
            </article>
          </div>
        </div>
      </section>

      <!-- Pipeline -->
      <section id="pipeline" class="section">
        <div class="container">
          <div class="section-head">
            <div class="section-eyebrow">Architecture</div>
            <h2>Deterministic six-stage compiler pipeline.</h2>
            <p>
              Select any stage below to inspect its directory, output artifact, and verification
              guarantee.
            </p>
          </div>

          <div class="pipeline-track" role="tablist" aria-label="Compiler stages">
            <button
              v-for="stage in pipelineStages"
              :key="stage.id"
              type="button"
              role="tab"
              :aria-selected="activeStageId === stage.id"
              class="stage-btn"
              :class="{ active: activeStageId === stage.id }"
              @click="activeStageId = stage.id"
            >
              <span class="stage-num">{{ stage.num }}</span>
              <span class="stage-name">{{ stage.name }}</span>
            </button>
          </div>

          <div class="pipeline-detail" role="tabpanel">
            <div>
              <h3>{{ activeStage.num }} &middot; {{ activeStage.name }}</h3>
              <p>{{ activeStage.summary }}</p>
            </div>
            <div class="detail-meta">
              <div class="meta-row">
                <span>Location</span>
                <code>{{ activeStage.path }}</code>
              </div>
              <div class="meta-row">
                <span>Output</span>
                <code>{{ activeStage.output }}</code>
              </div>
              <div class="meta-row">
                <span>Invariant</span>
                <code>{{ activeStage.guarantee }}</code>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Interactive Code & Diagnostics -->
      <section id="examples" class="section">
        <div class="container">
          <div class="section-head">
            <div class="section-eyebrow">Real Verified Code</div>
            <h2>One canonical source. Identical Wasm and C99.</h2>
            <p>
              Every snippet below comes directly from the repository and runs end-to-end in CI
              across WebAssembly and strict C99.
            </p>
          </div>

          <div class="code-tabs" role="tablist" aria-label="Code examples">
            <button
              v-for="ex in examples"
              :key="ex.id"
              type="button"
              role="tab"
              :aria-selected="activeExampleId === ex.id"
              class="tab-btn"
              :class="{ active: activeExampleId === ex.id }"
              @click="activeExampleId = ex.id"
            >
              {{ ex.label }}
            </button>
          </div>

          <div class="code-grid">
            <div class="window">
              <div class="window-bar">
                <div class="window-dots">
                  <span class="dot r" />
                  <span class="dot y" />
                  <span class="dot g" />
                  <span style="margin-left: 8px">{{ activeExample.file }}</span>
                </div>
                <button
                  type="button"
                  class="copy-btn"
                  :class="{ copied: copiedKey === activeExample.id }"
                  @click="copyText(activeExample.id, activeExample.code)"
                >
                  {{ copiedKey === activeExample.id ? 'Copied' : 'Copy' }}
                </button>
              </div>
              <pre><code>{{ activeExample.code }}</code></pre>
            </div>

            <div class="window">
              <div class="window-bar">
                <span>diagnostic envelope (json)</span>
                <div class="diag-toggle" role="group" aria-label="Diagnostic example">
                  <button
                    type="button"
                    :class="{ active: diagMode === 'ok' }"
                    @click="diagMode = 'ok'"
                  >
                    ok
                  </button>
                  <button
                    type="button"
                    :class="{ active: diagMode === 'error' }"
                    @click="diagMode = 'error'"
                  >
                    DRG-E3004
                  </button>
                </div>
              </div>
              <pre class="diag-pre"><code>{{ activeDiag }}</code></pre>
            </div>
          </div>

          <p
            style="text-align: center; color: var(--text-muted); font-size: 0.88rem; margin-top: 14px"
          >
            {{ activeExample.description }} &middot;
            <code>{{ activeExample.command }}</code>
          </p>
        </div>
      </section>

      <!-- Roadmap / post-release progress -->
      <section id="roadmap" class="section">
        <div class="container">
          <div class="section-head">
            <div class="section-eyebrow">On main &middot; Post {{ releaseVersion }}</div>
            <h2>What landed after {{ releaseVersion }}.</h2>
            <p>
              Work merged on <code>main</code> after the {{ releaseVersion }} tag: 19 issues
              closed (Track A, Track C, and Track D are 100% closed), 26/26 normative spec docs
              merged, and 9 open issues remaining. These features ship in source builds and in
              the next tagged release, not in the {{ releaseVersion }} binaries on the releases
              page.
            </p>
          </div>

          <div class="roadmap-layout">
            <div class="roadmap-column">
              <h3 class="roadmap-heading">
                <span class="roadmap-dot merged" aria-hidden="true" />
                Merged on main
              </h3>
              <article v-for="item in mainMerged" :key="item.issue" class="roadmap-card">
                <div class="roadmap-card-head">
                  <a
                    class="roadmap-issue"
                    :href="item.url"
                    target="_blank"
                    rel="noopener"
                  >
                    {{ item.issue }}
                  </a>
                  <span class="roadmap-badge merged">merged</span>
                </div>
                <h4>{{ item.title }}</h4>
                <p>{{ item.summary }}</p>
                <ul>
                  <li v-for="point in item.points" :key="point">{{ point }}</li>
                </ul>
              </article>
            </div>

            <div class="roadmap-column">
              <h3 class="roadmap-heading">
                <span class="roadmap-dot wip" aria-hidden="true" />
                In progress on main
              </h3>
              <article
                v-for="item in mainInProgress"
                :key="item.issue"
                class="roadmap-card"
              >
                <div class="roadmap-card-head">
                  <a
                    class="roadmap-issue"
                    :href="item.url"
                    target="_blank"
                    rel="noopener"
                  >
                    {{ item.issue }}
                  </a>
                  <span class="roadmap-badge wip">stage 1 / MVP</span>
                </div>
                <h4>{{ item.title }}</h4>
                <p>{{ item.summary }}</p>
                <ul>
                  <li v-for="point in item.points" :key="point">{{ point }}</li>
                </ul>
              </article>
            </div>
          </div>

          <p class="roadmap-note">
            <strong>Design first:</strong> {{ mainSpecNote }}
            <a
              href="https://github.com/xydrogen-z/drogen/blob/main/docs/ROADMAP.md"
              target="_blank"
              rel="noopener"
            >
              Read docs/ROADMAP.md
            </a>
          </p>
        </div>
      </section>

      <!-- Quick Start -->
      <section id="quickstart" class="section">
        <div class="container">
          <div class="section-head">
            <div class="section-eyebrow">Quick Start</div>
            <h2>Install once. Compile anywhere.</h2>
            <p>
              Download prebuilt {{ releaseVersion }} binaries verified with SHA-256 checksums, or
              build directly from SBCL source with zero external Lisp dependencies.
            </p>
          </div>

          <div class="code-tabs" role="tablist" aria-label="Install methods">
            <button
              type="button"
              role="tab"
              :aria-selected="activeInstallTab === 'unix'"
              class="tab-btn"
              :class="{ active: activeInstallTab === 'unix' }"
              @click="activeInstallTab = 'unix'"
            >
              Linux / macOS
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="activeInstallTab === 'windows'"
              class="tab-btn"
              :class="{ active: activeInstallTab === 'windows' }"
              @click="activeInstallTab = 'windows'"
            >
              Windows
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="activeInstallTab === 'downloads'"
              class="tab-btn"
              :class="{ active: activeInstallTab === 'downloads' }"
              @click="activeInstallTab = 'downloads'"
            >
              Direct Downloads
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="activeInstallTab === 'source'"
              class="tab-btn"
              :class="{ active: activeInstallTab === 'source' }"
              @click="activeInstallTab = 'source'"
            >
              From Source (SBCL)
            </button>
          </div>

          <div class="qs-grid">
            <div class="qs-card" role="tabpanel">
              <template v-if="activeInstallTab === 'unix'">
                <div class="qs-card-head">
                  <h3>Install on Linux x64 or macOS arm64</h3>
                  <button
                    type="button"
                    class="copy-btn"
                    :class="{ copied: copiedKey === 'unix-install' }"
                    @click="copyText('unix-install', unixInstallCmd)"
                  >
                    {{ copiedKey === 'unix-install' ? 'Copied' : 'Copy' }}
                  </button>
                </div>
                <p>
                  Verifies SHA-256 against <code>SHA256SUMS.txt</code> and installs
                  <code>drogen</code> plus <code>drogen_rt.h</code> into <code>~/.local</code>.
                  Set <code>DROGEN_VERSION={{ releaseVersion }}</code> to pin a release.
                </p>
                <pre><code>{{ unixInstallCmd }}</code></pre>
              </template>

              <template v-else-if="activeInstallTab === 'windows'">
                <div class="qs-card-head">
                  <h3>Install on Windows x64</h3>
                  <button
                    type="button"
                    class="copy-btn"
                    :class="{ copied: copiedKey === 'win-install' }"
                    @click="copyText('win-install', winScriptCmd)"
                  >
                    {{ copiedKey === 'win-install' ? 'Copied' : 'Copy' }}
                  </button>
                </div>
                <p>
                  Downloads <code>drogen-windows-x64.exe</code> and <code>drogen_rt.h</code>,
                  checks SHA-256, installs to <code>%LOCALAPPDATA%\drogen\bin</code>, and adds it
                  to your User PATH. Prefer a manual download? Grab the executable directly:
                </p>
                <pre><code>{{ winScriptCmd }}</code></pre>
                <div class="inline-download">
                  <a
                    class="btn btn-primary btn-sm"
                    :href="releaseAssets[0].url"
                    target="_blank"
                    rel="noopener"
                  >
                    Download drogen-windows-x64.exe
                  </a>
                  <a
                    class="btn btn-sm"
                    :href="releaseAssets[3].url"
                    target="_blank"
                    rel="noopener"
                  >
                    drogen_rt.h
                  </a>
                </div>
              </template>

              <template v-else-if="activeInstallTab === 'downloads'">
                <h3>{{ releaseVersion }} Release Assets</h3>
                <p>
                  Standalone binaries built in GitHub Actions with verifiable SHA-256 digests.
                </p>
                <div class="download-list">
                  <a
                    v-for="asset in releaseAssets"
                    :key="asset.name"
                    :href="asset.url"
                    target="_blank"
                    rel="noopener"
                    class="download-row"
                  >
                    <div>
                      <code>{{ asset.name }}</code>
                      <span class="download-note">{{ asset.note }}</span>
                    </div>
                    <span class="download-platform">{{ asset.platform }}</span>
                  </a>
                </div>
              </template>

              <template v-else>
                <div class="qs-card-head">
                  <h3>Build &amp; test from SBCL source</h3>
                  <button
                    type="button"
                    class="copy-btn"
                    :class="{ copied: copiedKey === 'src-install' }"
                    @click="copyText('src-install', sourceQuickStart)"
                  >
                    {{ copiedKey === 'src-install' ? 'Copied' : 'Copy' }}
                  </button>
                </div>
                <p>Requires SBCL with built-in ASDF. Runs all 4,472 checks including fuzzing.</p>
                <pre><code>{{ sourceQuickStart }}</code></pre>
              </template>
            </div>

            <div class="qs-card">
              <div class="qs-card-head">
                <h3>Run, check, query &amp; emit</h3>
                <button
                  type="button"
                  class="copy-btn"
                  :class="{ copied: copiedKey === 'cli-qs' }"
                  @click="copyText('cli-qs', cliQuickStart)"
                >
                  {{ copiedKey === 'cli-qs' ? 'Copied' : 'Copy' }}
                </button>
              </div>
              <p>
                Optional tools: <code>node</code> to run emitted Wasm, and <code>gcc</code> or
                <code>clang</code> to compile C99 output with <code>drogen_rt.h</code>.
              </p>
              <pre><code>{{ cliQuickStart }}</code></pre>
            </div>
          </div>
        </div>
      </section>

      <!-- Banner Showcase -->
      <section class="section" style="padding-top: 24px">
        <div class="container">
          <div class="banner-frame">
            <img :src="bannerUrl" alt="Drogen Programming Language banner">
          </div>
        </div>
      </section>

      <!-- Docs -->
      <section id="docs" class="section">
        <div class="container">
          <div class="section-head">
            <div class="section-eyebrow">Specifications &amp; Guides</div>
            <h2>Everything specified in the open.</h2>
            <p>Cleanroom documentation covering grammar, IR, ABI, security, and self-hosting.</p>
          </div>

          <div class="docs-grid">
            <a
              v-for="doc in docLinks"
              :key="doc.path"
              :href="doc.url"
              target="_blank"
              rel="noopener"
              class="doc-card"
            >
              <span class="doc-path">{{ doc.path }}</span>
              <span class="doc-title">{{ doc.title }}</span>
              <span class="doc-desc">{{ doc.desc }}</span>
            </a>
          </div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <div class="container footer-inner">
        <div class="footer-brand">
          <img :src="logoUrl" alt="Drogen logo">
          <span>Drogen &middot; GNU AGPLv3</span>
        </div>
        <div class="footer-links">
          <a href="https://github.com/xydrogen-z/drogen" target="_blank" rel="noopener">
            Compiler Repo
          </a>
          <a href="https://github.com/xydrogen-z/drogen-website" target="_blank" rel="noopener">
            Website Repo
          </a>
          <a href="https://github.com/xydrogen-z/drogen/releases" target="_blank" rel="noopener">
            Releases
          </a>
          <a href="https://github.com/xydrogen-z/drogen/issues" target="_blank" rel="noopener">
            Roadmap Issues
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>
