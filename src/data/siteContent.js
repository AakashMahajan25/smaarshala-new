export const principles = [
  { title: "Inclusivity", body: "A welcoming space where diversity flourishes and every voice is heard and valued." },
  { title: "Responsibility", body: "Responsibility, empathy, and joy are cultivated throughout every child’s learning journey." },
  { title: "Respectfulness", body: "A respectful environment where every child feels valued, safe, and appreciated." },
  { title: "Collaborative", body: "Children learn, grow, and thrive together through shared experiences and thoughtful guidance." },
];

export const aboutReasons = [
  {
    title: "Holistic development",
    body: "Every student has hidden talent. Monthly activities strengthen both the academic and co-curricular foundation.",
  },
  {
    title: "Small batch size",
    body: "Tutorial batches are limited to ten students so mentors can offer individual attention, answer questions, and understand each learner’s needs.",
  },
  {
    title: "SMAART Classes",
    body: "Teaching and technology come together through videos and animations that help students understand concepts rather than simply memorise them.",
  },
  {
    title: "Class atmosphere",
    body: "Mentors support academics while sharing practical, co-curricular knowledge that reaches beyond the classroom.",
  },
  {
    title: "Regular appreciation",
    body: "Short-term goals such as Student of the Month keep learners motivated as they work towards larger achievements.",
  },
  {
    title: "Parent partnership",
    body: "Monthly parent–teacher meetings keep families informed about progress, strengths, and areas that need support.",
  },
];

export const team = [
  {
    name: "Mr. Maanav Bansal",
    image: "/images/team/manav-bansal.png",
    width: 420,
    height: 595,
    roles: ["Chief Missionary", "Smaartshala Group of Institutions", "Teacher · Classes XI–XII"],
  },
  {
    name: "Mrs. Pooja Bansal",
    image: "/images/team/pooja-bansal.png",
    width: 418,
    height: 597,
    roles: ["Principal · Smaartshala Playgroup & Bal Vatika", "Head · Primary Wing", "Teacher · Classes VI–VIII"],
  },
  {
    name: "Dr. S. P. Singh",
    image: "/images/team/sp-singh.jpg",
    width: 848,
    height: 1200,
    roles: ["Chief Advisor", "Smaartshala Group of Institutions"],
  },
];

export const achieverGroups = [
  {
    title: "Quintessential Smaartian · Tutorials",
    tone: "accent",
    learners: [{ name: "Simarpreet Kaur", className: "Class X" }],
  },
  {
    title: "Pride of Smaartshala · Tutorials",
    learners: [
      ["Aarohi Prajapati", "Class IV"], ["Satvik Sharma", "Class VII"], ["Daksh Dhawan", "Class VII"],
      ["Krishiv", "Class VIII"], ["Kavyansh", "Class VIII"], ["Amar Aggarwal", "Class X"],
      ["Rayansh Khandelwal", "Class X"], ["Gauri Anand", "Class XI"], ["Aditi Jain", "Class XII"],
      ["Jaya Bali", "Class III"],
    ].map(([name, className]) => ({ name, className })),
  },
  {
    title: "Prominent Achievers",
    learners: [
      ["Kaavi Singh", "Class V"], ["Aradhya Rawat", "Class VI"], ["Yashraj Baghel", "Class VII"],
      ["Adhyan Mittal", "Class VIII"], ["Anshul Arora", "Class IX"], ["Kshitij Chetan", "Class IX"],
      ["Kanishka Vig", "Class IX"], ["Gaurhari", "Class III"],
    ].map(([name, className]) => ({ name, className })),
  },
  {
    title: "Class X CBSE 2025 Achievers",
    tone: "sun",
    learners: ["Gauri Anand", "Aishi Katyal", "Naureen Sheikh"].map((name) => ({ name, className: "Class X" })),
  },
  {
    title: "Class XII CBSE Achiever",
    tone: "sun",
    learners: [{ name: "Yash Deran", className: "Class XII" }],
  },
  {
    title: "Quintessential Smaartian · Bal Vatika",
    tone: "accent",
    learners: [{ name: "Prisha Naidu", className: "Bal Vatika 1" }],
  },
  {
    title: "Pride of Smaartshala · Bal Vatika",
    learners: [
      ["Jiyansh", "Bal Vatika 1"], ["Anvi", "Bal Vatika 1"], ["Harleen Kaur", "Bal Vatika 1"],
      ["Harsimrat Singh", "Bal Vatika 3"], ["Karvi", "Bal Vatika 1"],
    ].map(([name, className]) => ({ name, className })),
  },
  {
    title: "Star Champs",
    learners: [
      ["Harmann Mehta", "Bal Vatika 1"], ["Mandeep Singh", "Bal Vatika 1"], ["Ruhi", "Bal Vatika 1"],
      ["Samriddhi Bali", "Playgroup"], ["Anirudh", "Playgroup"],
    ].map(([name, className]) => ({ name, className })),
  },
];

