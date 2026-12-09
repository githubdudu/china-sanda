import { Accordion } from "./Accordion";
import { ScrollReveal } from "./ScrollReveal";
import { AccordionItem, AccordionTrigger, AccordionContent } from "./Accordion";

const FAQ_ITEMS = [
  {
    question: "Can I learn if I have no experience?",
    answer: [
      "Absolutely! Our classes welcome beginners with no previous martial arts experience. We match you with a coach and training plan that suit your needs. In kickboxing, for example, we break techniques down and teach footwork, punches, kicks and combinations step by step before bringing them together in controlled practice.",
    ],
  },
  {
    question: "What if I'm not very athletic or fit?",
    answer: [
      "That's perfectly fine. You don't need to be fit to get started. Our experienced coaches tailor training plans to each student and help you gradually build strength, endurance and coordination. In fact, more than 60% of our students start with no martial arts experience and don't consider themselves particularly athletic or fit. They settle in well and make great progress.",
    ],
  },
  {
    question: "What age groups do you accept?",
    answer: [
      "We welcome students of different ages and experience levels, from teenagers to adults. Our goal is to help each student develop their skills, fitness and confidence through structured training.",
    ],
  },
  {
    question: "Can I train for fitness without competing?",
    answer: [
      "Absolutely! Not everyone trains to compete. Whether you want to get fitter, learn martial arts, challenge yourself or try something new, our classes offer an engaging way to stay active. Competition is optional, not a requirement.",
    ],
  },
  {
    question: "What will I learn in a typical class?",
    answer: [
      "You'll develop fundamental techniques, including punches, kicks, defensive movements and footwork. Depending on your level and the session, classes may also include fitness conditioning, bag work, evasion drills, offensive and defensive drills, and controlled sparring. We focus on building strong fundamentals before moving on to more advanced skills.",
    ],
  },
  {
    question: "Do I need to buy boxing gloves or other equipment?",
    answer: [
      "We provide professional protective gear and boxing gloves, so you don't need to buy your own equipment before your first class. Just wear comfortable athletic clothing and bring a water bottle. You're welcome to bring your own gear if you prefer.",
    ],
  },
  {
    question: "Is training at the club safe? Could I get injured?",
    answer: [
      "Combat sports carry some risk of injury. Our coaches have more than ten years of teaching experience and have taught over 3,000 students of varying abilities. They have extensive experience in injury prevention and safe training. We emphasise sound technique, controlled practice and gradual progression to help students develop their skills responsibly. Contact drills and sparring are introduced when students are ready, with appropriate coaching, supervision and protective equipment.",

      "Our priority is to help students train in a safe environment, make progress and challenge themselves.",
    ],
  },
  {
    question: "How long does it take to learn practical self-defence?",
    answer: [
      "Developing practical self-defence skills takes time, and no training can guarantee that you'll be prepared for every situation in real life. Consistent training can help you build skills and confidence over time.",
      "In our experience, students can make significant progress after about a year of training and may feel twice as capable as they did when they started. (Can beat two of previous yourself.)",
    ],
  },
  {
    question: "Will learning martial arts make my child more aggressive?",
    answer: [
      "Martial arts training is not about encouraging aggression. We aim to teach students discipline, respect, self-control and responsibility alongside physical skills. Children learn that martial arts should be practised in a controlled training environment and that their skills should never be used to bully or intimidate others.",
      "Our goal is to help young students grow in confidence while learning to respect others.",
    ],
  },
  {
    question: "Can I try a class before committing to membership?",
    answer: [
      "Yes. We offer trial classes. Please contact us to book a session.",
    ],
  },
  {
    question: "How do I sign up?",
    answer: [
      "Getting started is easy. Sign up at https://www.chinasanda.com/, or call us on 020 492 7555, or email chinasandaclub@gmail.com. You're also welcome to visit us for a tour or to ask questions at 18 Norwich Street, Eden Terrace.",
    ],
  },
];

function FAQ() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2
            className="text-center mb-16 tracking-wider"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
          >
            FAQ
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <Accordion className="text-base" defaultValue={[0]}>
            {FAQ_ITEMS.map((item, index) => (
              <AccordionItem key={index} value={index}>
                <AccordionTrigger className="text-2xl font-light text-foreground/70 hover:text-foreground hover:decoration-primary hover:underline-offset-4 hover:decoration-3 aria-expanded:text-foreground aria-expanded:underline aria-expanded:decoration-primary aria-expanded:underline-offset-4 aria-expanded:decoration-3">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-foreground/80">
                  {item.answer.map((ans, i) => (
                    <p key={i} className="mb-4">
                      {ans}
                    </p>
                  ))}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default FAQ;
