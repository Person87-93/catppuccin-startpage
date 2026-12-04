
class DailyDigest extends Component {
  static cacheKey = "startpageDailyDigestCache";
  imports() { return [this.getResource("icons", "tabler"), this.getResource("fonts", "roboto")]; }
  style() {
    return [
      ":host { position:fixed; z-index:99999; top:18px; right:18px; color:" + CONFIG.palette.text + "; font-family:Roboto,sans-serif; }",
      "button { font:inherit; cursor:pointer; color:inherit; }",
      ".toggle { position:fixed; top:18px; right:190px; display:inline-flex; align-items:center; gap:8px; padding:9px 13px; border:1px solid " + CONFIG.palette.surface1 + "; border-radius:999px; background:" + CONFIG.palette.base + "e8; box-shadow:0 5px 18px #0003; backdrop-filter:blur(14px); }",
      ".toggle i { color:" + CONFIG.palette.blue + "; font-size:16px; }",
      ".calendar-toggle { position:fixed; top:18px; right:8px; display:inline-flex; align-items:center; gap:7px; padding:9px 13px; border:1px solid " + CONFIG.palette.surface1 + "; border-radius:999px; background:" + CONFIG.palette.base + "e8; box-shadow:0 5px 18px #0003; backdrop-filter:blur(14px); }",
      ".assignments-widget { position:fixed; left:18px; top:18px; width:min(350px,calc(100vw - 36px)); max-height:38vh; overflow:auto; padding:13px 15px; border:1px solid " + CONFIG.palette.surface1 + "; border-radius:12px; background:" + CONFIG.palette.base + "f2; box-shadow:0 12px 34px #0007; backdrop-filter:blur(16px); }",
      ".assignments-widget[hidden], .calendar-panel[hidden] { display:none; }",
      ".assignments-widget h3 { margin:0 0 7px; color:" + CONFIG.palette.text + "; font-size:13px; letter-spacing:0; text-transform:none; }",
      ".assignments-widget .entry { padding:7px 0; } .assignments-widget .due-soon { color:" + CONFIG.palette.peach + "; font-weight:700; } .assignments-widget .more-assignments { margin-top:5px; border-top:1px solid " + CONFIG.palette.surface0 + "; } .assignments-widget .more-assignments summary { padding:9px 0 2px; color:" + CONFIG.palette.blue + "; font-size:11px; cursor:pointer; user-select:none; }",
      ".calendar-panel { position:fixed; top:62px; right:8px; width:min(620px,calc(100vw - 28px)); max-height:75vh; overflow:auto; padding:16px; border:1px solid " + CONFIG.palette.surface1 + "; border-radius:12px; background:" + CONFIG.palette.base + "f5; box-shadow:0 18px 48px #0008; backdrop-filter:blur(18px); }",
      ".calendar-panel[hidden] { display:none; }",
      ".calendar-panel .entry { padding:9px 0; }",
      ".calendar-panel .entry strong, .calendar-panel .entry a { font-size:13px; }",
      ".calendar-panel .entry p { font-size:11px; }",
      ".month-header { display:flex; align-items:center; justify-content:space-between; gap:10px; margin:16px 0 12px; } .month-header strong { font-size:18px; } .month-header button { border:1px solid " + CONFIG.palette.surface1 + "; border-radius:7px; padding:6px 10px; background:" + CONFIG.palette.surface0 + "; }",
      ".month-grid { display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:5px; } .weekday { text-align:center; color:" + CONFIG.palette.subtext0 + "; font-size:10px; padding:5px 0; text-transform:uppercase; } .day-cell { min-height:72px; min-width:0; padding:6px; text-align:left; border:1px solid " + CONFIG.palette.surface0 + "; border-radius:7px; background:" + CONFIG.palette.mantle + "; overflow:hidden; } .day-cell.outside { opacity:.42; } .day-cell.today { border-color:" + CONFIG.palette.blue + "; } .day-cell.selected { outline:2px solid " + CONFIG.palette.lavender + "; } .day-number { display:block; font-size:12px; font-weight:700; margin-bottom:4px; } .day-event { display:block; overflow:hidden; white-space:nowrap; text-overflow:ellipsis; color:" + CONFIG.palette.blue + "; font-size:9px; line-height:1.4; } .selected-day { margin-top:14px; padding-top:10px; border-top:1px solid " + CONFIG.palette.surface0 + "; } .selected-day h3 { margin-top:0; } .selected-day .entry { padding:7px 0; }",
      ".panel { position:fixed; top:62px; right:calc(min(620px,100vw - 28px) + 26px); width:min(370px,calc(100vw - 28px)); max-height:min(78vh,680px); overflow:auto; padding:16px; border:1px solid " + CONFIG.palette.surface1 + "; border-radius:12px; background:" + CONFIG.palette.base + "f5; box-shadow:0 18px 48px #0008; backdrop-filter:blur(18px); }",
      ".panel[hidden] { display:none; }",
      ".heading,.actions { display:flex; align-items:center; justify-content:space-between; gap:10px; }",
      "h2 { margin:0; font-size:17px; } h3 { margin:16px 0 7px; color:" + CONFIG.palette.subtext1 + "; font-size:11px; letter-spacing:.1em; text-transform:uppercase; }",
      "p { margin:7px 0; line-height:1.45; overflow-wrap:anywhere; }",
      ".date,.status { color:" + CONFIG.palette.subtext0 + "; font-size:11px; }",
      ".summary { padding:10px; border-radius:8px; background:" + CONFIG.palette.mantle + "; font-size:13px; }",
      ".priority { border-left:3px solid " + CONFIG.palette.peach + "; padding:8px 10px; background:" + CONFIG.palette.mantle + "; border-radius:5px; }",
      ".entry { padding:8px 0; border-bottom:1px solid " + CONFIG.palette.surface0 + "; font-size:12px; }",
      ".entry a { color:" + CONFIG.palette.blue + "; text-decoration:none; } .entry p { color:" + CONFIG.palette.subtext1 + "; font-size:11px; }",
      ".empty { color:" + CONFIG.palette.subtext0 + "; font-size:12px; }",
      ".actions button { border:0; border-radius:6px; padding:6px 9px; background:" + CONFIG.palette.surface0 + "; }",
      "@media (max-width:900px) { .calendar-panel { top:62px; right:10px; width:min(620px,calc(100vw - 20px)); max-height:38vh; } .panel { top:calc(62px + 38vh + 12px); right:10px; width:min(370px,calc(100vw - 20px)); max-height:calc(62vh - 90px); } }",
      "@media (max-width:520px) { :host { top:10px; right:10px; } .toggle { top:10px; right:150px; } .calendar-toggle { top:10px; right:10px; } .assignments-widget { top:58px; left:10px; bottom:auto; width:min(320px,calc(100vw - 20px)); max-height:30vh; } .calendar-panel { top:58px; right:10px; max-height:38vh; } .panel { top:calc(58px + 38vh + 10px); right:10px; max-height:calc(62vh - 90px); } }",
      ":host { font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif; }",
      ".toggle, .calendar-toggle { padding:8px 11px; border:1px solid " + CONFIG.palette.surface1 + "; border-radius:7px; background:" + CONFIG.palette.base + "; box-shadow:0 4px 14px #0002; backdrop-filter:none; font-size:12px; }",
      ".toggle i, .calendar-toggle i { color:" + CONFIG.palette.subtext1 + "; }",
      ".assignments-widget, .calendar-panel, .panel { border:1px solid " + CONFIG.palette.surface1 + "; border-radius:10px; background:" + CONFIG.palette.base + "; box-shadow:0 14px 36px #0004; backdrop-filter:none; }",
      ".assignments-widget { padding:15px 17px; }",
      ".assignments-widget h3 { font:650 13px/1.3 system-ui,sans-serif; }",
      ".assignments-widget .more-assignments summary { color:" + CONFIG.palette.subtext1 + "; font-size:12px; }",
      ".calendar-panel, .panel { padding:18px; }",
      ".heading h2 { font:650 18px/1.25 system-ui,sans-serif; }",
      "h3 { font:650 12px system-ui,sans-serif; letter-spacing:0; text-transform:none; }",
      ".summary, .priority { border:1px solid " + CONFIG.palette.surface0 + "; border-left:0; border-radius:7px; background:" + CONFIG.palette.mantle + "; padding:11px 12px; }",
      ".entry { padding:10px 0; border-bottom:1px solid " + CONFIG.palette.surface0 + "; }",
      ".entry a { color:" + CONFIG.palette.blue + "; }",
      ".actions button, .month-header button { border:1px solid " + CONFIG.palette.surface1 + "; border-radius:6px; background:" + CONFIG.palette.mantle + "; padding:7px 10px; }",
      ".day-cell { border-radius:6px; background:" + CONFIG.palette.mantle + "; }",
      ".day-cell.selected { outline:2px solid " + CONFIG.palette.blue + "; }",
    ].join("\n");
  }
  template() {
    return '<button class="toggle" type="button" aria-expanded="false"><i class="ti ti-sparkles"></i><span>daily digest</span><span class="status" data-status>offline</span></button>' +
      '<button class="calendar-toggle" type="button" aria-expanded="false"><i class="ti ti-calendar-month"></i><span>calendar</span></button>' +
      '<section class="assignments-widget" data-assignments aria-label="Upcoming assignments"><h3>upcoming assignments</h3><p class="empty">loading assignments...</p></section>' +
      '<section class="calendar-panel" hidden role="dialog" aria-label="Calendar"><div class="heading"><div><h2>calendar</h2><div class="date">your month at a glance</div></div><div class="actions"><button type="button" data-calendar-close>×</button></div></div><div data-calendar-body><p class="empty">loading calendar...</p></div></section>' +
      '<section class="panel" hidden role="dialog" aria-label="Daily digest">' +
      '<div class="heading"><div><h2>your daily digest</h2><div class="date" data-date>waiting for data</div></div>' +
      '<div class="actions"><button type="button" data-refresh>refresh</button><button type="button" data-close aria-label="Close">×</button></div></div>' +
      '<div data-body><p class="empty">connect the browser extension and configure the Apps Script endpoint to load your digest.</p></div></section>';
  }
  connectedCallback() {
    this.render().then(() => {
      this.toggle = this.shadow.querySelector(".toggle");
      this.panel = this.shadow.querySelector(".panel");
      this.body = this.shadow.querySelector("[data-body]");
      this.status = this.shadow.querySelector("[data-status]");
      this.assignments = this.shadow.querySelector("[data-assignments]");
      this.calendarPanel = this.shadow.querySelector(".calendar-panel");
      this.calendarBody = this.shadow.querySelector("[data-calendar-body]");
      this.calendarEvents = [];
      this.calendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
      this.selectedCalendarDate = this.dateKey(new Date());
      this.calendarToggle = this.shadow.querySelector(".calendar-toggle");
      this.toggle.addEventListener("click", () => {
        const open = this.panel.hidden;
        this.panel.hidden = !open;
        this.toggle.setAttribute("aria-expanded", String(open));
        if (open) this.load();
      });
      this.shadow.querySelector("[data-close]").addEventListener("click", () => {
        this.panel.hidden = true;
        this.toggle.setAttribute("aria-expanded", "false");
      });
      this.refreshButton = this.shadow.querySelector("[data-refresh]");
      this.refreshButton.addEventListener("click", () => this.load(true));
      this.calendarToggle.addEventListener("click", () => {
        const open = this.calendarPanel.hidden;
        this.calendarPanel.hidden = !open;
        this.calendarToggle.setAttribute("aria-expanded", String(open));
        if (open) this.load();
      });
      this.calendarBody.addEventListener("click", event => {
        const action = event.target.closest("[data-calendar-action]");
        if (action) {
          const type = action.dataset.calendarAction;
          if (type === "prev") this.calendarMonth = new Date(this.calendarMonth.getFullYear(), this.calendarMonth.getMonth() - 1, 1);
          if (type === "next") this.calendarMonth = new Date(this.calendarMonth.getFullYear(), this.calendarMonth.getMonth() + 1, 1);
          if (type === "today") { const now = new Date(); this.calendarMonth = new Date(now.getFullYear(), now.getMonth(), 1); this.selectedCalendarDate = this.dateKey(now); }
          this.drawCalendar();
          return;
        }
        const day = event.target.closest("[data-date-key]");
        if (day) { this.selectedCalendarDate = day.dataset.dateKey; this.drawCalendar(); }
      });
      this.outsidePointerHandler = event => {
        const path = event.composedPath ? event.composedPath() : [];
        const insideDigest = path.includes(this.panel) || path.includes(this.toggle);
        const insideCalendar = path.includes(this.calendarPanel) || path.includes(this.calendarToggle);
        // Treat both overlays as one outside-click region so either can stay open
        // while the user interacts with the other.
        if (!insideDigest && !insideCalendar) {
          this.panel.hidden = true;
          this.toggle.setAttribute("aria-expanded", "false");
          this.calendarPanel.hidden = true;
          this.calendarToggle.setAttribute("aria-expanded", "false");
        }
      };
      document.addEventListener("pointerdown", this.outsidePointerHandler);
      this.shadow.querySelector("[data-calendar-close]").addEventListener("click", () => {
        this.calendarPanel.hidden = true;
        this.calendarToggle.setAttribute("aria-expanded", "false");
      });
      this.hasCachedData = false;
      try {
        const cached = JSON.parse(localStorage.getItem(DailyDigest.cacheKey) || "null");
        if (cached) {
          this.hasCachedData = true;
          this.renderData(cached, "cached");
        }
      } catch {}
      this.load();
    });
  }
  disconnectedCallback() {
    if (this.outsidePointerHandler) document.removeEventListener("pointerdown", this.outsidePointerHandler);
  }
  requestDigest(refresh = false) {
    return new Promise((resolve, reject) => {
      const requestId = window.crypto && window.crypto.randomUUID ? window.crypto.randomUUID() : String(Date.now());
      const timeout = window.setTimeout(() => {
        window.removeEventListener("message", listener);
        reject(new Error("Extension did not respond. Check that it is enabled on this startpage."));
      }, refresh ? 60000 : 12000);
      const listener = event => {
        const message = event.data;
        if (event.source !== window || event.origin !== location.origin || message?.type !== "startpage-digest-response" || message.requestId !== requestId) return;
        window.clearTimeout(timeout);
        window.removeEventListener("message", listener);
        if (!message.response || !message.response.ok) reject(new Error(message.response && message.response.error || "Digest endpoint returned an error."));
        else resolve(message.response);
      };
      window.addEventListener("message", listener);
      window.postMessage({ type: refresh ? "startpage-digest-refresh" : "startpage-digest-get", requestId }, location.origin);
    });
  }
  async load(refresh = false) {
    if (this.refreshButton) this.refreshButton.disabled = true;
    this.status.textContent = refresh ? "refreshing" : "loading";
    try {
      const data = await this.requestDigest(refresh);
      localStorage.setItem(DailyDigest.cacheKey, JSON.stringify(data));
      this.renderData(data, "live");
    } catch (error) {
      this.status.textContent = this.hasCachedData ? "cached" : "offline";
      if (!this.hasCachedData) this.renderAssignmentsError(error.message);
      if (!this.body.children.length || this.body.querySelector(".empty")) {
        this.body.replaceChildren();
        const note = document.createElement("p");
        note.className = "empty";
        note.textContent = error.message + " Previously cached information remains available when present.";
        this.body.append(note);
      } else {
        const warning = document.createElement("p");
        warning.className = "status";
        warning.textContent = "refresh failed: " + error.message;
        this.body.append(warning);
      }
    } finally {
      if (this.refreshButton) this.refreshButton.disabled = false;
    }
  }
  renderData(data, mode) {
    const digest = data.digest || {};
    this.status.textContent = mode;
    this.shadow.querySelector("[data-date]").textContent = digest.date ? "updated " + digest.date : "no digest has been written yet";
    this.body.replaceChildren();
    if (digest.summary) this.addBlock("today", digest.summary, "summary");
    if (digest.topPriority) this.addBlock("top priority", digest.topPriority + (digest.priorityReason ? " · " + digest.priorityReason : ""), "priority");
    if (digest.nextEvent) this.addBlock("next event", digest.nextEvent, "summary");
    if (digest.projectHighlight) this.addBlock("project highlight", digest.projectHighlight, "summary");
    const upcomingTasks = this.getUpcomingAssignments(data.tasks || []);
    const taskList = this.getUpcomingTasks(data.tasks || []);
    this.addList("tasks", taskList, item => item.title, item => [this.assignmentDueLabel(item.dueAt), item.priority, item.status].filter(Boolean).join(" · "), item => this.getAssignmentUrl(item));
    this.addList("upcoming", data.calendar || [], item => item.title, item => [item.startAt, item.location].filter(Boolean).join(" · "), item => item.url);
    this.renderAssignments(upcomingTasks);
    this.renderCalendar(data.calendar || [], data.tasks || []);
    this.addList("project updates", data.projects || [], item => item.project, item => item.update, item => item.url);
    this.addList("updates", data.updates || data.news || [], item => item.title, item => [item.category, item.source, item.summary].filter(Boolean).join(" · "), item => item.url);
    if (!this.body.children.length) {
      const empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = "the sheet is connected, but no digest content has been added yet.";
      this.body.append(empty);
    }
    const stamp = document.createElement("p");
    stamp.className = "status";
    stamp.textContent = "read from sheets · " + (data.servedAt ? new Date(data.servedAt).toLocaleTimeString() : mode);
    this.body.append(stamp);
  }
  formatEventDate(value) {
    if (!value) return "date not provided";
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      const [year, month, day] = value.split("-").map(Number);
      return new Date(year, month - 1, day).toLocaleDateString([], { dateStyle: "medium" });
    }
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return String(value);
    return parsed.toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
  }
  parseAssignmentDue(value) {
    if (!value) return NaN;
    const raw = String(value).trim();
    const dateOnly = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (dateOnly) return new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]), 23, 59, 59, 999).getTime();
    return Date.parse(raw);
  }
  getAssignmentUrl(item) {
    const value = item?.url || item?.assignmentUrl || item?.link || "";
    return /^https?:\/\//i.test(String(value)) ? String(value) : "";
  }
  getUpcomingTasks(items, limit = 8) {
    const now = Date.now();
    return items.filter(item => {
      const status = String(item.status || "").trim().toLowerCase();
      const due = this.parseAssignmentDue(item.dueAt);
      const closed = /^(done|complete|completed|submitted|graded|cancelled|canceled)$/i.test(status);
      return item.title && !closed && (!Number.isFinite(due) || due >= now);
    }).sort((a, b) => {
      const da = this.parseAssignmentDue(a.dueAt), db = this.parseAssignmentDue(b.dueAt);
      if (!Number.isFinite(da)) return Number.isFinite(db) ? 1 : 0;
      if (!Number.isFinite(db)) return -1;
      return da - db;
    }).slice(0, limit);
  }
  getUpcomingAssignments(items, limit = Number.MAX_SAFE_INTEGER) {
    const schoologyTasks = items.filter(item => String(item.source || "").toLowerCase().includes("schoology"));
    return this.getUpcomingTasks(schoologyTasks, limit);
  }
  assignmentDueLabel(value) {
    const due = this.parseAssignmentDue(value);
    if (!Number.isFinite(due)) return "due date unavailable";
    const remaining = due - Date.now();
    if (remaining <= 3 * 60 * 60 * 1000) {
      if (remaining < 60 * 1000) return "due in less than a minute";
      const minutes = Math.ceil(remaining / 60000);
      const hours = Math.floor(minutes / 60), rest = minutes % 60;
      return hours ? "due in " + hours + "h " + rest + "m" : "due in " + rest + "m";
    }
    const dueDate = new Date(due), today = new Date();
    if (dueDate.getFullYear() === today.getFullYear() && dueDate.getMonth() === today.getMonth() && dueDate.getDate() === today.getDate()) {
      return "due today at " + dueDate.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    }
    return "due " + this.formatEventDate(value);
  }
  renderAssignmentsError(message) {
    if (!this.assignments) return;
    this.assignments.replaceChildren();
    const heading = document.createElement("h3");
    heading.textContent = "upcoming assignments";
    const note = document.createElement("p");
    note.className = "empty";
    note.textContent = "assignments unavailable. connect the companion extension and configure the Google Apps Script endpoint in Settings → Updates. " + message;
    this.assignments.append(heading, note);
  }
  renderAssignments(items) {
    if (!this.assignments) return;
    this.assignments.replaceChildren();
    const heading = document.createElement("h3");
    heading.textContent = "upcoming assignments";
    this.assignments.append(heading);
    if (!items.length) {
      const empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = "no upcoming assignments found.";
      this.assignments.append(empty);
      return;
    }
    const createRow = item => {
      const row = document.createElement("div");
      row.className = "entry";
      const assignmentUrl = this.getAssignmentUrl(item);
      const title = assignmentUrl ? document.createElement("a") : document.createElement("strong");
      if (assignmentUrl) { title.href = assignmentUrl; title.target = "_blank"; title.rel = "noopener noreferrer"; }
      title.textContent = item.title || "untitled assignment";
      const detail = document.createElement("p");
      const due = this.parseAssignmentDue(item.dueAt);
      detail.textContent = [this.assignmentDueLabel(item.dueAt), item.priority, item.status].filter(Boolean).join(" · ");
      if (Number.isFinite(due) && due - Date.now() <= 3 * 60 * 60 * 1000) detail.className = "due-soon";
      row.append(title, detail);
      return row;
    };
    this.assignments.append(createRow(items[0]));
    if (items.length > 1) {
      const more = document.createElement("details");
      more.className = "more-assignments";
      const summary = document.createElement("summary");
      summary.textContent = items.length - 1 + " more " + (items.length === 2 ? "assignment" : "assignments");
      const list = document.createElement("div");
      items.slice(1).forEach(item => list.append(createRow(item)));
      more.append(summary, list);
      this.assignments.append(more);
    }
  }
  dateKey(date) {
    return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
  }
  eventDateKey(value) {
    if (!value) return "";
    const raw = String(value);
    if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
    const date = new Date(raw);
    return Number.isNaN(date.getTime()) ? "" : this.dateKey(date);
  }
  renderCalendar(items, tasks = []) {
    const events = (items || []).filter(item => item.status !== "cancelled" && !String(item.source || "").toLowerCase().includes("cancelled"));
    const byId = new Map(events.filter(item => item.id).map(item => [String(item.id), item]));
    (tasks || []).forEach((task, index) => {
      if (!task.title || !task.dueAt) return;
      const key = task.id ? String(task.id) : "";
      const existing = key ? byId.get(key) : null;
      if (existing) {
        existing.assignment = true;
        const assignmentUrl = this.getAssignmentUrl(task);
        if (assignmentUrl) existing.url = assignmentUrl;
        existing.assignmentSource = task.source || "Schoology";
        return;
      }
      const event = { id: key || "assignment-" + index + "-" + task.title, title: task.title, startAt: task.dueAt, url: this.getAssignmentUrl(task), source: task.source || "Schoology assignment", assignment: true, status: task.status || "" };
      events.push(event);
      if (key) byId.set(key, event);
    });
    this.calendarEvents = events;
    this.drawCalendar();
  }
  drawCalendar() {
    if (!this.calendarBody) return;
    this.calendarBody.replaceChildren();
    const year = this.calendarMonth.getFullYear(), month = this.calendarMonth.getMonth();
    const header = document.createElement("div"); header.className = "month-header";
    const prev = document.createElement("button"); prev.type = "button"; prev.dataset.calendarAction = "prev"; prev.textContent = "‹";
    const title = document.createElement("strong"); title.textContent = this.calendarMonth.toLocaleDateString([], { month: "long", year: "numeric" });
    const today = document.createElement("button"); today.type = "button"; today.dataset.calendarAction = "today"; today.textContent = "today";
    const next = document.createElement("button"); next.type = "button"; next.dataset.calendarAction = "next"; next.textContent = "›";
    const actions = document.createElement("div"); actions.className = "actions"; actions.append(today, next); header.append(prev, title, actions); this.calendarBody.append(header);
    const grid = document.createElement("div"); grid.className = "month-grid";
    ["sun","mon","tue","wed","thu","fri","sat"].forEach(day => { const label = document.createElement("div"); label.className = "weekday"; label.textContent = day; grid.append(label); });
    const first = new Date(year, month, 1), start = new Date(year, month, 1 - first.getDay()), todayKey = this.dateKey(new Date());
    for (let i = 0; i < 42; i++) {
      const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i), key = this.dateKey(date);
      const events = this.calendarEvents.filter(item => this.eventDateKey(item.startAt) === key);
      const cell = document.createElement("button"); cell.type = "button"; cell.className = "day-cell"; cell.dataset.dateKey = key;
      if (date.getMonth() !== month) cell.classList.add("outside");
      if (key === todayKey) cell.classList.add("today");
      if (key === this.selectedCalendarDate) cell.classList.add("selected");
      const number = document.createElement("span"); number.className = "day-number"; number.textContent = String(date.getDate()); cell.append(number);
      events.slice(0, 2).forEach(item => { const label = document.createElement("span"); label.className = "day-event"; label.textContent = item.title || "event"; cell.append(label); });
      if (events.length > 2) { const more = document.createElement("span"); more.className = "day-event"; more.textContent = "+" + (events.length - 2) + " more"; cell.append(more); }
      grid.append(cell);
    }
    this.calendarBody.append(grid);
    const selected = document.createElement("section"); selected.className = "selected-day";
    const date = new Date(this.selectedCalendarDate + "T12:00:00"), heading = document.createElement("h3");
    heading.textContent = date.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }); selected.append(heading);
    const events = this.calendarEvents.filter(item => this.eventDateKey(item.startAt) === this.selectedCalendarDate);
    if (!events.length) { const empty = document.createElement("p"); empty.className = "empty"; empty.textContent = "nothing scheduled for this day."; selected.append(empty); }
    events.forEach(item => {
      const row = document.createElement("div"); row.className = "entry";
      const eventUrl = item.assignment ? this.getAssignmentUrl(item) : (item.url || "");
      const title = eventUrl && /^https?:\/\//i.test(eventUrl) ? document.createElement("a") : document.createElement("strong");
      if (title.tagName === "A") { title.href = eventUrl; title.target = "_blank"; title.rel = "noopener noreferrer"; }
      title.textContent = item.title || "untitled event";
      const detail = document.createElement("p");
      detail.textContent = [item.startAt ? new Date(item.startAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : "", item.endAt ? "until " + new Date(item.endAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : "", item.location, item.source].filter(Boolean).join(" · ");
      row.append(title, detail); selected.append(row);
    });
    this.calendarBody.append(selected);
  }
  addBlock(label, value, className) {
    const heading = document.createElement("h3"); heading.textContent = label;
    const block = document.createElement("p"); block.className = className; block.textContent = value;
    this.body.append(heading, block);
  }
  addList(label, items, titleFor, detailFor, urlFor = () => "") {
    if (!items.length) return;
    const heading = document.createElement("h3"); heading.textContent = label;
    const list = document.createElement("div");
    items.forEach(item => {
      const row = document.createElement("div"); row.className = "entry";
      const title = titleFor(item) || "untitled";
      const url = urlFor(item);
      if (url && (url.startsWith("https://") || url.startsWith("http://"))) {
        const link = document.createElement("a"); link.href = url; link.target = "_blank";
        link.rel = "noopener noreferrer"; link.textContent = title; row.append(link);
      } else {
        const strong = document.createElement("strong"); strong.textContent = title; row.append(strong);
      }
      const detail = detailFor(item);
      if (detail) { const text = document.createElement("p"); text.textContent = detail; row.append(text); }
      list.append(row);
    });
    this.body.append(heading, list);
  }
}