const galleryDimensions = [[750, 1000], [1000, 1000], [750, 1000], [1000, 1000], [1000, 750], [1000, 750], [1000, 1000], [750, 1000], [1000, 1000], [750, 1000]];

export const galleryImages = Array.from({ length: 10 }, (_, index) => ({
  src: `/images/gallery/gallery-${String(index + 1).padStart(2, "0")}.jpg`,
  alt: `A joyful Smaartshala learning and community moment ${index + 1}`,
  width: galleryDimensions[index][0],
  height: galleryDimensions[index][1],
}));

// Instagram reels for the gallery page (the school will approve a shortlist of 15–20).
// Save each reel as an MP4 in public/videos/reels/, plus a poster frame (JPG/WebP),
// then add an entry, e.g.:
//   { src: "/videos/reels/storytelling.mp4", poster: "/videos/reels/storytelling.jpg", title: "Storytelling" }
// While this list is empty, the gallery shows the photographs above.
export const galleryReels = [];

export const parentTestimonials = [
  {
    name: "Deepti Mahajan",
    detail: "Mother of Aman and Aakash Mahajan",
    image: "/images/parents/deepti-mahajan.png",
    width: 422, height: 546,
    quote: "SMAART Tutorials has helped my child to be an independent child—what I was continuously striving for. He has started to take interest in studies and started to open up on a social platform. Earlier he was a little shy in expressing his opinion and emotions, but now he comes out with his ideas and beliefs, which I appreciate the most.",
  },
  {
    name: "Mrs. Babita Sharma",
    detail: "Mother of Anuroop and Atirek Sharma",
    image: "/images/parents/babita-sharma.png",
    width: 437, height: 571,
    quote: "I, as a parent, am very satisfied with the performance of my child since he started studying in this institution. Not only marks matter; the overall development of the child is also very important. It is knowledge that matters, not only one’s marks. I trust the teachers at the institute very much with the education of my boys. They have grown up to be even more responsible under their guidance. Mr. Maanav has worked hard for each and every event.",
  },
  {
    name: "Mrs. Rachna Jain",
    detail: "Mother of Aaditya Jain",
    image: "/images/parents/rachna-jain.png",
    width: 306, height: 444,
    quote: "SMAART Tutorials is working for the smartness of its Smaartians—not only as students, but also as complete individuals who look forward in every aspect of life positively. All the faculty members work very hard for the progressive benefit of the students. Regular group discussions, stage performances, and other practical knowledge help the students present themselves confidently. No doubt, SMAART Tutorials is making its mark in education and, in the way the team is proving itself, will soon reach the top. Good luck—as we all know, hard work never hurts and hard work never fails.",
  },
  {
    name: "Mrs. Aruna Pruthi",
    detail: "Mother of Satwik Pruthi",
    image: "/images/parents/aruna-pruthi.png",
    width: 187, height: 252,
    quote: "In today’s world, where everything is digitalised, here is a career-building ladder called SMAART Tutorials. For students thinking specifically about a career, SMAART Tutorials is the best place for studying. The whole staff is extremely supportive and responsive. The support presented to my child was appreciable. They gave my child a great learning experience through smart classes; visual learning gives a real study experience. The teachers explain in a good manner. I am 100% satisfied with the quality training provided by this centre and strongly recommend it for beginners as well as experts.",
  },
  {
    name: "Mrs. Leena Anand",
    detail: "Mother of Gauri Anand and Vaani Anand",
    image: "/images/parents/leena-anand.png",
    width: 331, height: 445,
    quote: "I have been affiliated with SMAART Tutorials since 2016, and both of my daughters attend tuition with Ms. Pooja, Mr. Maanav, and Mr. Tosif. They are not controllers but enablers who try to liberate the energy and talent of little minds. SMAART Tutorials works as a guide that inspires hope and ignites the imagination of budding minds. My daughters receive guidance, answers to their curiosity, knowledge, and wisdom. Teaching is not easy in this time of competition: a teacher needs experience, technology, and an extra level of inspiration, all of which I have seen in the faculty here. They give personal attention to every child. Education is the passport to the future, and it belongs to those who prepare for it today under teachers and guidance. I am thankful and hopeful that SMAART Tutorials will help shape my daughters’ careers and benefit many more students.",
  },
  {
    name: "Mrs. Malti Thakur",
    detail: "Mother of Daksh Thakur",
    image: "/images/parents/malti-thakur.jpg",
    width: 230, height: 300,
    quote: "Our child has completed one academic year with SMAART Tutorials. The team understood the overall personality of our child and identified key performance areas in academics and other activities. They helped broaden our desires and expectations and made us aware of weak points from time to time. SMAART Tutorials worked dedicatedly on areas for improvement in academics and personal grooming through educational and enjoyable activities. Whenever our child is with SMAART Tutorials, we feel he is in responsible hands. Without our involvement, and to our surprise, SMAART Tutorials also provided the first stage for Daksh’s co-curricular activities, boosting his confidence and motivating him to give an outstanding performance. As a result, he emerged remarkably as a good student with an enhanced personality.",
  },
  {
    name: "Mrs. Shilpi Anand",
    detail: "Mother of Luv Anand · Class VI",
    image: "/images/parents/shilpi-anand.png",
    width: 183, height: 245,
    quote: "The children of today are gearing up to become the adult citizens of tomorrow, and their growth is parallel to the future of our country. SMAART Tutorials stimulates curiosity in young, impressionable minds and equips them with tools to become better human beings. I value four things most: mentally, children acquire knowledge across literature, history, mathematics, politics, and many other subjects; socially, they meet ideas and same-age companions while practising empathy, friendship, participation, and assistance; physically, sport and craft direct boundless energy into something productive; and in overall development, children are exposed to many sources from which they can absorb immense knowledge beyond what they learn at home.",
  },
  {
    name: "Mrs. Ashmeet Parwanda",
    detail: "Mother of Simarpreet Kaur · Class IX",
    image: "/images/parents/ashmeet-parwanda.png",
    width: 163, height: 251,
    quote: "There are many reasons parents choose tutoring. Some feel unable to help with schoolwork; others want the individual attention that is hard to receive in a crowded classroom. Parents like me want their child to develop learning skills for life. I taught my elder daughter, Simar, until Class VIII, then wanted her to build a foundation with lasting results. We found SMAART Tutorials, which changed her overall personality, developed her interaction skills, and uncovered potential. Its teaching method focuses on two-way, interactive learning. Beyond good grades and report cards, SMAART Tutorials builds confidence so a child can learn better. We are truly blessed to be part of the SMAART Tutorials family.",
  },
];

