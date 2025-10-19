
import "./globals.css";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";



export const metadata = {
  title: "firstweekassignment",
  description: "made by Atul Pandey",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">

      <body
        
      >
        <Navbar/>
      <div className="relative  z-0 min-h-screen w-screen bg-[#000000] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px]">

        {children}
        </div>
        <Footer/>
      </body>
    </html>
  );
}
