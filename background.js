const ENABLED_ICON = "1.png";
const DISABLED_ICON = "2.png";
const RULESET_ID = "ruleset_1";

// 初始化：读取存储，设置状态
async function init() {
  const result = await chrome.storage.local.get("enabled");
  let enabled = result.enabled;
  if (enabled === undefined) {
    enabled = true; // 默认开启
    await chrome.storage.local.set({ enabled: true });
  }
  await updateState(enabled);
}

// 更新规则集和图标
async function updateState(enabled) {
  const enable = enabled ? [RULESET_ID] : [];
  const disable = enabled ? [] : [RULESET_ID];
  try {
    await chrome.declarativeNetRequest.updateEnabledRulesets({
      enableRulesetIds: enable,
      disableRulesetIds: disable
    });
  } catch (e) {
    console.error("Failed to update rulesets:", e);
  }
  // 切换图标
  chrome.action.setIcon({ path: enabled ? ENABLED_ICON : DISABLED_ICON });
}

// 切换状态
async function toggle() {
  const result = await chrome.storage.local.get("enabled");
  const current = result.enabled;
  const newState = !current;
  await chrome.storage.local.set({ enabled: newState });
  await updateState(newState);
}

// 监听扩展图标点击
chrome.action.onClicked.addListener(toggle);

// 启动
init();