export const studentTestimonials = [
  {
    name: "Anuroop Sharma", detail: "Highest marks in Maths · 95 · Class XII Board, 2019", image: "/images/students/anuroop-sharma.png", width: 448, height: 557,
    quote: "SMAART Tutorials plays an essential part in my life. It not only helped me grow academically but also helped me grow as an individual. This institution has been like a second home to me. SMAART Tutorials helped me overcome my fear of facing an audience through the Annual Day organised every March. All the extra activities helped me grow in different fields. The annual seminars bring experts who give us knowledge that no other institution provides. It has helped me prepare for today’s world by giving me the right insights.",
  },
  {
    name: "Aaditya Jain", detail: "Class XII", image: "/images/students/aaditya-jain.png", width: 401, height: 556,
    quote: "Everyone has good and bad times. My bad time was when I used to score good grades but never became a scholar. SMAART Tutorials, as a holistic development centre, helped me evolve as an individual and improve my grades. The teachers provided adequate guidance that helped me score well in the Class X board exams. It supported not only academics but also boosted my self-confidence through co-curricular activities. I have changed for the better by being part of SMAART Tutorials.",
  },
  {
    name: "Kanishka Aggarwal", detail: "Highest marks in English · 96 · Class XII Board, 2019", image: "/images/students/kanishka-aggarwal.png", width: 395, height: 534,
    quote: "SMAART Tutorials made me score full marks in Science. It is the most memorable thing for me to date. I scored well in subjects such as Mathematics and Science when I personally disliked them the most. SMAART Tutorials made me realise that nothing is difficult and there is always a solution to everything. It was a pleasure to be part of such a holistic place.",
  },
  {
    name: "Harshit Arora", detail: "Class XII", image: "/images/students/harshit-arora.png", width: 395, height: 590,
    quote: "SMAART Tutorials has been one of the most important parts of my life. I joined in Class XI during one of my most difficult times. It helped me build personal confidence, improve my academic results, and become more self-disciplined and responsible because the tutors monitor every student’s progress. In this competitive world, SMAART Tutorials supported both my studies and overall development. I was motivated at every point. The teachers helped me understand what to study and when to study, and every teacher gave me personal attention.",
  },
  {
    name: "Kartavya Aggarwal", detail: "Class XII", image: "/images/students/kartavya-aggarwal.png", width: 410, height: 608,
    quote: "SMAART Tutorials has had a great impact on my life. It helped me reach my potential and discover my interests. Beyond studies, it helped me gain confidence and move past anxiety through different activities. I had no idea how good I was at photography, but Mr. Maanav Bansal helped me reach where I am today. I owe a great deal to this institution and will always be thankful to Dr. S. P. Singh, Mr. Pradhan, and Mr. Asharam Sharma. Without them, I would not have prepared so well for the board exams.",
  },
  {
    name: "Kriti Agrawal", detail: "Class XII", image: "/images/students/kriti-agrawal.png", width: 452, height: 551,
    quote: "SMAART Tutorials has played a very important role in my life. It made me a better person and capable enough to stand against the odds. It helped me gain confidence and realise my worth. I am very thankful to SMAART Tutorials, especially Maanav Sir, who made it all possible for me. I am grateful to him for teaching me both life and academic lessons.",
  },
  {
    name: "Satya Dev Sharma", detail: "Class XII", image: "/images/students/satya-dev-sharma.png", width: 220, height: 310,
    quote: "I believe teaching is not restricted to academics; it is a path beyond the horizon that unlocks a student’s potential. SMAART Tutorials focuses on building one’s personality. It helped me become more diligent not only in studies but in every activity in life. The teachers always treated me as their own child and helped me absorb all the goodness of the world. The activities are the best part and really boosted my confidence. In a nutshell, SMAART Tutorials has unlocked my inner potential to its fullest so far.",
  },
  {
    name: "Yuvraj Singh", detail: "Class XII", image: "/images/students/yuvraj-singh.jpg", width: 230, height: 300,
    quote: "SMAART Tutorials has helped me prepare for today’s world. It developed my confidence and self-esteem, made me aware of the challenges in today’s world, and improved my personality and discipline. It plays an important role in my life. The faculty members are very cooperative and friendly. I started liking the stream I chose because of the core and senior faculty members, whose subject expertise is exemplary.",
  },
  {
    name: "Archit Bansal", detail: "Class X", image: "/images/students/archit-bansal.png", width: 139, height: 197,
    quote: "SMAART Tutorials is an educational institution working efficiently and progressively. I became part of it last year and was initially confused about leaving my previous institute because it could affect my result. As time passed, I knew I was happy with the decision. The institution helped me in every perspective of life—not only studies, but also becoming a better individual. It taught me to meet deadlines, maintain attendance and punctuality, and overcome stage fear through the Annual Day. The monthly activities are enjoyable and always give us something to learn. I truly thank SMAART Tutorials for helping me prepare for today’s world and evolve as an individual.",
  },
  {
    name: "Ishita Gupta", detail: "Class IX", image: "/images/students/ishita-gupta.png", width: 188, height: 272,
    quote: "SMAART Tutorials plays a very special role in my life. It gave me better guidance and different ways to study. The extracurricular activities help develop personality—for instance, improving communication skills and discovering hidden talents. The teachers always motivate students to showcase their talents and appreciate them. The institution teaches a good way to live and manage time for studies and extra activities. I am glad and blessed to be part of SMAART Tutorials. It changed my life and the way I look at it.",
  },
  {
    name: "Kanika Mittal", detail: "Class IX", image: "/images/students/kanika-mittal.png", width: 435, height: 573,
    quote: "SMAART Tutorials is a holistic development centre that focuses not only on academics but on overall development. Its monthly activities helped me learn new things and discover where I needed to improve. It exposed us to experiences that helped me become a better individual. It made me realise that spoon-feeding will not help at every stage; effort matters in academics and in every other activity. After enrolling, I understood that ups and downs are part of life, but confidence and effort matter most. I feel proud to be part of it.",
  },
  {
    name: "Pranay Jain", detail: "Class IX", image: "/images/students/pranay-jain.png", width: 208, height: 278,
    quote: "I joined this institution when I started Class IX. I had no experience of tuition before because my mother had taught me until then. I decided to study independently under a teacher’s guidance so I could score well and focus on personality development. When we met Maanav Sir at SMAART Tutorials, I was impressed by his fun-loving and understanding nature. From then on, my learning skills changed, my English improved, and I developed a better attitude towards life and career. My parents also saw me evolve as a human being and a student. I pay my regards to Maanav Sir, who has always supported and guided me. I am blessed to be part of this institution.",
  },
];

