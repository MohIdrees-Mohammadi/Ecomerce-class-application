import { BsSquare, BsHeadsetVr, BsShieldCheck, BsTruck, BsArrowRight } from "react-icons/bs";
import Button from "./Button";
import { CgCopyright } from "react-icons/cg";
import React from "react";

const Footer = () => {
  const links = [
    {
      title: "Shop",
      items: [
        "New Arrivals",
        "Women",
        "Men",
        "Shoes & Bags",
        "Accessories",
        "Sale",
      ],
    },
    {
      title: "Help",
      items: [
        "Contact Us",
        "FAQs",
        "Shipping & Delivery",
        "Returns & Exchanges",
        "Size Guide",
        "Track My Order",
      ],
    },
    {
      title: "About Estore",
      items: [
        "Our Story",
        "Journal",
        "Materials & Care",
        "Stores",
        "Careers",
        "Gift Cards",
      ],
    },
    {
      title: "Policies",
      items: ["Privacy Policy", "Terms of Service", "Cookie Settings"],
    },
  ];

  const benefits = [
    { Icon: <BsTruck />, title: "Free Shipping", text: "On orders over $75" },
    {
      Icon: <BsSquare />,
      title: "Easy Returns",
      text: "30-day hassle-free returns",
    },
    {
      Icon: <BsShieldCheck />,
      title: "Secure Checkout",
      text: "Safe and encrypted payment",
    },
    {
      Icon: <BsHeadsetVr />,
      title: "Here to Help",
      text: "We’re here 7 days a week",
    },
  ];

  const [email, setemail] = React.useState('');
  const [fullemail, setfullemail] = React.useState('')
  return (
    <footer className="mt-20 h-screen rounded-xl">
      {/* first place */}
      <div className="md:flex justify-between bg-primary-color rounded-xl">
        {/* left firstplace */}
        <div className="lg:py-5 py-4 px-10">
          <span className="text-primary-text hidden md:flex">A LITTLE STYLE DELIVERED</span>
          <h2 className="md:text-xl font-bold text-md">Get 10% off your first order</h2>
          <p className="lg:flex hidden">
            New arrivals thoughtful edits and offers - stright to your inbox
          </p>
        </div>
        {/* right firstplace */}
        <div className="md:py-10 md:px-10 p-2 m-auto">
          <div className="flex relative">
            <input
              className="lg:p-4 md:p-3 lg:pr-50 md:pr-25 bg-white lg:rounded-2xl md:rounded-xl px-2 pr-15 py-2 rounded-md w-80  "
              type="text"
              placeholder="Enter your Email Address"
              value={email}
              onChange={(event) => { setemail(event.target.value) }}
            />
            <button className="flex items-center gap-1 lg:px-3 lg:py-2 md:px-2 md:py-1 absolute bg-gray-900 text-white md:right-2 md:top-2 md:rounded-xl rounded-md top-1 right-8 p-1"
              onClick={() => setfullemail(email)}
              type="submit">
              {fullemail ? 'THANK YOU ✓' : <>SUBSCRIBE <BsArrowRight size={15} /></>}
            </button>
          </div>

        </div>
      </div>

      {/* center div */}
      <div className="p-10 hidden lg:grid lg:grid-cols-5 gap-6 ">
        <div>
          <h2 className="text-xl font-bold mb-5">Estore</h2>
          <p>Everyday Style, carefullychosen Quality pieces for you to enjoy</p>
        </div>
        {links.map((link) => (
          <div>
            <h3 className="text-xl font-semibold">{link.title}</h3>
            <ul className="flex flex-col gap-3 mt-5">
              {link.items.map((item) => (
                <li key={item}>
                  <a href="#">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <hr className="lg:w-300 lg:flex hidden m-auto" />
      <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 justify-between px-10 my-5">
        {benefits.map((benefit) => (
          <div className="p-3 rounded-xl flex items-center gap-4">
            <span className="rounded-full bg-primary-color p-3">
              {benefit.Icon}
            </span>
            <span className="flex flex-col">
              <strong>{benefit.title}</strong>
              <small>{benefit.text}</small>
            </span>
          </div>
        ))}
      </div>
      <hr className="lg:w-300 lg:flex m-auto hidden" />
      {/* end div */}
      <div className="py-5 pr-5 pl-10 grid lg:grid-cols-2 grid-cols-1 items-center justify-between">
        <div className="lg:flex flex-col hidden">
          <span className="flex items-center gap-2">
            <CgCopyright />
            2026 Estore. All rights reserved
          </span>
          <span> Prices shown in USD - United States</span>
        </div>
        <div className="lg:pr-50 md:pr-20 flex flex-col md:items-center justify-center">
          <span >WE ACCEPT</span>
          <div className="md:flex grid grid-cols-2 gap-3 py-3">
            <Button className="border border-gray-300" text={"VISA"} />
            <Button className="border border-gray-300" text={"master card"} />
            <Button className="border border-gray-300" text={"PayPal"} />
            <Button className="border border-gray-300" text={"ApplePay"} />

          </div>
        </div>
        <span className="flex items-center gap-2 lg:hidden mt-10">
          <CgCopyright />
          2026 Estore. All rights reserved
        </span>

      </div>
    </footer>
  );
};

export default Footer;
