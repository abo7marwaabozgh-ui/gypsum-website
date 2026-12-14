import "../../globals.css";
import { T } from "../../../lib/content";
import { metaFor } from "../../../lib/meta";

export const metadata = metaFor("en");
export const viewport = { themeColor: "#17212B", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir={T.en.dir}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;800&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
