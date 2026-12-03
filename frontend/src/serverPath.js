// The path being prerendered at build time. In the browser the real address
// wins, so hydration renders the same page the HTML was built for.
let serverPath = "/";
export const setServerPath = (path) => { serverPath = path; };
export const currentPath = () =>
  typeof window === "undefined"
    ? serverPath
    : window.location.pathname.replace(/\/$/, "") || "/";
