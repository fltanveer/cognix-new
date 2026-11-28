/** Safe JSON for a <script type="application/ld+json"> body: no "</script>" break-outs. Tiny on purpose, so client components can import it. */
export const ldJson = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
