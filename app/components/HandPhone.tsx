import Image from "next/image";
import { FINGERS, HAND } from "../photos";
import { LessonScreen } from "./Phones";
import T from "./T";

/** A photographed hand holding the app. The screen is live text, so it follows the chosen language. */
export default function HandPhone() {
  const sizes = "(max-width: 860px) 100vw, 520px";
  return (
    <figure className="hand">
      <div>
        <Image src={HAND} alt="" placeholder="blur" sizes={sizes} />
        <svg viewBox="0 0 900 1050">
          <clipPath id="hand-screen"><path d="M201 165L541 148 693 808 345 856z" /></clipPath>
          <g clipPath="url(#hand-screen)">
            <path d="M190 140h520v730H190z" fill="#fff" />
            <foreignObject width="232" height="462" transform="matrix(1.48 -.105 .32 1.47 201 170)"><LessonScreen /></foreignObject>
          </g>
        </svg>
        <Image src={FINGERS} alt="" sizes={sizes} />
      </div>
      <figcaption><T>Illustration of the app, not actual screens.</T></figcaption>
    </figure>
  );
}
