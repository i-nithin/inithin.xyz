import Hero from "@/components/Hero";
import Image from "next/image";
import backgroundImage from "@/assets/images/background.png";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="fixed inset-0 -z-10">
        <Image
          src={backgroundImage}
          alt="A calm lake reflects snowy mountains as soft pink cherry blossoms drift gently in the spring breeze."
          className="object-cover w-full h-full"
          fill 
        />
        <div className="absolute inset-0 bg-black/40 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.06)_0%,rgba(0,0,0,0.42)_20%,rgba(26,28,37,0.21)_84.41%,rgba(26,28,37,0.24)_100%)]" />
      </div>
      <Hero />
      <Footer />
    </main>
  );
}