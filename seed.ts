import {
  Dialect,
  LessonCategory,
  PrismaClient,
  QuizType,
} from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.upsert({
    where: { id: "seed-taichung-learner" },
    update: {},
    create: {
      id: "seed-taichung-learner",
      name: "雅雯",
      preferredDialect: Dialect.SIXIAN,
      streakDays: 5,
      lastCheckInDate: new Date("2026-12-06T00:00:00.000Z"),
    },
  });

  const lessons = [
    {
      title: "辦公室早安寒暄",
      category: LessonCategory.WORKPLACE,
      transcriptHakka: "早！你食飽吂？今晡日愛開會無？",
      transcriptMandarin: "早安！你吃飽了嗎？今天要開會嗎？",
      sixianPinyin: "zoˋ! ngiˇ siidˋ bauˋ mangˇ? gimˊ buˊ ngidˋ oiˋ koiˊ fi voiˇ?",
      dapuPinyin: "zhoˋ! ngiˇ shidˋ bauˋ mangˇ? gimˊ buˊ ngidˋ oiˋ koiˊ fiˇ voiˇ?",
    },
    {
      title: "午休買便當",
      category: LessonCategory.WORKPLACE,
      transcriptHakka: "你愛食麼个？𠊎去買便當，順續幫你買一份。",
      transcriptMandarin: "你想吃什麼？我去買便當，順便幫你買一份。",
      sixianPinyin: "ngiˇ oiˋ siidˋ maˇ geˊ? ngaiˇ hiˋ maiˊ pien tongˊ, sunˋ siidˋ bongˊ ngiˇ maiˊ idˋ funˊ.",
      dapuPinyin: "ngiˇ oiˋ shidˋ maˇ geˊ? ngaiˇ hiˋ maiˊ pienˇ dongˊ, shunˋ shidˋ bongˊ ngiˇ maiˊ idˋ funˊ.",
    },
    {
      title: "下班前確認進度",
      category: LessonCategory.WORKPLACE,
      transcriptHakka: "這份資料今晡日做得整理好無？𠊎下班前提分你。",
      transcriptMandarin: "這份資料今天可以整理好嗎？我下班前交給你。",
      sixianPinyin: "liaˋ funˊ ziˊ liauˇ gimˊ buˊ ngidˋ zoˋ dedˋ chingˇ liˋ hoˋ moˇ? ngaiˇ haˊ banˊ qienˊ tiˊ bunˊ ngiˇ.",
      dapuPinyin: "liaˋ funˊ ziiˇ liauˇ gimˊ buˊ ngidˋ zoˋ dedˋ chinˇ liˋ hoˋ moˇ? ngaiˇ haˊ banˊ cienˊ tiˊ bunˊ ngiˇ.",
    },
    {
      title: "市場買菜問價",
      category: LessonCategory.LIFE,
      transcriptHakka: "頭家，這兜青菜仰般賣？兩斤有較平無？",
      transcriptMandarin: "老闆，這些青菜怎麼賣？買兩斤可以便宜一點嗎？",
      sixianPinyin: "teuˇ gaˊ, liaˋ deuˊ qiangˊ coiˋ ngiongˋ banˊ maiˋ? liongˋ ginˊ iuˊ kaˋ piangˇ moˇ?",
      dapuPinyin: "teuˇ gaˊ, liaˋ deuˊ ciangˊ coiˋ ngiongˋ banˊ maiˋ? liongˋ ginˊ iuˊ kaˋ piangˇ moˇ?",
    },
    {
      title: "搭高鐵去臺北出差",
      category: LessonCategory.LIFE,
      transcriptHakka: "𠊎愛坐高鐵去臺北開會，車票在手機項買好吔。",
      transcriptMandarin: "我要搭高鐵去臺北開會，車票已經在手機上買好了。",
      sixianPinyin: "ngaiˇ oiˋ coˊ goˊ tiedˋ hiˋ toiˇ bedˋ koiˊ fi, chaˊ piauˋ coiˊ suˊ giˇ hongˊ maiˊ hoˋ eˋ.",
      dapuPinyin: "ngaiˇ oiˋ coˊ goˊ tiedˋ hiˋ toiˇ bedˋ koiˊ fiˇ, chaˊ piauˋ coiˊ suˊ giˇ hongˊ maiˊ hoˋ eˇ.",
    },
  ];

  for (const lesson of lessons) {
    await prisma.dailyLesson.upsert({
      where: { title: lesson.title },
      update: lesson,
      create: lesson,
    });
  }

  const words = [
    { mandarinKeyword: "加班", hakkaWord: "加班", sixianPinyin: "gaˊ banˊ", dapuPinyin: "gaˊ banˊ", exampleSentence: "今晡日愛加班，會較晏轉屋家。" },
    { mandarinKeyword: "股票", hakkaWord: "股票", sixianPinyin: "guˊ piauˋ", dapuPinyin: "guˊ piauˋ", exampleSentence: "佢逐日食晝時節都會看股票。" },
    { mandarinKeyword: "高鐵", hakkaWord: "高鐵", sixianPinyin: "goˊ tiedˋ", dapuPinyin: "goˊ tiedˋ", exampleSentence: "坐高鐵去臺北，兩點鐘就到吔。" },
    { mandarinKeyword: "便當", hakkaWord: "便當", sixianPinyin: "pien tongˊ", dapuPinyin: "pienˇ dongˊ", exampleSentence: "𠊎在公司附近買一個便當。" },
    { mandarinKeyword: "市場", hakkaWord: "市場", sixianPinyin: "shiˇ chongˇ", dapuPinyin: "shiˇ chongˇ", exampleSentence: "阿姆朝晨去市場買菜。" },
  ];
  for (const word of words) {
    await prisma.dictionaryItem.upsert({
      where: { mandarinKeyword: word.mandarinKeyword },
      update: word,
      create: word,
    });
  }

  const questions = [
    { type: QuizType.LISTENING, questionText: "聽到「今晡日愛加班」，意思是什麼？", options: ["今天要加班", "今天要買菜", "明天要開會"], correctAnswer: "今天要加班", explanation: "「今晡日」是今天，「愛」在此表示要。" },
    { type: QuizType.ORTHOGRAPHY, questionText: "「高鐵」的四縣腔拼音是哪一個？", options: ["goˊ tiedˋ", "goˊ tienˋ", "gauˊ tiedˋ"], correctAnswer: "goˊ tiedˋ", explanation: "高鐵四縣腔拼音為 goˊ tiedˋ。" },
    { type: QuizType.READING, questionText: "「𠊎去市場買菜」的意思是？", options: ["我去市場買菜", "我在公司開會", "我搭車去臺北"], correctAnswer: "我去市場買菜", explanation: "「𠊎」是我，「市場」是市場，「買菜」是買菜。" },
    { type: QuizType.LISTENING, questionText: "「食飽吂？」是在問什麼？", options: ["吃飽了嗎？", "下班了嗎？", "買好了嗎？"], correctAnswer: "吃飽了嗎？", explanation: "「食飽吂」是客語常見的問候語。" },
    { type: QuizType.READING, questionText: "「車票在手機項買好吔」表示什麼？", options: ["車票已在手機上買好", "手機車票不見了", "還沒買到車票"], correctAnswer: "車票已在手機上買好", explanation: "「項」表示上面，「吔」表示事情已完成。" },
  ];
  for (const [index, question] of questions.entries()) {
    await prisma.quizQuestion.upsert({
      where: { id: `seed-quiz-${index + 1}` },
      update: question,
      create: { id: `seed-quiz-${index + 1}`, ...question },
    });
  }

  const posts = [
    "今晡日學會講「早安」，明朝來公司試講看！",
    "午休用客語問同事愛食麼个，講著就有趣。",
    "逐日學一條，連續五日打卡成功！",
    "市場買菜試講客語，頭家聽著笑咪咪。",
    "坐高鐵出差路項，來複習一擺拼音。",
  ];
  for (const [index, content] of posts.entries()) {
    await prisma.communityPost.upsert({
      where: { id: `seed-post-${index + 1}` },
      update: { content, streakBadge: user.streakDays },
      create: { id: `seed-post-${index + 1}`, userId: user.id, content, streakBadge: user.streakDays },
    });
  }

  console.info("Seeded Hakka-Spark with 5 lessons, 5 words, 5 quizzes, and 5 community posts.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => prisma.$disconnect());
