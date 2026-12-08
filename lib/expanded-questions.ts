import type { Question } from "@/lib/questions";
import { questions as starterQuestions } from "@/lib/questions";

const topics: { subject: string; category: Question["category"]; impact: string; detail: string }[] = [
  { subject: "gravity", category: "Science", impact: "the way objects, oceans, and atmospheres behave", detail: "Gravity shapes everything from falling objects to planetary orbits." },
  { subject: "electricity", category: "Science", impact: "homes, hospitals, transport, and communication", detail: "Modern life depends on reliable electrical power and the systems that distribute it." },
  { subject: "the internet", category: "Future", impact: "how people learn, work, communicate, and share information", detail: "Digital networks connect billions of people and support essential services." },
  { subject: "all computers", category: "Technology", impact: "business, science, education, and everyday services", detail: "Computers process information that modern organisations rely on." },
  { subject: "artificial intelligence", category: "Future", impact: "jobs, creativity, public services, and decision-making", detail: "AI systems can recognise patterns and automate some information tasks." },
  { subject: "oceans", category: "Science", impact: "weather, food systems, biodiversity, and coastal communities", detail: "Oceans store heat, move water around the planet, and support complex ecosystems." },
  { subject: "forests", category: "Science", impact: "climate, rainfall, wildlife, and human livelihoods", detail: "Forests store carbon, protect soil, and provide habitats for many species." },
  { subject: "bees", category: "Science", impact: "pollination, wild plants, and some food crops", detail: "Many bee species are important pollinators, although other pollinators also matter." },
  { subject: "all birds", category: "Science", impact: "ecosystems, seed dispersal, insect populations, and food webs", detail: "Birds occupy many ecological roles across land, wetlands, and oceans." },
  { subject: "microbes", category: "Science", impact: "digestion, soil health, ecosystems, and medicine", detail: "Microorganisms are essential to many processes in living systems." },
  { subject: "the Moon", category: "Space", impact: "ocean tides, night skies, and Earth's long-term environment", detail: "The Moon influences tides and helps stabilise Earth's axial tilt over long timescales." },
  { subject: "Mars", category: "Space", impact: "space exploration, scientific discovery, and future settlements", detail: "Mars preserves clues about the history of rocky planets and past water." },
  { subject: "Saturn's rings", category: "Space", impact: "our understanding of planetary systems and orbital dynamics", detail: "Saturn's rings are made mostly of countless particles orbiting the planet." },
  { subject: "the Sun", category: "Space", impact: "light, climate, photosynthesis, and life on Earth", detail: "Solar energy drives Earth's surface climate and nearly all food webs." },
  { subject: "Earth's magnetic field", category: "Science", impact: "space weather, satellites, and the near-Earth environment", detail: "Earth's magnetic field helps deflect many charged particles from the solar wind." },
  { subject: "time", category: "Science", impact: "physics, technology, travel, and how people organise life", detail: "Modern physics shows that measured time depends on motion and gravity." },
  { subject: "human memory", category: "Humanity", impact: "learning, identity, relationships, and decision-making", detail: "Memory is reconstructive and central to how people learn from experience." },
  { subject: "human dreams", category: "Humanity", impact: "sleep, creativity, emotion, and our understanding of the mind", detail: "Dreaming is associated with sleep and several processes involved in memory and emotion." },
  { subject: "human language", category: "Humanity", impact: "culture, education, relationships, and knowledge sharing", detail: "Language lets people communicate ideas and preserve knowledge across generations." },
  { subject: "human emotions", category: "Humanity", impact: "relationships, choices, communities, and mental life", detail: "Emotions influence attention, learning, social bonds, and decision-making." },
  { subject: "human ageing", category: "Humanity", impact: "healthcare, families, work, and the structure of society", detail: "Ageing affects bodies, communities, public services, and economic planning." },
  { subject: "human sleep", category: "Humanity", impact: "health, memory, productivity, and daily routines", detail: "Sleep supports physical health, learning, and many brain functions." },
  { subject: "human senses", category: "Humanity", impact: "how people understand and navigate their surroundings", detail: "The brain combines sensory information to build a useful picture of the world." },
  { subject: "humanity lived underwater", category: "Future", impact: "housing, food, energy, engineering, and marine ecosystems", detail: "Underwater habitats face pressure, oxygen, energy, and environmental challenges." },
  { subject: "every person could speak every language", category: "Humanity", impact: "travel, education, diplomacy, and cultural exchange", detail: "Language differences shape communication, identity, and access to information." },
  { subject: "every person told the truth", category: "Humanity", impact: "trust, privacy, diplomacy, and personal relationships", detail: "Honesty can build trust, but privacy and compassionate communication still matter." },
  { subject: "money disappeared", category: "Humanity", impact: "trade, work, ownership, and the distribution of resources", detail: "Money is a tool for exchange, accounting, and storing value." },
  { subject: "all countries shared one government", category: "Humanity", impact: "law, culture, public services, and global cooperation", detail: "Governance balances shared rules with local needs and representation." },
  { subject: "cities became car-free", category: "Future", impact: "transport, public space, air quality, and urban life", detail: "Street design affects mobility, safety, pollution, and access to services." },
  { subject: "houses generated all their own energy", category: "Future", impact: "electricity grids, household costs, and energy resilience", detail: "Distributed energy systems can change how communities produce and use power." },
  { subject: "all food was grown vertically", category: "Future", impact: "farmland, cities, water use, and food supply chains", detail: "Vertical farming can grow selected crops in controlled indoor environments." },
  { subject: "robots did all dangerous jobs", category: "Future", impact: "workplace safety, employment, training, and industry", detail: "Robotics can take on repetitive or hazardous tasks, but oversight remains important." },
  { subject: "every school used virtual reality", category: "Future", impact: "teaching, accessibility, attention, and digital inequality", detail: "Immersive technology can support some lessons but does not replace good teaching." },
  { subject: "the world had unlimited clean energy", category: "Future", impact: "industry, transport, climate policy, and living standards", detail: "Affordable clean energy could reshape production and reduce some environmental pressures." },
  { subject: "humans could photosynthesise", category: "Science", impact: "nutrition, biology, evolution, and human lifestyles", detail: "Photosynthesis converts light energy into chemical energy in organisms such as plants." },
  { subject: "dinosaurs still existed", category: "History", impact: "ecosystems, evolution, human history, and conservation", detail: "The extinction event 66 million years ago reshaped the evolution of life on Earth." },
  { subject: "ancient Rome had the internet", category: "History", impact: "trade, politics, military organisation, and culture", detail: "Communication technologies can transform how societies organise information and power." },
  { subject: "the printing press was never invented", category: "History", impact: "literacy, science, religion, politics, and education", detail: "Printing helped ideas and information spread more widely in many societies." },
  { subject: "humans discovered electricity in ancient times", category: "History", impact: "technology, industry, medicine, and scientific development", detail: "The timing of scientific discoveries can influence the technologies that follow." },
  { subject: "the first cities never formed", category: "History", impact: "agriculture, government, trade, and social organisation", detail: "Cities changed how people specialised, traded, governed, and built infrastructure." },
  { subject: "the industrial revolution happened 500 years earlier", category: "History", impact: "population, energy, cities, and global history", detail: "Industrialisation changes production, transport, work, and the use of natural resources." },
  { subject: "humans evolved on another planet", category: "Space", impact: "biology, culture, technology, and the search for life", detail: "Life evolves in response to its environment over many generations." },
  { subject: "Earth had two suns", category: "Space", impact: "daylight, climate, seasons, and orbital stability", detail: "Multiple-star systems exist, but planetary climates depend on complex orbital arrangements." },
  { subject: "Earth had two moons", category: "Space", impact: "tides, night brightness, and orbital dynamics", detail: "A second moon's effects would depend on its mass, distance, and orbit." },
  { subject: "the speed of light was slower", category: "Science", impact: "physics, astronomy, chemistry, and communication", detail: "The speed of light is a fundamental constant in modern physics." },
  { subject: "gravity was half as strong", category: "Science", impact: "human movement, buildings, oceans, and planetary systems", detail: "Gravity influences the structure of planets and the motion of objects." },
  { subject: "Earth stopped rotating", category: "Science", impact: "winds, oceans, day-night cycles, and climate", detail: "Earth's rotation shapes the length of the day and influences large-scale motion." },
  { subject: "all volcanoes erupted at once", category: "Science", impact: "air quality, climate, agriculture, and emergency response", detail: "Large volcanic eruptions can affect local environments and sometimes global climate." },
  { subject: "all deserts turned green", category: "Science", impact: "water cycles, wildlife, agriculture, and regional climate", detail: "Desert ecosystems are adapted to limited water and often have specialised biodiversity." },
  { subject: "the atmosphere contained twice as much oxygen", category: "Science", impact: "fire risk, animal physiology, ecosystems, and chemistry", detail: "Atmospheric composition affects combustion, biology, and Earth's surface chemistry." }
];

