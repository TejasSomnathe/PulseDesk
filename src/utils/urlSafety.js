// Blocks loopback, private, link-local, multicast, and metadata addresses.
// Service creation uses DNS resolution so domains cannot bypass URL checks.

const dns = require("dns").promises;
const net = require("net");

function isPrivateAddress(address) {
  if (!net.isIP(address)) return true;
  if (net.isIPv4(address)) {
    const parts = address.split(".").map(Number);
    return parts[0] === 10 || parts[0] === 127 || parts[0] === 0 ||
      (parts[0] === 169 && parts[1] === 254) ||
      (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) ||
      (parts[0] === 192 && parts[1] === 168) ||
      (parts[0] >= 224);
  }
  return address === "::1" || address.startsWith("fc") ||
    address.startsWith("fd") || address.startsWith("fe80:");
}

async function assertPublicUrl(rawUrl) {
  const url = new URL(rawUrl);
  if (!["http:", "https:"].includes(url.protocol)) throw new Error("Only HTTP and HTTPS URLs are allowed");
  const hostname = url.hostname.replace(/^\[|\]$/g, "");
  if (net.isIP(hostname) && isPrivateAddress(hostname)) {
    throw new Error("Private and local URLs are not allowed");
  }
  const addresses = await dns.lookup(hostname, { all: true });
  if (!addresses.length || addresses.some((item) => isPrivateAddress(item.address))) {
    throw new Error("Private and local URLs are not allowed");
  }
  return url.toString();
}

module.exports = { assertPublicUrl, isPrivateAddress };
