import { Download, Mail, Phone, MapPin } from "lucide-react";
import { downloadCV } from "./DownloadPDF";

export default function Header() {
  return (
    <header className="pt-6 pb-12 px-4 md:px-8 border-b border-gray-700">
      <div className="max-w-5xl mx-auto">

        {/* Hero Section */}
        <div className="mb-10">

          <div className="inline-block mb-6">
           
          </div>

          {/* Name */}
          <h1 className="text-5xl md:text-6xl font-bold text-black mb-3">
            Maryam Sajid
          </h1>

          {/* Role */}
          <p className="text-blue-400 text-lg md:text-xl font-semibold mb-5">
            Full Stack Developer | React Specialist | MERN Architect
          </p>

          {/* Description */}
          <p className="text-black-300 max-w-3xl leading-relaxed text-base md:text-lg">
            Results-driven Software Engineer with 1+ years of professional
            experience. Specialized in building scalable MERN applications,
            WordPress/Shopify solutions, and mentoring developers. Passionate
            about clean code and exceptional user experiences.
          </p>

        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">

          {/* Phone */}
          <a
            href="tel:03254186233"
            className="flex items-center gap-3 bg-gray-800 hover:bg-gray-700 p-4 rounded-xl transition duration-300"
          >
            <Phone size={20} className="text-blue-400" />

            <div>
              <p className="text-gray-400 text-xs">Phone</p>
              <p className="text-white text-sm font-semibold">
                +92 325 4186233
              </p>
            </div>
          </a>

          {/* Email */}
          <a
            href="mailto:maryamsajid686@gmail.com"
            className="flex items-center gap-3 bg-gray-800 hover:bg-gray-700 p-4 rounded-xl transition duration-300"
          >
            <Mail size={20} className="text-blue-400" />

            <div>
              <p className="text-gray-400 text-xs">Email</p>
              <p className="text-white text-sm font-semibold break-all">
                maryamsajid686@gmail.com
              </p>
            </div>
          </a>

          {/* Location */}
          <div className="flex items-center gap-3 bg-gray-800 p-4 rounded-xl">

            <MapPin size={20} className="text-blue-400" />

            <div>
              <p className="text-gray-400 text-xs">Location</p>
              <p className="text-white text-sm font-semibold">
                Lahore, Pakistan
              </p>
            </div>

          </div>

          {/* LinkedIn Text Only */}
          <a
            href="https://www.linkedin.com/in/maryam-sajid-264407332/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 hover:bg-gray-700 p-4 rounded-xl transition duration-300 flex items-center justify-center"
          >
            <p className="text-white text-sm font-semibold">
              LinkedIn Profile
            </p>
          </a>

        </div>

        {/* Download Button */}
        <button
          onClick={downloadCV}
          className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold px-8 py-4 rounded-xl transition duration-300 shadow-lg hover:scale-105 flex items-center justify-center gap-2"
        >
          <Download size={20} />
          Download Resume (PDF)
        </button>

      </div>
    </header>
  );
}