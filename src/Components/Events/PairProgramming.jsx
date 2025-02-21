import { HoverEffect } from "./ImageEffect";
import pair1 from './Pictures/pair1.jpeg'
import pair2 from './Pictures/pair2.jpeg'
import pair3 from './Pictures/pair3.jpeg'
import pair4 from './Pictures/pair4.jpeg'
import pair5 from './Pictures/pair5.jpeg'
import pair6 from './Pictures/pair6.jpeg'

export function CardHoverEffectDemo() {
  return (
    <div className="max-w-5xl mx-auto px-8">
      <HoverEffect items={projects} />
    </div>
  );
}
export const projects = [
  {
    img: pair1,
  },
  {
    img: pair3,
  },
  {
    img: pair6,
  },
  {
    img: pair4,
  },
  {
    img: pair5,
  },
  {
    img: pair2,
  },
];

function PairProgramming() {
    return ( 
        <div className="bg-black p-6 text-white">
            <div className=" scrollbar-hide mx-8">
                <div className="flex items-center justify-center">
                    <h1 className="text-4xl m-8 font-bold text-green-600">Pair Programming Event 2025</h1>
                </div>
                <div className="max-w-5xl mx-auto px-8">
                    <HoverEffect items={projects} />
                    </div>
                <div className="p-6 md:m-8 m-2 ">
                    <div>
                        <b className="text-green-600 text-2xl">WitCodeClub</b> &nbsp;
                        successfully organized Pair Programming Day on January 23, 2025, as part of its initiative to promote collaborative coding and problem-solving. This innovative event brought together students from different levels, developing an environment of shared learning and teamwork.
                    </div>
                    <div className="mt-4">
                        <h3 className="my-2 font-bold text-xl text-green-600">The primary objectives of Pair Programming Day were:</h3>
                        <ul>
                            <li className="">
                              <b className="text-green-400">Promote collaborative coding :</b>&nbsp; Encourage students to work together, share knowledge and learn from each other.
                            </li>
                            <li>
                                <b className="text-green-400">Develop problem-solving skills:</b>&nbsp; Provide students with a platform to practice problem-solving in a collaborative environment.
                            </li>
                            <li>
                                <b className="text-green-400">Build a strong coding culture:</b>&nbsp; Create an interactive and innovative activity that promotes a culture of cooperation and shared learning.
                            </li>
                        </ul>
                    </div>
                    
                    <div className="mt-4">
                        <h3 className="my-2 font-bold text-xl text-green-600">Event Details</h3>
                        <ul>
                            <li className=""><b className="text-green-400">- Date:</b>&nbsp; January 23, 2025</li>
                            <li><b className="text-green-400">- Format:</b>&nbsp; Pair Programming event</li>
                            <li><b className="text-green-400">- Number of Teams:</b>&nbsp; 13</li>
                            <li><b className="text-green-400">- Number of Participants:</b>&nbsp; 52</li>
                            <li><b className="text-green-400">- Team Formation:</b>&nbsp; Teams were randomly formed to encourage collaboration among new peers</li>
                           
                        </ul>
                    </div>

                    <div className="mt-4">
                        <h3 className="my-2 font-bold text-xl text-green-600">HighLights</h3>
                        <ul>
                            <li className=""><b className="text-green-400">- Collaborative Event:</b>&nbsp; The event develop an environment of shared learning, where juniors learned from seniors and vice versa.</li>
                            <li><b className="text-green-400">- Innovative Approach:</b>&nbsp; Unlike traditional competitions, Pair Programming Day focused on cooperation rather than winning, making it an enjoyable and enriching experience</li>
                            <li><b className="text-green-400">- Interactive Activity:</b>&nbsp; The event provided students with a fun and engaging activity that helped them develop problem-solving skills and learn from each other.</li>
                           
                        </ul>
                    </div>
                    <div className="mt-8">
                      <p>Pair Programming Day was a resounding success, providing students with a unique oppurtunity to develop problem-solving skills, learn from each other and build a strond coding culture.</p>
                    </div>
                    <div className="text-2xl text-green-700 mt-8 font-bold">Let's Play with bits..........</div>
                </div>
            </div>
        </div>
     );
}

export default PairProgramming;