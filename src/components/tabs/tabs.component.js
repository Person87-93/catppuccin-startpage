
// Component for rendering navigation links within tabs
class Links extends Component {
  /**
   * Initialise the Links component
   */
  constructor() {
    super();
  }

  /**
   * Generates icon HTML for a link
   * @param {Object} link - Link object containing icon properties
   * @returns {string} HTML string for the icon or empty string
   */
  static getIcon(link) {
    const defaultColor = CONFIG.palette.base;
    const icon = /^[a-z0-9-]+$/i.test(link.icon || "") ? link.icon : "link";

    return link.icon
      ? `<i class="ti ti-${escapeHTML(icon)} link-icon"
            style="color: ${escapeHTML(link.icon_color ?? defaultColor)}"></i>`
      : "";
  }

  /**
   * Generates HTML for all links in a specific tab
   * @param {string} tabName - Name of the tab to render links for
   * @param {Array} tabs - Array of tab objects
   * @returns {string} HTML string containing all links
   */
  static getAll(tabName, tabs) {
    const { categories } = tabs.find((f) => f.name === tabName);

    return `
      ${categories
        .map(({ name, links }) => {
          return `
          <li>
            <h1>${name}</h1>
              <div class="links-wrapper">
              ${links
              .map(
                (link) => `
                  <div class="link-info">
                    <a href="${escapeHTML(link.url)}" target="_blank" rel="noopener noreferrer">
                      ${Links.getIcon(link)}
                      ${link.name ? `<p class="link-name">${escapeHTML(link.name)}</p>` : ""}
                    </a>
                </div>`,
              )
              .join("")}
            </div>
          </li>`;
        })
        .join("")}
    `;
  }
}

/**
 * Component for rendering tab categories with background styling
 */
class Category extends Component {
  /**
   * Initialise the Category component
   */
  constructor() {
    super();
  }

  /**
   * Generates background style attribute for category
   * @param {string} url - Background image URL
   * @returns {string} CSS style attribute string
   */
  static getBackgroundStyle(url) {
    return `style="background-image: url(${url}); background-repeat: no-repeat; background-size: contain; background-color: rgb(0 0 0 / var(--startpage-wallpaper-dim, 0)); background-blend-mode: multiply;"`;
  }

  /**
   * Generates HTML for all tab categories
   * @param {Array} tabs - Array of tab objects
   * @returns {string} HTML string containing all categories
   */
  static getAll(tabs) {
    return `
      ${tabs
        .map(({ name, background_url }, index) => {
          return `<ul class="${name}" ${Category.getBackgroundStyle(background_url)} ${index == 0 ? "active" : ""}>
            <div class="banner"></div>
            <div class="links">${Links.getAll(name, tabs)}</div>
          </ul>`;
        })
        .join("")}
    `;
  }
}

/**
 * Main tabs component for displaying categorised links and navigation
 */
class Tabs extends Component {
  refs = {};

  /**
   * Initialise the tabs component with configuration
   */
  constructor() {
    super();
    this.tabs = getStartpageTabs();
  }

  /**
   * Returns CSS import dependencies for this component
   * @returns {string[]} Array of CSS file paths
   */
  imports() {
    return [
      this.getResource('icons', 'material'),
      this.getResource('icons', 'tabler'),
      this.getResource('fonts', 'roboto'),
      this.getResource('fonts', 'raleway'),
      this.getResource('libs', 'awoo'),
    ];
  }

