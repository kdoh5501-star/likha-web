/* LIKHA Creator Guide — content.
   Each module plays its lesson video from lessonBase + id + ".mp4" (poster: same name .jpg).
   To replace a lesson with a recorded YouTube video, paste its video ID into `youtube` (e.g. youtube: "abc123XYZ").
   Everything else on the site is generated from this file. */
window.GUIDE = {
contact: "kdoh5501@gmail.com",
lessonBase: "assets/guide/lessons/",

modules: [
{
  id: "start", blurb: "The order flow, the PM, and what brings you more orders.", num: 1, nav: "Start here", mins: 8, youtube: null,
  practice: "Open your last client video. Write down: how long the brief was, how many questions you asked, how many revision rounds it took. That is your baseline.",
  links: [["LIKHA Creator Center","creator.html"]],
  title: "How LIKHA works",
  lead: "LIKHA is a marketplace. Korean clients order videos, and you edit them. You are not an employee waiting for tasks: your profile, your quality and your speed bring you orders.",
  sections: [
    { h: "Who this guide is for",
      html: `<p>You already edit videos for clients or for your own channel. You know your editing software. This guide does not teach you how to cut. It teaches you what <b>Korean clients</b> expect, how a LIKHA order runs, and how to deliver work that gets approved the first time.</p>` },
    { h: "The order flow",
      flow: [
        ["Order", "A client buys a package. You see the brief, the deadline and your fee before you accept."],
        ["Brief check", "Read everything. Ask questions in the first hours, not on the last day."],
        ["Draft v1", "Your first full version, delivered on time with the right specs."],
        ["Revisions", "The client asks for changes. The order shows how many rounds are included."],
        ["Delivery", "Final file, correct name, correct folder. The client approves."],
        ["Payout", "Your fee is released after approval. Rates and timing are shown in your Creator Center."]
      ] },
    { h: "Who you work with",
      html: `<div class="duo"><div class="card"><h4>The client</h4><p>A Korean business or YouTube channel. Most clients don’t speak English well, so they talk to a PM.</p></div><div class="card"><h4>The PM</h4><p>A LIKHA project manager. The PM translates the brief, answers your questions, checks your draft and passes on feedback.</p></div></div><p class="note">Talk to the PM, not directly to the client, unless the PM asks you to.</p>` },
    { h: "Three things that get you more orders",
      html: `<ol class="nums"><li><b>On time, every time.</b> A late video is a failed video, even if it looks great.</li><li><b>Approved at v1.</b> Fewer revision rounds means happier clients and better reviews.</li><li><b>A strong portfolio.</b> Your best three LIKHA videos become your shop window.</li></ol>` },
    { h: "A real brief, explained",
      brief: [
        ["Client","Aewol Bakery (bakery café brand, Jeju, Korea)"],
        ["Deliverable","1 YouTube Short, 9:16, 20–30 seconds"],
        ["Goal","Make Filipino viewers want to try the choco banana bread"],
        ["Source files","17 clips, logo, end card, brand characters (Drive folder)"],
        ["Must have","Hook in 2 s, English captions, Aewol logo end card"],
        ["Must not","Change the characters, use popular songs"],
        ["Reference","Two Aewol Shorts linked by the PM"],
        ["Deadline","v1 in 48 hours"]
      ],
      html: `<p class="note">Before you accept, check three things: can you meet the deadline, do you have every file, and is anything unclear. If something is missing, ask in the first hours.</p>` }
  ],
  script: ["Welcome. Who I am and why LIKHA exists: Korean clients, Filipino editors, one marketplace.","LIKHA is a market, not an employer. Your profile and reviews bring orders.","Walk through one real order from brief to payout (screen recording of the Creator Center).","The PM’s role. When to ask, how to ask.","The three habits: on time, approved at v1, strong portfolio.","What’s next: the Korean style module."]
},
{
  id: "style", blurb: "Hooks, top titles, tight cuts and six genres Korean clients order.", num: 2, nav: "Korean style", mins: 14, youtube: null,
  practice: "Pick one Korean Short from a channel in the genre table. Write down every cut time for the first 15 seconds. Count them. Then re-edit one of your own videos to match that rhythm.",
  links: [],
  title: "The Korean short-form standard",
  lead: "Korean viewers scroll fast and expect dense, energetic edits. A clean Western-style edit often feels slow and empty to them. Learn the rhythm first, then the genre.",
  sections: [
    { h: "Six rules Korean clients notice",
      grid: [
        ["Hook in 1–2 seconds", "Open on the most surprising line or image. No logo intro, no slow fade-in."],
        ["A fixed title at the top", "Most Korean Shorts keep a bold headline in the top area for the whole video. It tells the viewer why to stay."],
        ["Every spoken line captioned", "Korean viewers expect captions on all speech, synced to the word. Silence is the only gap."],
        ["Tight jump cuts", "Remove breaths, “umm”, pauses and repeated words. The talking feels continuous."],
        ["Punch-ins and sound effects", "A quick zoom on the key word, a short sound effect for a reaction. Used on purpose, not on every cut."],
        ["Music under the voice", "Voice always wins. Music is low and ends cleanly with the video."]
      ] },
    { h: "Genres you will edit",
      table: { head: ["Genre", "What matters most", "Avoid"], rows: [
        ["Mukbang and food", "Close sound of eating, reaction captions, steam and texture close-ups", "Covering the food with text"],
        ["Professional channels (tax, law, clinics)", "Clear key-point captions, info cards, a calm and trusted tone", "Silly sound effects, meme stickers"],
        ["Corporate promo", "The client’s brand guide, clean motion graphics, music that fits the brand", "Trendy effects that look cheap"],
        ["Product review", "B-roll close-ups, spec cards, before and after", "Long talking without visuals"],
        ["Event aftermovie", "Cuts on the beat, crowd energy, wide to close rhythm", "Repeating the same shot"],
        ["Brand character ads", "Characters exactly as the brand made them", "Changing a character’s face, colour or outfit"]
      ] } },
    { h: "Watch before you edit",
      html: `<p>Before any order, spend 15 minutes on the client’s own channel and on two or three channels the client names as references. Write down: how long each cut is, where captions sit, which font and colours, how the video ends. Copy that rhythm. If the client gave no reference, ask the PM for one.</p>` }
  ],
  script: ["Show the same clip edited two ways: Western-clean vs Korean-dense. Ask: which one keeps you watching?","The six rules, each with a 5-second example.","Genre tour with real examples from my past work: mukbang, professional, corporate, review, aftermovie, brand characters.","How to study a client’s channel in 15 minutes: the note template.","Homework: re-edit one of your old videos with the six rules."]
},
{
  id: "subtitles", blurb: "A copy-paste workflow, line rules and safe fonts.", num: 3, nav: "Korean subtitles", mins: 12, youtube: null,
  practice: "Take a 30-second Korean clip with a script. Auto-caption it, replace every line with the script, style it with the LIKHA preset and send it to yourself. Check it on your phone.",
  links: [["Premiere Pro: Speech to Text (Adobe)","https://www.adobe.com/products/premiere/explore/speech.html"],["CapCut desktop: Auto captions","https://capcut.com/desktop/captions-for-video"],["Pretendard font (free, OFL)","https://github.com/orioncactus/pretendard"],["Noto Sans KR (Google Fonts)","https://fonts.google.com/noto/specimen/Noto+Sans+KR"]],
  title: "Korean subtitles without reading Korean",
  lead: "You don’t need to read Korean to caption it correctly. You need a process that never lets a typo in. Most failed drafts fail here.",
  sections: [
    { h: "The golden rule",
      html: `<div class="callout"><b>Never type Korean by eye.</b> Always copy and paste from the client’s script or the PM’s subtitle file. One wrong letter in Korean can change the meaning or look unprofessional.</div>` },
    { h: "The subtitle workflow",
      steps: [
        "Get the source: the script, or an .srt subtitle file from the PM. No source? Ask before you start.",
        "Auto-caption to get timing (CapCut or Premiere speech-to-text, set to Korean).",
        "Replace the auto text line by line with the exact text from the script.",
        "Split long lines. Break only at a space, never inside a word.",
        "Style: one caption style for speech, one for emphasis, one for the top title.",
        "Final check: play the whole video once only watching the captions against the script."
      ] },
    { h: "Line rules",
      table: { head: ["Rule", "Shorts (9:16)", "Long-form (16:9)"], rows: [
        ["Characters per line", "About 12–16", "About 20–24"],
        ["Lines on screen", "1–2", "1–2"],
        ["End-of-line periods", "Usually none", "Usually none"],
        ["Keep ? and !", "Yes", "Yes"],
        ["Position", "Middle third, inside the safe zone", "Bottom, above the player bar"]
      ] } },
    { h: "Fonts you may use",
      html: `<p>Use the client’s brand font if they have one. If not, these free-for-commercial-use Korean fonts are safe:</p><ul class="pills"><li>Pretendard</li><li>Noto Sans KR</li><li>Black Han Sans</li><li>Do Hyeon</li><li>Jua</li><li>Gothic A1</li><li>Nanum Gothic</li></ul><p class="note">Fonts built into CapCut or downloaded from random sites may not allow commercial use. When in doubt, ask the PM.</p>` },
    { h: "Don’t change the words",
      html: `<p>Korean endings show politeness (for example <span lang="ko">~요</span> and <span lang="ko">~니다</span>). Never shorten, “fix” or translate the client’s words. If a line is too long, split it into two captions; don’t cut words out.</p>` },
    { h: "The LIKHA caption preset (1080 × 1920)",
      table: { head: ["Element", "Size", "Style", "Position"], rows: [
        ["Top title", "90–110 px, bold", "White text, black box or thick outline", "Top band, about y 180–420"],
        ["Speech caption", "64–80 px, bold", "White, 6–8 px black outline", "Middle third, about y 1150–1400"],
        ["Keyword highlight", "Same size", "Yellow or brand colour on 1–2 words", "Inside the speech caption"],
        ["Sound / reaction text", "80–120 px", "Fun font, short, 0.5–1 s on screen", "Near the person or object"]
      ] },
      html: `<p class="note">Keep all text between x 90 and x 990, and above y 1450: the bottom of the screen is covered by the app’s buttons and description.</p>` }
  ],
  script: ["Why subtitles fail: three real examples of wrong Korean captions (blurred client names).","Live demo: script + auto-caption + replace, in CapCut and Premiere.","How to split lines at spaces. Practice with five lines.","Installing the safe fonts. Building three caption presets.","The final caption-only check."]
},
{
  id: "brand", blurb: "What you must never change, and what music and footage are allowed.", num: 4, nav: "Brand rules", mins: 7, youtube: null,
  practice: "Ask the PM for the brand guide of your next client, or make one yourself from their channel: logo, 2–3 colours, fonts, do and don’t. Keep it in the order folder.",
  links: [["YouTube Audio Library (in YouTube Studio)","https://studio.youtube.com"]],
  title: "Client brands and copyright",
  lead: "A client trusts you with their logo, characters and reputation. Breaking a brand rule can cost the whole order, even if the edit is good.",
  sections: [
    { h: "Locked: never change",
      html: `<ul class="ticks no"><li>The logo: shape, colours, spacing</li><li>Brand characters: face, colours, outfit, body shape</li><li>Brand colours and brand fonts</li><li>Product names and prices in the script</li></ul>` },
    { h: "Free: your creative space",
      html: `<ul class="ticks yes"><li>Cut order and pacing</li><li>Transitions, zooms and motion</li><li>Caption animation inside the brand style</li><li>Music choice from licensed libraries</li></ul>` },
    { h: "Example: Aewol Bakery",
      html: `<p>Aewol Bakery has two official characters, Aewoli and Harubbang. When an editor uses AI to put them in a new scene, the result must look exactly like the original: same goggles, same tangerine hat, same face. If a generated image looks different, it is deleted, not used.</p>` },
    { h: "Music, footage and faces",
      table: { head: ["Item", "OK", "Not OK"], rows: [
        ["Music", "Client-provided, CapCut commercial library, YouTube Audio Library, paid stock", "Popular songs, TikTok trending audio in ads"],
        ["Footage and images", "Client files, licensed stock, your own shots", "Random Google or Pinterest images"],
        ["People’s faces", "People in the client’s footage", "Real people from the internet, celebrities"],
        ["Characters", "The client’s own characters", "Famous cartoon or game characters"]
      ] } }
  ],
  script: ["What a brand guide is. Show two real brand guides.","Locked vs free: quick quiz with 6 examples.","Case study: Aewol Bakery characters, good vs rejected AI images.","Music and footage licensing in 3 minutes."]
},
{
  id: "delivery", blurb: "Export settings, file names, handover and revisions.", num: 5, nav: "Delivery", mins: 9, youtube: null,
  practice: "Build your export preset once in your editor and name it LIKHA_Shorts_1080x1920. Export a test file, check its loudness, and note the file size.",
  links: [["Best Premiere Pro export settings for YouTube (Adobe)","https://www.adobe.com/creativecloud/video/hub/features/best-premiere-pro-export-settings-youtube.html"],["Loudness Meter settings (Adobe)","https://helpx.adobe.com/premiere/desktop/add-audio-effects/apply-audio-effects/edit-loudness-meter-settings.html"],["Loudness for YouTube (Frame.io workflow guide)","https://workflow.frame.io/guide/loudness-for-youtube"]],
  title: "Export, naming and handover",
  lead: "A perfect edit with the wrong size, a 2 GB file or a locked Drive link is still a failed delivery. Use the same settings every time.",
  sections: [
    { h: "Export settings",
      table: { head: ["Setting", "Shorts / Reels / TikTok", "YouTube long-form"], rows: [
        ["Resolution", "1080 × 1920", "1920 × 1080 (4K only if asked)"],
        ["Frame rate", "Same as footage, usually 30", "Same as footage"],
        ["Format", "MP4, H.264", "MP4, H.264"],
        ["Bitrate", "16–20 Mbps", "16–24 Mbps"],
        ["Audio", "AAC, 48 kHz", "AAC, 48 kHz"],
        ["Loudness", "About −14 LUFS, peaks under −1 dB", "About −14 LUFS, peaks under −1 dB"]
      ] } },
    { h: "File names",
      html: `<p class="code">Client_Project_v01_YYMMDD.mp4</p><p>Example: <code>AewolBakery_ChocoBanana_v02_261203.mp4</code>. Raise the version number every time you send a new file. Never send <code>final_final2.mp4</code>.</p>` },
    { h: "How to hand over",
      steps: [
        "Upload to the order’s Google Drive folder (the PM shares it with you).",
        "Check sharing: the PM must be able to open it without asking.",
        "Post the link in the order chat with a two-line note: what this version is and what changed.",
        "Keep your project file and all sources for at least 30 days after approval."
      ] },
    { h: "Revisions",
      html: `<p>Read all feedback first, then fix everything in one pass. Reply with a short list: each comment and what you did. If you disagree with a request, say why once, politely, then do what the client decides.</p>` },
    { h: "Preset in your editor",
      grid: [
        ["Premiere Pro", "Export › Format H.264 › Preset “YouTube 1080p Full HD” › set frame size to 1080 × 1920 for Shorts › Bitrate VBR 2-pass, target 16 › Save preset."],
        ["CapCut desktop", "Export › Resolution 1080p › Frame rate 30 › Bit rate “Higher” › Format MP4 › Codec H.264."],
        ["DaVinci Resolve", "Deliver › Custom › MP4, H.264 › 1080 × 1920 › Quality 16,000 Kb/s › Fairlight target loudness −14 LUFS."],
        ["Check loudness", "Premiere: add Loudness Meter to the mix track, YouTube preset (−14 LUFS). Fix with Match Loudness before export."]
      ] }
  ],
  script: ["Export presets: build them once in Premiere and CapCut, then never think about it again.","Loudness in 2 minutes: how to check −14 LUFS.","Naming and versioning. Live demo of a delivery message.","How to handle a revision list."]
},
{
  id: "qc", blurb: "An interactive checklist to run on every version.", num: 6, nav: "QC checklist", mins: 4, youtube: null,
  practice: "Run the checklist on your last delivered video. Every unticked item is a habit to fix this week.",
  links: [],
  title: "Before you send: the QC checklist",
  lead: "Run this list on every version, every time. Tick each item while you watch the video from start to end. Your ticks stay on this device.",
  qc: [
    ["Format", ["Correct size: 1080 × 1920 or 1920 × 1080", "No black bars, every clip fills the frame", "Correct frame rate, no stutter"]],
    ["Story", ["Hook in the first 2 seconds", "No dead air or long pauses", "Ending is clean: logo or end card as asked"]],
    ["Captions", ["Every spoken line captioned and in sync", "Korean copied from the script, no typing by eye", "Lines break at spaces, inside the safe zone"]],
    ["Sound", ["Voice clear over music", "Loudness about −14 LUFS, no clipping", "Music fades out, no sudden cut"]],
    ["Brand", ["Logo, colours and characters unchanged", "All music, fonts and footage licensed"]],
    ["Delivery", ["File named Client_Project_vXX_YYMMDD", "Drive link opens without a request", "Delivery note says what changed"]]
  ],
  sections: [],
  script: ["Walk through the checklist on a real draft that fails three items.","Show how to watch once for picture, once for captions, once for sound."]
},
{
  id: "messages", blurb: "Seven ready-to-copy messages for your PM.", num: 7, nav: "Messages", mins: 5, youtube: null,
  practice: "Save the seven templates in your phone notes with your own PM name filled in.",
  links: [],
  title: "Message templates for the PM",
  lead: "Short, clear and polite. Copy a template, fill the brackets, send. Good communication is half of a five-star review.",
  templates: [
    ["Accept an order", "Hi [PM name], I accepted [order name]. I’ve read the brief and I’ll send v1 by [date, time PH]. I’ll message you if anything is unclear."],
    ["Ask a question", "Hi [PM name], quick question on [order name] before I continue: [your question]. Until I hear back, I’ll work on [another part] so the deadline is safe."],
    ["Missing files", "Hi [PM name], for [order name] I’m missing [file: script / logo / subtitle file]. Could you share it? Everything else is ready to start."],
    ["Deliver v1", "Hi [PM name], v1 of [order name] is ready: [Drive link]. Length [00:00], 1080 × 1920. Notes: [one or two lines]. Happy to adjust anything."],
    ["Revisions done", "Hi [PM name], v[number] is uploaded: [Drive link]. Changes: 1) [change] 2) [change] 3) [change]. Please let me know if anything else is needed."],
    ["Need more time", "Hi [PM name], I’m sorry, I need more time on [order name] because [short reason]. I can deliver by [new date, time]. Is that okay for the client?"],
    ["Can’t take an order", "Hi [PM name], thank you for thinking of me. I can’t take [order name] this time because [reason]. I’m available again from [date]."]
  ],
  sections: [
    { h: "Korean words you’ll hear",
      table: { head: ["Korean", "Say it", "Meaning"], rows: [
        ["자막", "jamak", "Captions / subtitles"],
        ["컷편집", "keot-pyeonjip", "Rough cut: removing pauses and mistakes"],
        ["효과음", "hyogwa-eum", "Sound effects"],
        ["썸네일", "sseomneil", "Thumbnail"],
        ["시안", "si-an", "Draft version for review"],
        ["수정", "sujeong", "Revision / fix"],
        ["최종", "choejong", "Final version"],
        ["레퍼런스", "repeoreonseu", "Reference video to copy the style of"],
        ["후킹", "hoo-king", "The hook at the start"],
        ["마감", "magam", "Deadline"]
      ] },
      html: `<p class="note">PMs and clients often mix these into English messages. “시안 please by Friday” means “send the draft by Friday”.</p>` }
  ],
  script: ["Why short messages win. Show a bad and a good message side by side.","The seven templates and when to use each."]
},
{
  id: "ai", blurb: "Where AI helps, where it’s not allowed, and what to disclose.", num: 8, nav: "AI workflow", mins: 6, youtube: null,
  practice: "Ask an AI tool for 10 hooks for the Aewol Bakery Short. Pick 2, explain in one line why, and send them to the PM before you edit.",
  links: [],
  title: "Using AI the LIKHA way",
  lead: "AI makes you faster. It never replaces your judgement, and it never touches a client’s brand or words without permission.",
  sections: [
    { h: "Good uses",
      grid: [
        ["Timing captions", "Auto-captions for timing, then replace the text with the script."],
        ["Ideas and hooks", "Ask Gemini or ChatGPT for hook ideas, then choose and adapt."],
        ["Clean-up", "Noise removal, background removal, upscaling a low-quality client clip."],
        ["Extra visuals", "Simple backgrounds or B-roll images when the client agrees."]
      ] },
    { h: "Not allowed",
      html: `<ul class="ticks no"><li>Changing the client’s script or Korean text with AI</li><li>Generating real people’s faces or cloning a voice without written permission</li><li>Recreating famous characters, logos or other brands</li><li>Changing brand characters (see Brand rules)</li><li>Uploading a client’s private files to tools that keep or share them</li></ul>` },
    { h: "Always tell the PM",
      html: `<p>If any visible part of the video was made with AI (an image, a background, a voice), say so in your delivery note. Clients don’t mind AI. They mind surprises.</p>` }
  ],
  script: ["My AI toolkit for editing, in one screen.","Live: generating a hook list and choosing one.","Where AI gets editors in trouble: three real risks."]
},
{
  id: "levels", blurb: "Portfolio review, the paid test, scoring and levels.", num: 9, nav: "Test & levels", mins: 6, youtube: null,
  practice: "Prepare your 3 portfolio videos: one Short, one talking-head edit, one brand or product video. Upload them to Drive with sharing set to “Anyone with the link”.",
  links: [],
  title: "The test and your level",
  lead: "Every editor starts with a portfolio review and a paid test. Your level decides which orders you can see.",
  sections: [
    { h: "How to join",
      flow: [
        ["Portfolio", "Send 3 of your best videos and your editing software."],
        ["Review", "We check your portfolio first. Not everyone gets a test."],
        ["Paid test", "Edit a short video for a real brand (Aewol Bakery) with our resources. The test is paid: ₱500."],
        ["Level", "You get your starting level and your Creator Center access."]
      ] },
    { h: "How tests and orders are scored",
      table: { head: ["Area", "What we look at"], rows: [
        ["Hook", "Does the first 2 seconds stop the scroll?"],
        ["Story", "Clear order, no dead air, clean ending"],
        ["Captions", "Correct Korean, timing, style, safe zone"],
        ["Sound", "Voice clarity, music level, loudness"],
        ["Brand", "Brand rules and licensing followed"],
        ["Delivery", "Specs, naming, on time, clear note"]
      ] },
      html: `<p class="note">Each area is scored 1 to 5, for a total out of 30.</p>` },
    { h: "Levels",
      grid: [
        ["Creator", "Passed the test. Simple Shorts and single-video orders."],
        ["Pro", "Consistent approvals at v1 and on-time delivery. Series, brand and long-form orders."],
        ["Lead", "Top quality and reliability. Large projects, first look at new clients, helps review tests."]
      ] }
  ],
  script: ["What we look for in a portfolio.","Watch me score a sample test with the six areas.","How to move from Creator to Pro."]
}
],

faq: [
  ["Do I need to speak Korean?", "No. You need to follow the Korean subtitle workflow exactly. The PM handles language questions."],
  ["Which software can I use?", "Any professional editor: Premiere Pro, DaVinci Resolve, Final Cut Pro or CapCut desktop. A computer is strongly recommended. Phone-only editing is not accepted for most orders."],
  ["How much will I earn?", "Each order shows your fee before you accept it. Rates depend on the package and your level."],
  ["How do I get paid?", "Your fee is released after the client approves. Payout methods and timing are shown in your Creator Center."],
  ["What if the client asks for more revisions than the order includes?", "Tell the PM. Extra rounds are handled by LIKHA with the client, not by you alone."],
  ["Can I use LIKHA videos in my own portfolio?", "Only after the video is published by the client, and only if the PM confirms the client allows it."],
  ["What happens if I miss a deadline?", "Tell the PM as early as possible. Missed deadlines without notice can lower your level or pause your orders."],
  ["Who do I contact?", "Your PM in the order chat. For joining LIKHA or the test, email kdoh5501@gmail.com."]
]
};
