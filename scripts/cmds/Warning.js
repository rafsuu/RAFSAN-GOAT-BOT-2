const moment = require("moment-timezone"); 
let warningInterval = null; 
let count = 0; 
let isSending = false; 
const TARGET_THREADS = ["2147818369180651", "9558705787479785", "851805084585400"]; 

function stopWarningLoop() { 
  if (warningInterval) { 
    clearInterval(warningInterval); 
    warningInterval = null; 
  } 
  count = 0; 
  isSending = false; 
} 

module.exports = { 
  config: { 
    name: "warning", 
    aliases: ["warnalert"warning], 
    version: "1.1.0", 
    author: "Rafsan", 
    countDown: 5, 
    role: 2, 
    description: "Send warning message every 1 hour", 
    category: "OWNER", 
    guide: "{pn} [on/off]" 
  }, 

  onLoad: async function ({ api }) { // ekhane api add korlam
    stopWarningLoop(); // age off kore dilam
    count = 0;
    const uniqueThreads = [...new Set(TARGET_THREADS.map(String))];
    
    const sendWarning = async () => { 
      if (isSending) return; 
      isSending = true; 
      try { 
        count++; 
        const bdTime = moment().tz("Asia/Dhaka").format("hh:mm:ss A | DD/MM/YYYY"); 
        const msg = `⚠️ Warning RAFSUU BOSS ! আমি এখনো সক্রিয় আছি, চিন্তা করার কোনো কারন নেই ✅ (#${count})\n🕒 BD Time/Date: ${bdTime}\n\nOwner rafsuuu`; 
        await Promise.allSettled( 
          uniqueThreads.map((tid) => api.sendMessage(msg, tid)) 
        ); 
      } finally { 
        isSending = false; 
      } 
    };

    await sendWarning(); // bot on howar sathe sathe 1 bar msg jabe
    warningInterval = setInterval(sendWarning, 60 * 60 * 1000); // tarpor proti 1 ghonta
    console.log("✅ Warning Alert Auto Started");
  },

  onStart: async function ({ api, args, message }) { 
    const action = args[0] ? args[0].toLowerCase() : "off"; 
    
    if (action === "off" || action === "stop") { 
      if (!warningInterval && !isSending) { 
        return message.reply("Warning alert age thekei bondho ache!"); 
      } 
      stopWarningLoop(); 
      return message.reply("Warning alert bondho kora hoyeche ✅"); 
    } 
    
    if (warningInterval) { 
      return message.reply("Warning alert already cholche! Off korte `!warning off` lekho."); 
    } 
  } 
};
