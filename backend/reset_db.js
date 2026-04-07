const { getDb } = require('./db');

async function resetDb() {
  try {
    const db = await getDb();
    
    console.log("Deleting all existing suggestions...");
    await db.run('DELETE FROM suggestions');
    
    console.log("Inserting the single specified card...");
    await db.run(
      'INSERT INTO suggestions (title, content, category, difficulty, year, tags) VALUES (?, ?, ?, ?, ?, ?)',
      [
        "প্রথম অধ্যায়: তথ্য ও যোগাযোগ প্রযুক্তি: বিশ্ব ও বাংলাদেশ প্রেক্ষিত",
        "এই অধ্যায়টি মূলত প্রযুক্তির বিবর্তন এবং মানব সভ্যতায় এর বহুমুখী প্রভাব নিয়ে কাজ করে। বিশেষ করে 'স্মার্ট বাংলাদেশ ২০৪১' ভিশন ঘোষণার পর থেকে এই অধ্যায়ের গুরুত্ব অনেক বৃদ্ধি পেয়েছে । বোর্ড পরীক্ষায় এই অধ্যায় থেকে গ্লোবাল ভিলেজের উপাদান, ভার্চুয়াল রিয়েলিটি এবং জেনেটিক ইঞ্জিনিয়ারিং এর মতো বিষয়গুলো থেকে প্রশ্ন আসার সম্ভাবনা সর্বাধিক ।",
        "Chapter 1",
        "সহজ",
        2026,
        "Smart Bangladesh, Global Village, VR, Genetics"
      ]
    );

    console.log("Database reset complete!");
    await db.close();
  } catch(e) {
    console.error(e);
  }
}
resetDb();
