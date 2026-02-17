"use client";

import WindowControls from "#components/WindowControls";
import { socials } from "#constans";
import WindowWrapper from "#hoc/WindowWrapper"
import { useState } from "react";
import { Tooltip } from "react-tooltip";

const Contact = () => {
  const email = "ayuwagata@gmail.com";
  const [tooltipText, setTooltipText] = useState("Click to copy");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setTooltipText("Copied!");

      setTimeout(() => {
        setTooltipText("Click to copy");
      }, 2000);
    } catch {
      setTooltipText("Failed!");
    }
  };

  return (
    <>
      <div id="window-header">
        <WindowControls target="contact" />
        <h2>Contact Me</h2>
      </div>

      <div className="p-5 space-y-5">
        <img 
          src="/images/agata.jpg"
          alt="Ayu Widya Agata"
          className="w-20 h-20 rounded-full"
        />

        <h3>Let's Connect</h3>
        <p>
          I'm always open to new opportunities and global collaborations where I can contribute to impactful projects.
        </p>
        <>
          <p
            data-tooltip-id="email-tooltip"
            data-tooltip-content={tooltipText}
            onClick={handleCopy}
            className="cursor-pointer hover:opacity-60 transition"
          >
            📩: {email}
          </p>
          <Tooltip id="email-tooltip" place="top" />
        </>

        <ul>
          {socials.map(({ id, bg, link, icon, text }) => (
            <li key={id} style={{ backgroundColor: bg }}>
              <a href={link} target="_blank" rel="noopener noreferrer" title={text}>
                <img src={icon} alt={text} className="size-5" />
                <p>{text}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

const ContactWindow = WindowWrapper(Contact, "contact");

export default ContactWindow;