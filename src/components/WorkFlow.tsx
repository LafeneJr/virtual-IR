import { CheckCircle2 } from "lucide-react";
import lampImg from '../assets/PP/lamp.png';
import { checkListItems, pictures } from "../constants";

const WorkFlow: React.FC = () => {
  return (
    <div className="mt-20">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center mt-6 tracking-wide">
            Accelerate your{" "}
            <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
                coding workFlow.
            </span>
        </h2>
        <div className="flex flex-wrap justify-center lg:ml-20">
            {pictures.map((picture, index) => (
                <img key={index}
                className="p-2 w-100 h-120 mt-5"
                src={lampImg}
                alt="code" />
                
            ))}
            
            <div className="pt-12 w-full lg:w-1/2">
                {checkListItems.map(({ title, description }, index) => (
                    <div key={index} className="flex mb-12">
                        <div className="text-red-600 mx-6 bg-neutral-900 h-10 w-10 p-2 justify-center items-center rounded-full">
                            <CheckCircle2 />
                        </div>
                        <div>
                            <h5 className="mt-1 mb-2 text-xl">{title}</h5>
                            <p className="text-md text-neutral-500">{description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
};
export default WorkFlow