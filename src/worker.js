// src/worker.js
var PRIMARY = "krestindustrial.com";
var worker_default = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const host = url.hostname;
    if (host !== PRIMARY && !host.endsWith(".workers.dev") && host !== "localhost" && host !== "127.0.0.1") {
      url.protocol = "https:";
      url.hostname = PRIMARY;
      url.port = "";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  }
};
export {
  worker_default as default
};
