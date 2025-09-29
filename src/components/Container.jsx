import React from "react";
import Box from "./Box";

const Container = () => {
  const data = [
    { logo: "./Images/logo1.png", title: "Tiles", para: "Sell smarter with stunning product galleries, bulk order tools, and dealer-friendly portals." },
    { logo: "./Images/logo2.png", title: "Healthcare", para: "Compliant, secure, and user-friendly platforms designed for trust and accessibility." },
    { logo: "./Images/logo3.png", title: "Home Appliances", para: "Streamline shopping with smart filters, delivery scheduling, and warranty management." },
    { logo: "./Images/logo4.png", title: "Apparel", para: "Boost sales with real-time stock, size guides, lookbooks, and AI-driven recommendations." },
    { logo: "./Images/logo5.png", title: "Beauty & Cosmetics", para: "Personalized shopping, subscription boxes, and loyalty programs that keep customers coming back." },
    { logo: "./Images/logo6.png", title: "Travel", para: "Inspire bookings with immersive visuals, flexible packages, and instant payments." },
    { logo: "./Images/logo7.png", title: "Retail", para: "Seamless integration of POS, inventory, and online sales for a true omnichannel experience." },
    { logo: "./Images/logo8.png", title: "Electronics", para: "Highlight specs, reviews, and add-ons while simplifying the buying process." },
    { logo: "./Images/logo9.png", title: "Furniture", para: "3D previews, room visualizers, and custom order workflows to increase conversions." }
  ];

  return (
    <div className="main-container center">
      <div className="container">
        <p className="container-heading">Versatile and Fully Customizable Template</p>
        <p className="container-para">
          We are a real estate firm with over 20 years of expertise, and our main goal is to provide amazing
          locations to our partners and clients.
        </p>
      </div>

      <div className="box-container">
        {data.map((item, index) => (
          <Box key={index} logo={item.logo} title={item.title} para={item.para} />
        ))}
      </div>
    </div>
  );
};

export default Container;
