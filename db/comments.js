const comments = [
  {
    id: "comment_001",
    postId: "post_001",
    userId: "user_009",
    text: "Bro fought the entire evening just to lose to a semicolon 😭",
    createdAt: "2026-12-14T16:42:00Z"
  },
  {
    id: "comment_002",
    postId: "post_001",
    userId: "user_002",
    text: "This is why I save my files after every 2 minutes 😂",
    createdAt: "2026-12-14T16:48:00Z"
  },
  {
    id: "comment_003",
    postId: "post_001",
    userId: "user_006",
    text: "At least the bug is gone. Now please get some sleep!",
    createdAt: "2026-12-14T17:02:00Z"
  },
  {
    id: "comment_004",
    postId: "post_002",
    userId: "user_008",
    text: "A window seat in the library is basically a luxury at this point.",
    createdAt: "2026-12-14T09:28:00Z"
  },
  {
    id: "comment_005",
    postId: "post_002",
    userId: "user_004",
    text: "Okay but where exactly is this corner? Asking for totally academic reasons.",
    createdAt: "2026-12-14T09:35:00Z"
  },
  {
    id: "comment_006",
    postId: "post_002",
    userId: "user_001",
    text: "Meanwhile I can't even find an empty chair in the library 💀",
    createdAt: "2026-12-14T10:05:00Z"
  },
  {
    id: "comment_007",
    postId: "post_003",
    userId: "user_005",
    text: "Nothing beats that last-minute goal! What a match 🔥",
    createdAt: "2026-12-13T17:58:00Z"
  },
  {
    id: "comment_008",
    postId: "post_003",
    userId: "user_011",
    text: "The whole ground must have been absolutely crazy.",
    createdAt: "2026-12-13T18:10:00Z"
  },
  {
    id: "comment_009",
    postId: "post_003",
    userId: "user_015",
    text: "Need this kind of energy at our next sports event!",
    createdAt: "2026-12-13T18:25:00Z"
  },
  {
    id: "comment_010",
    postId: "post_004",
    userId: "user_012",
    text: "Golden hour really does all the work sometimes. Beautiful shot!",
    createdAt: "2026-12-13T12:34:00Z"
  },
  {
    id: "comment_011",
    postId: "post_004",
    userId: "user_008",
    text: "The colours are so peaceful. Looks like a scene from a movie.",
    createdAt: "2026-12-13T12:50:00Z"
  },
  {
    id: "comment_012",
    postId: "post_005",
    userId: "user_003",
    text: "Sunday cricket is a whole different emotion 😂",
    createdAt: "2026-12-13T08:55:00Z"
  },
  {
    id: "comment_013",
    postId: "post_005",
    userId: "user_010",
    text: "The shouting is compulsory. It's literally part of the game.",
    createdAt: "2026-12-13T09:12:00Z"
  },
  {
    id: "comment_014",
    postId: "post_005",
    userId: "user_001",
    text: "Who won though? Don't leave us hanging!",
    createdAt: "2026-12-13T09:30:00Z"
  },
  {
    id: "comment_015",
    postId: "post_006",
    userId: "user_018",
    text: "The transition will come with practice. You guys are doing great ❤️",
    createdAt: "2026-12-12T15:22:00Z"
  },
  {
    id: "comment_016",
    postId: "post_006",
    userId: "user_004",
    text: "Can't wait to see the final performance!",
    createdAt: "2026-12-12T15:40:00Z"
  },
  {
    id: "comment_017",
    postId: "post_007",
    userId: "user_019",
    text: "Mountains have a way of making every problem feel smaller.",
    createdAt: "2026-12-12T10:48:00Z"
  },
  {
    id: "comment_018",
    postId: "post_007",
    userId: "user_013",
    text: "This view is unreal. Which place did you visit?",
    createdAt: "2026-12-12T11:05:00Z"
  },
  {
    id: "comment_019",
    postId: "post_007",
    userId: "user_008",
    text: "Need a trip like this after surviving the semester.",
    createdAt: "2026-12-12T11:20:00Z"
  },
  {
    id: "comment_020",
    postId: "post_008",
    userId: "user_001",
    text: "10 minutes in the timetable, 40 minutes in real life. College mathematics 😂",
    createdAt: "2026-12-12T08:02:00Z"
  },
  {
    id: "comment_021",
    postId: "post_008",
    userId: "user_020",
    text: "And then everyone complains about being late to the next lecture.",
    createdAt: "2026-12-12T08:15:00Z"
  },
  {
    id: "comment_022",
    postId: "post_009",
    userId: "user_006",
    text: "Late-night creativity hits differently. Would love to hear this!",
    createdAt: "2026-12-11T19:40:00Z"
  },
  {
    id: "comment_023",
    postId: "post_009",
    userId: "user_012",
    text: "Please upload the track somewhere when it's ready!",
    createdAt: "2026-12-11T19:55:00Z"
  },
  {
    id: "comment_024",
    postId: "post_009",
    userId: "user_002",
    text: "Too much coffee is basically the unofficial soundtrack of college.",
    createdAt: "2026-12-11T20:10:00Z"
  },
  {
    id: "comment_025",
    postId: "post_010",
    userId: "user_005",
    text: "Brownie with vanilla ice cream is an unbeatable combination.",
    createdAt: "2026-12-11T13:18:00Z"
  },
  {
    id: "comment_026",
    postId: "post_010",
    userId: "user_020",
    text: "Now I'm hungry and I have no plans of going to the canteen 😭",
    createdAt: "2026-12-11T13:30:00Z"
  },
  {
    id: "comment_027",
    postId: "post_011",
    userId: "user_003",
    text: "I'm interested! What's the practice timing?",
    createdAt: "2026-12-11T08:35:00Z"
  },
  {
    id: "comment_028",
    postId: "post_011",
    userId: "user_015",
    text: "Beginners welcome? Finally, my chance to pretend I know basketball 😂",
    createdAt: "2026-12-11T08:48:00Z"
  },
  {
    id: "comment_029",
    postId: "post_011",
    userId: "user_007",
    text: "Good initiative! More people should join campus sports.",
    createdAt: "2026-12-11T09:05:00Z"
  },
  {
    id: "comment_030",
    postId: "post_012",
    userId: "user_004",
    text: "Rain and writing are such a beautiful combination.",
    createdAt: "2026-12-10T16:55:00Z"
  },
  {
    id: "comment_031",
    postId: "post_012",
    userId: "user_008",
    text: "Sometimes quiet moments bring out thoughts we didn't even know we had.",
    createdAt: "2026-12-10T17:08:00Z"
  },
  {
    id: "comment_032",
    postId: "post_012",
    userId: "user_002",
    text: "Would love to read it if you're comfortable sharing!",
    createdAt: "2026-12-10T17:25:00Z"
  },
  {
    id: "comment_033",
    postId: "post_013",
    userId: "user_007",
    text: "History becomes so much more interesting when you see the actual objects.",
    createdAt: "2026-12-10T11:28:00Z"
  },
  {
    id: "comment_034",
    postId: "post_013",
    userId: "user_012",
    text: "I love exhibitions like these. You learn so much without even realising it.",
    createdAt: "2026-12-10T11:45:00Z"
  },
  {
    id: "comment_035",
    postId: "post_014",
    userId: "user_009",
    text: "A student-focused platform for exchanging used books and notes would be genuinely useful.",
    createdAt: "2026-12-10T08:20:00Z"
  },
  {
    id: "comment_036",
    postId: "post_014",
    userId: "user_001",
    text: "I'd probably build a campus marketplace. Students could sell old books, gadgets and handmade stuff.",
    createdAt: "2026-12-10T08:35:00Z"
  },
  {
    id: "comment_037",
    postId: "post_014",
    userId: "user_017",
    text: "Affordable printing and stationery delivery inside campus. Sounds boring but everyone needs it 😂",
    createdAt: "2026-12-10T08:52:00Z"
  },
  {
    id: "comment_038",
    postId: "post_015",
    userId: "user_011",
    text: "I'm up for doubles! Let's get some practice matches in first.",
    createdAt: "2026-12-09T17:42:00Z"
  },
  {
    id: "comment_039",
    postId: "post_015",
    userId: "user_010",
    text: "The warm-up match disclaimer is doing a lot of work here 😂",
    createdAt: "2026-12-09T18:00:00Z"
  },
  {
    id: "comment_040",
    postId: "post_015",
    userId: "user_005",
    text: "What's the last date for registration?",
    createdAt: "2026-12-09T18:15:00Z"
  },
  {
    id: "comment_041",
    postId: "post_016",
    userId: "user_006",
    text: "Earthy colours with traditional patterns would look amazing. Go for it!",
    createdAt: "2026-12-09T13:25:00Z"
  },
  {
    id: "comment_042",
    postId: "post_016",
    userId: "user_018",
    text: "The concept sounds lovely. Maybe add some muted olive green?",
    createdAt: "2026-12-09T13:40:00Z"
  },
  {
    id: "comment_043",
    postId: "post_016",
    userId: "user_015",
    text: "Would definitely wear something like this.",
    createdAt: "2026-12-09T14:05:00Z"
  },
  {
    id: "comment_044",
    postId: "post_017",
    userId: "user_001",
    text: "The trial and error part is always the biggest part of any project 😂 Great work!",
    createdAt: "2026-12-09T10:00:00Z"
  },
  {
    id: "comment_045",
    postId: "post_017",
    userId: "user_014",
    text: "Teamwork makes all the difference. What was the main concept of your project?",
    createdAt: "2026-12-09T10:18:00Z"
  },
  {
    id: "comment_046",
    postId: "post_017",
    userId: "user_019",
    text: "Science exhibitions are always fun to explore. Congratulations!",
    createdAt: "2026-12-09T10:35:00Z"
  },
  {
    id: "comment_047",
    postId: "post_018",
    userId: "user_006",
    text: "All those rehearsals are finally paying off! So excited for the festival ❤️",
    createdAt: "2026-12-08T18:28:00Z"
  },
  {
    id: "comment_048",
    postId: "post_018",
    userId: "user_016",
    text: "The whole campus is going to love this performance.",
    createdAt: "2026-12-08T18:42:00Z"
  },
  {
    id: "comment_049",
    postId: "post_018",
    userId: "user_012",
    text: "Please share some rehearsal clips before the big day!",
    createdAt: "2026-12-08T19:00:00Z"
  },
  {
    id: "comment_050",
    postId: "post_019",
    userId: "user_007",
    text: "Early morning rides are underrated. The silence is something else.",
    createdAt: "2026-12-08T07:25:00Z"
  },
    {
    id: "comment_051",
    postId: "post_019",
    userId: "user_018",
    text: "This makes me want to wake up early tomorrow. Let's see if that actually happens 😂",
    createdAt: "2026-12-08T07:40:00Z"
  },
  {
    id: "comment_052",
    postId: "post_020",
    userId: "user_010",
    text: "Homemade pasta is harder than it looks! Still, that's a pretty good first attempt.",
    createdAt: "2026-12-07T16:00:00Z"
  },
  {
    id: "comment_053",
    postId: "post_020",
    userId: "user_002",
    text: "The kitchen surviving is the real achievement here 😭",
    createdAt: "2026-12-07T16:18:00Z"
  },
  {
    id: "comment_054",
    postId: "post_020",
    userId: "user_018",
    text: "Next time invite us for the taste test!",
    createdAt: "2026-12-07T16:35:00Z"
  },
  {
    id: "comment_055",
    postId: "post_021",
    userId: "user_009",
    text: "Looking forward to seeing this go live. The idea has so much potential!",
    createdAt: "2026-12-07T11:35:00Z"
  },
  {
    id: "comment_056",
    postId: "post_021",
    userId: "user_014",
    text: "A campus platform built by students for students. That's actually a great concept.",
    createdAt: "2026-12-07T11:52:00Z"
  },
  {
    id: "comment_057",
    postId: "post_021",
    userId: "user_006",
    text: "Keep going Siddharth! Excited to see the final version 🔥",
    createdAt: "2026-12-07T12:10:00Z"
  },
  {
    id: "comment_058",
    postId: "post_022",
    userId: "user_012",
    text: "If you enjoy thoughtful stories, try The Midnight Library by Matt Haig. It gives you a lot to think about.",
    createdAt: "2026-12-06T16:20:00Z"
  },
  {
    id: "comment_059",
    postId: "post_022",
    userId: "user_020",
    text: "I recently enjoyed reading The Alchemist. Simple writing but some really interesting ideas.",
    createdAt: "2026-12-06T16:42:00Z"
  },
  {
    id: "comment_060",
    postId: "post_022",
    userId: "user_008",
    text: "Adding these recommendations to my reading list. My list is getting longer than my syllabus 😂",
    createdAt: "2026-12-06T17:00:00Z"
  },
  {
    id: "comment_061",
    postId: "post_023",
    userId: "user_001",
    text: "The professor said optional, the question paper said compulsory 💀",
    createdAt: "2026-12-06T11:05:00Z"
  },
  {
    id: "comment_062",
    postId: "post_023",
    userId: "user_011",
    text: "And somehow that's the question carrying 15 marks.",
    createdAt: "2026-12-06T11:18:00Z"
  },
  {
    id: "comment_063",
    postId: "post_023",
    userId: "user_005",
    text: "Never trusting the phrase 'just read it once' again.",
    createdAt: "2026-12-06T11:35:00Z"
  },
  {
    id: "comment_064",
    postId: "post_024",
    userId: "user_002",
    text: "Street photography captures the most honest moments. Really nice work!",
    createdAt: "2026-12-05T14:40:00Z"
  },
  {
    id: "comment_065",
    postId: "post_024",
    userId: "user_016",
    text: "I love the idea of capturing everyday life without staging anything.",
    createdAt: "2026-12-05T15:00:00Z"
  },
  {
    id: "comment_066",
    postId: "post_025",
    userId: "user_003",
    text: "Leg day consequences are no joke bro 😂",
    createdAt: "2026-12-05T08:50:00Z"
  },
  {
    id: "comment_067",
    postId: "post_025",
    userId: "user_010",
    text: "The stairs have officially become your personal trainer.",
    createdAt: "2026-12-05T09:05:00Z"
  },
  {
    id: "comment_068",
    postId: "post_026",
    userId: "user_004",
    text: "This sounds like the perfect creative atmosphere. Wish I could spend an afternoon there.",
    createdAt: "2026-12-04T17:55:00Z"
  },
  {
    id: "comment_069",
    postId: "post_026",
    userId: "user_018",
    text: "Paint everywhere and music playing? That's my kind of place!",
    createdAt: "2026-12-04T18:10:00Z"
  },
  {
    id: "comment_070",
    postId: "post_027",
    userId: "user_013",
    text: "Jaipur could be a nice option. Good food, plenty of places to explore and train connectivity.",
    createdAt: "2026-12-04T11:20:00Z"
  },
  {
    id: "comment_071",
    postId: "post_027",
    userId: "user_019",
    text: "Rishikesh is worth considering too if you're into rivers, mountains and peaceful views.",
    createdAt: "2026-12-04T11:42:00Z"
  },
  {
    id: "comment_072",
    postId: "post_027",
    userId: "user_020",
    text: "Please make a group trip out of this. Travelling with friends is always better!",
    createdAt: "2026-12-04T12:05:00Z"
  },
  {
    id: "comment_073",
    postId: "post_028",
    userId: "user_002",
    text: "This is such an important reminder. Everyone is learning at their own pace.",
    createdAt: "2026-12-03T15:45:00Z"
  },
  {
    id: "comment_074",
    postId: "post_028",
    userId: "user_012",
    text: "We should probably talk about this more often instead of pretending we have everything figured out.",
    createdAt: "2026-12-03T16:02:00Z"
  },
  {
    id: "comment_075",
    postId: "post_029",
    userId: "user_006",
    text: "Try The Local Train if you haven't already. Their music is perfect for long evenings.",
    createdAt: "2026-12-03T10:25:00Z"
  },
  {
    id: "comment_076",
    postId: "post_029",
    userId: "user_001",
    text: "I listen to When Chai Met Toast while coding. Definitely check them out!",
    createdAt: "2026-12-03T10:42:00Z"
  },
  {
    id: "comment_077",
    postId: "post_029",
    userId: "user_018",
    text: "Can you share the playlist once it's ready? Always looking for new music.",
    createdAt: "2026-12-03T11:00:00Z"
  },
  {
    id: "comment_078",
    postId: "post_030",
    userId: "user_005",
    text: "Three plates is completely understandable. Good momos deserve respect 😂",
    createdAt: "2026-12-02T13:40:00Z"
  },
  {
    id: "comment_079",
    postId: "post_030",
    userId: "user_011",
    text: "Were they steamed or fried? Important information missing here.",
    createdAt: "2026-12-02T13:55:00Z"
  },
  {
    id: "comment_080",
    postId: "post_031",
    userId: "user_003",
    text: "Let's gooo! Well played everyone 🏀🔥",
    createdAt: "2026-12-02T09:15:00Z"
  },
  {
    id: "comment_081",
    postId: "post_031",
    userId: "user_007",
    text: "Great teamwork! When's the next match?",
    createdAt: "2026-12-02T09:32:00Z"
  },
  {
    id: "comment_082",
    postId: "post_032",
    userId: "user_004",
    text: "Quiet campus evenings have a beauty of their own.",
    createdAt: "2026-12-01T18:08:00Z"
  },
  {
    id: "comment_083",
    postId: "post_032",
    userId: "user_008",
    text: "Sometimes these are the moments when campus feels most like home.",
    createdAt: "2026-12-01T18:25:00Z"
  },
  {
    id: "comment_084",
    postId: "post_033",
    userId: "user_007",
    text: "Ancient Nalanda would be my choice too. Imagine attending a lecture there!",
    createdAt: "2026-12-01T12:25:00Z"
  },
  {
    id: "comment_085",
    postId: "post_033",
    userId: "user_014",
    text: "I'd love to visit the Mauryan period and see how administration worked back then.",
    createdAt: "2026-12-01T12:45:00Z"
  },
  {
    id: "comment_086",
    postId: "post_034",
    userId: "user_009",
    text: "Workshops like these are great for turning ideas into actual projects.",
    createdAt: "2026-11-30T15:35:00Z"
  },
  {
    id: "comment_087",
    postId: "post_034",
    userId: "user_017",
    text: "Was there a session about finding funding for student startups?",
    createdAt: "2026-11-30T15:55:00Z"
  },
  {
    id: "comment_088",
    postId: "post_035",
    userId: "user_005",
    text: "Four hours staring at one question is the most realistic part of this plan 😭",
    createdAt: "2026-11-30T08:28:00Z"
  },
  {
    id: "comment_089",
    postId: "post_035",
    userId: "user_010",
    text: "Remember to take proper breaks. Good luck with maths!",
    createdAt: "2026-11-30T08:45:00Z"
  },
  {
    id: "comment_090",
    postId: "post_036",
    userId: "user_006",
    text: "Love how you've mixed traditional elements with everyday comfort.",
    createdAt: "2026-11-29T14:48:00Z"
  },
  {
    id: "comment_091",
    postId: "post_036",
    userId: "user_015",
    text: "The combinations look really wearable. Great work!",
    createdAt: "2026-11-29T15:05:00Z"
  },
  {
    id: "comment_092",
    postId: "post_037",
    userId: "user_001",
    text: "Psychology for me. Never thought I'd be this interested in understanding how people think.",
    createdAt: "2026-11-28T16:15:00Z"
  },
  {
    id: "comment_093",
    postId: "post_037",
    userId: "user_014",
    text: "Economics! I thought it would be all graphs and equations, but the real-world applications are fascinating.",
    createdAt: "2026-11-28T16:32:00Z"
  },
  {
    id: "comment_094",
    postId: "post_038",
    userId: "user_006",
    text: "Festival preparations are honestly half the fun. Can't wait for the performances!",
    createdAt: "2026-11-27T18:45:00Z"
  },
  {
    id: "comment_095",
    postId: "post_038",
    userId: "user_016",
    text: "The decorations are going to look amazing. All that hard work will be worth it ✨",
    createdAt: "2026-11-27T19:02:00Z"
  },
  {
    id: "comment_096",
    postId: "post_039",
    userId: "user_007",
    text: "Small efforts from everyone can make a huge difference. Great initiative!",
    createdAt: "2026-11-26T11:00:00Z"
  },
  {
    id: "comment_097",
    postId: "post_039",
    userId: "user_020",
    text: "Would love to join the next cleanliness drive. Let us know when it's happening!",
    createdAt: "2026-11-26T11:18:00Z"
  },
  {
    id: "comment_098",
    postId: "post_040",
    userId: "user_002",
    text: "That feeling after finishing a really good book is difficult to explain. You miss the characters!",
    createdAt: "2026-11-25T16:35:00Z"
  },
  {
    id: "comment_099",
    postId: "post_041",
    userId: "user_003",
    text: "Needed to hear this today. Sometimes doing nothing is productive in its own way.",
    createdAt: "2026-11-24T13:55:00Z"
  },
  {
    id: "comment_100",
    postId: "post_050",
    userId: "user_001",
    text: "For me, it's the random people who slowly became close friends. Didn't expect college to feel this personal. ❤️",
    createdAt: "2026-11-15T14:20:00Z"
  }
];

export default comments;