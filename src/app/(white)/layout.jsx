import Footer from "@/components/footer";
import Header from "@/components/header";

export const metadata = {
  title: "IPlayMusic",
  description: "Listen to music",
};

export default function WhiteLayout({ children }) {
  return (
    <>
        <Header color="light"/>
        <main>
          {children}
        </main>
        <Footer/>
    </>
      
  );
}
