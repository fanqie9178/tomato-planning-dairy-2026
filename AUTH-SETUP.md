# 2027 版账户登录与注册配置

仓库新增了 `account-2027.html` 登录/注册页面。它使用 Supabase Auth 管理邮箱和密码，并把昵称保存在带行级安全策略（RLS）的 `public.profiles` 表中。密码不会写入本项目或浏览器自建的用户表。

## 先配置一次 Supabase

1. 在 [supabase.com](https://supabase.com/) 创建项目。
2. 打开项目的 **SQL Editor**，运行仓库文件 `supabase-schema.sql` 中的全部 SQL。
3. 在 Supabase 项目 **Connect / Project Settings → API** 中复制 Project URL 和 anon/publishable key。不要使用或公开 `service_role` key。
4. 在仓库根目录新建 `supabase-config.js`，复制 `supabase-config.example.js` 的内容并填入 URL 和 anon/publishable key。这个前端 key 本身是公开值；安全边界依赖数据库 RLS，绝不能放服务端密钥。
5. 在 Supabase **Authentication → URL Configuration** 中把已部署的网站地址加入 Site URL 和 Redirect URLs，例如：
   `https://fanqie9178.github.io/tomato-planning-dairy-2026/*`
6. 等 GitHub Pages 部署完成后，顾客打开：
   `https://fanqie9178.github.io/tomato-planning-dairy-2026/account-2027.html`

注册账户后，Supabase 会按验证设置发送验证邮件；昵称由数据库触发器写入 `profiles`。登录后用户只能读取或修改自己的昵称资料。

## 当前范围与重要限制

- 这一步只增加独立账户页面和账户资料存储；尚未把账户与手帐入口绑定，也未将手帐内容同步到云端。现有日记仍保存在本机浏览器。
- 这是 GitHub Pages 静态页面。不能把隐藏页面、前端登录状态或公开仓库当作已购买授权保护。实现试用到期、¥2.88 微信支付买断和可信的服务端授权，仍需后端支付通知校验与授权接口。
- 只收集账户所需的邮箱和昵称。请在正式开放注册前提供隐私说明，配置邮箱验证/防滥用，并按实际经营地区满足适用的数据保护要求。
