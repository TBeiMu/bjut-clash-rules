// Campus, Bilibili and verified Douyin/QQ/WeChat IPv6 routing.
// Original subscription nodes are kept; only DNS and final routing are enhanced.
function main(config, profileName) {
  const directName = "IPv6直连";
  const campusDNS = ["172.21.201.21#DIRECT", "172.21.201.20#DIRECT"];
  const campusDomains = ["bjut.edu.cn", "bjpu.edu.cn"];
  // Representative web/API/image/CDN hosts in these families were tested locally.
  const ipv6Domains = [
    "bilibili.com", "biliapi.com", "biliapi.net",
    "bilivideo.com", "hdslb.com", "biliimg.com", "bilicdn1.com", "steamcontent.com", "pinduoduo.com",
    // 2026-11-22 suffix trials: network/TLS evidence only; untested subdomains are not business-verified.
    "weibo.com",
    "iqiyi.com",
    "12306.cn",
    "youku.com",
    // 2026-11-22 suffix trials: network/TLS evidence only; untested subdomains are not business-verified.
    "zhihu.com",
    "taobao.com",
    "sina.com.cn",
    "yangkeduo.com",
    // 2026-12-02 Douyin suffix trial (Bilibili-style): verified campus IPv6/TLS on representative hosts; business resources remain a user trial.
    "douyin.com",
    "douyinpic.com",
    "douyinvod.com",
    "douyincdn.com",
    "douyinstatic.com",
    // 2026-12-03 QQ/WeChat Bilibili-style suffix trial; sampled IPv6/TLS only, not full business validation.
    "qq.com",
    "qpic.cn",
    "qlogo.cn",
    "weixin.com"
  ];
  // Exact hosts with verified IPv6 HTTPS connectivity (2026-11-16).
  // Keep untested siblings on the existing proxy fallback.
  const ipv6ExactDomains = [
      // Additional exact-host trials verified over IPv6 on 2026-11-17.
      // Root-path reachability only; actual resources remain a user-side trial.
      "a.nel.cloudflare.com",
      "aps.amap.com",
      "cdn.exp.xiaomi.com",
      "meteorology.caiyuncdn.com",
      "mifi-mp-fds.help.jr.mi.com",
      "pfga-accelerate.market.xiaomi.com",
      "upos-hz-mirrorakam.akamaized.net",
      "xingchiapi.com",
      // PS5 download trial: IPv6 only; no airport fallback (2026-11-17).
      "gst.prod.dl.playstation.net",
      // Exact video-host trials: IPv6 TLS verified; playback requires observation (2026-11-17).
      // Exact-host trial: network/TLS reachable; business resource not verified (2026-11-19).
      "multimedia.nt.qq.com.cn",
      "res.wxqcloud.qq.com.cn",
      "mcs.zijieapi.com",
      "client-update.akamai.steamstatic.com",
      // 2026-11-19 precise-host IPv6 trials: physical IPv6/TLS verified; business flows not verified.

      "www.jd.com",
      "www.xiaohongshu.com",
      "www.163.com",

      // 2026-11-22 exact NAT trial: IPv6 UDP/STUN verified; game dependence not yet verified.
    // 2026-12-02 Douyin amemv.com verified exact IPv6 hosts (suffix kept on proxy due to many IPv4-only api3 hosts).
    "api.amemv.com",
    "api3-social-m-lq.amemv.com",
    "webcast.amemv.com",
    "api5-normal-c-lq.amemv.com",
    "api5-core-c-lq.amemv.com",
    "webcast3-normal-c-lq.amemv.com",
    "webcast5-normal-c-lq.amemv.com"
  ];
  // 2026-11-23 user-authorized exact service trials; probes verify network/TLS, not business.
  // QQ avatar and rcpcSDK now follow the deterministic suffix policy; no paid automatic fallback.
  const fallbackTrials = [];
  const gameProxyDomains = ["pvp.ingame.qq.com","msdk.qq.com","receiver.tdm.qq.com","predownload.tmga.qq.com","first.smoba.qq.com"];

  const ipv4Exceptions = [
    // 2026-12-03 QQ/WeChat exact proxy exceptions: no usable AAAA or proprietary messaging protocol unverified.
    "qq.com",
    "dldir1.qq.com",
    "dlied1.qq.com",
    "cdnimg.3g.qq.com",
    "msfwifi.3g.qq.com",
    "msf.3g.qq.com",
    "check.ptlogin2.qq.com",
    "id.qq.com",
    "nt.qq.com",
    "res.wx.qq.com",
    "szshort.weixin.qq.com",
    "szlong.weixin.qq.com",
    "szextshort.weixin.qq.com",
    "qpic.cn",
    "mmbiz.qpic.cn",
    "wx.qpic.cn",
    "short.weixin.qq.com",
    "long.weixin.qq.com",
    "extshort.weixin.qq.com",
    "hkshort.weixin.qq.com",
    "hklong.weixin.qq.com",
    "hkextshort.weixin.qq.com",
    "res2.wx.qq.com",
    "qzone.qq.com",
    "broadcast.chat.bilibili.com",
    // User-requested IPv4/proxy exception; proxy routing, not a hard IPv4 guarantee.
    "img.pddpic.com",
    // Campus DNS has A but no AAAA for the apex; keep it on the proxy route.
    "pinduoduo.com",
    // 2026-11-22 explicit proxy exceptions: no usable campus AAAA or uncertain/failed direct path.
    "app.12306.cn",
    "passport.youku.com",
    // 2026-11-22 explicit proxy exceptions: no usable campus AAAA or uncertain/failed direct path.
    "zhihu.com",
    "login.taobao.com",
    "sina.com.cn",
    "yangkeduo.com",
    "img.yangkeduo.com",
    // 2026-12-02 Douyin precise proxy exceptions: no campus AAAA observed.
    "douyin.com",
    "sso.douyin.com",
    "login.douyin.com",
    "v.douyin.com",
    "s.douyin.com",
    "d.douyin.com",
    "creator.douyin.com",
    "m.douyin.com",
    "open.douyin.com",
    "frontier-pc.douyin.com",
    "pay.douyin.com",
    "activity.douyin.com",
    "music.douyin.com",
    "life.douyin.com",
    "p9.douyinpic.com",
    "p9-pc-sign.douyinpic.com",
    "p9-webcast.douyinpic.com",
    "v3-web.douyinvod.com",
    "v3-cold.douyinvod.com",
    "v5-web.douyinvod.com",
    "v5-cold.douyinvod.com",
    "v6-web.douyinvod.com",
    "pull-hls-l1.douyincdn.com",
    "pull-l3.douyincdn.com"
  ];

  const originalRules = Array.isArray(config.rules) ? config.rules : [];
  const groups = Array.isArray(config["proxy-groups"]) ? config["proxy-groups"] : [];
  const nodes = Array.isArray(config.proxies) ? config.proxies : [];
  const nodeNames = nodes.filter(function(p) { return p.type !== "direct"; })
    .map(function(p) { return p.name; });
  // Use the primary real-node selector, not a catch-all selector that offers DIRECT.
  const primary = groups.filter(function(g) {
    if (g.type !== "select" || g.name === directName) return false;
    const choices = Array.isArray(g.proxies) ? g.proxies : [];
    return choices.indexOf("DIRECT") === -1 && (
      choices.some(function(n) { return nodeNames.indexOf(n) !== -1; }) ||
      g["include-all"] || g["include-all-proxies"] ||
      (Array.isArray(g.use) && g.use.length > 0)
    );
  })[0];
  if (!primary) throw new Error("No safe primary proxy selector found; refusing public DIRECT fallback.");
  const proxyName = primary.name;

  config.ipv6 = true;
  config.dns = config.dns || {};
  const dns = config.dns;
  dns.ipv6 = true;
  dns["nameserver-policy"] = Object.assign({}, dns["nameserver-policy"] || {});
  campusDomains.concat(ipv6Domains).forEach(function(domain) {
    dns["nameserver-policy"]["+." + domain] = campusDNS.slice();
  });
  ipv6ExactDomains.forEach(function(host) {
    dns["nameserver-policy"][host] = campusDNS.slice();
  });
  gameProxyDomains.concat(fallbackTrials.map(function(t) { return t.host; })).forEach(function(host) {
    dns["nameserver-policy"][host] = campusDNS.slice();
  });
  dns["direct-nameserver-follow-policy"] = true;
  if (!dns["fake-ip-filter-mode"] || dns["fake-ip-filter-mode"] === "blacklist") {
    const filters = Array.isArray(dns["fake-ip-filter"]) ? dns["fake-ip-filter"].slice() : [];
    campusDomains.forEach(function(domain) {
      const item = "+." + domain;
      if (filters.indexOf(item) === -1) filters.push(item);
    });
    // Exact game endpoints receive real DNS answers; untested siblings are not included.
    gameProxyDomains.forEach(function(host) { if (filters.indexOf(host) === -1) filters.push(host); });
    dns["fake-ip-filter"] = filters;
  }

  if (nodes.some(function(p) { return p.name === directName && p.type !== "direct"; })) {
    throw new Error("Existing non-direct node uses reserved IPv6 direct name.");
  }
  config.proxies = nodes.filter(function(p) { return p.name !== directName; });
  config.proxies.push({ name: directName, type: "direct", "ip-version": "ipv6", udp: true });
  // Keep the direct adapter out of any automatically populated airport group.
  groups.forEach(function(g) {
    if (g["include-all"] || g["include-all-proxies"]) {
      const old = g["exclude-filter"];
      const own = "^" + directName + "$";
      if (!old) g["exclude-filter"] = own;
      else if (old.indexOf(own) === -1) g["exclude-filter"] = "(" + old + ")|" + own;
    }
  });

  // Original IPv6 direct remains pure; only these groups permit paid airport fallback.
  fallbackTrials.forEach(function(t) {
    if (nodes.some(function(p) { return p.name === t.name; }) || groups.some(function(g) { return g.name === t.name; }))
      throw new Error("Service fallback group name conflict: " + t.name);
    groups.push({ name: t.name, type: "fallback", proxies: [directName, proxyName],
      url: "https://" + t.host + "/", interval: 300, lazy: true, timeout: 5000, "expected-status": t.status });
  });
  config["proxy-groups"] = groups;

  const rules = [];
  campusDomains.forEach(function(d) { rules.push("DOMAIN-SUFFIX," + d + ",DIRECT"); });
  [
    "IP-CIDR,127.0.0.0/8,DIRECT,no-resolve",
    "IP-CIDR,10.0.0.0/8,DIRECT,no-resolve",
    "IP-CIDR,172.16.0.0/12,DIRECT,no-resolve",
    "IP-CIDR,192.168.0.0/16,DIRECT,no-resolve",
    "IP-CIDR,169.254.0.0/16,DIRECT,no-resolve",
    "IP-CIDR6,::1/128,DIRECT,no-resolve",
    "IP-CIDR6,fc00::/7,DIRECT,no-resolve",
    "IP-CIDR6,fe80::/10,DIRECT,no-resolve"
  ].forEach(function(r) { rules.push(r); });
  // Retain the subscription's private-domain ruleset where present.
  originalRules.forEach(function(r) {
    if (/^RULE-SET,private_domain,DIRECT(?:,|$)/.test(r) && rules.indexOf(r) === -1) rules.push(r);
  });
  ipv4Exceptions.forEach(function(d) { rules.push("DOMAIN," + d + "," + proxyName); });
  gameProxyDomains.forEach(function(d) { rules.push("DOMAIN," + d + "," + proxyName); });
  fallbackTrials.forEach(function(t) { rules.push("DOMAIN," + t.host + "," + t.name); });
  
  rules.push("DOMAIN-SUFFIX,agentrouter.org,加拿大-IPv6");
  rules.push("DOMAIN-SUFFIX,ps.air-outer.com,加拿大-IPv6");
  rules.push("DOMAIN-SUFFIX,chatgpt.com,加拿大-IPv6");
  rules.push("DOMAIN-SUFFIX,openai.com,加拿大-IPv6");
  rules.push("DOMAIN-SUFFIX,claude.com,加拿大-IPv6");
  rules.push("DOMAIN-SUFFIX,claude.ai,加拿大-IPv6");
  ipv6Domains.forEach(function(d) { rules.push("DOMAIN-SUFFIX," + d + "," + directName); });
  ipv6ExactDomains.forEach(function(d) { rules.push("DOMAIN," + d + "," + directName); });
  // Retain explicit blocking rules; remove public/China DIRECT rules that fail on IPv4.
  originalRules.forEach(function(r) {
    // 2026-11-23 user-authorized: omit only the subscription blanket UDP/443 REJECT.
    if (r.replace(/\s+/g, "").toUpperCase() === "AND,((DST-PORT,443),(NETWORK,UDP)),REJECT") return;
    if (/,(REJECT|REJECT-DROP|REJECT-NO-DROP)(?:,no-resolve)?$/.test(r) && rules.indexOf(r) === -1) rules.push(r);
  });
  rules.push("MATCH," + proxyName);
  config.rules = rules;
  return config;
}
