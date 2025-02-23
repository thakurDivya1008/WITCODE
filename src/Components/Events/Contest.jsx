import { HoverEffect } from "./ImageEffect";
import contest1 from './pictures/contest1.jpeg'
import contest2 from './pictures/contest2.jpeg'
import contest3 from './pictures/contest3.jpeg'
 
export function CardHoverEffectDemo() {
  return (
    <div className="max-w-5xl mx-auto px-8">
      <HoverEffect items={projects} />
    </div>
  );
}
export const projects = [
  {
    img: contest1,
  },
  {
    img: contest2,
  },
  {
    img: contest3,
  },
  {
    img: contest2,
  },
  {
    img: contest3,
  },
  {
    img: contest2,
  },
];

function Contest() {
    return ( 
        <div className="bg-black p-6 text-white">
            <div className=" scrollbar-hide mx-8">
                <div className="flex items-center justify-center">
                    <h1 className="text-4xl m-8 font-bold text-green-600">Coding Quest January 2025</h1>
                </div>
                <div className="max-w-5xl mx-auto px-8">
                    <HoverEffect items={projects} />
                    </div>
                <div className="p-6 md:m-8 m-2 ">
                    <div>
                        <b className="text-green-600 text-2xl">WitCodeClub</b> &nbsp;
                        successfully organized the Coding Quest on January 7, 2025, as part of its Coding Quest series. This event aimed to enhance student's coding skills through regular challenges, promoting a strong coding culture and continuous improvement.
                    </div>
                    <div className="mt-4">
                        <h3 className="my-2 font-bold text-xl text-green-600">The primary objectives of the Coding Quest were:</h3>
                        <ul>
                            <li className="">
                              <b className="text-green-400">Improve coding skills:</b>&nbsp; Provide students with a platform to practice and enhance their coding skills.
                            </li>
                            <li><b className="text-green-400">Develop logical thinking:</b>&nbsp; Encourage students to think logically and develop problem-solving skills.</li>
                            <li><b className="text-green-400">Promote programming efficiency:</b>&nbsp; Challenge students to write efficient code and optimize their solutions.</li>
                        </ul>
                    </div>
                    
                    <div className="mt-4">
                        <h3 className="my-2 font-bold text-xl text-green-600">Event Details</h3>
                        <ul>
                            <li className=""><b className="text-green-400">- Date:</b>&nbsp; January 7, 2025</li>
                            <li><b className="text-green-400">- Format:</b>&nbsp; Offline coding contest</li>
                            <li><b className="text-green-400">- Duration:</b>&nbsp; 1:30 hour</li>
                            <li><b className="text-green-400">- Participation:</b>&nbsp; Open to all students</li>
                            <li><b className="text-green-400">- Problems:</b>&nbsp; A series of thought-provoking problems designed to test logical thinking and programming efficiency</li>
                           
                        </ul>
                    </div>

                    <div className="mt-4">
                        <h3 className="my-2 font-bold text-xl text-green-600">HighLights</h3>
                        <ul>
                            <li className=""><b className="text-green-400">- Active Participation:</b>&nbsp; Participants actively engaged in solving the challenges, making the event both competitive and enriching.</li>
                            <li><b className="text-green-400">- Recognizing Achievements:</b>&nbsp; Winner and Participant certificates were awarded on Republic Day by the Director of WIT Darbhanga, recognizing the efforts and achievements of all contestants.</li>
                            <li><b className="text-green-400">- Commitment to coding Culture:</b>&nbsp; The initiative reflects WitCodeClub's commitment to developing a strong coding culture and continuous improvement by organizing such events.</li>
                           
                        </ul>
                    </div>
                    <div className="mt-8">
                      <p>The Coding Quest was a successful event that brought together students from various backgrounds to compete, learn and improve their coding skills.</p>
                    </div>
                    <div className="text-2xl text-green-700 mt-8 font-bold">Let's Play with bits..........</div>
                </div>
            </div>
        </div>
     );
}

export default Contest;