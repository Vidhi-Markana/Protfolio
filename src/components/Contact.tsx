"use client";

import { useState } from "react";
import { AnimatePresence, motion, MotionConfig, type Variants } from "framer-motion";
import { usePageReady } from "@/lib/pageReady";
import { Send, Linkedin, Mail, Phone, Loader2, AlertCircle } from "lucide-react";

const topics = ["an AI project", "your work", "working together", "something else"];
const emptyLetter = { name: "", email: "", topic: topics[0], message: "" };

const ease = [0.16, 1, 0.3, 1] as const;
const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease } },
};
const riseMasked: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 1.1, ease } },
};

const contactLinks = [
  { icon: Mail, label: "vidhimarkana@gmail.com", href: "mailto:vidhimarkana@gmail.com" },
  { icon: Phone, label: "+91 96874 28216", href: "tel:+919687428216" },
  {
    icon: Linkedin,
    label: "linkedin.com/in/vidhi-markana",
    href: "https://linkedin.com/in/vidhi-markana",
    external: true,
  },
];

/** The sent note is shorter than the letter it replaces, so bring it into view. Kept outside the component: runs once. */
const centerOnScreen = (el: HTMLElement | null) => el?.scrollIntoView({ block: "center", behavior: "smooth" });

/** A blank in the letter: sits in the sentence and grows with what is typed. */
const blankClass =
  "letter-field max-w-full border-b-2 border-[#f1ede4]/25 bg-transparent px-1 text-[#f3c567] placeholder:text-[#f1ede4]/50 transition-colors duration-300 hover:border-[#f1ede4]/60 focus:border-[#f3c567] focus:outline-none";

/**
 * Contact form written as a letter. The fields are blanks in its sentences, it signs itself
 * with the visitor's name, and it flies away when sent.
 * `asPage`: used as the opening of /contact, with the page's main heading.
 */
