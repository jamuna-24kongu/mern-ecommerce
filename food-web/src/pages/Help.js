import { useState } from "react";
import "./Help.css";

const faqData = [
  {
    question: "I want to partner my restaurant with Food",
    answer: "You can register your restaurant by filling out the partner onboarding form."
  },
  {
    question: "What are the mandatory documents needed to list my restaurant?",
    answer: "FSSAI License, GST Certificate, PAN Card, and Bank Account details are required."
  },
  {
    question: "I want to opt-out from Google reserve",
    answer: "You can contact our support team to disable Google reserve integration."
  },
  {
    question: "After I submit all documents, how long will it take for my restaurant to go live?",
    answer: "Usually it takes 3-7 business days after verification."
  },
  {
    question: "What is this one-time onboarding fee? Do I have to pay for it while registering?",
    answer: "The onboarding fee is a one-time charge collected during registration."
  }
];

function Help() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="help-page">
      <div className="help-header">
        <h1>Help & Support</h1>
        <p>Let's take a step ahead and help you better.</p>
      </div>

      <div className="faq-container">
        <h2>Partner Onboarding</h2>

        {faqData.map((item, index) => (
          <div key={index} className="faq-item">
            <div
              className="faq-question"
              onClick={() => toggleAccordion(index)}
            >
              <h3>{item.question}</h3>

              <span className="icon">
                {activeIndex === index ? "▲" : "▼"}
              </span>
            </div>

            {activeIndex === index && (
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Help;