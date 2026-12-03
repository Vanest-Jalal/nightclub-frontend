import Image from "next/image";
import NewsItem from "./NewsItem";
import RecentPost from "./RecentPost";

const Footer = () => {
  const socialIcons = [
    "/assets/icon/facebook.svg",
    "/assets/icon/snapchat.svg",
    "/assets/icon/instagram.svg",
  ];
  return (
    <footer
      className="relative bg-cover bg-center"
      style={{
        backgroundImage: "url('/assets/bg/footerbg.jpg')",
      }}
    >
      {/* Baggrundsoverlay */}
      <div className="absolute inset-0 bg-(--color-black)/90"></div>

      <div className="relative z-10 pt-12 lg:px-14">
        <div className="lg:grid lg:grid-cols-3 lg:gap-8">
          {/* Kontaktinformation */}
          <div className="text-center space-y-8 lg:text-left">
            <div>
              {/* Logo */}
              <Image
                src="/assets/Logo.png"
                alt="Logo"
                width={189}
                height={46}
                className="m-auto mb-12 lg:ml-0"
              />
              {/* Adresse */}
              <h2 className="mb-2 uppercase text-(--color-pink-500)">
                Location
              </h2>
              <address className="text-(length:--font-size-body)">
                <span className="block">
                  Kompagnistræde 278
                </span>
                <span className="block">
                  1265 København K
                </span>
              </address>
            </div>

            {/* Åbningstider */}
            <div className="space-y-2 uppercase text-(length:--font-size-body)">
              <h2 className="text-(--color-pink-500)">
                Opening hours
              </h2>
              <span className="block">
                wed - thu 10:30 PM TO 3 AM
              </span>
              <span className="block">
                sat - sun: 11 PM TO 5 AM
              </span>
            </div>
          </div>

          {/* Nyheder og opslag */}
          <div className="hidden lg:col-span-2 lg:grid lg:grid-cols-2 lg:gap-8">
            {/* Nyheder */}
            <div>
              <h2 className="mb-8 uppercase text-(--color-pink-500)">
                News
              </h2>
              <div className="space-y-14">
                <NewsItem
                  image="/assets/content-img/recent_post1.jpg"
                  text="Lorem Ipsum is simply dummy text of the printing and typesetting."
                  date="April 17, 2026"
                />

                <NewsItem
                  image="/assets/content-img/recent_post2.jpg"
                  text="Lorem Ipsum is simply dummy text of the printing and typesetting."
                  date="April 17, 2026"
                />
              </div>
            </div>

            {/* Seneste opslag */}
            <div>
              <h2 className="mb-8 uppercase text-(--color-pink-500)">
                Recent Posts
              </h2>
              <div className="space-y-20">
                <RecentPost
                  image="/assets/icon/x.svg"
                  text="It is a long established fact that a reader will be distracted by the readable..."
                  time="5 hours ago"
                />
                <RecentPost
                  image="/assets/icon/x.svg"
                  text="It is a long established fact that a reader will be distracted by the readable..."
                  time="5 hours ago"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid text-center text-(--color-gray-500) lg:text-left lg:grid-cols-3 lg:mb-8 lg:items-end">
          {/* Rettigheder */}
          <div className="mt-8 lg:mt-0 lg:flex lg:items-center lg:mb-3">
            <p>Night Club</p>
            <span className="hidden lg:inline lg:mx-2">
              -
            </span>
            <p>All Rights Reserved</p>
          </div>

          {/* Sociale medier */}
          <div className="order-first space-y-4 lg:order-none lg:text-center">
            <h2 className="text-(--color-white) text-(length:--font-size-body)">
              Stay Connected With Us
            </h2>
            <div className="flex justify-center gap-4">
              {socialIcons.map((icon) => (
                <Image
                  key={icon}
                  src={icon}
                  alt="Social Media"
                  width={48}
                  height={48}
                />
              ))}
            </div>
          </div>

          {/* Copyright */}
          <p className="mt-8 pb-8 lg:mt-0 lg:pb-0 lg:text-right">
            Copyright © NightClub
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
