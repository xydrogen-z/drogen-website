<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  diagError,
  diagOk,
  docLinks,
  examples,
  features,
  pipelineStages,
  stats
} from '~/data/content'

const config = useRuntimeConfig()
const base = config.app.baseURL || '/'
const logoUrl = `${base}drogen-logo.svg`
const bannerUrl = `${base}drogen-banner.jpg`

const activeStageId = ref('checker')
const activeExampleId = ref('math')
const diagMode = ref<'ok' | 'error'>('error')
const copiedKey = ref<string | null>(null)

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

const sourceQuickStart = `sbcl --non-interactive \\
  --eval '(require :asdf)' \\
  --eval '(push (truename ".") asdf:*central-registry*)' \\
  --eval '(asdf:load-system "drogen")' \\
  --eval '(asdf:test-system "drogen")'`

const cliQuickStart = `DROGEN_OUT=build/drogen sbcl --non-interactive --load scripts/build-cli.lisp
./build/drogen check examples/math_utils.drg
./build/drogen query examples/math_utils.drg --format json
./build/drogen build examples/math_utils.drg --target wasm -o math.wasm`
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
          <a href="#quickstart">Quick start</a>
          <a href="#docs">Docs</a>
        </nav>

        <div class="nav-cta">
          <a
            class="btn btn-sm"
            href="https://github.com/xydrogen-z/drogen/releases/tag/v0.1.0"
            target="_blank"
            rel="noopener"
          >
            v0.1.0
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
            href="https://github.com/xydrogen-z/drogen/releases/tag/v0.1.0"
            target="_blank"
            rel="noopener"
          >
            <span class="hero-dot" />
            Drogen v0.1.0 released &middot; Cleanroom AGPLv3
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
            <code>drogen build examples/math_utils.drg --target wasm -o math.wasm</code>
            <button
              type="button"
              class="copy-btn"
              :class="{ copied: copiedKey === 'hero' }"
              @click="
                copyText(
                  'hero',
                  'drogen build examples/math_utils.drg --target wasm -o math.wasm'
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

      <!-- Quick Start -->
      <section id="quickstart" class="section">
        <div class="container">
          <div class="section-head">
            <div class="section-eyebrow">Quick Start</div>
            <h2>Build, check, query, and emit in seconds.</h2>
            <p>
              Run from SBCL source with zero external Lisp dependencies, or dump a standalone
              native CLI image.
            </p>
          </div>

          <div class="qs-grid">
            <div class="qs-card">
              <h3>1. Run the test &amp; fuzz suite</h3>
              <p>Requires SBCL with ASDF (built in). Runs 2,117+ checks including fuzzing.</p>
              <pre><code>{{ sourceQuickStart }}</code></pre>
            </div>

            <div class="qs-card">
              <h3>2. Build &amp; drive the standalone CLI</h3>
              <p>Compile modules to WebAssembly or C99, inspect AST hashes, or check diagnostics.</p>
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
