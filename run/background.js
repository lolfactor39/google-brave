function getChromeUA() {
  let osUA;

  // Try modern API
  if (navigator.userAgentData) {
    const platform = navigator.userAgentData.platform.toLowerCase();
    if (platform.includes("windows")) {
      osUA = "Windows NT 10.0; Win64; x64";
    } else if (platform.includes("mac")) {
      osUA = "Macintosh; Intel Mac OS X 10_15_7";
    } else if (platform.includes("linux")) {
      osUA = "X11; Linux x86_64";
    } else {
      osUA = "Windows NT 10.0; Win64; x64"; // fallback
    }
  } else {
    // Fallback: use navigator.platform
    const platform = navigator.platform.toLowerCase();
    if (platform.includes("win")) {
      osUA = "Windows NT 10.0; Win64; x64";
    } else if (platform.includes("mac")) {
      osUA = "Macintosh; Intel Mac OS X 10_15_7";
    } else if (platform.includes("linux")) {
      osUA = "X11; Linux x86_64";
    } else {
      osUA = "Windows NT 10.0; Win64; x64";
    }
  }

  // Always use a recent Chrome version
  return `Mozilla/5.0 (${osUA}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36`;
}

chrome.runtime.onInstalled.addListener(() => {
  applyRule();
});

function applyRule() {
  const chromeUA = getChromeUA();

  chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: [1],
    addRules: [
      {
        id: 1,
        priority: 1,
        action: {
          type: "modifyHeaders",
          requestHeaders: [
            { header: "User-Agent", operation: "set", value: chromeUA }
          ]
        },
        condition: {
          urlFilter: "*",
          resourceTypes: ["main_frame", "sub_frame", "xmlhttprequest"]
        }
      }
    ]
  });
}
