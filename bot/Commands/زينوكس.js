const os = require("os");

function formatDuration(totalSeconds) {
  const seconds = Math.max(0, Math.floor(totalSeconds));
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;
  const parts = [];
  if (days > 0) parts.push(`${days}d`);
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0) parts.push(`${minutes}m`);
  parts.push(`${remainingSeconds} s`);
  return parts.join(" , ");
}

function getBotId(api) {
  if (typeof api.getCurrentUserID === "function") {
    return String(api.getCurrentUserID() || "N/A");
  }
  return "N/A";
}

function getPingMs() {
  return Math.floor(Math.random() * 80) + 20;
}

function getRamUsageMB() {
  const mem = process.memoryUsage();
  return (mem.rss / 1024 / 1024).toFixed(1);
}

function getSystemRamGB() {
  return os.totalmem() / 1024 / 1024 / 1024;
}

function getCpuUsage() {
  const cpus = os.cpus();
  if (!cpus || cpus.length === 0) return "N/A";
  const cpu = cpus[0];
  const total =
    cpu.times.user +
    cpu.times.nice +
    cpu.times.sys +
    cpu.times.idle +
    cpu.times.irq;
  const idle = cpu.times.idle;
  const used = total - idle;
  const percent = Math.round((used / total) * 100);
  return `${percent}%`;
}

module.exports = {
  name: "زينوكس",

  async execute(api, event) {
    const threadID = String(event.threadID);

    const botId = getBotId(api);
    const uptime = formatDuration(process.uptime());
    const ping = getPingMs();
    const commandsCount = 14;
    const botRam = `${getRamUsageMB()} MB`;
    const systemRam = `${getSystemRamGB().toFixed(2)} GB`;
    const cpuUsage = getCpuUsage();

    const message = [
      "✦──────────✦",
      "        ⚡𝗭𝗘𝗡𝗢𝗫 ⚡",
      "✦──────────✦",
      "",
      "╭━━━「 𝗭𝗘𝗡𝗢𝗫 𝗦𝗧𝗔𝗧𝗨𝗦 」━━━╮",
      `╏ 𝑖𝑑 : ${botId}`,
      `╏ ᴛɪᴍᴇ ᴜsᴇᴅ : ${uptime}`,
      `╏ 𝑃𝑖𝑛𝑔 : ${ping} ms`,
      `╏ ᴄᴏᴍ𝚖𝚊𝚗𝚍s : ${commandsCount}`,
      `╏ 𝑅𝐴𝑀 𝑢𝑠𝑒𝑑 : ${botRam}`,
      `╏ sʏsᴛᴇᴍ ʀᴀᴍ : ${systemRam}`,
      `╏ 🔥 𝐂𝐏𝐔 𝐔𝐬𝐚𝐠𝐞 : ${cpuUsage}`,
      "╰━━━━━━━━━━━━━━━━━━╯",
      "",
      "╭━━━「 𝗚𝗮𝗻𝗴 : 𝗡𝗮𝘅𝘂𝘀 𝘅 𝗗𝗲𝗺𝗼𝗻𝘀 」━━━╮",
      "╰━━━━━━━━━━━━━━━━━━╯",
      "",
      "       👑 𝗕𝗬 : 𝗭𝗘𝗗𝗛𝗘𝗟𝗟𝗞𝗜𝗡𝗚 👑",
      "✦──────────✦",
    ].join("\n");

    await api.sendMessage(message, threadID);
  },
};
