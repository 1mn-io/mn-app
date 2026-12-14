import "./style-LLPb-0uK.js";
// src/renderer/index.ts
var e = async (e) => ({ set: async (t) => ({
	r: `
<div id="${e.f.name("root")}" class="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
  <header class="border-b border-slate-200 dark:border-slate-800">
    <div class="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between gap-4">
      <div>
        <h1 class="text-lg sm:text-xl font-semibold">Multi-Speech TTS</h1>
        <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">Kokoro-82M · runs in your browser</p>
      </div>
      <button id="${e.f.name("theme-toggle")}" class="rounded-lg border px-3 py-2 text-sm border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Toggle theme">
        <span class="theme-light">🌙 Dark</span><span class="theme-dark">☀️ Light</span>
      </button>
    </div>
  </header>

  <main class="mx-auto max-w-5xl px-4 py-6 grid gap-6">

    <section class="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-6">
      <h2 class="font-semibold mb-3">1 · Load dialog (VTT or JSON)</h2>
      <div class="flex flex-col sm:flex-row sm:items-center gap-2">
        <input id="${e.f.name("file")}" type="file" accept=".vtt,.json,text/vtt,application/json,text/plain"
          class="block w-full text-sm rounded-lg border border-slate-300 dark:border-slate-700 p-2 file:mr-3 file:rounded-md file:border-0 file:bg-slate-900 file:text-white dark:file:bg-slate-100 dark:file:text-slate-900 file:px-3 file:py-2" />
        <div class="flex gap-2 shrink-0">
          <button id="${e.f.name("dl-sample")}" type="button"
            class="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800">
            ⬇ Sample VTT
          </button>
          <button id="${e.f.name("dl-sample-json")}" type="button"
            class="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800">
            ⬇ Sample JSON
          </button>
        </div>
      </div>
      <div id="${e.f.name("model-status")}" class="mt-3 text-sm text-slate-500 dark:text-slate-400">Model: idle</div>
      <div class="mt-2 h-2 w-full rounded bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div id="${e.f.name("model-bar")}" class="h-full w-0 bg-emerald-500 transition-all"></div>
      </div>
    </section>

    <section class="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-6">
      <h2 class="font-semibold mb-3">2 · Speaker mapping</h2>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="text-left text-slate-500 dark:text-slate-400">
            <tr><th class="py-2 pr-4">VTT Speaker</th><th class="py-2 pr-4">Voice</th><th class="py-2">Preview</th></tr>
          </thead>
          <tbody id="${e.f.name("mapping-body")}">
            <tr><td colspan="3" class="py-3 text-slate-400">Load a VTT or JSON to see speakers…</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-6">
      <h2 class="font-semibold mb-3">3 · Global config</h2>
      <div class="grid gap-4 sm:grid-cols-2">
        <label class="block">
          <span class="text-sm text-slate-600 dark:text-slate-300">Speed (<span id="${e.f.name("speed-val")}">1.00</span>×)</span>
          <input id="${e.f.name("speed")}" type="range" min="0.5" max="2" step="0.05" value="1" class="w-full mt-1" />
        </label>
        <label class="block">
          <span class="text-sm text-slate-600 dark:text-slate-300">Chunk strategy</span>
          <select id="${e.f.name("chunk")}" class="mt-1 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-2">
            <option value="cue">cue</option>
            <option value="sentence" selected>sentence</option>
            <option value="charCount">charCount</option>
          </select>
        </label>
        <label class="block">
          <span class="text-sm text-slate-600 dark:text-slate-300">Max chunk chars</span>
          <input id="${e.f.name("max-chunk")}" type="number" min="50" max="1000" value="300"
            class="mt-1 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-2" />
        </label>
        <label class="block">
          <span class="text-sm text-slate-600 dark:text-slate-300">Max context chars</span>
          <input id="${e.f.name("max-ctx")}" type="number" min="200" max="50000" value="2000"
            class="mt-1 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-2" />
        </label>
        <label class="block">
          <span class="text-sm text-slate-600 dark:text-slate-300">Timing</span>
          <select id="${e.f.name("timing")}" class="mt-1 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-2">
            <option value="vtt" selected>vtt (respect timestamps)</option>
            <option value="sequential_chain">Sequence Chain (uses pauses & wpm)</option>
            <option value="sequential">sequential (0.4s gaps)</option>
            <option value="natural">natural (concatenate)</option>
          </select>
        </label>
        <label class="block">
          <span class="text-sm text-slate-600 dark:text-slate-300">Overrun policy</span>
          <select id="${e.f.name("overrun")}" class="mt-1 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-2">
            <option value="truncate" selected>truncate at window end</option>
            <option value="allow">allow overlap</option>
          </select>
        </label>
        <label class="block">
          <span class="text-sm text-slate-600 dark:text-slate-300">Pause Unit (for Sequence Chain)</span>
          <select id="${e.f.name("pause-unit")}" class="mt-1 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-2">
            <option value="ms" selected>Milliseconds (ms)</option>
            <option value="sec">Seconds (sec)</option>
          </select>
        </label>
      </div>
    </section>

    <section class="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-6">
      <h2 class="font-semibold mb-3">4 · Generate</h2>
      <div class="flex flex-wrap items-center gap-3">
        <button id="${e.f.name("run")}" disabled
          class="rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white px-4 py-2 font-medium">Generate mix</button>
        
        <a id="${e.f.name("dl")}" class="hidden rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 font-medium hover:bg-slate-100 dark:hover:bg-slate-800" download="dialog.wav">Download WAV</a>
        
        <a id="${e.f.name("dl-vtt")}" class="hidden rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 font-medium hover:bg-slate-100 dark:hover:bg-slate-800" download="updated_dialog.vtt">Download VTT</a>
        
        <a id="${e.f.name("dl-json")}" class="hidden rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 font-medium hover:bg-slate-100 dark:hover:bg-slate-800" download="updated_dialog.json">Download JSON</a>
        
        <span id="${e.f.name("progress")}" class="text-sm text-slate-500 dark:text-slate-400"></span>
      </div>
      <div class="mt-3 h-2 w-full rounded bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div id="${e.f.name("run-bar")}" class="h-full w-0 bg-emerald-500 transition-all"></div>
      </div>
      <audio id="${e.f.name("audio")}" controls class="mt-3 w-full hidden"></audio>
      <p id="${e.f.name("error")}" class="mt-2 text-sm text-rose-600 hidden"></p>
    </section>
  </main>
</div>`,
	head: "",
	style: "\nhtml.dark { color-scheme: dark; }\n.theme-dark { display: none; }\nhtml.dark .theme-light { display: none; }\nhtml.dark .theme-dark { display: inline; }\n"
}) });
export { e as index, e as renderer };