export const balFeatures = [
  ["Holistic development", "Monthly activities help every child discover hidden talents while building academic and co-curricular confidence."],
  ["Regular appreciation", "Short-term goals and Student of the Month recognition encourage children as they work towards larger goals."],
  ["Class atmosphere", "Mentors support academic learning and share practical, creative knowledge beyond the classroom."],
].map(([title, body]) => ({ title, body }));

export const balValues = [
  ["Kindness", "Cultivating empathy, belonging, and emotional well-being in a nurturing environment."],
  ["Creativity", "Activities that ignite imagination and celebrate each child’s individual creative spirit."],
  ["Emotional strength", "Building resilience and confidence through a healthy emotional foundation."],
  ["Innovation", "Curiosity and problem-solving that help children think critically and try new ideas."],
].map(([title, body]) => ({ title, body }));

export const balDailyActivities = [
  ["Early childhood education", "Professional educators create a love of learning in a nurturing environment that lays the foundation for a child’s future."],
  ["Play-based learning", "Interactive play develops cognitive and motor skills while keeping the experience joyful."],
  ["Safety and security", "Clear safety measures and protocols prioritise every child’s well-being and each family’s peace of mind."],
  ["Enrichment programs", "Dynamic activities strengthen creativity, critical thinking, and social skills."],
  ["Parental involvement", "Regular communication, events, and workshops encourage families to take an active role in the learning journey."],
  ["Specialised support", "Individual attention and tailored support address different learning needs and help each child reach their potential."],
].map(([title, body]) => ({ title, body }));

