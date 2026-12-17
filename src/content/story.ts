// The founder's story, supplied by the company. Text is copied word for word.
// To hide a chapter: add hold: true. To remove a sentence or figure: delete it here.
export type Block = string | { sub?: string; list: string[] };
export type Fact = { prefix?: string; to: number; suffix?: string; label: string };
export type Chapter = {
  id: string;
  title: string;
  kicker?: string; // a sentence taken word for word from the chapter, shown on the opener
  facts?: Fact[]; // figures taken from the chapter text
  blocks: Block[];
  hold?: boolean;
};

export const story = {
  title: "From Adversity to Excellence",
  subtitle: "The Entrepreneurial Journey of Mr. Darshana Subash Abewickrama",
  tagline:
    "An inspiring story of resilience, determination, leadership and the pursuit of a lasting legacy in Sri Lanka's tea industry.",
  chapters: [
    {
      id: "early-life",
      title: "Early Life and Family Background",
      kicker: "This entrepreneurial foundation would later play a significant role in shaping his son's future.",
      blocks: [
        "Mr. Darshana Subash Abewickrama was born at Castle Street Hospital in Colombo and spent his childhood in Nugegoda. He was born to Mr. D. H. Abewickrama, a tea planter, and Mrs. D. Kamalani Abewickrama, a homemaker. Growing up alongside his two brothers and sister, he was introduced to the values of hard work, discipline, perseverance and family responsibility from an early age.",
        "His father was a dedicated tea planter who gradually expanded his plantations and, through years of hard work and carefully accumulated savings, established his own tea factory. This entrepreneurial foundation would later play a significant role in shaping his son's future.",
      ],
    },
    {
      id: "education",
      title: "Education and Professional Qualifications",
      kicker: "His academic background, combined with practical industry experience, provided him with a strong foundation for his future entrepreneurial endeavours.",
      blocks: [
        "Mr. Abewickrama received his early education at S. Thomas' College, Gurutalawa. He subsequently attended S. Thomas' College, Bandarawela, where he resided in the school's hostel, before completing his school education at Nalanda Central College, Minuwangoda.",
        "Having successfully completed his G.C.E. Ordinary Level and Advanced Level examinations, he further developed his professional knowledge by obtaining a Diploma in Plantation Management from the National Institute of Plantation Management (NIPM).",
        "His academic background, combined with practical industry experience, provided him with a strong foundation for his future entrepreneurial endeavours.",
      ],
    },
    {
      id: "beginning",
      title: "The Beginning of His Entrepreneurial Journey",
      kicker: "What initially began as an unexpected responsibility became a defining turning point in his entrepreneurial journey.",
      blocks: [
        "Mr. Abewickrama began his professional career as a trainee in his father's tea manufacturing business, gaining practical experience and developing an understanding of plantation management, tea manufacturing and business operations.",
        "However, an unexpected family crisis dramatically changed the course of his life. His father suffered a heart attack and was required to travel to India for medical treatment. During this challenging period, Mr. Abewickrama was entrusted with the responsibility of independently managing the family tea factory.",
        "What initially began as an unexpected responsibility became a defining turning point in his entrepreneurial journey.",
        "Through dedication, practical knowledge and determination, he successfully managed the business during his father's absence. Following his father's recovery, he continued to develop the enterprise and eventually expanded its operations through the acquisition of another tea factory.",
        "The two factories were subsequently brought together under a single company, with the involvement of his siblings. Under this family business structure, the enterprise developed into a prominent tea manufacturing operation in Sri Lanka.",
      ],
    },
    {
      id: "collapse",
      title: "The Financial Collapse: A Defining Chapter",
      kicker: "Rather than surrendering to adversity, he chose to rebuild.",
      blocks: [
        "Despite the success achieved over the years, the business encountered a severe financial crisis that ultimately resulted in the collapse of both tea factories and their subsequent repossession by the bank.",
        "Years of hard work, investment and entrepreneurial achievement were suddenly lost.",
        "For many, such a setback could have marked the end of an entrepreneurial career. For Mr. Abewickrama, however, it became the beginning of an entirely new chapter.",
        "Although he had lost the factories, he retained something that could not be taken away: his knowledge, experience, industry expertise and determination to succeed.",
        "Rather than surrendering to adversity, he chose to rebuild.",
      ],
    },
    {
      id: "rebuilding",
      title: "Rebuilding from the Ground Up",
      kicker: "It marked the successful revival of his entrepreneurial ambitions and laid the foundation for a much larger business enterprise.",
      facts: [
        { prefix: "≈", to: 3000, label: "kg of green tea leaf handled at the start" },
        { prefix: "≈", to: 20000, label: "kg of made tea a month when he bought the factory" },
        { prefix: "Up to ", to: 150000, label: "kg of made tea a month today" },
      ],
      blocks: [
        "With the experience and professional knowledge he had accumulated throughout his career, Mr. Abewickrama restarted his entrepreneurial journey by renting a small tea factory known as New Laksakanda Tea Factory.",
        "At the beginning of this new venture, the factory handled approximately 3,000 kilograms of green tea leaves.",
        "Through disciplined management, operational improvements and persistent effort, he gradually expanded operations, reaching approximately 20,000 kilograms of made tea per month by the time he purchased the factory.",
        "Within just three years of commencing operations under a rental arrangement, he achieved a significant milestone by purchasing New Laksakanda Tea Factory for LKR 145 million (approximately USD 435,000).",
        "This acquisition represented far more than the ownership of a factory. It marked the successful revival of his entrepreneurial ambitions and laid the foundation for a much larger business enterprise.",
        "Today, approximately eleven years into this renewed journey, New Laksakanda Tea Factory has developed into a substantial manufacturing operation, producing up to 150,000 kilograms of made tea per month.",
        "Following extensive development and expansion, the factory alone is estimated to be worth approximately LKR 1 billion (approximately USD 3 million).",
      ],
    },
    {
      id: "enterprise",
      title: "Building a Diversified Tea Enterprise",
      kicker: "With the success of New Laksakanda Tea Factory, Mr. Abewickrama continued to expand his business operations through strategic acquisitions and investments.",
      facts: [
        { to: 4, label: "factories across Vinds Tea International and Tea Therapy International" },
        { prefix: "≈", to: 250, label: "acres of plantation land" },
        { to: 300000, suffix: "+", label: "kg of combined monthly production" },
      ],
      blocks: [
        "With the success of New Laksakanda Tea Factory, Mr. Abewickrama continued to expand his business operations through strategic acquisitions and investments.",
        "His growing business portfolio spans Vinds Tea International (Pvt) Ltd. and Tea Therapy International, the latter also founded by Mr. Abewickrama. The portfolio includes:",
        {
          list: [
            "New Laksakanda Tea Factory — Vinds Tea International (Pvt) Ltd.",
            "Tea Lanka Tea Factory — Tea Therapy International",
            "Pine Hill Tea Factory — Tea Therapy International",
            "Kehelwala Tea Factory — Vinds Tea International (Pvt) Ltd.",
            "Approximately 250 acres of plantation land",
          ],
        },
        "Several of these acquisitions were initially undertaken through leasing arrangements, reflecting a gradual and strategic approach to business expansion.",
        "A particularly significant milestone was the acquisition of Kehelwala Tea Factory together with its associated plantation land for approximately LKR 600 million (approximately USD 1.8 million), through a direct purchase.",
        "Today, his business enterprise, through Vinds Tea International (Pvt) Ltd. and Tea Therapy International, has developed into a substantial tea manufacturing and plantation operation, with a combined monthly production exceeding 300,000 kilograms and an estimated overall business value of approximately LKR 9 billion (approximately USD 27 million).",
      ],
    },
    {
      id: "community",
      title: "Creating Employment and Supporting Communities",
      kicker: "He recognises that the success of the tea industry depends on the collective contribution of everyone involved, from tea pluckers and plantation workers to factory employees, management teams, brokers and buyers.",
      facts: [{ prefix: "Up to ", to: 700, label: "people employed across the operations" }],
      blocks: [
        "Beyond financial achievements and business expansion, Mr. Abewickrama's entrepreneurial journey has contributed to employment generation and the economic development of local communities.",
        "His business operations currently employ up to 700 individuals, supporting livelihoods across tea plantations, manufacturing facilities, administration and associated operations.",
        "He recognises that the success of the tea industry depends on the collective contribution of everyone involved, from tea pluckers and plantation workers to factory employees, management teams, brokers and buyers.",
        "His achievements therefore represent not only personal entrepreneurial success but also the creation of economic opportunities for up to 700 employees and their families.",
      ],
    },
    {
      id: "vision",
      title: "A Vision Beyond Business",
      kicker: "He believes that education, innovation and the transfer of industry knowledge are essential to strengthening the future of Ceylon Tea.",
      blocks: [
        "Mr. Abewickrama's ambitions extend beyond the expansion of his existing tea manufacturing operations.",
        "Through the acquisition of Kehelwala Tea Factory and its associated plantation land, he envisions developing a stronger plantation sector while contributing to the advancement of professional education within Sri Lanka's tea industry.",
        "One of his long-term aspirations is to establish an educational institute dedicated to tea industry enthusiasts, aspiring entrepreneurs and individuals seeking professional knowledge in tea cultivation, manufacturing and plantation management.",
        "He believes that education, innovation and the transfer of industry knowledge are essential to strengthening the future of Ceylon Tea.",
        "Recognising the importance of tea to Sri Lanka's export economy, his vision is to contribute towards the sustainable development of the industry, enhance its international competitiveness and create opportunities for future generations.",
      ],
    },
    {
      id: "awards",
      title: "Awards and National Recognition",
      kicker: "These achievements reflect his commitment to business excellence, entrepreneurial resilience and continuous development within Sri Lanka's tea manufacturing sector.",
      facts: [{ to: 3, label: "awards listed, 2025 to 2026" }],
      blocks: [
        "Mr. Abewickrama's entrepreneurial achievements and contributions to the tea industry have received recognition through several prestigious awards.",
        { sub: "2025", list: ["Silver Award – Sabaragamuwa Provincial Entrepreneur Awards, Extra Large Category, Industry Sector."] },
        {
          sub: "2026",
          list: [
            "Gold Award – Sabaragamuwa Provincial Entrepreneur Awards, Extra Large Category, Industry Sector.",
            "Gold Award for Business Excellence in the Tea Industry.",
          ],
        },
        "These achievements reflect his commitment to business excellence, entrepreneurial resilience and continuous development within Sri Lanka's tea manufacturing sector.",
      ],
    },
    {
      id: "family",
      title: "Family and Personal Life",
      kicker: "He is happily married and a father of three children.",
      blocks: [
        "Despite the responsibilities associated with managing a growing business enterprise, Mr. Abewickrama remains a devoted family man.",
        "He is happily married and a father of three children. Alongside his professional ambitions, he places great importance on family, personal happiness, moral values and the principles that guide a meaningful life.",
      ],
    },
    {
      id: "philosophy",
      title: "Leadership Philosophy and Message to the Next Generation",
      kicker: "His message to the next generation is that success should never be pursued at the expense of one's values.",
      blocks: [
        "Mr. Abewickrama's personal philosophy is deeply rooted in the teachings of the Dhamma.",
        "He believes that the ultimate purpose of human life is to achieve genuine happiness and fulfilment. To accomplish this, individuals must identify their aspirations, establish meaningful goals and work consistently towards achieving them while remaining guided by ethical and spiritual principles.",
        "His message to the next generation is that success should never be pursued at the expense of one's values.",
        "By following the Dhamma, maintaining discipline, remaining committed to one's goals and refusing to surrender in the face of adversity, he believes that individuals can overcome challenges and achieve their aspirations.",
        "His own entrepreneurial journey stands as an example of this philosophy: success is not defined by the absence of failure, but by the courage to rise again after experiencing it.",
      ],
    },
    {
      id: "legacy",
      title: "A Legacy Still Being Written",
      kicker: "It is about rebuilding hope, creating opportunities, preserving values and demonstrating that even the most challenging setbacks can become the foundation of extraordinary achievements.",
      blocks: [
        "From the son of a tea planter to a trainee, from unexpectedly assuming responsibility for a family business to experiencing financial collapse, and ultimately rebuilding an enterprise of considerable scale, Mr. Darshana Subash Abewickrama's journey reflects the transformative power of resilience and determination.",
        "What began with a rented tea factory handling approximately 3,000 kilograms of green tea leaves has evolved into a diversified tea manufacturing and plantation enterprise with four factories, approximately 250 acres of plantation land, up to 700 employees and an estimated business value of LKR 9 billion (approximately USD 27 million).",
        "His story is not merely about rebuilding wealth. It is about rebuilding hope, creating opportunities, preserving values and demonstrating that even the most challenging setbacks can become the foundation of extraordinary achievements.",
        "His journey continues, driven by a vision to strengthen Sri Lanka's tea industry and leave behind a meaningful legacy for future generations.",
      ],
    },
  ] as Chapter[],
};