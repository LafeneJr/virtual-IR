import { Link } from "react-router-dom";
import Video1 from "../assets/Video1.mp4";
import Video2 from "../assets/Video2.mp4";


const HeadSection: React.FC = () => {
  return (
    <div className="flex flex-col items-Center mt-6 lg:mt-20">
        <h1 className="text-4xl sm:text-6xl lg:text-7xl text-center tracking-wide">
            Virtaul-R build tools
            <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
             {" "}
            for<br />developers
            </span>
        </h1>
        <p className="mt-10 text-lg lg:ml-55 text-center text-neutral-500 max-w-3xl">
            Molestias expedita optio illum doloribus neque cumque fugit reiciendis nihil culpa amet ipsa repellendus, 
            corrupti exercitationem quos aperiam eos illo, Lorem ipsum dolor sit amet consectetur adipisicing elit.
            incidunt tempora!
        </p>
        <div className="flex justify-center my-10">
            <Link to="/" className="bg-gradient-to-r from-orange-500 to-orange-800 py-3 px-4 mx-3 rounded-md">
                Start for free
            </Link>
            <a href="#" className="py-3 px-4 mx-3 rounded-md border border-orange-500">
                Documentation
            </a>
        </div>
        <div className="flex mt-10 justify-center">
            <video
            autoPlay
            loop
            muted
            className="rounded-lg w-100 h-100 border border-orange-700 shadow-orange-400 mx-2 my-4">
                <source src={Video1} type="video/mp4" />
                Your browser does not support the video tags.
            </video>

            <video
            autoPlay
            loop
            muted
            className="rounded-lg w-100 h-100 border border-orange-700 shadow-orange-400 mx-2 my-4">
                <source src={Video2} type="video/mp4" />
                Your browser does not support the video tags.
            </video>
        </div>
    </div>
  )
}

export default HeadSection