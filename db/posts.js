const posts = [
  {
    id: "post_001",
    userId: "user_001",
    content: "Spent the entire evening fixing a bug that turned out to be one missing semicolon. I'm officially going to sleep now. 😭",
    media: null,
    hashtags: "#coding #developerlife #college",
    likes: ["user_002", "user_003", "user_006", "user_009", "user_017"],
    bookmarks: ["user_002"],
    createdAt: "2026-12-14T16:30:00Z"
  },
  {
    id: "post_002",
    userId: "user_002",
    content: "Found the perfect little corner in the library. Good coffee, a window seat and absolutely no intention of leaving anytime soon. ☕",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1000&q=80"
    },
    hashtags: "#librarylife #coffeetime #studentlife",
    likes: ["user_001", "user_004", "user_008", "user_012"],
    bookmarks: ["user_004", "user_008"],
    createdAt: "2026-12-14T09:15:00Z"
  },
  {
    id: "post_003",
    userId: "user_003",
    content: "Whoever said football is just a game has clearly never experienced a last-minute goal with your entire team screaming. What a match! ⚽",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=1000&q=80"
    },
    hashtags: "#football #campussports #matchday",
    likes: ["user_001", "user_005", "user_007", "user_011", "user_015", "user_018"],
    bookmarks: ["user_005"],
    createdAt: "2026-12-13T17:45:00Z"
  },
  {
    id: "post_004",
    userId: "user_004",
    content: "Somewhere between golden hour and the last lecture, I found this little moment worth remembering. 📸",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1000&q=80"
    },
    hashtags: "#photography #goldenhour #littlemoments",
    likes: ["user_002", "user_006", "user_008", "user_012"],
    bookmarks: ["user_002", "user_012"],
    createdAt: "2026-12-13T12:20:00Z"
  },
  {
    id: "post_005",
    userId: "user_005",
    content: "Cricket, friends and a completely unnecessary amount of shouting. Sunday well spent! 🏏",
    media: null,
    hashtags: "#cricket #weekendvibes #friends",
    likes: ["user_001", "user_003", "user_010", "user_011"],
    bookmarks: [],
    createdAt: "2026-12-13T08:40:00Z"
  },
  {
    id: "post_006",
    userId: "user_006",
    content: "A little practice session before the cultural evening. Still working on that final transition, but we're getting there! 💃",
    media: {
      type: "video",
      url: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
    },
    hashtags: "#dance #classicaldance #culturalclub",
    likes: ["user_001", "user_002", "user_004", "user_018"],
    bookmarks: ["user_018"],
    createdAt: "2026-12-12T15:10:00Z"
  },
  {
    id: "post_007",
    userId: "user_007",
    content: "A weekend escape from deadlines and notifications. Mountains really do have a way of putting everything into perspective. 🏔️",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000&q=80"
    },
    hashtags: "#mountains #weekendescape #travel",
    likes: ["user_003", "user_004", "user_008", "user_013", "user_019"],
    bookmarks: ["user_013", "user_019"],
    createdAt: "2026-12-12T10:30:00Z"
  },
  {
    id: "post_008",
    userId: "user_008",
    content: "Random thought: why does a 10-minute break between lectures somehow turn into a 40-minute conversation? Not complaining though 😂",
    media: null,
    hashtags: "#collegehumor #studentlife #randomthoughts",
    likes: ["user_001", "user_002", "user_004", "user_009", "user_020"],
    bookmarks: [],
    createdAt: "2026-12-12T07:50:00Z"
  },
  {
    id: "post_009",
    userId: "user_009",
    content: "Finally finished a new instrumental track. Made this one during a late-night creative session with headphones and way too much coffee. 🎧",
    media: {
      type: "video",
      url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
    },
    hashtags: "#musicproduction #creativeprocess #newmusic",
    likes: ["user_001", "user_002", "user_006", "user_012", "user_018"],
    bookmarks: ["user_006", "user_012"],
    createdAt: "2026-12-11T19:25:00Z"
  },
  {
    id: "post_010",
    userId: "user_010",
    content: "Today's canteen discovery: the chocolate brownie with vanilla ice cream. Please tell me why I haven't tried this earlier. 😍",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=1000&q=80"
    },
    hashtags: "#foodie #dessertlover #canteenfinds",
    likes: ["user_003", "user_005", "user_006", "user_011", "user_020"],
    bookmarks: ["user_020"],
    createdAt: "2026-12-11T13:05:00Z"
  },
  {
    id: "post_011",
    userId: "user_011",
    content: "Inter-department basketball practice starts tomorrow! Looking for a few more players. Beginners are welcome too. Let's make a good team! 🏀",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=1000&q=80"
    },
    hashtags: "#basketball #sportsclub #campusactivities",
    likes: ["user_001", "user_003", "user_005", "user_007", "user_015"],
    bookmarks: ["user_003", "user_015"],
    createdAt: "2026-12-11T08:20:00Z"
  },
  {
    id: "post_012",
    userId: "user_012",
    content: "Wrote something while watching the rain outside the classroom. Sometimes the best words arrive when you're not looking for them.",
    media: null,
    hashtags: "#poetry #writing #rainydays",
    likes: ["user_002", "user_004", "user_006", "user_008"],
    bookmarks: ["user_004", "user_008"],
    createdAt: "2026-12-10T16:40:00Z"
  },
  {
    id: "post_013",
    userId: "user_013",
    content: "Visited the history exhibition today. It's fascinating how ordinary objects can tell such extraordinary stories about the past.",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1564399579883-451a5d44ec08?w=1000&q=80"
    },
    hashtags: "#history #exhibition #learning",
    likes: ["user_007", "user_008", "user_012", "user_014"],
    bookmarks: ["user_008"],
    createdAt: "2026-12-10T11:15:00Z"
  },
  {
    id: "post_014",
    userId: "user_014",
    content: "Had an interesting discussion today about student startups and small business ideas. Curious: if you could start a business on campus, what would it be?",
    media: null,
    hashtags: "#entrepreneurship #studentideas #campuslife",
    likes: ["user_001", "user_007", "user_009", "user_013", "user_017"],
    bookmarks: ["user_009", "user_017"],
    createdAt: "2026-12-10T08:00:00Z"
  },
  {
    id: "post_015",
    userId: "user_015",
    content: "Badminton tournament registration is open! Anyone interested in doubles? Looking for someone who doesn't mind losing a few warm-up matches first. 😂",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=1000&q=80"
    },
    hashtags: "#badminton #sports #tournament",
    likes: ["user_005", "user_010", "user_011", "user_016"],
    bookmarks: ["user_011"],
    createdAt: "2026-12-09T17:30:00Z"
  },
  {
    id: "post_016",
    userId: "user_016",
    content: "Finished sketching a new outfit concept today. Thinking of using earthy colours and some traditional patterns. What do you think?",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000&q=80"
    },
    hashtags: "#fashiondesign #sketchbook #creativework",
    likes: ["user_006", "user_011", "user_015", "user_017", "user_018"],
    bookmarks: ["user_006", "user_018"],
    createdAt: "2026-12-09T13:10:00Z"
  },
  {
    id: "post_017",
    userId: "user_017",
    content: "Our mini science exhibition project finally came together! A lot of trial and error, a few questionable decisions and plenty of teamwork. Worth it.",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1000&q=80"
    },
    hashtags: "#scienceproject #exhibition #teamwork",
    likes: ["user_001", "user_009", "user_014", "user_016", "user_019"],
    bookmarks: ["user_001", "user_014"],
    createdAt: "2026-12-09T09:45:00Z"
  },
  {
    id: "post_018",
    userId: "user_018",
    content: "The energy at today's rehearsal was unreal! Can't wait to perform with everyone at the cultural festival. ❤️",
    media: {
      type: "video",
      url: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
    },
    hashtags: "#culturalfest #dancepractice #goodvibes",
    likes: ["user_006", "user_012", "user_016", "user_017", "user_020"],
    bookmarks: ["user_006", "user_016"],
    createdAt: "2026-12-08T18:15:00Z"
  },
  {
    id: "post_019",
    userId: "user_019",
    content: "Went cycling early this morning. The roads were quiet, the weather was perfect and I saw the most beautiful sunrise. More mornings like this, please.",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1000&q=80"
    },
    hashtags: "#cycling #naturelover #morningvibes",
    likes: ["user_007", "user_017", "user_018", "user_020"],
    bookmarks: ["user_007"],
    createdAt: "2026-12-08T07:10:00Z"
  },
  {
    id: "post_020",
    userId: "user_020",
    content: "Tried making homemade pasta for the first time. It wasn't restaurant quality, but at least the kitchen survived. That's a win! 🍝",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1000&q=80"
    },
    hashtags: "#homecooking #foodexperiments #studentlife",
    likes: ["user_002", "user_008", "user_010", "user_018", "user_019"],
    bookmarks: ["user_010"],
    createdAt: "2026-12-07T15:45:00Z"
  },
  {
    id: "post_021",
    userId: "user_001",
    content: "Campus Square frontend is slowly taking shape! Still polishing the feed and profile pages. It's exciting to see an idea become something real.",
    media: null,
    hashtags: "#webdevelopment #frontend #buildinpublic",
    likes: ["user_002", "user_006", "user_009", "user_014"],
    bookmarks: ["user_009", "user_014"],
    createdAt: "2026-12-07T11:20:00Z"
  },
  {
    id: "post_022",
    userId: "user_002",
    content: "Book recommendation: if you enjoy stories that make you stop and think for a while after finishing, pick up something from your favourite author this week. Any recommendations for me?",
    media: null,
    hashtags: "#bookrecommendations #readingcommunity #books",
    likes: ["user_004", "user_008", "user_012", "user_020"],
    bookmarks: ["user_012"],
    createdAt: "2026-12-06T16:05:00Z"
  },
  {
    id: "post_023",
    userId: "user_003",
    content: "POV: Your professor says 'this topic is not important for the exam' and somehow it becomes the longest question in the paper. 💀",
    media: null,
    hashtags: "#collegehumor #examlife #studentmemes",
    likes: ["user_001", "user_005", "user_008", "user_011", "user_015", "user_020"],
    bookmarks: [],
    createdAt: "2026-12-06T10:50:00Z"
  },
  {
    id: "post_024",
    userId: "user_004",
    content: "Experimenting with street photography today. There's something special about capturing a moment without asking it to pose.",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1000&q=80"
    },
    hashtags: "#streetphotography #photographycommunity #creative",
    likes: ["user_002", "user_006", "user_008", "user_012", "user_016"],
    bookmarks: ["user_006", "user_012"],
    createdAt: "2026-12-05T14:25:00Z"
  },
  {
    id: "post_025",
    userId: "user_005",
    content: "Gym session complete. The stairs back to my hostel are now my greatest enemy. 😂",
    media: null,
    hashtags: "#gymday #fitnessjourney #collegefitness",
    likes: ["user_001", "user_003", "user_010", "user_011"],
    bookmarks: [],
    createdAt: "2026-12-05T08:35:00Z"
  },
  {
    id: "post_026",
    userId: "user_006",
    content: "A little glimpse of our art studio today. Paint everywhere, music in the background and everyone completely lost in their own creations.",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1000&q=80"
    },
    hashtags: "#artstudio #finearts #creativecommunity",
    likes: ["user_002", "user_004", "user_016", "user_018"],
    bookmarks: ["user_004"],
    createdAt: "2026-12-04T17:40:00Z"
  },
  {
    id: "post_027",
    userId: "user_007",
    content: "Planning a short weekend trip after exams. Any suggestions for affordable places with good views and decent food? Preferably somewhere reachable by train.",
    media: null,
    hashtags: "#travelplans #weekendtrip #studentbudget",
    likes: ["user_003", "user_013", "user_019", "user_020"],
    bookmarks: ["user_019"],
    createdAt: "2026-12-04T11:05:00Z"
  },
  {
    id: "post_028",
    userId: "user_008",
    content: "One thing college has taught me: everyone is figuring things out, even the people who look like they have everything planned.",
    media: null,
    hashtags: "#studentthoughts #collegejourney #perspectives",
    likes: ["user_002", "user_004", "user_012", "user_020"],
    bookmarks: ["user_002", "user_012"],
    createdAt: "2026-12-03T15:30:00Z"
  },
  {
    id: "post_029",
    userId: "user_009",
    content: "Anyone here into indie music? I've been building a playlist for long study sessions. Drop your favourite underrated artists below!",
    media: null,
    hashtags: "#indiemusic #playlist #musicdiscovery",
    likes: ["user_001", "user_006", "user_012", "user_018"],
    bookmarks: ["user_006"],
    createdAt: "2026-12-03T10:10:00Z"
  },
  {
    id: "post_030",
    userId: "user_010",
    content: "The campus food stall had amazing momos today. I went for one plate and somehow ended up ordering three. No regrets whatsoever.",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=1000&q=80"
    },
    hashtags: "#momos #foodie #campuseats",
    likes: ["user_003", "user_005", "user_011", "user_015", "user_020"],
    bookmarks: ["user_005"],
    createdAt: "2026-12-02T13:25:00Z"
  },
  {
    id: "post_031",
    userId: "user_011",
    content: "We won today's friendly basketball match! Great effort from the whole team. Already looking forward to the next one. 🏀",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1000&q=80"
    },
    hashtags: "#basketball #teamwork #sports",
    likes: ["user_001", "user_003", "user_005", "user_007", "user_015", "user_016"],
    bookmarks: ["user_003", "user_015"],
    createdAt: "2026-12-02T09:00:00Z"
  },
  {
    id: "post_032",
    userId: "user_012",
    content: "The campus feels different on quiet evenings. Fewer footsteps, softer conversations and a little more room for thoughts.",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000&q=80"
    },
    hashtags: "#eveningthoughts #campusphotography #quietmoments",
    likes: ["user_002", "user_004", "user_006", "user_008"],
    bookmarks: ["user_004", "user_008"],
    createdAt: "2026-12-01T17:55:00Z"
  },
  {
    id: "post_033",
    userId: "user_013",
    content: "Question for fellow history enthusiasts: if you could visit any historical period for one day, which would you choose? I'd probably spend the day in ancient Nalanda.",
    media: null,
    hashtags: "#historydiscussion #ancienthistory #curiosity",
    likes: ["user_007", "user_008", "user_012", "user_014"],
    bookmarks: ["user_012"],
    createdAt: "2026-12-01T12:10:00Z"
  },
  {
    id: "post_034",
    userId: "user_014",
    content: "Attended a student entrepreneurship workshop today. Loved hearing how small ideas can turn into useful products when people actually take the time to build them.",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1000&q=80"
    },
    hashtags: "#entrepreneurship #workshop #studentcommunity",
    likes: ["user_001", "user_007", "user_009", "user_013", "user_017"],
    bookmarks: ["user_009", "user_017"],
    createdAt: "2026-11-30T15:20:00Z"
  },
  {
    id: "post_035",
    userId: "user_015",
    content: "Study plan for today: 2 hours of mathematics, 30 minutes of music and approximately 4 hours of staring at the same question. Let's go. 😭",
    media: null,
    hashtags: "#mathematics #studystruggles #studentlife",
    likes: ["user_005", "user_010", "user_011", "user_016"],
    bookmarks: [],
    createdAt: "2026-11-30T08:15:00Z"
  },
  {
    id: "post_036",
    userId: "user_016",
    content: "A few outfit combinations from my recent design practice. Trying to mix comfortable everyday styles with a little traditional influence.",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000&q=80"
    },
    hashtags: "#fashioninspiration #outfitideas #fashionstudent",
    likes: ["user_006", "user_011", "user_015", "user_017", "user_018"],
    bookmarks: ["user_006", "user_018"],
    createdAt: "2026-11-29T14:35:00Z"
  },
  {
    id: "post_037",
    userId: "user_017",
    content: "Quick question: what is one subject you unexpectedly started enjoying after joining college? Mine has to be environmental chemistry.",
    media: null,
    hashtags: "#collegequestions #learning #studentdiscussion",
    likes: ["user_001", "user_009", "user_014", "user_019", "user_020"],
    bookmarks: ["user_014"],
    createdAt: "2026-11-28T16:00:00Z"
  },
  {
    id: "post_038",
    userId: "user_018",
    content: "Festival season is officially here! Helping with the decorations and performances has made this week so much more exciting. ✨",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1000&q=80"
    },
    hashtags: "#collegefestival #campuscelebrations #festiveseason",
    likes: ["user_006", "user_012", "user_016", "user_017", "user_020"],
    bookmarks: ["user_006", "user_016"],
    createdAt: "2026-11-27T18:30:00Z"
  },
  {
    id: "post_039",
    userId: "user_019",
    content: "Took part in a small campus cleanliness drive today. It's nice seeing students come together for something that makes our surroundings better. 🌱",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=1000&q=80"
    },
    hashtags: "#sustainability #campuscleanup #environment",
    likes: ["user_007", "user_017", "user_018", "user_020"],
    bookmarks: ["user_017"],
    createdAt: "2026-11-26T10:45:00Z"
  },
  {
    id: "post_040",
    userId: "user_020",
    content: "Currently reading a novel that I don't want to finish because I don't want the story to end. Has anyone else experienced this? 📚",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1000&q=80"
    },
    hashtags: "#readingtime #booklover #weekendreads",
    likes: ["user_002", "user_008", "user_010", "user_018", "user_019"],
    bookmarks: ["user_002", "user_008"],
    createdAt: "2026-11-25T16:20:00Z"
  },
  {
    id: "post_041",
    userId: "user_001",
    content: "A small reminder to myself: not every day needs to be productive. Sometimes taking a break and spending time with friends is exactly what you need.",
    media: null,
    hashtags: "#collegebalance #studentlife #everydaythoughts",
    likes: ["user_002", "user_003", "user_008", "user_017"],
    bookmarks: ["user_008"],
    createdAt: "2026-11-24T13:40:00Z"
  },
  {
    id: "post_042",
    userId: "user_003",
    content: "The canteen debate today: samosas or kachoris? Somehow we spent 20 minutes arguing about it. My vote is samosas. What about yours?",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=1000&q=80"
    },
    hashtags: "#canteenlife #fooddebate #collegefun",
    likes: ["user_001", "user_005", "user_010", "user_011", "user_015"],
    bookmarks: [],
    createdAt: "2026-11-23T11:35:00Z"
  },
  {
    id: "post_043",
    userId: "user_006",
    content: "Watched a beautiful live performance over the weekend. The dedication behind every little movement is something I admire so much.",
    media: null,
    hashtags: "#danceappreciation #performingarts #weekend",
    likes: ["user_004", "user_012", "user_016", "user_018"],
    bookmarks: ["user_012"],
    createdAt: "2026-11-22T17:10:00Z"
  },
  {
    id: "post_044",
    userId: "user_009",
    content: "Late-night playlist update: added a few ambient tracks for those long assignments. Somehow music makes even debugging feel a little less painful.",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1000&q=80"
    },
    hashtags: "#musicplaylist #latenightvibes #creativelife",
    likes: ["user_001", "user_002", "user_006", "user_012"],
    bookmarks: ["user_001", "user_006"],
    createdAt: "2026-11-21T20:05:00Z"
  },
  {
    id: "post_045",
    userId: "user_010",
    content: "Tried a new cold coffee recipe today. A little too much ice, maybe a little too much sugar, but honestly I'd make it again. 🧋",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1000&q=80"
    },
    hashtags: "#coldcoffee #foodexperiments #coffeelover",
    likes: ["user_003", "user_005", "user_006", "user_020"],
    bookmarks: ["user_020"],
    createdAt: "2026-11-20T12:45:00Z"
  },
  {
    id: "post_046",
    userId: "user_011",
    content: "Anyone interested in starting a morning fitness group? Nothing too intense, just some running, stretching and maybe breakfast afterwards.",
    media: null,
    hashtags: "#fitnesscommunity #morningroutine #campuslife",
    likes: ["user_003", "user_005", "user_007", "user_015"],
    bookmarks: ["user_005", "user_015"],
    createdAt: "2026-11-19T07:30:00Z"
  },
  {
    id: "post_047",
    userId: "user_012",
    content: "A few lines from my notebook today: the best conversations are often the ones that begin without a plan. Hope everyone is having a peaceful week.",
    media: null,
    hashtags: "#poetrycommunity #journaling #writing",
    likes: ["user_002", "user_004", "user_006", "user_008"],
    bookmarks: ["user_004", "user_008"],
    createdAt: "2026-11-18T15:50:00Z"
  },
  {
    id: "post_048",
    userId: "user_014",
    content: "Our group presentation went surprisingly well today! Everyone contributed something different, and the final result felt much better because of it.",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1000&q=80"
    },
    hashtags: "#groupwork #presentationday #collegeexperience",
    likes: ["user_001", "user_007", "user_009", "user_013", "user_017"],
    bookmarks: ["user_009"],
    createdAt: "2026-11-17T12:25:00Z"
  },
  {
    id: "post_049",
    userId: "user_018",
    content: "Throwback to our first dance practice this semester. We were all confused about the choreography, but look how far we've come! 😂❤️",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=1000&q=80"
    },
    hashtags: "#throwback #dancecrew #collegefriends",
    likes: ["user_006", "user_012", "user_016", "user_017", "user_020"],
    bookmarks: ["user_006", "user_016"],
    createdAt: "2026-11-16T17:35:00Z"
  },
  {
    id: "post_050",
    userId: "user_020",
    content: "End-of-semester question: what's one small thing from college this year that made you genuinely happy? Mine is all the random friendships that started with sharing a lunch table. ❤️",
    media: null,
    hashtags: "#collegeMemories #friendship #studentlife",
    likes: ["user_002", "user_008", "user_010", "user_018", "user_019"],
    bookmarks: ["user_002", "user_008"],
    createdAt: "2026-11-15T14:00:00Z"
  }
];

export default posts;