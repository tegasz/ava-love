import React, { useState, useEffect, useRef } from "react";
import "./LoveLetter.css";

const messages = [
  "Hi babycakes 💖",
  "Good luck on your test. You got this.",
  "You’ve been working so hard, and I’m really proud of you.",
  "Please don't overthink about the result. The result doesn't determine the end of the world hehe.",
  "Please keep being happy. I keep thinking about your smile when you're happy. I always miss your smile :3",
  "I know I look like a dork making this website, but I still want to make this. You know I'm a retard and silly goose :p",
  "Let's call after your test is over :3",
  "You’ve got this, my pookiebear. I believe in you — always.",
  "– Yours, Slavgas 💕",
  "p.s. now stop reading this and call me :3",
];

const LoveLetter = () => {
  const [displayedText, setDisplayedText] = useState("");
  const messageIndex = useRef(0);
  const charIndex = useRef(0);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const typeNextChar = () => {
      const currentMessage = messages[messageIndex.current];

      // stop typing when no more messages
      if (!currentMessage) return;

      // still typing within current message
      if (charIndex.current < currentMessage.length) {
        setDisplayedText((prev) => prev + currentMessage[charIndex.current]);
        charIndex.current += 1;
        timeoutRef.current = setTimeout(typeNextChar, 40);
      } else {
        // move to next message after a short pause
        messageIndex.current += 1;
        charIndex.current = 0;
        timeoutRef.current = setTimeout(() => {
          if (messageIndex.current < messages.length) {
            setDisplayedText((prev) => prev + "\n\n");
            typeNextChar();
          }
        }, 800);
      }
    };

    typeNextChar();
    return () => clearTimeout(timeoutRef.current);
  }, []);

  return (
    <div className="love-container">
      <pre className="love-text">{displayedText}</pre>
      <div className="hearts">
        <span>💖</span>
        <span>💞</span>
        <span>💕</span>
        <span>💘</span>
      </div>
    </div>
  );
};

export default LoveLetter;
