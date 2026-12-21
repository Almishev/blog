const supportedLanguages = new Set(["bg", "el", "en"]);

export default async (request, context) => {
  const requestUrl = new URL(request.url);
  if (requestUrl.pathname !== "/" || !["GET", "HEAD"].includes(request.method)) {
    return;
  }

  const savedLanguage = context.cookies.get("pirinpixel_language");
  const countryCode = context.geo?.country?.code;
  const language = supportedLanguages.has(savedLanguage)
    ? savedLanguage
    : countryCode === "BG"
      ? "bg"
      : countryCode === "GR"
        ? "el"
        : "en";

  const destinationPath = language === "bg" ? "/" : `/${language}/`;
  if (requestUrl.pathname === destinationPath) {
    return;
  }

  requestUrl.pathname = destinationPath;
  return new Response(null, {
    status: 302,
    headers: {
      "Cache-Control": "no-store",
      Location: requestUrl.href,
    },
  });
};

export const config = {
  path: "/",
  method: ["GET", "HEAD"],
};
