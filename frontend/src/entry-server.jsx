import { renderToString } from "react-dom/server";
import { ConfigProvider } from "antd";
import { createCache, extractStyle, StyleProvider } from "@ant-design/cssinjs";
import App from "./App";
import { siteTheme } from "./theme";
import { setServerPath } from "./serverPath";

// Build-time prerender: turns one route into HTML so search engines and slow
// phones get the page content before any JavaScript runs.
export function render(path) {
  setServerPath(path);
  const cache = createCache();
  const html = renderToString(
    <StyleProvider cache={cache}>
      <ConfigProvider theme={siteTheme}>
        <App />
      </ConfigProvider>
    </StyleProvider>,
  );
  return { html, styles: extractStyle(cache) };
}