// Early-years pathway, as confirmed by the school (Dec 2026 review):
// Playgroup → Bal Vatika 1 → Bal Vatika 2 → Bal Vatika 3 → Class 1.
export const balCurriculum = [
  {
    id: "playgroup",
    name: "Playgroup",
    age: "2+",
    focus: "A gentle first step away from home. The day is built around play, routine, and care, so children settle in happily and begin to talk, listen, and do small things for themselves.",
    pillars: [
      { title: "Settling in and self-care", items: ["Settling in comfortably away from parents", "Toilet training, with patient support", "Healthy eating habits", "Good touch and bad touch", "Washing hands and tidying up"] },
      { title: "Talking and listening", items: ["Rhymes and action songs", "Picture books and story-time", "Naming familiar objects, colours, and animals", "Listening to and following simple instructions"] },
      { title: "Play and movement", items: ["Sand, water, and toy play", "Ball, balloon, and scarf games", "Music and movement", "Outdoor play with friends"] },
      { title: "Creative play", items: ["Crayons, paint, and playdough", "Puppet play and pretend play", "Simple crafts for the classroom", "Exploring textures, sounds, and colours"] },
    ],
  },
  {
    id: "bal-vatika-1",
    name: "Bal Vatika 1",
    age: "3+",
    focus: "Early concepts are introduced through play—sounds, shapes, numbers, and stories—alongside the habits that help a child learn comfortably in a group.",
    pillars: [
      { title: "Language and stories", items: ["Rhymes and stories", "Show-and-tell and speaking in sentences", "Letter sounds through phonics", "Recognising their own name", "Building everyday vocabulary"] },
      { title: "Early concepts", items: ["Sorting and matching", "Counting with objects", "Shapes, colours, and sizes", "Puzzles, patterns, and sequence cards"] },
      { title: "Motor skills", items: ["Fine motor skills—holding a crayon, tearing, pasting, and threading beads", "Gross motor skills—running, jumping, balancing, and climbing", "Yoga and musical games"] },
      { title: "Social skills and self-care", items: ["Sharing and taking turns", "Healthy eating habits", "Good touch and bad touch", "Following classroom routines", "Asking a teacher for help"] },
    ],
  },
  {
    id: "bal-vatika-2",
    name: "Bal Vatika 2",
    age: "4+",
    focus: "Children begin to read, write, and work with numbers more purposefully, while art, music, and movement keep learning joyful.",
    pillars: [
      { title: "Language and literacy", items: ["Phonics—associating letters and sounds", "Writing capital and small letters", "Reading simple three-letter words", "Introduction to Hindi letters", "Story-time, retelling, and show-and-tell"] },
      { title: "Numbers and thinking", items: ["Counting and writing numbers", "Understanding quantities—more, less, and equal", "Before, after, and between", "Spatial skills using blocks and patterns", "Number games and geometric shapes"] },
      { title: "The world around us", items: ["Plants, animals, and insects", "Weather and seasons", "Where food comes from and healthy eating", "Planting seeds", "Simple science experiments"] },
      { title: "Creative and physical", items: ["Drawing, colouring, and mixing colours", "Safe cutting with scissors and paper craft", "Music, dance, and puppet theatre", "Relay races, freeze dance, and playground games"] },
    ],
  },
  {
    id: "bal-vatika-3",
    name: "Bal Vatika 3",
    age: "5+",
    focus: "The final pre-primary year. Children build the reading, writing, number, and independence skills they need to begin Class 1 with confidence.",
    pillars: [
      { title: "Reading and writing", items: ["Reading short sentences and simple stories", "Writing words and short sentences", "Phonics blends and sight words", "Hindi letters and simple words", "Speaking confidently in front of a group"] },
      { title: "Mathematics", items: ["Numbers to 100", "Basic addition and subtraction with objects", "Long and short, heavy and light", "Days of the week and telling time", "Shapes, patterns, and sorting"] },
      { title: "The world around us", items: ["Our body, family, and neighbourhood", "Living and non-living things", "Water, air, and caring for the environment", "Simple experiments and careful observation"] },
      { title: "Confidence and independence", items: ["Following multi-step directions", "Working cooperatively and expressing feelings", "Taking care of their own belongings", "Stage performances and celebrations", "Being polite and helpful"] },
    ],
  },
];

