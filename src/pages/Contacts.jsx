import contactBg from "../assets/contactBg.svg";
import Footer from "../component/Footer";

import location from "../assets/location.svg";
import phone from "../assets/call.svg";
import mail from "../assets/mail.svg";

import "../styles/contactStyles.css";
import Button from "../component/Button";
import SpecialPrograms from "../component/SpecialProgram";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/send-email.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const result = await response.json();
      if (result.success) {
        alert('Message sent successfully!');
        setFormData({ name: '', email: '', message: '' });
      } else {
        alert('Failed to send message. Please try again.');
      }
    } catch (error) {
      alert('Error sending message. Please try again.');
    }
    
    setIsSubmitting(false);
  };
  return (
    <div className="contactContainer" style={{ minHeight: '100vh', paddingTop: '70px' }}>
      <main className="contents">
      <div
        className="contactSection bg-cover bg-center "
        style={{ backgroundImage: `url(${contactBg})` }}
      >
        {/* <div className="absolute inset-0 bg-black opacity-50  z-0"></div> */}
        <div className="contactContent">
          <div className="contactTop  flex flex-col items-center justify-content">
            <span
              className=" text-center pt-24 font-extrabold uppercase text-sm tracking-wide"
              style={{ color: "#D33333" }}
            >
              Want to talk?
            </span>
            <h1 className="text-4xl text-black uppercase font-extrabold tracking-wide">
              Contact us
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="formCon pt-8 px-48">
            <div className="nameSec">
              <label
                htmlFor="name"
                className="pb-2 text-base tracking-wide font-light"
              >
                Name
              </label>{" "}
              <br />
              <input
                type="text"
                id="name"
                name="name"
                autoComplete="name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="outline-none border-none w-full p-2 my-4"
                required
              />
            </div>
            <div className="emailSec">
              <label
                htmlFor="email"
                className="pb-2 text-base tracking-wide font-light"
              >
                Email
              </label>{" "}
              <br />
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="outline-none border-none w-full p-2 my-4"
                required
              />
            </div>
            <div className="messageSec">
              <label
                htmlFor="message"
                className="pb-2 text-base tracking-wide font-light"
              >
                Message
              </label>{" "}
              <br />
              <textarea
                name="message"
                id="message"
                cols="30"
                rows="10"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="outline-none border-none w-full p-2 my-4 resize-none"
                required
              ></textarea>
            </div>

            <div className="btn flex justify-center p-4 pb-24">
              <Button
                text={isSubmitting ? "Sending..." : "Submit"}
                color="white"
                bgColor="#4b2e1e"
                width="130px"
                height="45px"
                onClick={handleSubmit}
              />
              {/* <div
                className=" btn22 text-white p-2 rounded text-center w-48 font-bold tracking-wide"
                style={{ background: "#011359" }}
              >
                Submit
              </div> */}
            </div>
          </form>
        </div>
      </div>

      {/* Location Content */}
      <div className="locationContainer  pb-36">
        <div className="locationContent1 mx-24 mt-24">
          <div className="locTop flex flex-col items-center">
            <img src={location} alt="" className="w-8" />
            <h2
              className="font-semibold text-base tracking-wide pt-8"
              style={{ color: "#00051B" }}
            >
              Head Office:
            </h2>
            <span className="font-Gilroy-regular -w-52 text-center text-sm font- tracking-wide">
              100 Owings Ct, Suite 11
              <br />
              Reisterstown, MD 21136
            </span>
          </div>
        </div>
        {/* line Vertical */}
        {/* Phone Contact */}
        <div className="locationContent2 mx-24 mt-24 ">
          <div className="imgLocation">
            <img src={phone} alt="" className="w-12" />
            <div className="numbers mt-8 leading-10"></div>
            <p
              className="font-semibold text-base tracking-wide pb-2"
              style={{ color: "#00051B" }}
            >
              <a href="tel:+14435451660">+1 443-545-1660</a>
            </p>
            <p
              className="font-semibold text-base tracking-wide pb-2"
              style={{ color: "#00051B" }}
            >
              <a href="tel:+14435451650">+1 443-545-1650</a>
            </p>
            <p
              className="font-semibold text-base tracking-wide pb-2"
              style={{ color: "#00051B" }}
            >
              <a href="tel:+14432209506">+1 443-220-9506</a>
            </p>
            <p
              className="font-semibold text-base tracking-wide pb-2"
              style={{ color: "#00051B" }}
            >
              <a href="tel:+14432203040">+1 443-220-3040</a>
            </p>
             <p
              className="font-semibold text-base tracking-wide pb-2"
              style={{ color: "#00051B" }}
            >
              Fax:
            </p>
             <p
              className="font-semibold text-base tracking-wide pb-2"
              style={{ color: "#00051B" }}
            >
              +1 443-545-7323
            </p>
          </div>
        </div>
        {/* line Vertical */}
        {/* MAil Contact */}
        <div className="locationContent3 mx-24 mt-24">
          <div className="mailLocation">
            <img src={mail} alt="" className="w-12" />

            <div className="mail pt-8">
              <p
                className="font-semibold text-base tracking-wide pb-2"
                style={{ color: "#00051B" }}
              >
                <a href="mailto:altsuport1@gmail.com">altsuport1@gmail.com</a>
              </p>
            </div>
          </div>
        </div>
      </div>

    {/* Special Program */}
    {/* <SpecialPrograms /> */}
      </main>

      {/* footer */}
      <Footer />
    </div>
  );
};

export default ContactPage;
