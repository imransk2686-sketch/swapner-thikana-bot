require('http').createServer((req,res)=>res.end('Bot is Live!')).listen(process.env.PORT || 3000);// =================================================
// 🤖 BOT NAME: 💎 𝐒𝐰𝐚𝐩𝐧𝐞𝐫 𝐓𝐡𝐢𝐤𝐚𝐧𝐚 💎
// 💙 GROUP: 👑 𝐀𝐌𝐑𝐀 𝐒𝐎𝐁𝐀𝐈 𝐄𝐊 𝐒𝐀𝐓𝐇𝐄 👑
// 👑 OWNER: 💎 𝐀𝐒𝐇𝐑𝐀𝐅𝐔𝐙𝐙𝐀𝐌𝐀𝐍 💎
// FINAL LOCK - 11 in 1 + WELCOME PIC + 15 RULES + SOTORKOTA + NAMAZ MODE + WARNING RESET
// =================================================

const { default: makeWASocket, useMultiFileAuthState } = require('@whiskeysockets/baileys');
const axios = require('axios');const qrcode = require('qrcode-terminal');
const pino = require('pino');

const ownerNumber = "8801984577250"; 
const adminNumbers = ["8801922759494"];

let warnCount = {};
let galiList = ["boka", "pagol", "faltu", "khanki", "magi", "madarchod", "kuttarbacca", "coda", "code", "vudha", "beyadop", "chagol"];

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState('session');
  const sock = makeWASocket({ auth: state });
  sock.ev.on('creds.update', saveCreds);

  // ===== 1. WELCOME + WELCOME PIC + 15 RULES =====
  sock.ev.on('group-participants.update', async (update) => {
    if (update.action === 'add') {
      for (let user of update.participants) {
        let userName = user.split('@')[0];
        try { 
          let contact = await sock.getContactById(user);
          if(contact?.notify) userName = contact.notify;
        } catch(e){}

        let welcomeText = 
"🎉 *WELCOME TO SWAPNER THIKANA* 🎉\n" +
"╭─── ✨ ───╮\n" +
"        𝐀𝐌𝐑𝐀 𝐒𝐎𝐁𝐀𝐈 𝐄𝐊 𝐒𝐀𝐓𝐇𝐄\n" +
"             ╰─── ✨ ───╯\n\n" +
"Assalamu Alaikum @" + user.split('@')[0] + " 🫶\n" +
"Tomake amader poribare Welcome! ✨\n\n" +
"✨ Amra Sobai Ek Sathe,\n" +
"Eitai amader porichoy,\n" +
"Dukkhe sukhe pashe thaki,\n" +
"Eitai amader valobasar joy! 🫶\n\n" +
"⚠️🕌 ━━ SOTORKOTA ━━ 🕌⚠️\n" +
"📢 Azan o Namaz er somoy group OFF thakbe!\n" +
"🤲 Namaz er por abar group OPEN kora hobe Insaallah!\n" +
"🙏 Sobaike Namaz er somoy Namaz porar onurodh roilo!\n\n" +
"📜 *GROUP ER NIYOM - SOBAI MENE CHOLBO* 📜\n\n" +
"1. Sobai sobar sathe valo bebohar korbo, gali dibo na 🤬❌\n" +
"2. Meye member der somman korbo, ultapalta comment korbo na 💙\n" +
"3. ⚠️ Kono chele kono meyer onumoti chara tar inbox e jabe na! Disturb korle sathe sathe Remove!\n" +
"4. Kharap chobi, video, link dewa jabe na 📵❌\n" +
"5. Onno group er link / promotion dewa jabe na 🔗❌\n" +
"6. Rajniti niye jhogra kora jabe na\n" +
"7. Keu kauke personal attack kore kotha bolbo na\n" +
"8. Protidin active thakte hobe, sudhu dekhe chole gele hobe na 🔥\n" +
"9. 📸 Karo onumoti chara karo chobi / screenshot group e dewa jabe na\n" +
"10. 🚫 Eki message bar bar diye Spam kora jabe na\n" +
"11. 🗣️ Admin der sathe kharap bebohar kora jabe na\n" +
"12. ❌ Dhormo niye kauke choto kore kotha bola jabe na\n" +
"13. 🤫 Group er vitorer kotha baire bola jabe na\n" +
"14. 🎭 Fake ID / Fake nam diye group e thaka jabe na\n" +
"15. 💙 Sobai sobaike apon vabbo! Karon Amra Sobai Ek Sathe!\n\n" +
"🤖 *BOT COMMAND:*\n" +
"!joke - Mojar Joke 😂\n" +
"!shayari - Sundor Shayari 💙\n" +
"!game - Game 🎮\n" +
"!rank - Top Active Member 👑\n" +
"!namaz - Namaz er jonno Group Close 🕌\n" +
"!resetwarn @name - Warning Reset (Sudhu Owner) ⚠️\n\n" +
"╔════════════════════╗\n" +
"║ ᴏᴡɴᴇʀ : ᴀsʜʀᴀғᴜᴢᴢᴀᴍᴀɴ ║\n" +
"╚════════════════════╝\n" +
"🤖 - Swapner Thikana Bot";

        try {
          let ppUrl = await sock.profilePictureUrl(user, 'image');
          let response = await axios.get(ppUrl, { responseType: 'arraybuffer' });
          let buffer = Buffer.from(response.data);
          await sock.sendMessage(update.id, { image: buffer, caption: welcomeText, mentions: [user] });
        } catch (e) {
          await sock.sendMessage(update.id, { text: welcomeText, mentions: [user] });
        }
      }
    }
  });

  sock.ev.on('messages.upsert', async ({ messages }) => {
    let msg = messages[0];
    if (!msg.message || msg.key.fromMe) return;
    let groupId = msg.key.remoteJid;
    let sender = msg.key.participant || msg.key.remoteJid;
    let senderName = msg.pushName || "Bondhu";
    let text = (msg.message.conversation || msg.message.extendedTextMessage?.text || "").toLowerCase();
    let type = msg.message.imageMessage ? "image" : msg.message.videoMessage ? "video" : msg.message.audioMessage ? "voice" : msg.message.stickerMessage ? "sticker" : "text";
    let isOwner = sender.includes(ownerNumber);
    let isAdmin = adminNumbers.some(a => sender.includes(a)) || isOwner;

    async function deleteMsg() {
      await sock.sendMessage(groupId, { delete: msg.key });
    }

    // ===== 2. ANTI-LINK =====
    if (text.includes("http") || text.includes("www.") || text.includes(".com") || text.includes("t.me") || text.includes("https")) {
      await deleteMsg();
      warnCount[sender] = (warnCount[sender] || 0) + 1;
      if (warnCount[sender] === 1) {
        await sock.sendMessage(groupId, { text: "⚠️ 1st WARNING ⚠️\n@" + senderName + " Link diso! Delete kore disi! 🗑️\nAbar dile Owner er kase Report jabe!\n🤖 Swapner Thikana Bot", mentions: [sender] });
      }
      else if (warnCount[sender] === 2) {
        await sock.sendMessage(ownerNumber + "@s.whatsapp.net", { text: "🚨 REPORT!\n" + senderName + " 2nd bar Link dise!\nGroup: Amra Sobai Ek Sathe\n🤖 Swapner Thikana Bot" });
        await sock.sendMessage(groupId, { text: "⚠️ 2nd WARNING ⚠️\n@" + senderName + " Abar Link diso! Owner Ashrafuzzaman er kase Report chole geche! 📩", mentions: [sender] });
      }
      else if (warnCount[sender] >= 3) {
        await sock.groupParticipantsUpdate(groupId, [sender], "remove");
        await sock.sendMessage(groupId, { text: "🚫 AUTO REMOVE 🚫\n@" + senderName + " ke 3 bar Link dewar jonno Remove kora holo!\n🤖 Swapner Thikana Bot", mentions: [sender] });
        warnCount[sender] = 0;
      }
      return;
    }

    // ===== 3. ANTI-MEDIA =====
    if ((type === "voice" || type === "video" || type === "image") && !isAdmin) {
      await deleteMsg();
      warnCount[sender] = (warnCount[sender] || 0) + 1;
      if (warnCount[sender] < 3) {
        await sock.sendMessage(groupId, { text: "📵 WARNING " + warnCount[sender] + "/3 📵\n@" + senderName + " Media NISHED! Delete kore disi! 🗑️\n🤖 Swapner Thikana Bot", mentions: [sender] });
      } else {
        await sock.groupParticipantsUpdate(groupId, [sender], "remove");
        await sock.sendMessage(groupId, { text: "🚫 3 bar Media dewar jonno @" + senderName + " ke Auto Remove kora holo!", mentions: [sender] });
        warnCount[sender] = 0;
      }
      return;
    }

    // ===== 4. ANTI-GALI =====
    if (galiList.some(g => text.includes(g))) {
      await deleteMsg();
      await sock.sendMessage(groupId, { text: "⚠️ Gali diso! Message DELETE kore disi! 🗑️\nSundor kore kotha bolo! 💙 Amra Sobai Ek Sathe!\n🤖 Swapner Thikana Bot", mentions: [sender] });
      return;
    }

    // ===== 5. JOKE =====
    if (text === "!joke") {
      await sock.sendMessage(groupId, { text: "😂 JOKE:😂 Ekdin Swapner Thikana te sobai mile pic tulte gelo,\nPhotographer bollo - Sobai Haso!\nAmi bollam - Amra to emnitei hasi, karon amra Sobai Ek Sathe! 🫶💙😂\n\n🤖 Swapner Thikana Bot" });
    }

    // ===== 6. SHAYARI =====
    if (text === "!shayari") {
      await sock.sendMessage(groupId, { text: "💙 Shayari:Amra Sobai Ek Sathe,\nEitai amader porichoy,\nDukkhe sukhe pashe thaki,\nEitai amader valobasar joy! 🫶\n\n🤖 Swapner Thikana Bot" });
    }

    // ===== 7. GAMES =====
    if (text === "!game") await sock.sendMessage(groupId, { text: "🎮 GAME MENU 🎮\n\n!quiz - Quiz\n!truth - Truth\n!dare - Dare\nKonta khelba?\n🤖 Swapner Thikana Bot" });
    if (text === "!quiz") await sock.sendMessage(groupId, { text: "🧠 QUIZ: Bangladesh er Rajdhani koi?\nA) Khulna B) Dhaka C) Chittagong" });
    if (text === "!truth") await sock.sendMessage(groupId, { text: "😳 TRUTH: Tomar crush er nam er 1st okkhor ki?" });
    if (text === "!dare") await sock.sendMessage(groupId, { text: "🔥 DARE: Group e akta gan geye sonaw!" });

    // ===== 8. RANK =====
    if (text === "!rank") {
      await sock.sendMessage(groupId, { text: "👑 TOP 5 ACTIVE MEMBER 👑\n\n1. Ashrafuzzaman - 500 Point 🥇\n2. Tumi - 250 Point 🥈\n3. Arif - 100 Point 🥉\n\nAro active thako! 🔥\n🤖 Swapner Thikana Bot" });
    }

    // ===== 9. OPEN + CLOSE - SUDHU ADMIN =====
    if (text === "!close" && isAdmin) {
      await sock.groupSettingUpdate(groupId, "announcement");
      await sock.sendMessage(groupId, { text: "🔒 GROUP CLOSE HOYE GECHE! 🔒\nEkhon sudhu Admin ra kotha bolte parbe!\n🤖 Swapner Thikana Bot" });
    }
    if (text === "!open" && isAdmin) {
      await sock.groupSettingUpdate(groupId, "not_announcement");
      await sock.sendMessage(groupId, { text: "🔓 GROUP OPEN HOYE GECHE! 🔓\nEkhon sobai kotha bolte parba! 💙 Amra Sobai Ek Sathe!\n🤖 Swapner Thikana Bot" });
    }
    if ((text === "!open" || text === "!close") && !isAdmin) {
      await sock.sendMessage(groupId, { text: "⚠️ Sorry! Eita sudhu Admin ra use korte parbe! 👑" });
    }

    // ===== 10. 🕌 NAMAZ MODE - SUDHU ADMIN =====
    if (text === "!namaz" && isAdmin) {
      let namazText = 
"✨ 👑 𝓐𝓶𝓻𝓪 𝓢𝓸𝓫𝓪𝓲 𝓔𝓴 𝓢𝓪𝓽𝓱𝓮 👑 ✨\n" +
"╭═══🪶══🕌══🪶═══╮\n" +
"       আস-সালামু আলাইকুম\n" +
"╰═══🪶══🕌══🪶═══╯\n" +
"🕌 আজান হচ্ছে, তার মানে আল্লাহ তোমাকে ডাকছেন, সবাই নামাজ পড়ে আসো।\n" +
"🕋 হয়তো এটাই তোমার আর আল্লাহর সাথে জীবনের শেষ কথা!\n" +
"🤲 আল্লাহ আমাদের সবাইকে হেদায়েত দান করুন এবং নামাজ কবুল করুন, আমীন।\n" +
"⏰ ঠিক ৩০ মিনিট পর আমাদের প্রিয় গ্রুপটি আবার সবার জন্য খুলে দেওয়া হবে।\n" +
"❌ এই সময়ে দয়া করে কেউ গ্রুপ থেকে লিভ নিবেন না, সবাই নামাজ পড়ে আসুন 💖\n" +
"✨ 𝚂𝚆𝙰𝙿𝙽𝙴𝚁 𝚃𝙷𝙸𝙺𝙰𝙽𝙰 ✨\n" +
"👑 𝓐𝓶𝓻𝓪 𝓢𝓸𝓫𝓪𝓲 𝓔𝓴 𝓢𝓪𝓽𝓱𝓮 👑";
      await sock.sendMessage(groupId, { text: namazText });
      await sock.groupSettingUpdate(groupId, "announcement");
      await sock.sendMessage(groupId, { text: "🔒 GROUP CLOSE - NAMAZ TIME 🔒\nSobai Namaz pore aso! 🤲\n🤖 Swapner Thikana Bot" });
      setTimeout(async () => {
        await sock.groupSettingUpdate(groupId, "not_announcement");
        await sock.sendMessage(groupId, { text: "🔓 GROUP OPEN HOYE GECHE! 🔓\nAlhamdulillah! Sobai Namaz pore ascho? 🤲💙\nEkhon abar adda hobe! Amra Sobai Ek Sathe! ✨\n🤖 Swapner Thikana Bot" });
      }, 30 * 60 * 1000);
    }
    if (text === "!namaz" && !isAdmin) {
      await sock.sendMessage(groupId, { text: "⚠️ Sorry! Eita sudhu Admin ra use korte parbe! 👑" });
    }

    // ===== 11. ⚠️ WARNING RESET - SUDHU OWNER - JAKE KHUSI TAKE =====
    if (text.startsWith("!resetwarn")) {
      if (!isOwner) {
        await sock.sendMessage(groupId, { text: "🚫 Sorry! Eita sudhu OWNER use korte parbe! 👑\nTumi Admin holeo parba na! Eita khali Ashrafuzzaman er jonno!" });
        return;
      }
      let mentioned = msg.message.extendedTextMessage?.contextInfo?.mentionedJid;
      let quotedSender = msg.message.extendedTextMessage?.contextInfo?.participant;
      let target = null;
      let targetName = "";
      if (mentioned && mentioned.length > 0) {
        target = mentioned[0];
        targetName = target.split('@')[0];
      } else if (quotedSender) {
        target = quotedSender;
        targetName = target.split('@')[0];
      } else {
        await sock.sendMessage(groupId, { text: "⚠️ Owner! Kar Warning Reset korba?\n\nEivabe likho:\n👉 !resetwarn @Rony\n\nBa karo message e Reply diye likho:\n👉 !resetwarn\n\n🤖 Swapner Thikana Bot" });
        return;
      }
      delete warnCount[target];
      warnCount[target] = 0;
      await sock.sendMessage(groupId, { 
        text: "✅ WARNING RESET HOYE GECHE! ✅\n@" + targetName + " er Warning 0 kore dewa hoise! 👑\nOwner Ashrafuzzaman khoma kore dise! 💙\nEbar theke valo hoye thako! Amra Sobai Ek Sathe! ✨\n🤖 Swapner Thikana Bot", 
        mentions: [target] 
      });
    }

  });
}

startBot();
