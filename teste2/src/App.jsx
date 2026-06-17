import React, { useState } from "react";
import { FaAlignJustify } from "react-icons/fa";
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaTelegram,
} from "react-icons/fa";

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const nav_links = ["HOME", "ABOUT", "CONTACT"];
  return (
    <main className="">
      <section className="bg-gray-300 md:h-screen pb-30 px-10 pt-10 md:px-30 md:pt-20 md:block flex flex-col gap-10">
        <header className="flex justify-between items-center relative z-50">
          <strong className="text-2xl font-extrabold">PRABIN</strong>
          <FaAlignJustify
            className="cursor-pointer"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          />
          {isMenuOpen ? (
            <nav className="md:flex md:bg-white md:text-black w-90 text-[16px] bg-black text-white gap-5 px-2 py-4 mt-2 rounded-sm absolute md:top-[-35px] md:right-10 top-10">
              {nav_links.map((link) => (
                <a className="block py-4 pl-4 " href="#">
                  {link}
                </a>
              ))}
            </nav>
          ) : (
            ""
          )}
        </header>
        <div className="md:mt-30 md:block  flex flex-col items-center gap-10">
          <p className="text-2xl leading-18 md:text-4xl font-light text-center md:text-justify">
            HAY! THERE
            <strong className="block md:text-6xl text-4xl md:font-extrabold font-bold">
              I AM PRABIN
            </strong>
            <span>A PROCESSIONAL DEVELOPER</span>
          </p>
          <button className="border-2 border-gray-600 bg-transparent  py-3 w-40  md:mt-10 text-2xl cursor-pointer hover:shadow-2xl  hover:translate-1 transition-all duration-300 ease-in">
            HIRE ME
          </button>
          <div>
            <img
              src="/man2.png"
              alt=""
              className="absolute top-0 right-60 h-full hidden md:block"
            />
          </div>
          <div className="flex gap-5 items-center text-gray-500 text-2xl md:mt-10 md:absolute md:top-150 md:right-5">
            <FaFacebook className="hover:text-black" />
            <FaGithub className="hover:text-black" />
            <FaInstagram className="hover:text-black" />
            <FaLinkedin className="hover:text-black" />
            <FaTwitter className="hover:text-black" />
          </div>
        </div>
      </section>

      {/* about me section */}
      <section id="about" className="px-10 md:px-30 mt-20">
        <div>
          <p className="text-xl text-center">SOME WORDS ABOUT ME</p>
          <p className="mt-4 font-light">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dicta
            nihil eveniet facilis ratione quas quisquam labore dolorum atque
            sed, repudiandae error tempora hic veniam non, commodi adipisci
            veritatis mollitia repellendus?
          </p>
        </div>

        <div className="md:flex items-center gap-10">
          <div>
            <p className="mt-10 font-light">
              <strong className="text-5xl h-10 inline-block bg-white">C</strong>
              <span>
                ipsum, dolor sit amet consectetur adipisicing elit. Ducimus
                harum dolor adipisci maiores repellat nam aut quidem? Officiis
                est maxime fuga aliquid tempore quidem maiores, eveniet illo
                facere iure, non accusantium! Modi iure rerum, dolores maxime
                natus eveniet quos fuga odit consectetur sit tempore recusandae
                delectus repellendus dignissimos vero cum?
              </span>
            </p>

            <p className="mt-10 font-light">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas
              alias doloremque beatae nulla, officia fuga, impedit explicabo
              placeat dolore nam odio aut tempora voluptate blanditiis!
              Veritatis alias quod quas ratione facere, dolorum blanditiis rerum
              officiis, tempora corporis exercitationem nobis? Quasi!
            </p>
            <button className="border-2 border-gray-600 bg-transparent  py-3 px-5  mt-10 text-2xl hover:shadow-2xl cursor-pointer hover:translate-1 transition-all duration-300 ease-in">
              DOWNLOAD CV
            </button>
          </div>

          <div className="mt-10 flex flex-col gap-2">
            <div>
              <p className="my-2">UI & UX DESIGN</p>
              <div className="bg-gray-400 w-80">
                <div className="bg-black w-60">
                  <p>85%</p>
                </div>
              </div>
            </div>
            <div>
              <p className="mb-2">UI & UX DESIGN</p>
              <div className="bg-gray-400 w-80">
                <div className="bg-black w-60">
                  <p>85%</p>
                </div>
              </div>
            </div>
            <div>
              <p className="mb-2">UI & UX DESIGN</p>
              <div className="bg-gray-400 w-80">
                <div className="bg-black w-60">
                  <p>85%</p>
                </div>
              </div>
            </div>
            <div>
              <p className="mb-2">UI & UX DESIGN</p>
              <div className="bg-gray-400 w-80">
                <div className="bg-black w-60">
                  <p>85%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* latest work section */}
      <section id="projects" className="px-10 md:px-30 mt-20">
        <div>
          <strong className="font-bold text-xl">CHECK MY LATEST WORKS</strong>
          <p className="mt-3">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. At, ipsam!
          </p>
        </div>
        <div className="flex gap-2 mt-10 mb-5 font-bold">
          <a
            className="hover:text-blue-500 transition-all duration-150 ease-in"
            href="#"
          >
            DESIGN
          </a>
          <a
            className="hover:text-blue-500 transition-all duration-150 ease-in"
            href="#"
          >
            DESIGN
          </a>
          <a
            className="hover:text-blue-500 transition-all duration-150 ease-in"
            href="#"
          >
            DESIGN
          </a>
          <a
            className="hover:text-blue-500 transition-all duration-150 ease-in"
            href="#"
          >
            DESIGN
          </a>
        </div>

        <div className="flex flex-col gap-4 md:flex-row">
          <div className="flex flex-col gap-3">
            <div className=" relative">
              <img src="/p1.jpg" alt="" className="opacity-80 " />
              <div className=" md:bg-gray-900 bg-black/10  h-full w-full flex items-center justify-center absolute top-0 left-0 md:opacity-0 hover:opacity-50 transition-all duration-300 ease-in">
                <p className="text-white text-center">
                  <strong className="text-3xl">MOCKUP DESIGN</strong>
                  <span className="block ">graphic design</span>
                </p>
              </div>
            </div>
            <div className=" relative">
              <img src="/p3.jpg" alt="" className="opacity-80 " />
              <div className=" md:bg-gray-900 bg-black/10  h-full w-full flex items-center justify-center absolute top-0 left-0 md:opacity-0 hover:opacity-50 transition-all duration-300 ease-in">
                <p className="text-white text-center">
                  <strong className="text-3xl">MOCKUP DESIGN</strong>
                  <span className="block ">graphic design</span>
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className=" relative">
              <img src="/p4.jpg" alt="" className="opacity-80 " />
              <div className=" md:bg-gray-900 bg-black/10  h-full w-full flex items-center justify-center absolute top-0 left-0 md:opacity-0 hover:opacity-50 transition-all duration-300 ease-in">
                <p className="text-white text-center">
                  <strong className="text-3xl">MOCKUP DESIGN</strong>
                  <span className="block ">graphic design</span>
                </p>
              </div>
            </div>
            <div className=" relative">
              <img src="/p4.jpg" alt="" className="opacity-80 " />
              <div className=" md:bg-gray-900 bg-black/10  h-full w-full flex items-center justify-center absolute top-0 left-0 md:opacity-0 hover:opacity-50 transition-all duration-300 ease-in">
                <p className="text-white text-center">
                  <strong className="text-3xl">MOCKUP DESIGN</strong>
                  <span className="block ">graphic design</span>
                </p>
              </div>
            </div>
            <div className="relative">
              <img src="/p5.jpg" alt="" className="opacity-80 " />
              <div className=" md:bg-gray-900 bg-black/10  h-full w-full flex items-center justify-center absolute top-0 left-0 md:opacity-0 hover:opacity-50 transition-all duration-300 ease-in">
                <p className="text-white text-center">
                  <strong className="text-3xl">MOCKUP DESIGN</strong>
                  <span className="block ">graphic design</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* testimonials */}
      <section>
        <div className=" relative md:mt-50 mt-10">
          <img
            src="/testmonila-slider.jpg"
            alt=""
            className="w-screen md:h-100 object-center "
          />
          <div className=" bg-[rgba(0,0,0,0.4)] h-full w-full flex flex-col items-center justify-center absolute top-0 left-0">
            <img
              src="/man2.png"
              alt=""
              className="rounded-full h-20 w-20 object-top object-cover bg-gray-50 mt-20"
            />
            <div className="text-2xl text-white text-center mb-10">
              <p className="block mb-3">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Magni,
                ratione!
              </p>
              <p className="space-y-4">
                <strong>
                  PRABIN
                  <span className="block">Developer , MERN</span>
                </strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="md:mt-30 mt-15 px-4 flex flex-col gap-10 items-center">
        <p className="text-center space-y-2 font-light">
          <strong className="text-2xl font-bold block uppercase">
            subscribe newsletter{" "}
          </strong>
          <span>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam
            iure porro explicabo minima sit dolore animi illum fugit minus?
            Minus!
          </span>
        </p>
        <div className=" h-15 md:w-90 w-full bg-gray-100 rounded-sm px-4 border-gray-300 border relative">
          <input
            type="email"
            placeholder="Your email address"
            className="h-[100%] w-[100%]"
          />
          <FaTelegram className="bg-black  text-white absolute top-0 right-0 h-[100%] w-15"></FaTelegram>
        </div>
      </section>

      <footer className="bg-gray-900 mt-10 p-5">
        <div className="text-white  border-b-2 pb-10">
          <strong className="text-2xl font-extrabold text-center block mb-4">
            PRABIN
          </strong>
          <p className="font-light text-center">
            laboriosam sint nisi rem repellat quis, minus doloremque dolore odit
            accusantium, quasi voluptatum dicta iusto. Iure excepturi laboriosam
            quidem quaerat non animi quisquam.
          </p>
        </div>
        <div className="mt-10">
          <p className="text-white mb-10 text-center">@ALL Rights reserved by prabin</p>
          <div className="flex gap-5 items-center justify-center mb-10 text-gray-500 text-2xl">
            <FaFacebook className="hover:text-black" />
            <FaGithub className="hover:text-black" />
            <FaInstagram className="hover:text-black" />
            <FaLinkedin className="hover:text-black" />
            <FaTwitter className="hover:text-black" />
          </div>
        </div>
      </footer>
    </main>
  );
};

export default App;
