// Site photographs (home, about, course page and the download banner). All are from Unsplash, free for commercial use (https://unsplash.com/license).
// The people shown are models, not CreditSaar learners, so never caption them as customers.
import type { StaticImageData } from "next/image";
import hero from "./hero.jpg"; // Sweet Life, unsplash.com/photos/4NRgZmVb7bc
import scores from "./scores.jpg"; // Fotos, unsplash.com/photos/TLdmnQz4Pns
import report from "./report.jpg"; // Sushmita Nag, unsplash.com/photos/3NtMpcAkwQc
import payments from "./payments.jpg"; // rupixen, unsplash.com/photos/Q59HmzK38eQ
import lenders from "./lenders.jpg"; // Vitaly Gariev, unsplash.com/photos/J5RMeZLo0RY
import questions from "./questions.jpg"; // Smartworks Coworking, unsplash.com/photos/cW4lLTavU80
import decisions from "./decisions.jpg"; // Indu Pandey, unsplash.com/photos/3wacD2E3b-I
import cases from "./cases.jpg"; // wider crop of lenders.jpg
import hand from "./hand.jpg"; // Anomaly, unsplash.com/photos/16aIvW0lxOk
import fingers from "./fingers.webp"; // cut from hand.jpg
import home from "./home.jpg"; // GlassesShop, unsplash.com/photos/bzfUtFbEEr0
import group from "./group.jpg"; // Sanket Mishra, unsplash.com/photos/LCwo5opgr9M
import lesson from "./lesson.jpg"; // Miguelangel Miquelena, unsplash.com/photos/g8PLwil0i5A
import classroom from "./class.jpg"; // javier trueba, unsplash.com/photos/iQPr1XkF5F0
import learner from "./learner.jpg"; // Arnab De, unsplash.com/photos/s7PbPYb5w7k
import together from "./together.jpg"; // Karthik Balakrishnan, unsplash.com/photos/Y4zNMW3pQAs
import person1 from "./person-1.jpg"; // Vikas Makwana, unsplash.com/photos/upn798iEEYM
import person2 from "./person-2.jpg"; // Skytech Aviation, unsplash.com/photos/JFD4nvAn0X4
import person3 from "./person-3.jpg"; // Josias Garibay, unsplash.com/photos/rifCUO-4X8k
import person4 from "./person-4.jpg"; // atarin michaeli, unsplash.com/photos/TGReb6gIs3o
import person5 from "./person-5.jpg"; // Babak Eshaghian, unsplash.com/photos/-tJfonfU7Qc
import person6 from "./person-6.jpg"; // Aejaz Memon, unsplash.com/photos/w2eWhTL4kl0
import person7 from "./person-7.jpg"; // Ashwini Chaudhary, unsplash.com/photos/3VwALdNbvFQ

export const HERO = hero;
export const CASES = cases;
export const HAND = hand;
export const FINGERS = fingers;
export const HOME = home;
export const TOGETHER = together;
export const GROUP = group;
export const LESSON = lesson;
export const CLASSROOM = classroom;
export const LEARNER = learner;

/** One per entry in LEARN, in the same order. */
export const LEARN_PHOTOS: StaticImageData[] = [scores, report, payments, lenders, questions, decisions];

/** One per entry in AUDIENCE, in the same order. */
export const PEOPLE_PHOTOS: StaticImageData[] = [person1, person2, person3, person4, person5, person6, person7];
