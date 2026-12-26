
(() => {
  const SUPABASE_URL = "https://hlwehsdhzfuvrllegslm.supabase.co";
  const PUBLISHABLE_KEY = "sb_publishable_x5dJdHo8EvyF8Y1G5y-h4Q_smpB2YLO";
  const VERIFY_URL = SUPABASE_URL + "/functions/v1/verify-license";

  const CODE_KEY = "tomato-license-code-v1";
  const DEVICE_KEY = "tomato-device-token-v1";

  const style = document.createElement("style");
  style.textContent = `
    #license-gate {
      position:fixed; inset:0; z-index:999999;
      display:grid; place-items:center; padding:20px;
      background:#f7f1ee;
      font-family:system-ui,-apple-system,"PingFang SC",sans-serif;
    }
    #license-gate .license-card {
      width:min(390px,100%); padding:30px 24px;
      background:#fffdfa; border:1px solid #eee5e0;
      border-radius:22px; box-shadow:0 12px 40px #694e4612;
      text-align:center; color:#49413f;
    }
    #license-gate h2 {
      font-family:Georgia,"Songti SC",serif;
      font-size:23px; font-weight:500; margin:0 0 10px;
    }
    #license-gate p {
      color:#9b8e89; font-size:13px; line-height:1.8;
    }
    #license-gate input {
      width:100%; box-sizing:border-box; padding:13px;
      margin:14px 0 10px; border:1px solid #eee5e0;
      border-radius:11px; background:white; font-size:14px;
      text-align:center; outline:none;
    }
    #license-gate button {
      width:100%; padding:13px; border:0;
      border-radius:11px; background:#bd777b;
      color:white; font-size:14px; cursor:pointer;
    }
    #license-gate button:disabled { opacity:.6; }
    #license-gate .message {
      min-height:22px; font-size:12px; color:#bd777b;
    }
  `;
  document.head.appendChild(style);

  const gate = document.createElement("div");
  gate.id = "license-gate";
  gate.innerHTML = `
    <div class="license-card">
      <div style="font-size:35px;margin-bottom:12px">🍅</div>
      <h2>欢迎来到番茄慢生活</h2>
      <p>请输入你的专属卡密，验证通过后即可进入手帐。</p>
      <input id="license-code" type="text"
        placeholder="请输入卡密" autocomplete="off">
      <button id="license-submit">验证并进入</button>
      <div class="message" id="license-message"></div>
      <p style="font-size:11px">卡密仅绑定首次验证的浏览器设备。</p>
    </div>
  `;
  document.body.appendChild(gate);

  const input = gate.querySelector("#license-code");
  const button = gate.querySelector("#license-submit");
  const message = gate.querySelector("#license-message");

  function getDeviceToken() {
    let token = localStorage.getItem(DEVICE_KEY);
    if (!token) {
      token = crypto.randomUUID();
      localStorage.setItem(DEVICE_KEY, token);
    }
    return token;
  }

  async function verify(code) {
    const response = await fetch(VERIFY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": PUBLISHABLE_KEY,
        "Authorization": "Bearer " + PUBLISHABLE_KEY
      },
      body: JSON.stringify({
        code,
        deviceToken: getDeviceToken()
      })
    });

    if (!response.ok) {
      throw new Error("服务器暂时无法验证，请稍后重试。");
    }

    return await response.json();
  }

  async function submit(code) {
    if (!code.trim()) {
      message.textContent = "请先输入卡密。";
      return;
    }

    button.disabled = true;
    message.textContent = "正在验证，请稍等……";

    try {
      const result = await verify(code.trim());

      if (result.valid === true) {
        localStorage.setItem(CODE_KEY, code.trim());
        gate.remove();
      } else {
        message.textContent = "卡密无效，或已经绑定其他设备。";
      }
    } catch (error) {
      message.textContent = error.message || "验证失败，请稍后重试。";
    } finally {
      button.disabled = false;
    }
  }

  button.addEventListener("click", () => submit(input.value));
  input.addEventListener("keydown", event => {
    if (event.key === "Enter") submit(input.value);
  });

  const savedCode = localStorage.getItem(CODE_KEY);
  if (savedCode) {
    input.value = savedCode;
    submit(savedCode);
  }
})();
