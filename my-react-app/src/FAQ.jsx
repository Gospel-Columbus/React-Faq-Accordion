import { useState } from "react";
import "./index.css";
import starIcon from "./assets/icon-star.svg";
import plusIcon from "./assets/icon-plus.svg";
import minusIcon from "./assets/icon-minus.svg";

const faqData = [
  {
    question: "What is Frontend Mentor, and how will it help me?",
    answer:
      "Frontend Mentor offers realistic coding challenges to help developers improve their frontend coding skills with projects in HTML, CSS, and JavaScript. It's suitable for all levels and ideal for portfolio building.",
  },
  {
    question: "Is Frontend Mentor free?",
    answer:
      "Yes, Frontend Mentor offers both free and premium coding challenges, with the free option providing access to a range of projects suitable for all skill levels.",
  },
  {
    question:
      "Can I use Frontend Mentor projects in my portfolio?",
    answer:
      "Yes, you can use projects completed on Frontend Mentor in your portfolio. It's an excellent way to showcase your skills to potential employers!",
  },
  {
    question:
      "How can I get help if I'm stuck on a Frontend Mentor challenge?",
    answer:
      "The best place to get help is inside Frontend Mentor's Discord community. There's a help channel where you can ask questions and seek support from other community members.",
  },
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0); // default open first

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="card">
      <div className="title">
        <img src={starIcon} alt="icon-star" />
        <h1>FAQs</h1>
      </div>

      <div className="main-content">
        {faqData.map((faq, index) => (
          <div key={index}>
            <div className="faqs-btn">
              <button
                className="accordion"
                onClick={() => toggleAccordion(index)}
              >
                {faq.question}
              </button>

              <img
                className={`plus-icon ${
                  activeIndex === index ? "active" : ""
                }`}
                src={plusIcon}
                alt="icon-plus"
              />

              <img
                className={`minus-icon ${
                  activeIndex === index ? "active" : ""
                }`}
                src={minusIcon}
                alt="icon-minus"
              />
            </div>

            <div
              className={`panel ${
                activeIndex === index ? "active" : ""
              }`}
            >
              <p>{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FAQ;