import Header from "@/components/header";

export const metadata = {
  title: "IPlayMusic",
  description: "Listen to music",
};

export default function SearchlessLayout({ children }) {
  return (
    <>
      <Header search={false} />
      <main>
        {children}
      </main>
    </>
  );
}
