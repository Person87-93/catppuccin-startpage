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
              <p class="intro">JSON formats, validates and minifies structured data. C++ tidies indentation and statement layout without changing program logic.</p>
              <div class="subnav"><button type="button" data-format="cpp" aria-pressed="true">C++</button><button type="button" data-format="json" aria-pressed="false">JSON</button></div>
              <div class="actions"><button type="button" data-action="format" class="primary">format</button><button type="button" data-action="validate">validate</button><button type="button" data-action="minify">minify JSON</button><button type="button" data-action="copy">copy</button><button type="button" data-action="clear">clear</button></div>
              <textarea class="editor" data-editor="formatter" spellcheck="false" aria-label="Code to format" placeholder="paste your C++ or JSON here..."></textarea>
              <p class="status" data-status="formatter" role="status">your code stays in this browser tab.</p>
            </section>
            <section class="tool" data-view="analyzer" hidden>
              <p class="intro">A lightweight code check, not a full compiler. It catches obvious punctuation mistakes and checks recognized VEX device calls against a small V5 API index. Custom functions are allowed; uncertain matches are warnings, not automatic errors.</p>
              <div class="actions"><button type="button" data-action="analyze" class="primary">check code</button><button type="button" data-action="copy-analyzer">copy code</button><button type="button" data-action="clear-analyzer">clear</button></div>
              <textarea class="editor" data-editor="analyzer" spellcheck="false" aria-label="VEX C++ code to check" placeholder="paste your VEX V5 C++ code here..."></textarea>
              <p class="status" data-status="analyzer" role="status">checks missing semicolons, unmatched delimiters and selected VEX API signatures.</p>
              <div class="results" data-results></div>
            </section>
            <section class="tool" data-view="api" hidden>
              <p class="intro">Search VEX V5 C++ devices, classes and common project functions. Each result includes a plain-English purpose, example signatures and a link to the official documentation.</p>
              <label class="field">Search classes and functions<input type="search" data-api-search placeholder="try motor.temperature or inertial.heading"></label>
              <div class="subnav"><button type="button" data-api-group="all" aria-pressed="true">all</button><button type="button" data-api-group="devices" aria-pressed="false">devices</button><button type="button" data-api-group="motion" aria-pressed="false">motion</button><button type="button" data-api-group="brain" aria-pressed="false">brain & controller</button><button type="button" data-api-group="logic" aria-pressed="false">logic & timing</button><button type="button" data-api-group="competition" aria-pressed="false">competition</button></div>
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
    const issues = [];
    const add = (line, severity, title, detail) => issues.push({ line, severity, title, detail });
    const masked = source.split("");
    let state = "code", quote = "", escaped = false;

    // Mask comments and string/character contents so punctuation inside them is ignored.
    for (let i = 0; i < source.length; i++) {
      const ch = source[i], next = source[i + 1];
      if (state === "line") {
        if (ch === "\n") state = "code";
        else masked[i] = " ";
        continue;
      }
      if (state === "block") {
        if (ch === "*" && next === "/") {
          masked[i] = masked[i + 1] = " ";
          i++;
          state = "code";
        } else if (ch !== "\n") masked[i] = " ";
        continue;
      }
      if (state === "string" || state === "char") {
        if (ch !== "\n") masked[i] = " ";
        if (escaped) escaped = false;
        else if (ch === "\\") escaped = true;
        else if (ch === quote) state = "code";
        continue;
      }
      if (ch === "/" && next === "/") {
        masked[i] = masked[i + 1] = " ";
        i++;
        state = "line";
        continue;
      }
      if (ch === "/" && next === "*") {
        masked[i] = masked[i + 1] = " ";
        i++;
        state = "block";
        continue;
      }
      if (ch === '"' || ch === "'") {
        quote = ch;
        state = ch === '"' ? "string" : "char";
        masked[i] = " ";
      }
    }

    const clean = masked.join("");
    const pairs = { ")": "(", "]": "[", "}": "{" };
    const stack = [];
    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      if ("([{".includes(ch)) stack.push({ ch, index: i });
      else if (pairs[ch]) {
        const open = stack.pop();
        if (!open || open.ch !== pairs[ch]) {
          add(clean.slice(0, i).split("\n").length, "error", "unmatched " + ch,
            "This closing bracket does not have a matching opening bracket.");
        }
      }
    }
    stack.forEach(item => add(clean.slice(0, item.index).split("\n").length, "error",
      "missing closing " + ({ "(": ")", "[": "]", "{": "}" }[item.ch]),
      "This opening bracket is not closed."));

    const lines = clean.split("\n");
    const originalLines = source.split("\n");
    for (let index = 0; index < lines.length; index++) {
      const codeLine = lines[index].trim();
      if (!codeLine || codeLine.startsWith("#") || codeLine.startsWith("//") ||
          codeLine.startsWith("/*") || codeLine === "{" || codeLine === "}" ||
          /[;{}:]$/.test(codeLine) || /^(if|else|for|while|switch|do|try|catch)\b/.test(codeLine) ||
          /^(case\b.*|default)\s*:/.test(codeLine) ||
          /^(public|private|protected)\s*:/.test(codeLine) ||
          /^(namespace|class|struct|enum)\b/.test(codeLine) ||
          /^(else|do)\b/.test(codeLine) ||
          /[,+\-*/%&|?:.=<>]\s*$/.test(codeLine) ||
          /\\$/.test(codeLine)) continue;

      // Do not treat a function declaration/header as a missing-semicolon statement.
      const nextLine = lines.slice(index + 1).find(line => line.trim());
      const looksLikeFunctionHeader =
        /^(?:(?:static|inline|virtual|constexpr|void|bool|char|short|int|long|float|double|auto|[\w:<>*&]+)\s+)+[A-Za-z_]\w*\s*\([^;]*\)\s*(?:const)?$/.test(codeLine) &&
        (!nextLine || nextLine.trim().startsWith("{"));
      if (looksLikeFunctionHeader) continue;

      // Only report high-confidence standalone statements. This deliberately avoids
      // flagging ordinary prose, comments, multiline expressions and control headers.
      const declaration = /^(?:(?:const|static|volatile)\s+)*(?:auto|bool|char|short|int|long|float|double|string|std::string|motor|motor_group|drivetrain|smartdrive|inertial|controller|brain|rotation|distance|timer|competition)\s+[*&]?\s*[A-Za-z_]\w*(?:\s*(?:=|\\(|\\[).*)?$/.test(codeLine);
      const controlStatement = /^(return\b|break\b|continue\b|throw\b|using\s+namespace\b|typedef\b|static_assert\s*\()/;
      const memberCall = /^[A-Za-z_]\w*(?:\s*->\s*|\s*\.\s*)[A-Za-z_]\w*\s*\(.*\)\s*(?:const)?$/.test(codeLine);
      const plainCall = /^[A-Za-z_]\w*\s*\(.*\)\s*$/.test(codeLine);
      if (declaration || controlStatement.test(codeLine) || memberCall || plainCall) {
        add(index + 1, "error", "possible missing semicolon",
          "This looks like a complete C++ statement but does not end with a semicolon.");
      }
    }

    const knownMethods = {
      motor: "spin spinFor spinToPosition stop setPosition setVelocity setStopping setMaxTorque setTimeout position rotation velocity current power torque efficiency temperature voltage direction isSpinning isDone".split(" "),
      motor_group: "spin spinFor spinToPosition stop setPosition setVelocity setStopping setMaxTorque setTimeout position rotation velocity current power torque efficiency temperature voltage isSpinning isDone".split(" "),
      drivetrain: "drive driveFor turn turnFor stop setDriveVelocity setTurnVelocity setStopping setTimeout isDone isMoving velocity current power torque efficiency temperature voltage".split(" "),
      smartdrive: "drive driveFor turn turnFor turnToHeading turnToRotation setHeading setRotation calibrate isCalibrating stop setDriveVelocity setTurnVelocity setStopping setTimeout isDone isMoving heading rotation velocity current power torque efficiency temperature voltage".split(" "),
      inertial: "heading rotation setHeading setRotation calibrate isCalibrating".split(" "),
      controller: "axis button rumble".split(" "),
      brain: "timer resetTimer setTimer programStop".split(" "),
      timer: "clear time event".split(" "),
      competition: "autonomous drivercontrol isEnabled isDriverControl isAutonomous isCompetitionSwitch isFieldControl".split(" "),
      rotation: "position position(degrees) velocity setPosition resetPosition".split(" "),
      distance: "objectDistance isObjectDetected".split(" ")
    };

    const declarations = [...clean.matchAll(/\b(motor_group|motor|drivetrain|smartdrive|inertial|controller|brain|timer|competition|rotation|distance)\s+([A-Za-z_]\w*)\b/g)];
    const arities = {
      motor: { spin: [1, 3], spinFor: [2, 3, 4, 5], spinToPosition: [2, 3, 4], stop: [0, 1], setVelocity: [2], setStopping: [1], temperature: [1] },
      motor_group: { spin: [1, 3], spinFor: [2, 3, 4, 5], spinToPosition: [2, 3, 4], stop: [0, 1], setVelocity: [2], setStopping: [1], temperature: [1] },
      drivetrain: { drive: [1, 3], driveFor: [3, 5, 6], turn: [1, 3], turnFor: [3, 5, 6], stop: [0, 1], setDriveVelocity: [2], setTurnVelocity: [2], setStopping: [1], setTimeout: [2], temperature: [1] },
      smartdrive: { drive: [1, 3], driveFor: [3, 5, 6], turn: [1, 3], turnFor: [3, 5, 6], turnToHeading: [1, 2], turnToRotation: [1, 2], stop: [0, 1], setDriveVelocity: [2], setTurnVelocity: [2], setStopping: [1], setTimeout: [2] },
      inertial: { heading: [0, 1], rotation: [0, 1], setHeading: [2], setRotation: [2], calibrate: [0] },
      timer: { clear: [0], time: [0, 1] },
      competition: { autonomous: [1], drivercontrol: [1], isEnabled: [0], isDriverControl: [0], isAutonomous: [0], isCompetitionSwitch: [0], isFieldControl: [0] },
      distance: { objectDistance: [1], isObjectDetected: [0] }
    };

    const countArguments = (text, openIndex) => {
      let depth = 0, commas = 0, hasValue = false;
      for (let i = openIndex + 1; i < text.length; i++) {
        const ch = text[i];
        if (ch === "(" || ch === "[" || ch === "{") depth++;
        else if (ch === ")" || ch === "]" || ch === "}") {
          if (ch === ")" && depth === 0) return hasValue ? commas + 1 : 0;
          depth = Math.max(0, depth - 1);
        } else if (ch === "," && depth === 0) commas++;
        if (!/\s/.test(ch)) hasValue = true;
      }
      return null;
    };

    declarations.forEach(match => {
      const type = match[1], name = match[2];
      const methodPattern = new RegExp("\\b" + name + "\\s*\\.\\s*([A-Za-z_]\\w*)\\s*\\(", "g");
      for (const call of clean.matchAll(methodPattern)) {
        const method = call[1];
        const line = clean.slice(0, call.index).split("\n").length;
        if (knownMethods[type] && !knownMethods[type].includes(method)) {
          add(line, "warning", "unfamiliar " + type + " function: " + method,
            "This member is not in the small built-in VEX index. It may be a custom helper or a newer API function, so this is only a heads-up.");
          continue;
        }
        const allowed = arities[type]?.[method];
        if (allowed) {
          const open = clean.indexOf("(", call.index);
          const count = countArguments(clean, open);
          if (count !== null && !allowed.includes(count)) {
            add(line, "warning", method + "() may have the wrong number of arguments",
              "The quick VEX signature index expects " + allowed.join(" or ") +
              " argument(s), but this call appears to provide " + count +
              ". Check the official API entry before changing it.");
          }
        }
      }
    });

    return issues.sort((a, b) => a.line - b.line);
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
    const root = "https://api.vex.com/v5/home/cpp/";
    return [
      ["motor","devices","Controls one V5 Smart Motor, including spinning, stopping, position and telemetry.","spin(directionType dir)","spin(directionType dir, double velocity, velocityUnits units)",root + "Motors_and_MotorControllers/motor_and_motor_group.html"],
      ["motor_group","devices","Controls multiple V5 motors together so they move in tandem.","spin(directionType dir)","spin(directionType dir, double velocity, velocityUnits units)",root + "Motors_and_MotorControllers/motor_and_motor_group.html"],
      ["inertial","devices","Reads heading and rotation, and reports or resets sensor calibration.","heading(rotationUnits units)","setHeading(double value, rotationUnits units)",root + "Smart_Port_Devices/Inertial_Sensor.html"],
      ["drivetrain","motion","Controls a drivetrain built from left and right motors. It handles distance and relative turns.","drive(directionType dir)","driveFor(directionType dir, double distance, distanceUnits units)",root + "Drivetrain/index.html"],
      ["smartdrive","motion","Adds sensor-based heading and rotation turns to a drivetrain.","turnToHeading(double angle, rotationUnits units)","turnToRotation(double angle, rotationUnits units)",root + "Drivetrain/smartdrive.html"],
      ["controller","brain","Reads controller axes and buttons and provides rumble and screen access.","axis(AxisType axis)","button(ButtonType button)",root + "Controller/index.html"],
      ["brain","brain","Provides access to the V5 Brain screen, battery and built-in timer.","timer(timeUnits units)","resetTimer()",root + "Brain/index.html"],
      ["rotation","devices","Reads and sets the position and velocity of a V5 Rotation Sensor.","position(rotationUnits units)","setPosition(double value, rotationUnits units)",root + "Smart_Port_Devices/Rotation.html"],
      ["distance","devices","Reads distance measurements and detects nearby objects.","objectDistance(distanceUnits units)","isObjectDetected()",root + "Smart_Port_Devices/Distance.html"],
      ["competition","competition","Connects your program to autonomous and driver-control competition callbacks.","autonomous(void (*callback)(void))","drivercontrol(void (*callback)(void))",root + "Competition.html"],
      ["timer","logic","A custom timer independent of the Brain timer. Measure elapsed time and schedule callbacks.","clear()","time(timeUnits units) · event(callback, delayMs)",root + "Logic/Custom_timer.html"],
      ["wait","logic","Pauses the program for a specified amount of time before continuing.","wait(double time, timeUnits units)", "msec · seconds",root + "Logic/Control.html"],
      ["event","logic","Runs callback functions asynchronously so the main program can continue.","broadcast()","broadcastAndWait(int32_t timeout = 60000)",root + "Logic/Events.html"]
    ].map(([name,group,description,...rest]) => ({
      name, group, description, signatures: rest.slice(0,-1), url: rest[rest.length-1]
    }));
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