export const balFaqs = [
  ["What age does my child need to be?", "Playgroup is for children aged 2+, Bal Vatika 1 for 3+, Bal Vatika 2 for 4+, and Bal Vatika 3 for 5+. Age is counted as on 31 March of the admission year. A child who turns three on or before 31 March can join Bal Vatika 1 that April; a child who turns three in April joins the following year."],
  ["Is Bal Vatika the same as Nursery and KG?", "Under the National Education Policy (NEP 2020), the three pre-primary years before Class 1 are called Bal Vatika 1, 2, and 3. These are the years many families still know as Nursery, LKG, and UKG. Children then begin Class 1 at age six."],
  ["Does my child need to join Playgroup first?", "It is not compulsory: children can begin directly in Bal Vatika 1 at 3+. Many families still choose Playgroup because it gives children a gentle year to settle in, start talking and listening in a group, and complete toilet training before more structured learning begins. It also offers working parents a dependable, caring routine."],
  ["Is there homework or an exam?", "There are no exams. Teachers observe each child through everyday activities and share progress with parents regularly. Homework is kept light: a short page of practice, never notebooks full of writing."],
];

export const tuitionSubjects = [
  { classes: "Classes I–V", subjects: ["All subjects"] },
  { classes: "Classes VI–X", subjects: ["English", "Mathematics", "Science"] },
  { classes: "Classes XI–XII", subjects: ["English", "Mathematics", "Accountancy", "Economics", "Business Studies", "Psychology"] },
];

