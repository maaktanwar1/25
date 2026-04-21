"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";

gsap.registerPlugin(useGSAP);

export { gsap, useGSAP };

/**
 * Manually splits an element's text into spans per word and per character.
 * Free-tier GSAP alternative to SplitText plugin.
 *
 * Returns a cleanup function to restore the original text.
 */
export function splitTextLines(element: HTMLElement): {
  words: HTMLSpanElement[];
  chars: HTMLSpanElement[];
  revert: () => void;
} {
  const originalHTML = element.innerHTML;
  const text = element.textContent ?? "";
  const words: HTMLSpanElement[] = [];
  const chars: HTMLSpanElement[] = [];

  element.innerHTML = "";

  const textWords = text.split(/\s+/).filter(Boolean);

  for (let i = 0; i < textWords.length; i++) {
    const word = textWords[i];
    if (!word) continue;

    const wordSpan = document.createElement("span");
    wordSpan.style.display = "inline-block";
    wordSpan.style.whiteSpace = "nowrap";
    wordSpan.classList.add("split-word");

    for (const char of word) {
      const charSpan = document.createElement("span");
      charSpan.style.display = "inline-block";
      charSpan.classList.add("split-char");
      charSpan.textContent = char;
      wordSpan.appendChild(charSpan);
      chars.push(charSpan);
    }

    words.push(wordSpan);
    element.appendChild(wordSpan);

    if (i < textWords.length - 1) {
      element.appendChild(document.createTextNode(" "));
    }
  }

  return {
    words,
    chars,
    revert: () => {
      element.innerHTML = originalHTML;
    },
  };
}
