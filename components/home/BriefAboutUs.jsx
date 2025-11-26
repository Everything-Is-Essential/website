import Link from "next/link";

export default function HomeAboutUs() {
  return (
    <section className="py-20 bg-gradient-to-r from-pink-50 via-white to-purple-50">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
        
        {/* Image */}
        <div className="md:w-1/2">
          <img
            src="/images/logo.jpg"
            alt="About Us"
            className="w-full rounded-3xl shadow-xl hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Text */}
        <div className="md:w-1/2">
          <h2 className="text-4xl font-[cursive] font-extrabold text-gray-800 mb-4">
            About Us
          </h2>
          <p className="text-gray-500 text-lg mb-6">
            Welcome to Everything Is Essential (EIE) — where we believe everything is essential, so are you.
            We are a trusted reselling community offering premium goods for men, women, and kids. From versatile footwear and everyday apparel to statement accessories, we curate pieces from emerging homegrown creators, global streetwear labels, and iconic luxury houses such as Saint Laurent, Fendi, Prada, Montblanc, and others.
            <br/><br/>
            With over 3 years of experience, 500+ fulfilled orders, and 300+ satisfied clients across India, EIE stands for reliability, authenticity, and smooth service.
            Our premium and luxury products are sourced directly from authorized outlet stores across Europe, ensuring genuine value every time.
          </p>
          <Link
            href="/about"
            className="inline-block px-6 py-3 bg-purple-600 text-white font-semibold rounded-full shadow-lg hover:bg-purple-700 transition-colors duration-300"
          >
            Learn More
          </Link>
        </div>

      </div>
    </section>
  );
}