export const tuitionBenefits = [
  "Personalised attention", "Expert guidance", "Confidence building", "Sustainable results", "Improved performance", "Holistic development",
];

export const tuitionOfferings = [
  {
    title: "Academic camp",
    items: tuitionSubjects.map(({ classes, subjects }) => `${classes} · ${subjects.join(", ")}`),
  },
  { title: "Personality grooming", items: ["Competitions", "Seminars", "Solo and group stage performances", "Holistic-development activities"] },
  { title: "Crash courses", items: ["Class IX", "Class X", "Class XI", "Class XII"] },
  { title: "Test series", items: ["Class X", "Class XII"] },
  { title: "Summer camp", items: ["Organised during the summer vacation every year"] },
];

export const weekendClasses = [
  { title: "Yoga", image: "/images/weekend/yoga.jpg", width: 1200, height: 1600, body: "Improve flexibility, reduce stress, and support overall well-being through expert guidance and calm, considered practice." },
  { title: "Chess", image: "/images/weekend/chess.jpg", width: 1024, height: 1024, body: "Learn everything from beginner basics to advanced tactics while developing critical thinking and problem-solving skills." },
  { title: "Dance", image: "/images/weekend/dance.png", width: 638, height: 581, body: "Explore movement, rhythm, and performance through lively sessions that give creativity a place to grow." },
  { title: "Abacus", image: "/images/weekend/abacus.webp", width: 1400, height: 642, body: "Build mental-maths speed, memory, and concentration through the enduring practice of the abacus." },
];

export const downloads = [
  {
    title: "Annual Magazine",
    description: "Stories, articles, and achievements that capture the vibrant life of Smaartshala and its learning community.",
    href: "/downloads/smaartshala-annual-magazine.pdf",
    action: "Download magazine",
  },
  {
    title: "Tutorials Activity Calendar",
    description: "Events, workshops, seminars, and cultural celebrations designed to enrich the tutorial experience.",
    request: true,
  },
  {
    title: "Playgroup and Bal Vatika Activity Calendar",
    description: "Playful events, creative workshops, and cultural festivities for a lively early-learning journey.",
    request: true,
  },
  {
    title: "Brochure",
    description: "An introduction to Smaartshala’s programs, teaching approach, and enrolment experience.",
    request: true,
  },
];
