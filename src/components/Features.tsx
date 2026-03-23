import { features } from "../constants";

const FeatureSection: React.FC =() => {
  return (
    <div className="relative mt-20 border-b border-neutral-800 min-h-[800px]">
        <div className="text-center">
            <span className="bg-neutral-900 text-orange-500 rounded-full h-6 text-sm font-bold px-2 py-1 uppercase">
                Features
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl mt-10 lg:mt-10 tracking-wide">
                Easily build
                <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
                    {" "}your code
                </span>
            </h2>
        </div>
        <div className="flex flex-wrap mt-10 lg:mt-20">
            {features.map(({ Icon, text, description }, index) => (
                <div key={index} className="w-full sm:w-1/2 lg:w-1/3 p-4">
                    <div className="flex flex-col items-center text-center p-6 bg-white/10 rounded-4xl hover:bg-white/20 transition">
                        <div className="flex">
                            {Icon && <Icon className="mx-2 w-8 h-7 mb-4 text-orange-700" />}
                            <h3 className="text-lg font-semibold mb-2">{text}</h3>
                        </div>
                        <p className="text-gray-300">{description}</p>
                    </div>
                </div>
            ))}
            </div>
        </div>
  )
}; export default FeatureSection