const angles = [
  { label: "happened overnight", slug: "overnight", prompt: "Imagine this change happened overnight, with little time for preparation." },
  { label: "changed human life", slug: "human-life", prompt: "Focus on how ordinary people, families, work, and communities would adapt." },
  { label: "changed the environment", slug: "environment", prompt: "Explore the effects on habitats, natural cycles, climate, and biodiversity." },
  { label: "changed technology", slug: "technology", prompt: "Consider which technologies would become essential and which might no longer matter." },
  { label: "lasted for one year", slug: "one-year", prompt: "Imagine the change lasted for a full year before the world returned to normal." },
  { label: "became permanent", slug: "permanent", prompt: "Explore the long-term consequences if this became the new normal for generations." },
  { label: "happened in the future", slug: "future", prompt: "Consider how future societies might prepare for and respond to this possibility." },
  { label: "happened in ancient history", slug: "ancient-world", prompt: "Reimagine ancient societies facing this change with the tools and knowledge of their time." },
  { label: "affected every country", slug: "global-impact", prompt: "Look at how different regions might experience the change in different ways." },
  { label: "created an unexpected opportunity", slug: "opportunity", prompt: "Look beyond the immediate disruption and consider possible benefits, adaptations, and trade-offs." },
  { label: "suddenly vanished", slug: "vanished", prompt: "Imagine it disappeared without warning, and consider the immediate consequences." },
  { label: "became twice as powerful", slug: "twice-as-powerful", prompt: "Explore what might happen if its influence or strength doubled." },
  { label: "became ten times bigger", slug: "ten-times-bigger", prompt: "Consider the practical effects of a tenfold increase in scale." },
  { label: "was discovered by scientists", slug: "scientists-discovered", prompt: "Imagine researchers made a surprising discovery about it." },
  { label: "was controlled by humans", slug: "human-control", prompt: "Explore the opportunities and risks of people gaining direct control." },
  { label: "could be switched off", slug: "switched-off", prompt: "Imagine it could be turned off temporarily and then restored." },
  { label: "returned after 100 years", slug: "returned-after-century", prompt: "Consider how a world that had adapted would respond to its return." },
  { label: "changed every 24 hours", slug: "changed-daily", prompt: "Explore a world where the situation changed from day to day." },
  { label: "affected children first", slug: "children-first", prompt: "Consider how children, families, schools, and the next generation would be affected." },
  { label: "affected animals first", slug: "animals-first", prompt: "Focus on wildlife, animal behaviour, habitats, and food webs." },
  { label: "changed life in every city", slug: "every-city", prompt: "Explore how urban life, transport, housing, and public services would respond." },
  { label: "changed life in every village", slug: "every-village", prompt: "Consider the effects on rural communities, farming, and local resources." },
  { label: "became completely free", slug: "became-free", prompt: "Imagine access had no direct price, while considering supply, fairness, and sustainability." },
  { label: "became extremely rare", slug: "became-rare", prompt: "Explore how scarcity could change value, access, and everyday decisions." },
  { label: "was available to everyone", slug: "available-to-everyone", prompt: "Consider what universal access could mean for equality and opportunity." },
  { label: "was available only at night", slug: "only-at-night", prompt: "Imagine it could happen only after sunset and how routines would adapt." },
  { label: "stopped for one minute", slug: "stopped-one-minute", prompt: "Explore what a brief interruption could reveal about dependence and resilience." },
  { label: "stopped for one day", slug: "stopped-one-day", prompt: "Consider the cascading effects of a full day without it." },
  { label: "continued for 1,000 years", slug: "continued-millennium", prompt: "Imagine the long-term changes across generations and institutions." },
  { label: "started tomorrow", slug: "started-tomorrow", prompt: "Think through the first day, first month, and first year of the change." },
  { label: "happened in the ocean", slug: "happened-in-ocean", prompt: "Explore how the change might unfold in marine environments." },
  { label: "happened in outer space", slug: "happened-in-space", prompt: "Consider the physics, engineering, and exploration challenges beyond Earth." },
  { label: "happened during a global crisis", slug: "during-global-crisis", prompt: "Explore how an already stressed world might respond." },
  { label: "created a new form of life", slug: "new-life", prompt: "Consider possible biological, ecological, and ethical consequences." },
  { label: "changed the way humans communicate", slug: "changed-communication", prompt: "Explore effects on language, relationships, education, and information." },
  { label: "changed the global economy", slug: "changed-economy", prompt: "Consider effects on jobs, trade, prices, and economic opportunity." },
  { label: "made people rethink science", slug: "rethinking-science", prompt: "Explore which scientific assumptions would need to be tested again." },
  { label: "created a new world record", slug: "new-world-record", prompt: "Imagine the social and cultural reaction to an unprecedented event." },
  { label: "became part of everyday life", slug: "everyday-life", prompt: "Consider how habits, expectations, and institutions might gradually change." },
  { label: "was different in every country", slug: "different-countries", prompt: "Explore why geography, resources, and culture could produce different outcomes." }
];

