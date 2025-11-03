import picture from '../assets/ivan.png';
import { ReactTyped } from "react-typed";

export function Profile() {
  return (
    <section id="home" className="home container px-14 mt-14 md:mt-5 bg-white py-20">
      <div className="flex items-center flex-col-reverse md:flex-row">
        <div className="w-full md:w-2/3 order-2 md:order-1 text-center md:text-left">
          <h3 className="font-semibold text-4xl md:text-5xl text-gray-800">Ivan</h3>
          <h1 className="font-bold text-4xl md:text-5xl text-blue-500 my-2">
            <ReactTyped
              strings={["Fotografer", "Videografer", "Editing Foto & Video"]}
              typeSpeed={100}
              loop
              backSpeed={20}
              showCursor={true}
            />
          </h1>
          <p className="text-gray-600 mt-4 mb-8 max-w-xl mx-auto md:mx-0">
            Saya seorang editor yang siap melayanani fotografi, videografi, dan editing untuk berbagai acara dan kebutuhan.
          </p>
          <a href="#services" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-full transition duration-300">
            Jelajahi Layanan Saya
          </a>
        </div>
        <div className="flex justify-center md:justify-end md:w-1/3 w-full order-1 md:order-2">
          <img src={picture} alt="Portrait" className="max-w-full h-auto" />
        </div>
      </div>
    </section>
  );
}
