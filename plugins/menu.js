import { registerCommand } from "../lib/command.js";
import { settings, saveSettings } from "../lib/database.js";
import { config } from "../config.js";

const FULL_MENU = String.raw`୨ৎ PRINCESS BOT ♡
━━━━━━━━━━━━━━━━━━━━
ROYAL EMPIRE • COMMAND MENU

〔 BOT 〕
┃ {{BOTNAME}}
┃ Version: {{VERSION}}
┃ Runtime: {{RUNTIME}}
┃ Mode: {{MODE}}
┃ Prefix: {{PREFIX}}
┃ Chat: {{STATUS}}
┃ Host: {{HOST}}

〔 GENERAL 〕
┃ .menu
┃ .menu2
┃ .alive
┃ .ping
┃ .runtime
┃ .owner
┃ .botinfo

〔 MEDIA & STICKERS 〕
┃ .sticker
┃ .stickervid
┃ .toimage
┃ .tovideo
┃ .toaudio
┃ .tovoice
┃ .tourl
┃ .togif
┃ .vv
┃ .vv2
┃ .take
┃ .removebg
┃ .ocr

〔 GROUP 〕
┃ .kick
┃ .add
┃ .promote
┃ .demote
┃ .warn
┃ .unwarn
┃ .tagall
┃ .hidetag
┃ .admins
┃ .getlink
┃ .gcinfo
┃ .open
┃ .close

〔 PROTECTION 〕
┃ .antilink
┃ .antifwd
┃ .antibot
┃ .antigroupmention
┃ .antispam
┃ .antibadword
┃ .antipromote
┃ .antidemote
┃ .antidelete
┃ .antigroupstatus
┃ .onlyadminpost

〔 SETTINGS 〕
┃ .mode private/public
┃ .setprefix
┃ .setname
┃ .setowner
┃ .setmenuimage
┃ .modstatus
┃ .modsettings

〔 OWNER / TOOLS 〕
┃ .setalive
┃ .autoread
┃ .autotyping
┃ .autorecording
┃ .autoreactmsg
┃ .broadcast
┃ .block
┃ .unblock
┃ .support
┃ .feedback

〔 SEARCH / FUN 〕
┃ .google
┃ .wiki
┃ .weather
┃ .ask
┃ .imagine
┃ .joke
┃ .meme
┃ .truth
┃ .dare

━━━━━━━━━━━━━━━━━━━━
PRINCESS BOT ♡ • ROYAL EMPIRE`;

function styleCommandList(text) {
  const styled = value => Array.from(String(value)).map(char => {
    const code = char.codePointAt(0);
    if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D468 + code - 65);
    if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D482 + code - 97);
    if (code >= 48 && code <= 57) return String.fromCodePoint(0x1D7CE + code - 48);
    return char;
  }).join("");
  return text.replace(/(┃\\s*♛\\s*)(\\.[\\w-]+)/g, (_, prefix, command) => prefix + styled(command));
}

function runtime() {
  const seconds = Math.floor(process.uptime());
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `\${h}h \${m}m \${s}s`;
}

function menuText(message, sock) {
  const jid = message?.key?.remoteJid || "";
  const botNumber = String(sock?.user?.id || "").split("@")[0].split(":")[0] || config.PHONE_NUMBER || "Not linked";
  const host = process.env.PTERODACTYL ? "Pterodactyl" : process.env.RAILWAY_ENVIRONMENT ? "Railway" : "Node.js";
  const values = {
    VERSION: config.VERSION || "3.0.0",
    BOTNAME: settings.botName || config.BOT_NAME || "PRINCESS BOT",
    OWNER: config.OWNER_NUMBER || "Not set",
    BOT: botNumber,
    RUNTIME: runtime(),
    MODE: String(settings.mode || config.MODE || "public").toUpperCase(),
    PREFIX: settings.prefix || config.PREFIX || ".",
    STATUS: jid.endsWith("@g.us") ? "Group Chat" : "Private Chat",
    HOST: host,
    PLATFORM: process.platform === "linux" ? "Linux" : process.platform
  };
  return FULL_MENU.replace(/\{\{(VERSION|OWNER|BOT|BOTNAME|RUNTIME|MODE|PREFIX|STATUS|HOST|PLATFORM)\}\}/g, (_, key) => String(values[key]));
}

async function sendMenu(sock, message, caption) {
  const jid = message.key.remoteJid;
  const menuImage = settings.menuImage || "https://raw.githubusercontent.com/THE-ROYAL-EMPIRE/Prince-Bot-MD/main/assets/menu.jpg";
  if (menuImage) {
    try {
      await sock.sendMessage(jid, { image: { url: menuImage }, caption }, { quoted: message });
      return;
    } catch (error) {
      console.error("Menu image failed; sending text menu:", error?.message || error);
    }
  }
  await sock.sendMessage(jid, { text: caption }, { quoted: message });
}