const generated: Question[] = topics.flatMap((topic, topicIndex) =>
  angles.map((angle, angleIndex) => {
    const slug = `what-if-${topic.subject.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}-${angle.slug}`;
    const title = `What If ${topic.subject.charAt(0).toUpperCase() + topic.subject.slice(1)} ${angle.label}?`;
    const excerpt = `${angle.prompt} What could change in ${topic.impact}, and what would people need to understand first?`;
    return {
      slug,
      title,
      category: topic.category,
      readTime: "3 min read",
      excerpt,
      intro: `${topic.detail} This thought experiment explores what might happen if ${topic.subject} ${angle.label}. The outcome would depend on the scale of the change, how quickly it happened, and how people and natural systems responded.`,
      sections: [
        { heading: "What could change first?", body: `${angle.prompt} The first effects would likely appear in the systems most directly connected to ${topic.subject}. People would need reliable information, practical preparation, and ways to understand which impacts were temporary and which could last.` },
        { heading: "How might people and nature adapt?", body: `The effects would not be identical everywhere. Geography, resources, infrastructure, and local knowledge would shape the response. Communities could develop new habits and technologies, while ecosystems and institutions might adapt on very different timescales.` },
        { heading: "What questions would remain?", body: `Important uncertainties would include the exact scale of the change, possible side effects, who would be most affected, and whether the benefits and costs were shared fairly. A realistic answer needs evidence as well as imagination.` }
      ],
      takeaway: `The most useful lesson is to examine the connections around ${topic.subject}. Thought experiments do not predict the future, but they help us ask better questions about science, society, and the choices people make.`
    } satisfies Question;
  })
);

export const allQuestions: Question[] = [...starterQuestions, ...generated];

if (allQuestions.length < 2000) {
  throw new Error(`Expected at least 2,000 questions, found ${allQuestions.length}`);
}
