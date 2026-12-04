class DeveloperTools extends Component {
  imports() { return [this.getResource("icons", "tabler")]; }

  style() {
    return `
      :host { display:inline-flex; align-items:center; height:100%; color:${CONFIG.palette.text}; }
      .launcher { display:inline-flex; align-items:center; gap:6px; height:100%; padding:0 8px; border:0; background:transparent; color:inherit; cursor:pointer; font:inherit; }
      .launcher:hover { color:${CONFIG.palette.blue}; }
      dialog { width:min(1120px,calc(100vw - 28px)); max-width:none; max-height:90vh; padding:0; border:1px solid ${CONFIG.palette.surface1}; border-radius:12px; background:${CONFIG.palette.base}; color:${CONFIG.palette.text}; box-shadow:0 22px 70px #0009; }
      dialog::backdrop { background:#111827bb; backdrop-filter:blur(5px); }
      .shell { display:grid; grid-template-rows:auto auto minmax(0,1fr); max-height:90vh; }
      .top { display:flex; align-items:center; justify-content:space-between; gap:14px; padding:17px 20px; border-bottom:1px solid ${CONFIG.palette.surface0}; }
      .top h2 { margin:0; font:650 18px system-ui,sans-serif; }
      .top p { margin:4px 0 0; color:${CONFIG.palette.subtext0}; font-size:11px; }
      .close { border:0; background:transparent; color:inherit; font-size:23px; cursor:pointer; }
      .nav { display:flex; gap:5px; padding:10px 18px; border-bottom:1px solid ${CONFIG.palette.surface0}; overflow-x:auto; }
      button, select, input, textarea { font:inherit; }
      .nav button,.actions button,.subnav button { padding:8px 12px; border:1px solid ${CONFIG.palette.surface1}; border-radius:6px; background:${CONFIG.palette.mantle}; color:inherit; cursor:pointer; white-space:nowrap; }
      .nav button[aria-pressed="true"], .subnav button[aria-pressed="true"] { border-color:${CONFIG.palette.blue}; background:${CONFIG.palette.surface0}; }
      .content { min-height:0; overflow:auto; padding:18px 20px 22px; }
      .tool[hidden] { display:none; }
      .intro { margin:0 0 14px; color:${CONFIG.palette.subtext1}; font-size:12px; line-height:1.5; }
      .subnav,.actions { display:flex; flex-wrap:wrap; gap:7px; align-items:center; margin:0 0 12px; }
      .editor { display:block; width:100%; min-height:300px; box-sizing:border-box; resize:vertical; padding:14px; border:1px solid ${CONFIG.palette.surface1}; border-radius:7px; outline:none; background:${CONFIG.palette.mantle}; color:${CONFIG.palette.text}; font:12px/1.6 ui-monospace,SFMono-Regular,Consolas,monospace; tab-size:4; }
      .editor:focus,input:focus,select:focus { outline:2px solid ${CONFIG.palette.blue}; outline-offset:1px; }
      .field { display:grid; gap:5px; margin:10px 0; color:${CONFIG.palette.subtext1}; font-size:12px; }
      .field input,.field select { width:100%; box-sizing:border-box; padding:9px 10px; border:1px solid ${CONFIG.palette.surface1}; border-radius:6px; background:${CONFIG.palette.mantle}; color:${CONFIG.palette.text}; }
      .primary { background:${CONFIG.palette.blue}!important; color:${CONFIG.palette.crust}!important; border-color:${CONFIG.palette.blue}!important; font-weight:650; }
      .status { min-height:20px; margin:10px 0 0; color:${CONFIG.palette.subtext0}; font-size:12px; }
      .results { display:grid; gap:8px; margin-top:12px; }
      .issue,.api-entry { padding:12px; border:1px solid ${CONFIG.palette.surface0}; border-radius:7px; background:${CONFIG.palette.mantle}; }
      .issue strong,.api-entry strong { display:block; margin-bottom:5px; font-size:13px; }
      .issue p,.api-entry p { margin:4px 0; color:${CONFIG.palette.subtext1}; font-size:12px; line-height:1.5; overflow-wrap:anywhere; }
      .issue.error { border-left:3px solid ${CONFIG.palette.red}; }
      .issue.warning { border-left:3px solid ${CONFIG.palette.yellow}; }
      .api-entry code { display:block; margin:7px 0; padding:8px; border-radius:5px; background:${CONFIG.palette.base}; color:${CONFIG.palette.green}; white-space:pre-wrap; font-size:11px; }
      .api-entry a { color:${CONFIG.palette.blue}; font-size:11px; }
      .muted { color:${CONFIG.palette.subtext0}; font-size:11px; }
      @media(max-width:650px) { .content { padding:14px; } .top { padding:14px; } .editor { min-height:240px; } }
    `;
  }

  template() {
    return `
      <button class="launcher" type="button" title="Open developer tools"><i class="ti ti-code"></i><span>developer tools</span></button>
      <dialog aria-label="Developer tools">
        <div class="shell">
          <header class="top"><div><h2>developer tools</h2><p>format code, check VEX C++ and look up the V5 API.</p></div><button class="close" type="button" aria-label="Close">×</button></header>
          <nav class="nav" aria-label="Developer tools">
            <button type="button" data-tool="formatter" aria-pressed="true">formatter</button>
            <button type="button" data-tool="analyzer" aria-pressed="false">code check</button>
            <button type="button" data-tool="api" aria-pressed="false">VEX API</button>
          </nav>
          <main class="content">
            <section class="tool" data-view="formatter">
              <p class="intro">Format JSON or tidy the indentation of C++ code. This lightweight C++ formatter is a convenience tool, not a replacement for clang-format.</p>
              <div class="subnav"><button type="button" data-format="cpp" aria-pressed="true">C++</button><button type="button" data-format="json" aria-pressed="false">JSON</button></div>
              <div class="actions"><button type="button" data-action="format" class="primary">format</button><button type="button" data-action="validate">validate</button><button type="button" data-action="minify">minify JSON</button><button type="button" data-action="copy">copy</button><button type="button" data-action="clear">clear</button></div>
              <textarea class="editor" data-editor="formatter" spellcheck="false" aria-label="Code to format" placeholder="paste your C++ or JSON here..."></textarea>
              <p class="status" data-status="formatter" role="status">your code stays in this browser tab.</p>
            </section>
            <section class="tool" data-view="analyzer" hidden>
              <p class="intro">Checks common C++ syntax mistakes and recognized VEX V5 API calls. It is a static checker, not a full compiler. Custom functions are allowed and unknown code is treated cautiously.</p>
              <div class="actions"><button type="button" data-action="analyze" class="primary">check code</button><button type="button" data-action="copy-analyzer">copy code</button><button type="button" data-action="clear-analyzer">clear</button></div>
              <textarea class="editor" data-editor="analyzer" spellcheck="false" aria-label="VEX C++ code to check" placeholder="paste your VEX V5 C++ code here..."></textarea>
              <p class="status" data-status="analyzer" role="status">checks missing semicolons, unmatched delimiters and selected VEX API signatures.</p>
              <div class="results" data-results></div>
            </section>
            <section class="tool" data-view="api" hidden>
              <p class="intro">Search the official VEX V5 C++ API. Function summaries and signatures are indexed here; open the official reference for the full documentation and examples.</p>
              <label class="field">Search classes and functions<input type="search" data-api-search placeholder="try motor.temperature or inertial.heading"></label>
              <div class="subnav"><button type="button" data-api-group="all" aria-pressed="true">all</button><button type="button" data-api-group="devices" aria-pressed="false">devices</button><button type="button" data-api-group="motion" aria-pressed="false">motion</button><button type="button" data-api-group="brain" aria-pressed="false">brain & controller</button></div>
              <div class="results" data-api-results></div>
              <p class="muted">Documentation source: <a href="https://api.vex.com/v5/home/cpp/index.html" target="_blank" rel="noopener noreferrer">official VEX V5 C++ API reference</a>.</p>
            </section>
          </main>
        </div>
      </dialog>`;
  }

  connectedCallback() {
    this.render().then(() => this.bind());
  }

  bind() {
    const $ = (selector) => this.shadow.querySelector(selector);
    const dialog = $("dialog");
    const editors = { formatter: $('[data-editor="formatter"]'), analyzer: $('[data-editor="analyzer"]') };
    this.formatMode = "cpp";
    this.apiGroup = "all";
    this.apiData = this.buildApiIndex();
    $(".launcher").addEventListener("click", () => dialog.showModal());
    $(".close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
    this.shadow.querySelectorAll("[data-tool]").forEach(button => button.addEventListener("click", () => {
      this.shadow.querySelectorAll("[data-tool]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      this.shadow.querySelectorAll("[data-view]").forEach(view => { view.hidden = view.dataset.view !== button.dataset.tool; });
    }));
    this.shadow.querySelectorAll("[data-format]").forEach(button => button.addEventListener("click", () => {
      this.formatMode = button.dataset.format;
      this.shadow.querySelectorAll("[data-format]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      $('[data-action="minify"]').disabled = this.formatMode !== "json";
      editors.formatter.placeholder = this.formatMode === "json" ? "paste JSON here..." : "paste C++ here...";
    }));
    this.shadow.querySelectorAll("[data-action]").forEach(button => button.addEventListener("click", () => {
      const action = button.dataset.action;
      const editor = editors.formatter;
      const status = $('[data-status="formatter"]');
      try {
        if (action === "format") {
          editor.value = this.formatMode === "json" ? JSON.stringify(JSON.parse(editor.value), null, 2) : this.formatCpp(editor.value);
          status.textContent = this.formatMode === "json" ? "valid JSON formatted." : "C++ indentation formatted.";
        } else if (action === "validate") {
          if (this.formatMode === "json") { JSON.parse(editor.value); status.textContent = "valid JSON."; }
          else { const issues = this.analyzeCpp(editor.value); status.textContent = issues.length ? issues.length + " potential issue(s) found. use code check for details." : "no obvious syntax issues found."; }
        } else if (action === "minify") {
          if (this.formatMode !== "json") return;
          editor.value = JSON.stringify(JSON.parse(editor.value));
          status.textContent = "JSON minified.";
        } else if (action === "copy") {
          navigator.clipboard.writeText(editor.value).then(() => status.textContent = "copied to clipboard.").catch(() => status.textContent = "clipboard access was blocked by the browser.");
        } else if (action === "clear") { editor.value = ""; status.textContent = "editor cleared."; }
      } catch (error) { status.textContent = "could not process input: " + error.message; }
    }));
    $('[data-action="analyze"]').addEventListener("click", () => this.renderAnalysis(editors.analyzer.value));
    $('[data-action="copy-analyzer"]').addEventListener("click", () => navigator.clipboard.writeText(editors.analyzer.value).catch(() => $('[data-status="analyzer"]').textContent = "clipboard access was blocked."));
    $('[data-action="clear-analyzer"]').addEventListener("click", () => { editors.analyzer.value = ""; $('[data-results]').replaceChildren(); $('[data-status="analyzer"]').textContent = "editor cleared."; });
    $('[data-api-search]').addEventListener("input", () => this.renderApi());
    this.shadow.querySelectorAll("[data-api-group]").forEach(button => button.addEventListener("click", () => {
      this.apiGroup = button.dataset.apiGroup;
      this.shadow.querySelectorAll("[data-api-group]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      this.renderApi();
    }));
    $('[data-action="minify"]').disabled = true;
    this.renderApi();
  }

  formatCpp(source) {
    let depth = 0, output = "", line = "", quote = "", escaped = false, parens = 0;
    const flush = () => {
      const value = line.trim();
      if (value) output += "    ".repeat(Math.max(0, depth - (/^}/.test(value) ? 1 : 0))) + value + "\n";
      line = "";
    };
    for (let i = 0; i < source.length; i++) {
      const ch = source[i], next = source[i + 1];
      if (quote) { line += ch; if (escaped) escaped = false; else if (ch === "\\") escaped = true; else if (ch === quote) quote = ""; continue; }
      if ((ch === '"' || ch === "'")) { quote = ch; line += ch; continue; }
      if (ch === "/" && next === "/") { line += source.slice(i); break; }
      if (ch === "(") parens++;
      if (ch === ")") parens = Math.max(0, parens - 1);
      if (ch === "{") { line += ch; flush(); depth++; continue; }
      if (ch === "}") { if (line.trim()) flush(); depth = Math.max(0, depth - 1); line = "}"; if (next === ";" || next === ")" || next === ",") continue; flush(); continue; }
      if (ch === ";" && parens === 0) { line += ch; flush(); continue; }
      if (ch === "\n") { flush(); continue; }
      line += ch;
    }
    if (line.trim()) flush();
    return output.trimEnd();
  }

  analyzeCpp(source) {
    const issues = [], lines = source.split("\n");
    const add = (line, severity, title, detail) => issues.push({ line, severity, title, detail });
    const masked = source.split("");
    let state = "code", quote = "", escaped = false;
    for (let i = 0; i < source.length; i++) {
      const ch = source[i], next = source[i + 1];
      if (state === "line") { if (ch === "\n") state = "code"; else masked[i] = " "; continue; }
      if (state === "block") { if (ch === "*" && next === "/") { masked[i] = masked[i + 1] = " "; i++; state = "code"; } else if (ch !== "\n") masked[i] = " "; continue; }
      if (state === "string" || state === "char") {
        if (ch !== "\n") masked[i] = " ";
        if (escaped) escaped = false; else if (ch === "\\") escaped = true; else if (ch === quote) state = "code";
        continue;
      }
      if (ch === "/" && next === "/") { masked[i] = masked[i + 1] = " "; i++; state = "line"; continue; }
      if (ch === "/" && next === "*") { masked[i] = masked[i + 1] = " "; i++; state = "block"; continue; }
      if (ch === '"' || ch === "'") { quote = ch; state = ch === '"' ? "string" : "char"; masked[i] = " "; }
    }
    const clean = masked.join("");
    const stack = [], pairs = { ")":"(", "]":"[", "}":"{" };
    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      if ("([{".includes(ch)) stack.push({ ch, index:i });
      else if (pairs[ch]) {
        const open = stack.pop();
        if (!open || open.ch !== pairs[ch]) add(clean.slice(0,i).split("\n").length, "error", "unmatched " + ch, "This closing delimiter does not have a matching opening delimiter.");
      }
    }
    stack.forEach(item => add(clean.slice(0,item.index).split("\n").length, "error", "missing closing " + ({ "(":")", "[":"]", "{":"}" }[item.ch]), "This opening delimiter is not closed."));
    let inForHeader = false;
    lines.forEach((raw, index) => {
      const line = raw.trim(), codeLine = clean.split("\n")[index]?.trim() || "";
      if (!codeLine || codeLine.startsWith("#") || codeLine.startsWith("//") || codeLine.endsWith("{") || codeLine === "}" || /^(if|else|for|while|switch|do|try|catch)\b/.test(codeLine) && !codeLine.includes(";")) return;
      if (/^for\s*\(/.test(codeLine)) { inForHeader = !codeLine.includes(")"); return; }
      if (inForHeader) { if (codeLine.includes(")")) inForHeader = false; return; }
      if (/^(case\b.*|default)\s*:/.test(codeLine) || /^(public|private|protected)\s*:/.test(codeLine)) return;
      if (/[;{}:]\s*$/.test(codeLine) || /^(\/\/|\/\*|\*|#)/.test(line) || /^(else|do)\b/.test(codeLine) || /\)\s*const\s*$/.test(codeLine)) return;
      if (/^(return|break|continue|throw|using|typedef|static_assert)\b/.test(codeLine) || /\b(?:int|double|float|bool|char|long|short|auto|string|void|motor|motor_group|drivetrain|smartdrive|inertial|controller|brain)\b/.test(codeLine) || /\w+\s*\([^;{}]*\)\s*$/.test(codeLine)) {
        add(index + 1, "error", "possible missing semicolon", "This statement appears to need a semicolon at the end.");
      }
    });
    const knownTypes = ["motor","motor_group","drivetrain","smartdrive","inertial","controller","brain","rotation","distance"];
    const knownMethods = {
      motor: "spin spinFor spinToPosition stop setVelocity setStopping position rotation velocity current power torque efficiency temperature voltage direction isSpinning isDone setPosition setTimeout".split(" "),
      motor_group: "spin spinFor stop setVelocity setStopping position rotation velocity current power torque efficiency temperature voltage isSpinning isDone".split(" "),
      drivetrain: "drive driveFor turn turnFor stop setDriveVelocity setTurnVelocity setStopping setTimeout isDone isMoving velocity current power torque efficiency temperature voltage".split(" "),
      smartdrive: "drive driveFor turn turnFor turnToHeading turnToRotation setHeading setRotation calibrate stop setDriveVelocity setTurnVelocity setStopping setTimeout isDone isMoving heading rotation".split(" "),
      inertial: "heading rotation setHeading setRotation calibrate resetHeading resetRotation isCalibrating".split(" "),
      controller: "axis button screen rumble".split(" "),
      brain: "screen timer battery".split(" ")
    };
    const declarations = [...source.matchAll(/\b(motor_group|motor|drivetrain|smartdrive|inertial|controller|brain)\s+([A-Za-z_]\w*)\b/g)];
    declarations.forEach(match => {
      const type = match[1], name = match[2], methodPattern = new RegExp("\\b" + name + "\\s*\\.\\s*([A-Za-z_]\\w*)\\s*\\(", "g");
      for (const call of source.matchAll(methodPattern)) {
        if (knownMethods[type] && !knownMethods[type].includes(call[1])) {
          const line = source.slice(0, call.index).split("\n").length;
          add(line, "warning", "unknown " + type + " function: " + call[1], "This member is not in the local VEX V5 " + type + " function index. It may be a custom wrapper or a newer API function.");
        }
      }
    });
    return issues.sort((a,b) => a.line - b.line);
  }

  renderAnalysis(source) {
    const results = this.shadow.querySelector("[data-results]");
    const status = this.shadow.querySelector('[data-status="analyzer"]');
    results.replaceChildren();
    const issues = this.analyzeCpp(source);
    status.textContent = issues.length ? issues.length + " potential issue(s). Review the line-specific notes below." : "no obvious issues detected by these lightweight checks.";
    if (!issues.length) { const note = document.createElement("p"); note.className = "muted"; note.textContent = "This is not a compiler. Complex types, macros, templates and project-specific declarations may need the VEX toolchain to verify."; results.append(note); return; }
    issues.forEach(issue => {
      const card = document.createElement("article"); card.className = "issue " + issue.severity;
      const title = document.createElement("strong"); title.textContent = issue.severity.toUpperCase() + " · line " + issue.line + " · " + issue.title;
      const detail = document.createElement("p"); detail.textContent = issue.detail;
      card.append(title, detail); results.append(card);
    });
  }

  buildApiIndex() {
    const base = "https://api.vex.com/v5/home/cpp/";
    return [
      ["motor","devices","Controls one V5 Smart Motor, including spinning, stopping, position and telemetry.","spin(directionType dir)","spin(directionType dir, double velocity, velocityUnits units)","https://api.vex.com/v5/home/cpp/Motors_and_MotorControllers/motor_and_motor_group.html"],
      ["motor_group","devices","Controls multiple V5 motors together.","spin(directionType dir)","spin(directionType dir, double velocity, velocityUnits units)","https://api.vex.com/v5/home/cpp/Motors_and_MotorControllers/motor_and_motor_group.html"],
      ["inertial","devices","Reads heading, continuous rotation and calibration state from the Inertial Sensor.","heading(rotationUnits units = degrees)","setHeading(double value, rotationUnits units)","https://api.vex.com/v5/home/cpp/Smart_Port_Devices/Inertial_Sensor.html"],
      ["drivetrain","motion","Controls a drivetrain built from left and right motors.","drive(directionType dir)","driveFor(directionType dir, double distance, distanceUnits units)","https://api.vex.com/v5/home/cpp/Drivetrain/index.html"],
      ["smartdrive","motion","Drivetrain with sensor-based heading and rotation functions.","turnToHeading(double angle, rotationUnits units)","turnToRotation(double angle, rotationUnits units)","https://api.vex.com/v5/home/cpp/Drivetrain/smartdrive.html"],
      ["controller","brain","Reads controller axes and buttons and provides screen/rumble functions.","axis(AxisType axis)","button(ButtonType button)","https://api.vex.com/v5/home/cpp/Controller/index.html"],
      ["brain","brain","V5 Brain facilities including screen, timer and battery.","Screen.print(...)","Timer.time()","https://api.vex.com/v5/home/cpp/Brain/index.html"],
      ["rotation","devices","Reads and sets rotation sensor position and velocity.","position(rotationUnits units)","setPosition(double value, rotationUnits units)","https://api.vex.com/v5/home/cpp/Smart_Port_Devices/Rotation.html"],
      ["distance","devices","Reads distance measurements from a V5 Distance Sensor.","objectDistance(distanceUnits units)","isObjectDetected()","https://api.vex.com/v5/home/cpp/Smart_Port_Devices/Distance.html"]
    ].map(([name,group,description,...rest]) => ({name,group,description,signatures:rest.slice(0,-1),url:rest[rest.length-1]}));
  }

  renderApi() {
    const query = (this.shadow.querySelector("[data-api-search]").value || "").toLowerCase().trim();
    const list = this.shadow.querySelector("[data-api-results]"); list.replaceChildren();
    const entries = this.apiData.filter(item => (this.apiGroup === "all" || item.group === this.apiGroup) && (item.name + " " + item.description + " " + item.signatures.join(" ")).toLowerCase().includes(query));
    if (!entries.length) { const empty=document.createElement("p"); empty.className="muted"; empty.textContent="No matching entries in the built-in index. Try a class name or open the full official reference."; list.append(empty); return; }
    entries.forEach(item => {
      const card=document.createElement("article"); card.className="api-entry";
      const title=document.createElement("strong"); title.textContent=item.name;
      const description=document.createElement("p"); description.textContent=item.description;
      card.append(title,description);
      item.signatures.forEach(signature=>{const code=document.createElement("code");code.textContent=signature;card.append(code);});
      const link=document.createElement("a");link.href=item.url;link.target="_blank";link.rel="noopener noreferrer";link.textContent="open official VEX documentation";card.append(link);list.append(card);
    });
  }
}