  /**
   * Generates component CSS styles
   * @returns {string} CSS styles for the tabs component
   */
  style() {
    return `
      status-bar {
          bottom: -70px;
          height: 32px;
          background: color-mix(in srgb, color-mix(in srgb, ${CONFIG.palette.base} var(--startpage-opacity, 100%), transparent) calc(100% - var(--startpage-glass-strength, 0%)), transparent);
          border: 1px solid color-mix(in srgb, white var(--startpage-glass-edge, 0%), transparent);
          border-radius: var(--startpage-radius, 4px);
          box-shadow: inset 0 1px 0 rgba(255,255,255,var(--startpage-glass-highlight, 0)), 0 10px 20px rgba(0, 0, 0, .25);
          backdrop-filter: blur(calc(var(--startpage-blur, 0px) + var(--startpage-glass-blur, 0px))) saturate(calc(100% + var(--startpage-glass-strength, 0%)));
      }

      #panels, #panels ul,
      #panels .links {
          position: absolute;
      }

      .nav {
          color: #fff;
      }

      #panels {
          border-radius: var(--startpage-radius, 10px);
          width: var(--startpage-panel-width, 94%);
          max-width: 1500px;
          height: min(60vh, 600px);
          min-height: min(440px, 55vh);
          right: 0;
          left: 0;
          top: 0;
          bottom: 0;
          margin: auto;
          background: linear-gradient(145deg, rgba(255,255,255,var(--startpage-glass-highlight, 0)), transparent 28%), color-mix(in srgb, color-mix(in srgb, ${CONFIG.palette.base} var(--startpage-opacity, 100%), transparent) calc(100% - var(--startpage-glass-strength, 0%)), transparent);
          border: 1px solid color-mix(in srgb, white var(--startpage-glass-edge, 0%), transparent);
          box-shadow: inset 0 1px 0 rgba(255,255,255,var(--startpage-glass-highlight, 0)), 0 12px 34px rgba(0, 0, 0, .22);
          backdrop-filter: blur(calc(var(--startpage-blur, 0px) + var(--startpage-glass-blur, 0px))) saturate(calc(100% + var(--startpage-glass-strength, 0%)));
      }

      .categories {
          width: 100%;
          height: 100%;
          overflow: hidden;
          position: relative;
          border-radius: var(--startpage-radius, 10px);
      }

      .categories ul {
          --panelbg: transparent;
          --flavour: var(--accent);
          width: 100%;
          height: 100%;
          right: 100%;
          background-color: color-mix(in srgb, color-mix(in srgb, ${CONFIG.palette.base} var(--startpage-opacity, 100%), transparent) calc(100% - var(--startpage-glass-strength, 0%)), transparent);
          backdrop-filter: blur(var(--startpage-glass-blur, 0px)) saturate(calc(100% + var(--startpage-glass-strength, 0%)));
          transition: all .6s;
          /* animation: scroll 25s ease-in-out infinite; */
      }

      @keyframes scroll {
          50% {
              background-position-x: -240px;
          }
      }

      .categories ul:nth-child(1) {
          --flavour: ${CONFIG.palette.green};
      }

      .categories ul:nth-child(2) {
          --flavour: ${CONFIG.palette.peach};
      }

      .categories ul:nth-child(3) {
          --flavour: ${CONFIG.palette.red};
      }

      .categories ul:nth-child(4) {
          --flavour: ${CONFIG.palette.blue};
      }
      .categories ul:nth-child(5) {
          --flavour: ${CONFIG.palette.mauve};
      }

      .categories ul .links {
          box-shadow: inset -1px 0 var(--flavour);
      }

      .categories ul[active] {
          right: 0;
          z-index: 1;
      }

      .categories .links {
          right: 0;
          width: 70%;
          height: 100%;
          background: color-mix(in srgb, color-mix(in srgb, ${CONFIG.palette.base} var(--startpage-opacity, 100%), transparent) calc(100% - var(--startpage-glass-strength, 0%)), transparent);
          padding: 5%;
          flex-wrap: wrap;
      }

      .categories .links li {
          list-style: none;
      }

      .categories ul .links a {
          color: ${CONFIG.palette.text};
          text-decoration: none;
          font: 700 18px 'Nunito', 'Roboto', sans-serif;
          letter-spacing: .01em;
          font-size: calc(18px * var(--startpage-text-scale, 1));
          transition: all .2s;
          display: inline-flex;
          align-items: center;
          padding: .4em .7em;
          background: linear-gradient(145deg, rgba(255,255,255,var(--startpage-glass-highlight, 0)), transparent 35%), color-mix(in srgb, color-mix(in srgb, ${CONFIG.palette.mantle} var(--startpage-opacity, 100%), transparent) calc(100% - var(--startpage-glass-strength, 0%)), transparent);
          border: 1px solid color-mix(in srgb, white var(--startpage-glass-edge, 0%), transparent);
          box-shadow: 0 4px ${CONFIG.palette.mantle}, 0 5px 10px rgb(0 0 0 / 20%);
          backdrop-filter: blur(var(--startpage-glass-blur, 0px)) saturate(calc(100% + var(--startpage-glass-strength, 0%)));
          border-radius: calc(var(--startpage-radius, 10px) / 2);
          margin-bottom: .7em;
      }

      .categories .link-info {
          display: inline-flex;
      }

      .categories .link-info:not(:last-child) { margin-right: .5em; }

      .categories ul .links a:hover {
          transform: translate(0, 4px);
          box-shadow: 0 0 rgba(0, 0, 0, 0.25), 0 0 0 rgba(0, 0, 0, .5), 0 -0px 5px rgba(0, 0, 0, .1);
          color: var(--flavour);
      }

      .categories ul::after {
          content: attr(class);
          position: absolute;
          display: flex;
          text-transform: uppercase;
          width: 54px;
          height: min(250px, 40vh);
          padding: .75em .4em;
          margin: auto;
          border-radius: 5px;
          box-shadow: inset 0 0 0 2px var(--flavour);
          left: calc(15% - 27px);
          bottom: 0;
          top: 0;
          background: linear-gradient(to top, rgb(50 48 47 / 90%), transparent);
          color: var(--flavour);
          letter-spacing: .04em;
          font: 600 clamp(16px, 1.8vw, 22px) 'Nunito', sans-serif;
          text-align: center;
          writing-mode: vertical-rl;
          text-orientation: mixed;
          flex-wrap: nowrap;
          align-items: center;
          backdrop-filter: blur(3px);
      }

      .categories .links li:not(:last-child) {
          box-shadow: 0 1px 0 ${CONFIG.palette.text};
          padding: 0 0 .5em 0;
          margin-bottom: 1.5em;
      }

      .categories .links li h1 {
          color: ${CONFIG.palette.lavender || CONFIG.palette.mauve};
          opacity: 0.9;
          font-size: 11px;
          margin-bottom: 1em;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          font-family: 'Raleway', 'Nunito', sans-serif;
          letter-spacing: .12em;
      }

      .categories .link-icon {
          font-size: 27px;
          color: ${CONFIG.palette.text};
      }

      .categories .link-icon + .link-name {
          margin-left: 10px;
      }

      .categories .links-wrapper {
          display: flex;
          flex-wrap: wrap;
      }

      .ti {
          animation: fadeInAnimation ease .5s;
          animation-iteration-count: 1;
          animation-fill-mode: forwards;
          height: 27px;
          width: 27px;
      }

      @keyframes fadeInAnimation {
          0% {
              opacity: 0;
          }
          100% {
              opacity: 1;
          }
      }

      /* Professional layout: a quiet canvas, clear hierarchy, and consistent rhythm. */
      #panels {
          width: min(1160px, calc(100vw - 64px));
          height: min(70vh, 690px);
          min-height: min(470px, 66vh);
          border: 1px solid ${CONFIG.palette.surface1};
          border-radius: 16px;
          background: ${CONFIG.palette.base};
          box-shadow: 0 18px 48px rgba(0, 0, 0, .18);
          backdrop-filter: none;
      }
      .categories, .categories ul { border-radius: 16px; }
      .categories ul {
          background-color: ${CONFIG.palette.base};
          background-image: none !important;
          backdrop-filter: none;
          transition: right .24s ease;
      }
      .categories ul .links { box-shadow: none; }
      .categories .links {
          left: 0;
          right: 0;
          width: 100%;
          height: 100%;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          align-content: start;
          gap: 34px 42px;
          padding: 46px 54px 42px 132px;
          background: transparent;
      }
      .categories .links li {
          min-width: 0;
          margin: 0;
          padding: 0;
          box-shadow: none !important;
      }
      .categories .links li h1 {
          margin: 0 0 14px;
          color: ${CONFIG.palette.subtext1};
          font: 650 12px/1.3 system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          letter-spacing: .025em;
          text-transform: none;
          opacity: 1;
      }
      .categories .links-wrapper {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 8px;
      }
      .categories .link-info { display: block; min-width: 0; }
      .categories .link-info:not(:last-child) { margin-right: 0; }
      .categories ul .links a {
          display: flex;
          width: 100%;
          min-height: 44px;
          gap: 10px;
          padding: 9px 11px;
          border: 1px solid ${CONFIG.palette.surface0};
          border-radius: 8px;
          background: ${CONFIG.palette.mantle};
          box-shadow: none;
          backdrop-filter: none;
          color: ${CONFIG.palette.text};
          font: 500 13px/1.35 system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          letter-spacing: 0;
          transition: background .16s ease, border-color .16s ease, color .16s ease;
          overflow: hidden;
      }
      .categories ul .links a:hover {
          transform: none;
          border-color: ${CONFIG.palette.overlay1};
          background: ${CONFIG.palette.surface0};
          box-shadow: none;
          color: ${CONFIG.palette.text};
      }
      .categories ul .links a:focus-visible {
          outline: 2px solid ${CONFIG.palette.blue};
          outline-offset: 2px;
      }
      .categories .link-icon {
          flex: 0 0 18px;
          width: 18px;
          height: 18px;
          font-size: 18px;
          color: ${CONFIG.palette.subtext1} !important;
      }
      .categories .link-icon + .link-name { margin-left: 0; }
      .categories .link-name {
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
      }
      .categories ul::after {
          left: 30px;
          top: 50%;
          bottom: auto;
          transform: translateY(-50%);
          width: 52px;
          height: min(220px, 42vh);
          padding: 12px 8px;
          border: 1px solid ${CONFIG.palette.surface1};
          border-radius: 8px;
          box-shadow: none;
          background: ${CONFIG.palette.mantle};
          color: ${CONFIG.palette.subtext1};
          font: 600 12px/1.3 system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          letter-spacing: .08em;
          backdrop-filter: none;
      }
      .ti { animation: none !important; }
      @media (max-width: 760px) {
          #panels {
              width: calc(100vw - 28px);
              height: min(74vh, 720px);
              min-height: 430px;
          }
          .categories .links {
              grid-template-columns: 1fr;
              gap: 22px;
              overflow-y: auto;
              padding: 30px 24px 30px 94px;
          }
          .categories .links-wrapper { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .categories ul::after { left: 18px; width: 48px; }
      }
      @media (max-width: 460px) {
          #panels { width: calc(100vw - 18px); height: 76vh; min-height: 400px; }
          .categories .links { padding: 24px 14px 24px 78px; }
          .categories .links-wrapper { grid-template-columns: 1fr; }
          .categories ul::after { left: 12px; width: 42px; font-size: 10px; }
      }

    `;
  }

  /**
   * Generates HTML template for the tabs component
   * @returns {string} HTML template with panels and categories
   */
  template() {
    return `
      <div id="links" class="-">
        <daily-digest></daily-digest>

        <div id="panels">
          <div class="categories">
            ${Category.getAll(this.tabs)}
            <search-bar></search-bar>
          </div>
          <status-bar class="!-"></status-bar>
        </div>
        <shortcut-tools></shortcut-tools>
      </div>
    `;
  }

  /**
   * Component lifecycle callback when element is connected to DOM
   */
  connectedCallback() {
    this.render();
  }
}