registerCommand({
  name: "menu",
  aliases: ["help", "commands"],
  category: "general",
  description: "Show the complete {{BOTNAME}} command archive"
}, async ({ sock, message }) => {
  await sendMenu(sock, message, menuText(message, sock));
});

registerCommand({
  name: "menu2",
  category: "general",
  description: "Show a shorter {{BOTNAME}} menu"
}, async ({ sock, message }) => {
  const prefix = settings.prefix || config.PREFIX || ".";
  const shortMenu = `♛ 🦁 𝑷𝑹𝑰𝑵𝑪𝑬𝑺𝑺 𝑩𝑶𝑻 — 𝑹𝑶𝒀𝑨𝑳 𝑸𝑼𝑰𝑪𝑲 𝑴𝑬𝑵𝑼

♛ 𝐁𝐎𝐓
┃ \${prefix}menu
┃ \${prefix}alive
┃ \${prefix}ping
┃ \${prefix}runtime
┃ \${prefix}owner
┃ \${prefix}botinfo

♛ 𝐌𝐄𝐃𝐈𝐀
┃ \${prefix}sticker
┃ \${prefix}toimage
┃ \${prefix}toaudio
┃ \${prefix}tourl

♛ 𝐆𝐑𝐎𝐔𝐏
┃ \${prefix}kick
┃ \${prefix}add
┃ \${prefix}promote
┃ \${prefix}demote
┃ \${prefix}tagall
┃ \${prefix}hidetag

♛ 𝐒𝐄𝐓𝐓𝐈𝐍𝐆𝐒
┃ \${prefix}public
┃ \${prefix}private
┃ \${prefix}setprefix
┃ \${prefix}setmenuimage

♛ 𝐒𝐄𝐀𝐑𝐂𝐇 & 𝐀𝐈
┃ \${prefix}google
┃ \${prefix}wiki
┃ \${prefix}weather
┃ \${prefix}ask
┃ \${prefix}imagine

━━━━━━━━━━━━━━━━━━━━━━━━━━
୨ৎ PRINCESS BOT ♡ • ROYAL EMPIRE`;
  await sendMenu(sock, message, shortMenu.replace(/\{\{BOTNAME\}\}/g, settings.botName || config.BOT_NAME || "PRINCESS BOT"));
});

registerCommand({
  name: "setmenuimage",
  category: "settings",
  description: "Set the image URL displayed with the menu",
  ownerOnly: true
}, async ({ sock, message, args = [], isOwner }) => {
  const jid = message.key.remoteJid;
  if (!isOwner) {
    await sock.sendMessage(jid, { text: "⛔ This command is reserved for the {{BOTNAME}} owner." }, { quoted: message });
    return;
  }

  // The dispatcher passes the full command in text; args contains only the URL.
  const input = args.join(" ").trim();
  if (!input) {
    await sock.sendMessage(jid, { text: "Usage: .setmenuimage https://ibb.co/your-image\nYou can use an ImgBB page link or a direct image URL." }, { quoted: message });
    return;
  }

  let imageUrl;
  try {
    const parsed = new URL(input);
    if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("Unsupported URL protocol");

    // ImgBB share pages are not image files. Resolve their og:image URL.
    if (parsed.hostname === "ibb.co" || parsed.hostname.endsWith(".ibb.co")) {
      const page = await fetch(parsed.href, {
        headers: { "user-agent": "Mozilla/5.0 {{BOTNAME}}Bot/3.0" },
        signal: AbortSignal.timeout(15000)
      });
      if (!page.ok) throw new Error("ImgBB page could not be opened (HTTP " + page.status + ").");
      const html = await page.text();
      const match = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)
        || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
      if (!match?.[1]) throw new Error("ImgBB did not provide a direct image link. Check that the image is public.");
      imageUrl = new URL(match[1].replace(/&amp;/g, "&"), parsed.href).href;
    } else {
      imageUrl = parsed.href;
    }

    const check = await fetch(imageUrl, {
      method: "GET",
      headers: { range: "bytes=0-0", "user-agent": "Mozilla/5.0 {{BOTNAME}}Bot/3.0" },
      signal: AbortSignal.timeout(15000)
    });
    const type = check.headers.get("content-type") || "";
    if (!check.ok || !type.toLowerCase().startsWith("image/")) {
      throw new Error("That link does not return an image file. Use a public JPG, PNG, WEBP or GIF image link.");
    }
  } catch (error) {
    await sock.sendMessage(jid, {
      text: "❌ I couldn't use that menu image link.\n\n" + (error?.message || "Please check the URL and try again.")
    }, { quoted: message });
    return;
  }

  settings.menuImage = imageUrl;
  saveSettings(settings);
  await sock.sendMessage(jid, {
    text: "✅ {{BOTNAME}} menu image saved successfully.\n\n🖼️ ImgBB link resolved and checked.\nSend .menu to preview it."
  }, { quoted: message });
});
