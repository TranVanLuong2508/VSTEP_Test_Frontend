import type { ExamSection } from "@/types/exam"

// VSTEP Exam Data - Fake data following official VSTEP structure
export const vstepExamData: ExamSection[] = [
    // LISTENING SECTION - 47 questions, 3 parts
    {
        id: "listening",
        name: "Listening",
        displayName: "Listening",
        totalQuestions: 47,
        timeLimit: 2400, // 40 minutes
        parts: [
            {
                id: "listening-part1",
                partNumber: 1,
                title: "Part 1",
                instructions:
                    "In this part, you will hear EIGHT short recordings. The recordings will be played ONCE only. There is one question following each recording. For each question, choose the right answer A, B, C or D.",
                questions: [
                    {
                        id: "l1-q1",
                        type: "multiple-choice",
                        question: "What colour is Mary's coat?",
                        instructions:
                            "Now, let's listen to the example. On the recording, you might hear:\n\"Hello. This is the travel agency returning your call. You left a message about the holiday you've booked, asking which meals are included in the cost during your stay at Sunny Hotel. Lunch and dinner are free but if you wish to have breakfast in the hotel, you will need to pay an extra amount of money, depending on what you order. Let me know if I can help you with any other information. Goodbye.\"",
                        audioUrl: "/audio/listening/part1-q1.mp3",
                        options: ["A. blue", "B. brown", "C. black", "D. green"],
                        correctAnswer: "A",
                    },
                    {
                        id: "l1-q2",
                        type: "multiple-choice",
                        question: "What time does the library close today?",
                        audioUrl: "/audio/listening/part1-q2.mp3",
                        options: ["A. 5:00 PM", "B. 6:00 PM", "C. 7:00 PM", "D. 8:00 PM"],
                        correctAnswer: "C",
                    },
                    {
                        id: "l1-q3",
                        type: "multiple-choice",
                        question: "Where will the speakers meet?",
                        audioUrl: "/audio/listening/part1-q3.mp3",
                        options: [
                            "A. At the train station",
                            "B. At the coffee shop",
                            "C. At the cinema",
                            "D. At the park",
                        ],
                        correctAnswer: "B",
                    },
                    {
                        id: "l1-q4",
                        type: "multiple-choice",
                        question: "What does the man want to buy?",
                        audioUrl: "/audio/listening/part1-q4.mp3",
                        options: ["A. A laptop", "B. A tablet", "C. A smartphone", "D. A camera"],
                        correctAnswer: "A",
                    },
                    {
                        id: "l1-q5",
                        type: "multiple-choice",
                        question: "How will the woman travel to work?",
                        audioUrl: "/audio/listening/part1-q5.mp3",
                        options: ["A. By bus", "B. By train", "C. By car", "D. By bicycle"],
                        correctAnswer: "D",
                    },
                    {
                        id: "l1-q6",
                        type: "multiple-choice",
                        question: "What is the weather like today?",
                        audioUrl: "/audio/listening/part1-q6.mp3",
                        options: ["A. Sunny", "B. Rainy", "C. Cloudy", "D. Snowy"],
                        correctAnswer: "B",
                    },
                    {
                        id: "l1-q7",
                        type: "multiple-choice",
                        question: "What did the woman forget?",
                        audioUrl: "/audio/listening/part1-q7.mp3",
                        options: ["A. Her keys", "B. Her wallet", "C. Her phone", "D. Her umbrella"],
                        correctAnswer: "C",
                    },
                    {
                        id: "l1-q8",
                        type: "multiple-choice",
                        question: "When is the meeting scheduled?",
                        audioUrl: "/audio/listening/part1-q8.mp3",
                        options: [
                            "A. Monday morning",
                            "B. Tuesday afternoon",
                            "C. Wednesday evening",
                            "D. Thursday morning",
                        ],
                        correctAnswer: "B",
                    },
                ],
            },
            {
                id: "listening-part2",
                partNumber: 2,
                title: "Part 2",
                instructions:
                    "In this part, you will hear THREE talks or lectures. The talks or lectures will be played ONCE only. There are five questions for each talk or lecture. For each question, choose the right answer A, B, C or D.",
                questions: [
                    {
                        id: "l2-q1",
                        type: "multiple-choice",
                        question: "Why did France give the Statue of Liberty to the United States?",
                        passage:
                            "In this part, you will hear THREE talks or lectures. The talks or lectures will be played ONCE only. There are five questions for each talk or lecture. For each question, choose the right answer A, B, C or D.",
                        audioUrl: "/audio/listening/part2-lecture1.mp3",
                        options: [
                            "A. To remember the friendship between the two countries",
                            "B. To remember the soldiers in the war",
                            "C. To remember Gustave Eiffel",
                            "D. To remember the war between the two countries",
                        ],
                        correctAnswer: "A",
                    },
                    {
                        id: "l2-q2",
                        type: "multiple-choice",
                        question: "Which is NOT TRUE about the Statue of Liberty?",
                        audioUrl: "/audio/listening/part2-lecture1.mp3",
                        options: [
                            "A. It's reduced to 350 pieces and transported to the USA",
                            "B. Gustave Eiffel was chosen to design it",
                            "C. It is 46 meters high",
                            "D. The statue's skin was made of copper",
                        ],
                        correctAnswer: "C",
                    },
                    {
                        id: "l2-q3",
                        type: "multiple-choice",
                        question: "What needed to be built in the United States?",
                        audioUrl: "/audio/listening/part2-lecture1.mp3",
                        options: [
                            "A. A nice cream cone",
                            "B. A base",
                            "C. A torch",
                            "D. A huge metal frame",
                        ],
                        correctAnswer: "B",
                    },
                    {
                        id: "l2-q4",
                        type: "multiple-choice",
                        question: "How did the statue get to the United States?",
                        audioUrl: "/audio/listening/part2-lecture1.mp3",
                        options: [
                            "A. By ship in 350 pieces",
                            "B. By plane in one piece",
                            "C. By train in 100 pieces",
                            "D. By truck in 200 pieces",
                        ],
                        correctAnswer: "A",
                    },
                    {
                        id: "l2-q5",
                        type: "multiple-choice",
                        question: "What color is the statue now?",
                        audioUrl: "/audio/listening/part2-lecture1.mp3",
                        options: ["A. Copper", "B. Green", "C. Brown", "D. Gold"],
                        correctAnswer: "B",
                    },
                ],
            },
            {
                id: "listening-part3",
                partNumber: 3,
                title: "Part 3",
                instructions:
                    "In this part, you will hear THREE conversations. The conversations will be played ONCE only. There are eight questions for each conversation. For each question, choose the right answer A, B, C or D.",
                questions: [
                    {
                        id: "l3-q1",
                        type: "multiple-choice",
                        question: "What is the main topic of the conversation?",
                        audioUrl: "/audio/listening/part3-conv1.mp3",
                        options: [
                            "A. Planning a vacation",
                            "B. Discussing a project",
                            "C. Choosing a restaurant",
                            "D. Buying a house",
                        ],
                        correctAnswer: "B",
                    },
                    {
                        id: "l3-q2",
                        type: "multiple-choice",
                        question: "When is the deadline for the project?",
                        audioUrl: "/audio/listening/part3-conv1.mp3",
                        options: [
                            "A. Next Monday",
                            "B. Next Wednesday",
                            "C. Next Friday",
                            "D. Next Sunday",
                        ],
                        correctAnswer: "C",
                    },
                ],
            },
        ],
    },

    // READING SECTION - 60 questions, 4 parts
    {
        id: "reading",
        name: "Reading",
        displayName: "Reading",
        totalQuestions: 60,
        timeLimit: 3600, // 60 minutes
        parts: [
            {
                id: "reading-part1",
                partNumber: 1,
                title: "Part 1",
                instructions:
                    "In this section, you will read several passages. Each one is followed by several questions about it. For questions 1-40, you are to choose the one best answer A, B, C or D to each question. Answer all questions following a passage on the basis of what is stated or implied in that passage.",
                questions: [
                    {
                        id: "r1-q1",
                        type: "multiple-choice",
                        question: "What is the main subject of the passage?",
                        passage:
                            "(A) Beads were probably the first durable ornaments humans possessed, and the intimate relationship they had with their owners is reflected in the fact that beads are among the most common items found in ancient archaeological sites. In the past, just as today, men, women, and children adorned themselves with beads. In some cultures still, certain beads are often worn from birth until death, and then are buried with their owners for the afterlife. Abrasion due to daily wear alters the surface features of beads, and if they are buried for long, the effects of corrosion can further change their appearance. Thus, interest is imparted to the bead both by use and the effects of time.\n\n(B) Besides their wearability, either as jewelry or incorporated into articles of attire, beads possess the desirable characteristics of every collectible: they are durable, portable, available in infinite variety, and often valuable in their original cultural context as well as in today's market. Pleasing to look at and touch, beads come in shapes, colors, and materials that almost compel one to handle them and to sort them.\n\n(C) Beads are miniature bundles of secrets waiting to be revealed: their history, manufacture, cultural context, economic role, and ornamental use are all points of information one hopes to unravel. Even the most mundane beads may have traveled vast distances and witnessed many human experiences. The bead researcher must gather information from many diverse fields. In addition to having to be a generalist while specializing in what may seem to be a narrow field, the researcher is faced with the problem of primary materials that have little or no documentation.",
                        options: [
                            "A. Different types of beads",
                            "B. Materials used in making beads",
                            "C. The reasons for studying beads",
                            "D. How beads are made",
                        ],
                        correctAnswer: "C",
                    },
                    {
                        id: "r1-q2",
                        type: "multiple-choice",
                        question: 'The word "adorned" in paragraph (A) is closest in meaning to?',
                        passage:
                            "(A) Beads were probably the first durable ornaments humans possessed, and the intimate relationship they had with their owners is reflected in the fact that beads are among the most common items found in ancient archaeological sites. In the past, just as today, men, women, and children adorned themselves with beads. In some cultures still, certain beads are often worn from birth until death, and then are buried with their owners for the afterlife. Abrasion due to daily wear alters the surface features of beads, and if they are buried for long, the effects of corrosion can further change their appearance. Thus, interest is imparted to the bead both by use and the effects of time.\n\n(B) Besides their wearability, either as jewelry or incorporated into articles of attire, beads possess the desirable characteristics of every collectible: they are durable, portable, available in infinite variety, and often valuable in their original cultural context as well as in today's market. Pleasing to look at and touch, beads come in shapes, colors, and materials that almost compel one to handle them and to sort them.\n\n(C) Beads are miniature bundles of secrets waiting to be revealed: their history, manufacture, cultural context, economic role, and ornamental use are all points of information one hopes to unravel. Even the most mundane beads may have traveled vast distances and witnessed many human experiences. The bead researcher must gather information from many diverse fields. In addition to having to be a generalist while specializing in what may seem to be a narrow field, the researcher is faced with the problem of primary materials that have little or no documentation.",
                        options: [
                            "A. enhanced",
                            "B. ornamented",
                            "C. decorated",
                            "D. embellished",
                        ],
                        correctAnswer: "C",
                    },
                    {
                        id: "r1-q3",
                        type: "multiple-choice",
                        question: 'The word "attire" in paragraph (B) is closest in meaning to?',
                        passage:
                            "(A) Beads were probably the first durable ornaments humans possessed, and the intimate relationship they had with their owners is reflected in the fact that beads are among the most common items found in ancient archaeological sites. In the past, just as today, men, women, and children adorned themselves with beads. In some cultures still, certain beads are often worn from birth until death, and then are buried with their owners for the afterlife. Abrasion due to daily wear alters the surface features of beads, and if they are buried for long, the effects of corrosion can further change their appearance. Thus, interest is imparted to the bead both by use and the effects of time.\n\n(B) Besides their wearability, either as jewelry or incorporated into articles of attire, beads possess the desirable characteristics of every collectible: they are durable, portable, available in infinite variety, and often valuable in their original cultural context as well as in today's market. Pleasing to look at and touch, beads come in shapes, colors, and materials that almost compel one to handle them and to sort them.\n\n(C) Beads are miniature bundles of secrets waiting to be revealed: their history, manufacture, cultural context, economic role, and ornamental use are all points of information one hopes to unravel. Even the most mundane beads may have traveled vast distances and witnessed many human experiences. The bead researcher must gather information from many diverse fields. In addition to having to be a generalist while specializing in what may seem to be a narrow field, the researcher is faced with the problem of primary materials that have little or no documentation.",
                        options: ["A. ritual", "B. clothing", "C. importance", "D. history"],
                        correctAnswer: "B",
                    },
                    {
                        id: "r1-q4",
                        type: "multiple-choice",
                        question:
                            "All of the following are given as characteristics of collectible objects EXCEPT?",
                        passage:
                            "(A) Beads were probably the first durable ornaments humans possessed, and the intimate relationship they had with their owners is reflected in the fact that beads are among the most common items found in ancient archaeological sites. In the past, just as today, men, women, and children adorned themselves with beads. In some cultures still, certain beads are often worn from birth until death, and then are buried with their owners for the afterlife. Abrasion due to daily wear alters the surface features of beads, and if they are buried for long, the effects of corrosion can further change their appearance. Thus, interest is imparted to the bead both by use and the effects of time.\n\n(B) Besides their wearability, either as jewelry or incorporated into articles of attire, beads possess the desirable characteristics of every collectible: they are durable, portable, available in infinite variety, and often valuable in their original cultural context as well as in today's market. Pleasing to look at and touch, beads come in shapes, colors, and materials that almost compel one to handle them and to sort them.\n\n(C) Beads are miniature bundles of secrets waiting to be revealed: their history, manufacture, cultural context, economic role, and ornamental use are all points of information one hopes to unravel. Even the most mundane beads may have traveled vast distances and witnessed many human experiences. The bead researcher must gather information from many diverse fields. In addition to having to be a generalist while specializing in what may seem to be a narrow field, the researcher is faced with the problem of primary materials that have little or no documentation.",
                        options: ["A. durability", "B. value", "C. portability", "D. scarcity"],
                        correctAnswer: "D",
                    },
                    {
                        id: "r1-q5",
                        type: "multiple-choice",
                        question:
                            "According to the passage, all of the following are factors that make people want to touch beads EXCEPT?",
                        passage:
                            "(A) Beads were probably the first durable ornaments humans possessed, and the intimate relationship they had with their owners is reflected in the fact that beads are among the most common items found in ancient archaeological sites. In the past, just as today, men, women, and children adorned themselves with beads. In some cultures still, certain beads are often worn from birth until death, and then are buried with their owners for the afterlife. Abrasion due to daily wear alters the surface features of beads, and if they are buried for long, the effects of corrosion can further change their appearance. Thus, interest is imparted to the bead both by use and the effects of time.\n\n(B) Besides their wearability, either as jewelry or incorporated into articles of attire, beads possess the desirable characteristics of every collectible: they are durable, portable, available in infinite variety, and often valuable in their original cultural context as well as in today's market. Pleasing to look at and touch, beads come in shapes, colors, and materials that almost compel one to handle them and to sort them.\n\n(C) Beads are miniature bundles of secrets waiting to be revealed: their history, manufacture, cultural context, economic role, and ornamental use are all points of information one hopes to unravel. Even the most mundane beads may have traveled vast distances and witnessed many human experiences. The bead researcher must gather information from many diverse fields. In addition to having to be a generalist while specializing in what may seem to be a narrow field, the researcher is faced with the problem of primary materials that have little or no documentation.",
                        options: [
                            "A. The shape of the beads",
                            "B. The color of the beads",
                            "C. The material the beads are made of",
                            "D. The size of the beads",
                        ],
                        correctAnswer: "D",
                    },
                ],
            },
        ],
    },

    // WRITING SECTION - 2 tasks
    {
        id: "writing",
        name: "Writing",
        displayName: "Writing",
        totalQuestions: 2,
        timeLimit: 3000, // 50 minutes
        parts: [
            {
                id: "writing-part1",
                partNumber: 1,
                title: "Part 1",
                instructions: "You should spend about 20 minutes on this task.",
                questions: [
                    {
                        id: "w1-q1",
                        type: "essay",
                        question: "Write a letter to respond to Brianna.",
                        instructions:
                            "You have asked your closest friend Brianna to help look after your house and pet when you are on holiday. She has written you an email asking for more information. Read this part of her email below.\n\nGreat to hear that you are going to visit Dubai! I'm sure you will have a wonderful time there. Don't worry, I'll look after your house and your pet while you are away. I just want to know the time you leave for Dubai and when you will be back. I don't have a lot of experience looking after animals, so tell me how to care for your pet. Also, are there any other household duties I am supposed to do?\n\nLots of love,\nBrianna\n\nYou should write at least 120 words. Do not include your name. Your response will be evaluated in terms of Task Fulfillment, Organization, Vocabulary and Grammar.",
                        wordLimit: 120,
                        timeLimit: 1200, // 20 minutes
                    },
                ],
            },
            {
                id: "writing-part2",
                partNumber: 2,
                title: "Part 2",
                instructions: "You should spend about 30 minutes on this task.",
                questions: [
                    {
                        id: "w2-q1",
                        type: "essay",
                        question: "Write an essay about the advantages and disadvantages of online learning.",
                        instructions:
                            "In recent years, online learning has become increasingly popular. Some people believe it offers great flexibility and accessibility, while others argue that it lacks the personal interaction of traditional classroom learning.\n\nWrite an essay discussing both the advantages and disadvantages of online learning. Give reasons for your answer and include any relevant examples from your own knowledge or experience.\n\nYou should write at least 250 words. Your response will be evaluated in terms of Task Fulfillment, Organization, Vocabulary and Grammar.",
                        wordLimit: 250,
                        timeLimit: 1800, // 30 minutes
                    },
                ],
            },
        ],
    },

    // SPEAKING SECTION - 3 parts
    {
        id: "speaking",
        name: "Speaking",
        displayName: "Speaking",
        totalQuestions: 12,
        timeLimit: 720, // 12 minutes
        parts: [
            {
                id: "speaking-part1",
                partNumber: 1,
                title: "Part 1",
                instructions: "The examiner will ask you some questions about yourself.",
                questions: [
                    {
                        id: "s1-q1",
                        type: "speaking",
                        question: "What is your full name?",
                        timeLimit: 30,
                    },
                    {
                        id: "s1-q2",
                        type: "speaking",
                        question: "Where are you from?",
                        timeLimit: 30,
                    },
                    {
                        id: "s1-q3",
                        type: "speaking",
                        question: "What do you do? (work/study)",
                        timeLimit: 60,
                    },
                    {
                        id: "s1-q4",
                        type: "speaking",
                        question: "Do you enjoy your work/studies? Why?",
                        timeLimit: 60,
                    },
                ],
            },
            {
                id: "speaking-part2",
                partNumber: 2,
                title: "Part 2",
                instructions:
                    "You will have 1 minute to prepare and 2 minutes to speak about the following topic.",
                questions: [
                    {
                        id: "s2-q1",
                        type: "speaking",
                        question:
                            "Describe a memorable trip or vacation you have taken.\n\nYou should say:\n- Where you went\n- Who you went with\n- What you did there\n- And explain why it was memorable",
                        timeLimit: 180, // 1 min prep + 2 min speaking
                    },
                ],
            },
            {
                id: "speaking-part3",
                partNumber: 3,
                title: "Part 3",
                instructions: "The examiner will ask you some questions related to the topic in Part 2.",
                questions: [
                    {
                        id: "s3-q1",
                        type: "speaking",
                        question: "Why do people like to travel?",
                        timeLimit: 60,
                    },
                    {
                        id: "s3-q2",
                        type: "speaking",
                        question: "How has tourism changed in your country in recent years?",
                        timeLimit: 60,
                    },
                    {
                        id: "s3-q3",
                        type: "speaking",
                        question: "What are the benefits of traveling abroad?",
                        timeLimit: 60,
                    },
                ],
            },
        ],
    },
]

export const studentInfo = {
    name: "Trần Văn Lương",
    accountId: "VSTEP258626",
    accountType: "Miễn phí",
    examCode: "542560",
}
