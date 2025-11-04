const { cmd } = require("../lib/command");

cmd({
  pattern: "owner",
  react: "📇",
  desc: "Send owner contacts as vCards + detailed info message separately for each contact",
  category: "general",
  filename: __filename,
}, async (conn, mek, m) => {
  try {
    const contacts = [
      {
        name: "𝚂𝙸𝙻𝙰 𝙼𝙳",
        number: "255612491554",
        info: `
*𝐎ᴡɴᴇʀ 𝐈ɴꜰᴏʀᴍᴀᴛɪᴏɴ*

👤 *Name:* _SILA MD_
📱 *Number:* _255612491554_
🌐 *Website:* _https://690022b11e29169bd59f71b1--sila-mini-web.netlify.app_
💼 *Role:* _Developer & Owner Of TZ_
✉️ *Email:* _silatrix22@gmail.com_
📍 *Location:* _TZ_

> *< | 𝚂𝙸𝙻𝙰 𝙼𝙳*
`
      },
      {
        name: "𝚂𝙸𝙻𝙰 𝙼𝙳",
        number: "255612491554",
        info: `
*𝐎ᴡɴᴇʀ 𝐈ɴꜰᴏʀᴍᴀᴛɪᴏɴ*

👤 *Name:* _𝚂𝙸𝙻𝙰 𝙼𝙳_
📱 *Number:* _255612491554_
💼 *Role:* _Developer & Owner Of TZ_
📍 *Location:* _TZ_

> *< | 𝚂𝙸𝙻𝙰 𝙼𝙳💀*
`
      }
    ];

    for (let contact of contacts) {
      // Send vCard
      const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${contact.name}
ORG:SILA MD;
TEL;type=CELL;type=VOICE;waid=${contact.number}:${contact.number}
END:VCARD`;

      await conn.sendMessage(
        m.chat,
        {
          contacts: {
            displayName: contact.name,
            contacts: [{ vcard }],
          },
        },
        { quoted: mek }
      );

      await new Promise(resolve => setTimeout(resolve, 500)); // avoid rate limits

      // Send detailed info as separate reply
      await conn.sendMessage(m.chat, { text: contact.info }, { quoted: mek });

      await new Promise(resolve => setTimeout(resolve, 500));
    }

  } catch (err) {
    console.log(err);
    m.reply("❌ Error sending owner information!");
  }
});
