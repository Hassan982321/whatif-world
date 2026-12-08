export type Question = {
  slug: string;
  title: string;
  category: "Science" | "Space" | "Humanity" | "Future" | "History" | "Technology";
  readTime: string;
  excerpt: string;
  featured?: boolean;
  intro: string;
  sections: { heading: string; body: string }[];
  takeaway: string;
};

export const questions: Question[] = [
  {
    slug: "what-if-earth-stopped-spinning",
    title: "What If Earth Suddenly Stopped Spinning?",
    category: "Science",
    readTime: "6 min read",
    excerpt: "One moment, our planet is rotating as usual. The next, everything changes. What would happen to oceans, cities, and life?",
    featured: true,
    intro: "Earth's rotation is so constant that we rarely think about it. At the equator, the surface moves eastward at roughly 1,670 kilometres per hour. If the solid Earth stopped instantly while the atmosphere and oceans kept moving, the consequences would be extraordinary.",
    sections: [
      { heading: "The first moments", body: "Anything not firmly attached to the ground would keep moving east due to inertia. The atmosphere would also continue moving, creating devastating winds. This is an idealised thought experiment: a real planet could not simply stop like a machine." },
      { heading: "Oceans would reshape the world", body: "Water would continue moving too. Huge waves and redistributed ocean water would transform coastlines. Over time, the planet's oceans would settle into a very different pattern." },
      { heading: "A day could last a year", body: "If Earth stopped rotating but continued orbiting the Sun, the familiar 24-hour cycle would disappear. Many places would experience extremely long periods of daylight and darkness, creating severe climate challenges." }
    ],
    takeaway: "Earth's rotation is not just a detail of astronomy. It helps shape our winds, oceans, climate, and everyday experience of time."
  },
  {
    slug: "what-if-the-moon-disappeared",
    title: "What If the Moon Disappeared Tonight?",
    category: "Space",
    readTime: "5 min read",
    excerpt: "Our closest celestial neighbour does more than light up the night. Imagine a world without the Moon.",
    intro: "The Moon is a familiar presence in our sky, but its influence reaches far beyond moonlight. It helps drive ocean tides and stabilises the tilt of Earth's axis over long periods.",
    sections: [
      { heading: "The nights would become darker", body: "Without reflected moonlight, nights would be darker, especially away from cities. Many animals that use lunar cycles for navigation, feeding, and reproduction would be affected." },
      { heading: "Tides would become weaker", body: "The Sun would still create tides, but they would generally be smaller. Coastal ecosystems shaped by today's tidal rhythms would change." },
      { heading: "Earth's long-term climate could shift", body: "The Moon helps moderate changes in Earth's axial tilt. Without it, the tilt could vary more over geological timescales, potentially producing larger climate swings." }
    ],
    takeaway: "The Moon is more than a beautiful object in the sky: it is an important partner in Earth's natural systems."
  },
  {
    slug: "what-if-humans-lived-200-years",
    title: "Could Humans Ever Live for 200 Years?",
    category: "Humanity",
    readTime: "7 min read",
    excerpt: "No verified human has ever lived to 200. What does science actually know about the limits of human lifespan, ageing, and future longevity research?",
    intro: "A 200-year human lifespan is not something modern medicine can achieve, and there is no proven treatment that can make people live that long. The longest well-documented human lifespan is just over 122 years. Scientists study ageing, cell damage, genetics, and age-related disease, but extending healthy human life to 200 years remains speculation—not an established scientific possibility.",
    sections: [
      { heading: "What has human longevity actually reached?", body: "The best-documented record for a human lifespan is 122 years and 164 days. Claims of people living far beyond verified records require strong documentation. At present, no reliable evidence shows that humans can reach 200 years." },
      { heading: "What are scientists researching?", body: "Researchers investigate processes linked to ageing, including cellular damage, inflammation, DNA repair, and diseases that become more common with age. This work may help people stay healthier for longer, but results in laboratory studies or animals do not prove that human lifespans can be doubled." },
      { heading: "Could future medicine change the limit?", body: "Future discoveries might prevent or treat some age-related diseases and improve healthy life expectancy. However, reaching 200 years would require breakthroughs that have not been demonstrated in humans. It should be treated as a speculative question, not a prediction." }
    ],
    takeaway: "Living to 200 years is not currently scientifically achievable or proven. Ageing research is real and promising, but claims about doubling the human lifespan go far beyond the evidence available today."
  },
  {
    slug: "what-if-we-travelled-at-light-speed",
    title: "What If Humans Could Travel at Light Speed?",
    category: "Space",
    readTime: "6 min read",
    excerpt: "The universe would feel closer—but physics has some extraordinary surprises in store.",
    intro: "Light travels at about 300,000 kilometres per second. It is the ultimate speed limit in our current understanding of physics, and objects with mass cannot be accelerated to that speed.",
    sections: [
      { heading: "The stars would seem closer", body: "At speeds approaching light speed, journeys to nearby stars could become possible within a human lifetime as measured by travellers, depending on the journey and acceleration." },
      { heading: "Time would behave differently", body: "Special relativity predicts time dilation: a clock moving at high speed runs slower relative to a stationary observer. Travellers and people back on Earth would disagree about elapsed time." },
      { heading: "Energy is the enormous obstacle", body: "Accelerating a spacecraft with mass closer and closer to light speed requires dramatically more energy. Reaching light speed itself would require infinite energy under known physics." }
    ],
    takeaway: "Near-light-speed travel is fascinating, but it would challenge engineering, energy production, and our everyday intuition about time."
  },
  {
    slug: "what-if-dinosaurs-never-went-extinct",
    title: "What If Dinosaurs Never Went Extinct?",
    category: "History",
    readTime: "6 min read",
    excerpt: "Would mammals still rule the planet? Could intelligent dinosaurs have built a civilisation?",
    intro: "The extinction event around 66 million years ago reshaped life on Earth. Without it, the evolutionary story of mammals—and eventually humans—might have unfolded very differently.",
    sections: [
      { heading: "Mammals might have stayed in the background", body: "Mammals already existed alongside dinosaurs, but the extinction opened ecological opportunities. Without that event, many mammal groups may never have diversified in the same way." },
      { heading: "Birds would still be part of the story", body: "Modern birds are living dinosaurs. Any alternate timeline would still depend on which dinosaur lineages survived and how ecosystems evolved." },
      { heading: "Human history may never happen", body: "Evolution is not a ladder with humans as its destination. If ecosystems had remained different, the particular chain of events leading to humans might never have occurred." }
    ],
    takeaway: "Evolution has no fixed destination. A small change in Earth's history can produce a radically different living world."
  },
  {
    slug: "what-if-ai-managed-our-cities",
    title: "What If AI Managed Our Cities?",
    category: "Future",
    readTime: "7 min read",
    excerpt: "Traffic, electricity, hospitals, and public services run with help from intelligent systems. What could go right—and wrong?",
    intro: "Imagine a city where software coordinates traffic lights, predicts water leaks, balances electricity demand, and helps emergency teams respond. Some parts of this future are already being tested, but full automation raises difficult questions.",
    sections: [
      { heading: "Everyday services could become smarter", body: "Sensors and predictive systems could help reduce traffic delays, detect infrastructure problems early, and use energy more efficiently." },
      { heading: "Fairness and privacy would matter", body: "City systems would collect sensitive information. Residents would need clear rules about data use, transparency, and how automated decisions can be challenged." },
      { heading: "Humans must remain accountable", body: "An algorithm should not become an excuse for nobody taking responsibility. Public oversight, safety testing, and human review would remain essential." }
    ],
    takeaway: "The best smart city would not be one run blindly by machines, but one where technology helps people make better, accountable decisions."
  },
  {
    slug: "what-if-bees-disappeared",
    title: "What If All the Bees Disappeared?",
    category: "Science",
    readTime: "5 min read",
    excerpt: "A tiny insect has a huge role in ecosystems. How would our food systems respond without bees?",
    intro: "Bees are among the best-known pollinators. Many crops and wild plants benefit from animal pollination, although not every crop depends on bees and some plants use wind or other pollinators.",
    sections: [
      { heading: "Some foods would become harder to grow", body: "Many fruits, nuts, and vegetables rely partly or heavily on animal pollination. Their yields and availability could fall in regions where alternative pollinators are limited." },
      { heading: "Wild ecosystems would feel the impact", body: "Plants that depend on bees could reproduce less successfully, affecting animals that rely on their seeds, fruits, and habitats." },
      { heading: "Farmers would adapt—but not instantly", body: "Other pollinators, hand pollination, and changes in farming practices could help in some places. These solutions would be costly and could not easily replace every ecological role." }
    ],
    takeaway: "Protecting pollinators is about more than honey. It supports biodiversity, resilient ecosystems, and parts of our food supply."
  },
  {
    slug: "what-if-earth-had-two-moons",
    title: "What If Earth Had Two Moons?",
    category: "Space",
    readTime: "5 min read",
    excerpt: "Two moons in the night sky would be beautiful. Their gravity could make life more complicated.",
    intro: "A second moon could create a spectacular night sky, but its effects would depend on its mass, orbit, and distance. There is no single outcome without defining those details.",
    sections: [
      { heading: "The tides could become more complex", body: "Two moons would both pull on Earth's oceans. Their positions could combine or partially counteract one another, producing more complicated tidal patterns." },
      { heading: "The night sky would be transformed", body: "Depending on size and distance, the second moon could add more reflected light and create new rhythms for nocturnal animals and human culture." },
      { heading: "Orbital stability would matter", body: "A stable arrangement would be essential. The moons would gravitationally influence each other, and their orbits could evolve over time." }
    ],
    takeaway: "A second moon would be a reminder that even a familiar planet depends on a delicate gravitational arrangement."
  },
  {
    slug: "what-if-the-sun-went-dark",
    title: "What If the Sun Suddenly Went Dark?",
    category: "Space",
    readTime: "6 min read",
    excerpt: "The sunlight we take for granted is the foundation of Earth's climate and food webs. What happens if it vanishes?",
    intro: "The Sun provides nearly all the energy that drives Earth's surface climate and photosynthesis. If it suddenly stopped emitting light, Earth would not notice instantly: sunlight takes about eight minutes to reach us.",
    sections: [
      { heading: "Darkness would arrive after a short delay", body: "About eight minutes after the Sun went dark, the last sunlight already travelling toward Earth would pass by. The sky would become dark, although stars would remain visible." },
      { heading: "The planet would begin cooling", body: "Without incoming solar energy, Earth's surface would lose heat. Temperatures would fall over time, with oceans and the atmosphere slowing the process in different ways." },
      { heading: "Food webs would collapse", body: "Most ecosystems depend directly or indirectly on photosynthesis. As plants and phytoplankton declined, food chains would face severe disruption." }
    ],
    takeaway: "The Sun is not simply a bright object overhead. It is the energy source that makes Earth's surface environment habitable."
  },
  {
    slug: "what-if-humans-lived-underwater",
    title: "What If Humans Could Live Underwater?",
    category: "Future",
    readTime: "6 min read",
    excerpt: "Could ocean cities solve overcrowding—or would the deep sea bring challenges we cannot ignore?",
    intro: "The oceans cover most of our planet, yet permanent human life underwater remains extremely difficult. Pressure, darkness, oxygen, food, and maintenance all create engineering challenges.",
    sections: [
      { heading: "Underwater homes would need protection", body: "Habitats would need strong pressure-resistant structures, reliable air systems, emergency escape routes, and constant monitoring." },
      { heading: "Food and energy would need new systems", body: "Residents might rely on carefully managed supply chains, aquaculture, and renewable or subsea power systems. Nothing could be left to chance." },
      { heading: "The environment must come first", body: "Construction could disturb fragile marine habitats. Any future ocean settlement would need strict ecological limits and independent safety oversight." }
    ],
    takeaway: "Underwater living may inspire new technology, but the ocean is an ecosystem to protect—not empty space waiting to be occupied."
  },
  {
    slug: "what-if-everyone-told-the-truth",
    title: "What If Everyone Always Told the Truth?",
    category: "Humanity",
    readTime: "5 min read",
    excerpt: "No lies, no hidden stories, no polite excuses. Would society become more honest—or more difficult?",
    intro: "Imagine a world where nobody could deliberately say something they believed to be false. Trust might become easier, but communication is more complicated than simply stating facts.",
    sections: [
      { heading: "Trust could grow", body: "Business agreements, public statements, and personal promises might become easier to evaluate if deliberate deception disappeared." },
      { heading: "Privacy would still matter", body: "Honesty does not require answering every question. People would still need boundaries, confidentiality, and the right to keep personal information private." },
      { heading: "Kindness would become a communication skill", body: "Truth can be delivered with empathy or cruelty. A society without lies would still need tact, compassion, and respect." }
    ],
    takeaway: "A better world needs more than truth. It needs honesty guided by empathy and respect for privacy."
  },
  {
    slug: "what-if-time-travel-was-possible",
    title: "What If Time Travel Became Possible?",
    category: "Science",
    readTime: "7 min read",
    excerpt: "Could we visit the past, change one decision, or see the future? Physics offers surprising clues.",
    intro: "Time travel is a favourite idea in fiction, but physics gives us a more nuanced picture. Relativity allows differences in elapsed time, while travelling into the past remains speculative and unresolved.",
    sections: [
      { heading: "Travelling into the future is real in a sense", body: "Time dilation has been measured: clocks moving at high speeds or sitting in different gravitational conditions can tick at different rates. This is a real effect, though not a movie-style time machine." },
      { heading: "The past is much harder", body: "Some mathematical solutions in general relativity suggest unusual paths through spacetime, but they rely on extreme or speculative conditions. No practical method for visiting the past is known." },
      { heading: "Changing history raises paradoxes", body: "Stories imagine paradoxes when someone changes the events that led to their own journey. Whether nature permits such scenarios is unknown." }
    ],
    takeaway: "Time is stranger than everyday experience suggests, but a working machine for visiting the past remains science fiction."
  }
];

export const categories = ["All", "Science", "Space", "Humanity", "Future", "History", "Technology"] as const;
