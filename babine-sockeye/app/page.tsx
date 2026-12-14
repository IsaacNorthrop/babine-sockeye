import Image from "next/image";
import FadeIn from "./fader";

export default function Home() {
  return (
  <div className="relative h-screen">
    <Image src="/Sockeye-salmon1_1600.jpg" alt="" fill style={{ objectFit: 'cover', zIndex: -1 }} />
    <div className="text-9xl">
      <FadeIn/>
    </div>
  </div>
  );
}
