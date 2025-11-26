import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube, FaPinterestP, FaWhatsapp } from "react-icons/fa";

const socialLinks = [
  { name: "Instagram", icon: FaInstagram, url: "https://instagram.com/everythingisessential_" },
  { name: "Whatsapp", icon: FaWhatsapp, url: "https://wa.me/918384844735" },
  { name: "Facebook", icon: FaFacebookF, url: "https://www.facebook.com" },
  { name: "Twitter", icon: FaTwitter, url: "https://www.twitter.com" },
  { name: "LinkedIn", icon: FaLinkedinIn, url: "https://www.linkedin.com" },
  { name: "YouTube", icon: FaYoutube, url: "https://www.youtube.com" },
];

export default function ReachOut() {
  return (
    <section className="py-20 bg-gray-800 text-white">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-extrabold mb-12">Reach Out to Us</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-12 justify-items-center items-center">
          {socialLinks.map((social, idx) => {
            const Icon = social.icon;
            return (
              <a
                key={idx}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center text-white hover:text-gray-300 transition-colors"
              >
                <div className="w-28 h-28 md:w-36 md:h-36 bg-white/10 rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl transition-transform transform hover:scale-110">
                  <Icon className="w-12 h-12 md:w-16 md:h-16" />
                </div>
                <span className="mt-4 text-lg font-semibold">{social.name}</span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