export default function Contact({ asPage = false }: { asPage?: boolean }) {
  const Heading = asPage ? "h1" : "h2";
  const ready = usePageReady();
  const [letter, setLetter] = useState(emptyLetter);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentBy, setSentBy] = useState<string | null>(null);
  const [hasError, setHasError] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setLetter((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setHasError(false);

    try {
      const response = await fetch("https://formsubmit.co/ajax/vidhimarkana@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: letter.name,
          email: letter.email,
          _subject: `[Portfolio] ${letter.name} is writing about ${letter.topic}`,
          message: letter.message,
          _template: "table",
        }),
      });

      const data = await response.json();
      if (!response.ok || data.success === "false") {
        throw new Error(data.message || "Failed to send message via form service.");
      }
      setSentBy(letter.name.trim());
      setLetter(emptyLetter);
    } catch {
      // The letter is kept, and the visitor is offered their own mail app instead
      setHasError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleMailtoFallback = () => {
    const subject = encodeURIComponent(`Writing about ${letter.topic}`);
    const body = encodeURIComponent(`Hi Vidhi,\n\n${letter.message}\n\n${letter.name}\n${letter.email}`);
    window.location.href = `mailto:vidhimarkana@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="contact"
        className="relative z-10 w-full overflow-x-clip px-4 py-24 sm:px-8 sm:py-32 md:px-12"
      >
        <div className="mx-auto max-w-6xl">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView={ready ? "show" : undefined}
            viewport={{ once: true, amount: 0.5 }}
            className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          >
            <Heading className="overflow-hidden pb-2 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-7xl">
              <motion.span variants={riseMasked} className="block">
                Write me a <span className="text-gold">letter</span>
              </motion.span>
            </Heading>
            <motion.p variants={rise} className="max-w-sm text-base leading-relaxed text-neutral-300">
              Fill in the blanks and send it. It lands in my inbox.
            </motion.p>
          </motion.div>

          <div className="mt-12 min-h-[560px] [perspective:1600px] sm:mt-16">
            <AnimatePresence mode="wait" initial={false}>
              {sentBy === null ? (
                <motion.div
                  key="letter"
                  initial={{ opacity: 0, y: 80 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{
                    rotateX: [0, 35, 60],
                    rotateZ: [0, -2, 10],
                    scale: [1, 0.62, 0.3],
                    x: ["0%", "0%", "75%"],
                    y: [0, -30, -520],
                    opacity: [1, 1, 0],
                    transition: { duration: 1.3, times: [0, 0.42, 1], ease: "easeInOut" },
                  }}
                  transition={{ duration: 1, ease }}
                >
                  <motion.form
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 120, rotateX: -18, rotateZ: -2.5 }}
                    whileInView={ready ? { opacity: 1, y: 0, rotateX: 0, rotateZ: 0 } : undefined}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 1.5, ease }}
                    className="rounded-2xl border border-white/10 bg-[linear-gradient(160deg,#211c14,#131109_70%)] p-6 font-display text-2xl leading-[1.75] text-[#f1ede4] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.9)] sm:p-12 sm:text-[2rem] lg:p-20 lg:text-[2.5rem] lg:leading-[1.65]"
                  >
                    <p>Dear Vidhi,</p>

                    <p className="mt-6">
                      My name is{" "}
                      <input
                        type="text"
                        name="name"
                        aria-label="Your name"
                        autoComplete="name"
                        required
                        size={Math.max(9, letter.name.length)}
                        value={letter.name}
                        onChange={handleChange}
                        placeholder="your name"
                        className={blankClass}
                      />{" "}
                      and I&apos;m writing to you about
                    </p>

                    <fieldset className="mt-3 flex flex-wrap gap-2.5 sm:gap-3">
                      <legend className="sr-only">What are you writing about?</legend>
                      {topics.map((topic) => (
                        <label
                          key={topic}
                          className="cursor-pointer rounded-full border-2 border-[#f1ede4]/25 px-4 py-1.5 text-lg leading-normal transition-colors duration-300 hover:border-[#f1ede4] has-[:checked]:border-[#f1ede4] has-[:checked]:bg-[#f1ede4] has-[:checked]:text-[#17140f] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#f3c567] has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-[#17140f] sm:px-6 sm:text-2xl"
                        >
                          <input
                            type="radio"
                            name="topic"
                            value={topic}
                            checked={letter.topic === topic}
                            onChange={handleChange}
                            className="sr-only"
                          />
                          {topic}
                        </label>
                      ))}
                    </fieldset>

                    <textarea
                      name="message"
                      aria-label="Your message"
                      required
                      rows={3}
                      value={letter.message}
                      onChange={handleChange}
                      placeholder="Write your message here"
                      className={`${blankClass} mt-8 block min-h-[3.5em] w-full resize-none`}
                    />

                    <p className="mt-8">
                      You can reply to me at{" "}
                      <input
                        type="email"
                        name="email"
                        aria-label="Your email"
                        autoComplete="email"
                        required
                        size={Math.max(16, letter.email.length)}
                        value={letter.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className={blankClass}
                      />
                    </p>

                    {hasError && (
                      <div
                        role="alert"
                        className="mt-8 flex flex-col gap-4 rounded-xl bg-[#7a1f1f] p-5 font-sans text-base leading-normal text-white sm:flex-row sm:items-center sm:justify-between"
                      >
                        <span className="flex items-start gap-3">
                          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                          Your letter didn&apos;t send. You can send it from your email app instead.
                        </span>
                        <button
                          type="button"
                          onClick={handleMailtoFallback}
                          className="shrink-0 cursor-pointer rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition-opacity hover:opacity-85"
                        >
                          Open email app
                        </button>
                      </div>
                    )}

                    <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
                      {/* Signs itself while the name is typed above */}
                      <p aria-hidden="true" className="min-w-0 leading-tight">
                        Yours,
                        <span className="mt-1 block min-h-[1.2em] break-words text-4xl font-semibold tracking-tight sm:text-6xl">
                          {letter.name}
                        </span>
                      </p>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex shrink-0 cursor-pointer items-center justify-center gap-3 rounded-full bg-[#f1ede4] px-8 py-4 font-sans text-base font-semibold leading-normal text-[#17140f] transition-colors duration-300 hover:bg-[#f3c567] disabled:cursor-wait disabled:opacity-70"
                      >
                        {isSubmitting ? (
                          <>
                            Sending <Loader2 className="h-4 w-4 animate-spin" />
                          </>
                        ) : (
                          <>
                            Send letter <Send className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </motion.form>
                </motion.div>
              ) : (
                <motion.div
                  key="sent"
                  ref={centerOnScreen}
                  role="status"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1, ease }}
                  className="flex min-h-[560px] flex-col items-center justify-center text-center"
                >
                  <p className="max-w-full break-words font-display text-5xl font-semibold leading-tight tracking-tight text-[#f1ede4] sm:text-7xl">
                    Thank you, {sentBy}.
                  </p>
                  <p className="mt-5 text-xl text-neutral-300">Your letter is on its way. I&apos;ll reply by email.</p>
                  <button
                    type="button"
                    onClick={() => setSentBy(null)}
                    className="mt-10 cursor-pointer rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-black"
                  >
                    Write another
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <ul className="mt-14 flex flex-col gap-x-12 gap-y-1 sm:flex-row sm:flex-wrap sm:justify-center">
            {contactLinks.map(({ icon: Icon, label, href, external }) => (
              <li key={href}>
                <a
                  href={href}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  className="flex items-center gap-3 py-3 text-base text-neutral-200 transition-colors duration-300 hover:text-[#f3c567]"
                >
                  <Icon className="h-5 w-5 shrink-0 text-[#f3c567]" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </MotionConfig>
  );
}
