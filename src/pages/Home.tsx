import { Care } from "../components/Care";
import { Contact } from "../components/Contact";
import { Faq } from "../components/Faq";
import { Fit } from "../components/Fit";
import { Hero } from "../components/Hero";
import { Paths } from "../components/Paths";
import { Practical } from "../components/Practical";
import { Proof } from "../components/Proof";
import { Story } from "../components/Story";

export function Home() {
  return (
    <main id="content">
      <Hero />
      <Paths />
      <Care />
      <Story />
      <Proof />
      <Practical />
      <Fit />
      <Faq />
      <Contact />
    </main>
  );
}
