// src/app/layout.js
import "./globals.scss";
import { Work_Sans } from "next/font/google";
import StoreProvider from "@/store/StoreProvider";
import AppInitializer from "@/components/AppInitializer";
const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  variable: "--font-work-sans",
  display: "swap",
});

export const metadata = {
  title: "WeatherScope",
  description: "Weather app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${workSans.variable} antialiased`}>
        <StoreProvider>
          <AppInitializer>{children}</AppInitializer>
        </StoreProvider>
      </body>
    </html>
  );
}
