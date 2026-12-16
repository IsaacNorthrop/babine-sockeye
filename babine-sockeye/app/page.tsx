import Image from "next/image";
import FadeIn from "./fader";

export default function Home() {
  return (
  <div className="grid relative h-screen p-16">
    <Image src="/Sockeye-salmon1_1600.jpg" alt="" fill preload style={{ objectFit: 'cover', zIndex: -1 }} />
    <div className="flex justify-center text-9xl text-center">
      <FadeIn text="
        Sockeye Salmon in the Babine River
      "/>
    </div>
    <div className="grid grid-cols-2 grid-rows-3 gap-16">
      <div className="flex justify-center text-9xl">1</div>
      <div className="flex justify-center text-9xl">2</div>
      <div className="flex justify-center text-9xl">3</div>
      <div className="flex justify-center text-9xl">4</div>
      <div className="flex justify-center text-9xl">5</div>
      <div className="flex justify-center text-9xl">6</div>
    </div>
  </div>
  );
}
