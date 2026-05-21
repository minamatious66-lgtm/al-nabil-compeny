import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["300", "400", "600", "700", "900"],
  variable: "--font-cairo", 
});

export const metadata = {
  title: "النبيل للمقاولات العامة | فخامة البناء وقوة الالتزام",
  description: "شركة النبيل للمقاولات العامة - رائدون في أعمال الإنشاءات، البنية التحتية، والتطوير العقاري بأعلى معايير الجودة.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable}`}>
      <body className="bg-brand-light text-brand-dark font-cairo antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}