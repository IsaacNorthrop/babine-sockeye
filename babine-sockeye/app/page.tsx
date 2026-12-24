import Image from "next/image";
import FadeIn from "./fader";
import Chart from "./chart";
import BabineMap from "./maps"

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
      <div className="flex justify-cetner text-9xl">
        <BabineMap />
      </div>
      <div className="flex justify-center text-9xl">3</div>
      <div className="grid grid-rows-2 justify-center">
        <Chart />
        <div className="flex justify-center">
          Total Sockeye Run through the Babine River from 1990-2025
        </div>
      </div>
      <div className="flex justify-center text-9xl">5</div>
      <div className="flex justify-center text-9xl">6</div>
    </div>
  </div>
  );
}
