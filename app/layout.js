import "@fontsource/chakra-petch/400.css";
import "@fontsource/chakra-petch/600.css";
import "@fontsource/chakra-petch/700.css";
import "@fontsource/press-start-2p/400.css";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Starfield from "@/components/Starfield";
import GameFX from "@/components/GameFX";
import Arcade from "@/components/Arcade";
import BootScreen from "@/components/BootScreen";

export const metadata = {
  title: "Nova Academy | Live programming courses",
  description: "Live, beginner-friendly batches in Data Science and Application Development.",
};

export const viewport = { themeColor: "#06050f" };

// Runs before first paint so returning visitors never see the start screen flash.
const bootCheck = `try{if(sessionStorage.getItem("booted"))document.documentElement.dataset.booted="1"}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootCheck }} />
        <noscript><style>{`.boot{display:none}`}</style></noscript>
      </head>
      <body>
        <BootScreen />
        <Starfield />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Arcade />
        <GameFX />
      </body>
    </html>
  );
}
