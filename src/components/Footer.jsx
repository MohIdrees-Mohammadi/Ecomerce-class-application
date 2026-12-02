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
  const [fullemail ,setfullemail] = React.useState('')
  const [submitted, setsubmitted] = React.useState(false)
  const [debouncedEmail, setdeboouncedEmail] =React.useState("")

  
  
  React.useEffect(() =>{
    const timer = setTimeout(() => {
      setdeboouncedEmail(email.trim())
      
    },500)
    return () => clearTimeout(timer)
  },[email])
  
  const Subscribe = (event) => {
    event.preventDefault()
    if (debouncedEmail && debouncedEmail === email.trim()){
      setfullemail(debouncedEmail)
      setsubmitted(true)
    }
  }
  console.log(fullemail)
  return (
    <footer className="mt-20 h-screen rounded-xl">
      {/* first place */}
      <div className="flex justify-between h-[20vh] bg-primary-color rounded-xl">
        {/* left firstplace */}
        <div className="py-5 px-10">
          <span className="text-primary-text">A LITTLE STYLE DELIVERED</span>
          <h2 className="text-xl font-bold">Get 10% off your first order</h2>
          <p>
            New arrivals thoughtful edits and offers - stright to your inbox
          </p>
        </div>
        {/* right firstplace */}
        <div className="py-10 px-10">
          <div className="flex relative">
            <form onSubmit={Subscribe}>

              <input
                className="p-4 pr-50 bg-white rounded-2xl"
                type="text"
                placeholder="Enter your Email Address"
                value={email}
                onChange={(event) => { setemail(event.target.value); setsubmitted(false) }}
              />
              <button className="flex items-center gap-2 px-3 absolute bg-gray-900 text-white right-2 top-2 py-2 rounded-xl"
              onClick={()=> setfullemail(email)}
              disabled={!email.trim() || debouncedEmail !== email.trim()}
                type="submit"> {submitted ? 'THANK YOU ✓' : <>SUBSCRIBE <BsArrowRight size={15} /></>}</button>

            </form>
          </div>
        </div>
      </div>

      {/* center div */}
      <div className="p-10 grid grid-cols-5 gap-6 ">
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
      <hr className="w-300 m-auto" />
      <div className="flex gap-3 justify-between px-10 my-5">
        {benefits.map((benefit) => (
          <div className="p-3 rounded-xl flex items-center justify-between gap-4">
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
      <hr className="w-300 m-auto" />
      {/* end div */}
      <div className="py-5 px-10 flex items-center justify-between">
        <div>
          <span className="flex items-center gap-2">
            <CgCopyright />
            2026 Estore. All rights reserved
          </span>
          <span> Prices shown in USD - United States</span>
        </div>
        <div className="pr-50 flex flex-col justify-center">
          <span>WE ACCEPT</span>
          <div className="flex gap-3 py-3">
            <Button className="border border-gray-300" text={"VISA"} />
            <Button className="border border-gray-300" text={"master card"} />
            <Button className="border border-gray-300" text={"PayPal"} />
            <Button className="border border-gray-300" text={"ApplePay"} />

          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
