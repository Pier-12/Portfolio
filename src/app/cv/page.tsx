import type { Metadata } from "next";
import { Montserrat, Questrial } from "next/font/google";
import CvView from "@/components/CvView";

const body = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--cv-body",
});
const display = Questrial({
  subsets: ["latin"],
  weight: "400",
  variable: "--cv-display",
});

export const metadata: Metadata = {
  title: "CV · Pierre Peschard",
  description: "CV de Pierre Peschard, étudiant en développement web.",
  robots: { index: false, follow: false },
};

export default function CvPage() {
  return (
    <div className={`${body.variable} ${display.variable}`}>
      <CvView />
    </div>
  );
}
