import Image from "next/image";
import FadeIn from "./fader";
import Chart from "./chart";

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
      <div className="flex justify-center">
        The Babine Watershed is region located in Northwestern British Columbia. It begins in Babine Lake, the second longest natural lake in BC. The lake drains into Babine River, which is a tributary of the larger Skeena River. The watershed is home to a large but shrinking population of Sockeye salmon.
      </div>
      <div className="flex justify- text-9xl">2</div>
      <div className="flex justify-center text-9xl">3</div>
      <div className="flex justify-center">
        <Chart />
      </div>
      <div className="flex justify-center text-9xl">5</div>
      <div className="flex justify-center text-9xl">6</div>
    </div>
  </div>
  );
}
