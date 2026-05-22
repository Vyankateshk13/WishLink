import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "WishLink",
  description: "Create beautiful emotional moments.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Toaster position="top-right" />
        {children}
      </body>
    </html>
  );
}