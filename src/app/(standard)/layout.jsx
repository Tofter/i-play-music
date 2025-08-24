import Footer from "@/components/footer";
import Header from "@/components/header";


export default function StandardLayout({ children }) {
  return (
    <>
      <Header />
      <main>
        {children}
      </main>
      <Footer />
    </>
  );
}
