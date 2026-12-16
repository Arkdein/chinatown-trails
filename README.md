# 牛车水寻迹 Chinatown Trails

一个在浏览器里打开的三维牛车水。学生沿着19个站点认识庙宇、店屋、叶耀宗的壁画和红头巾的历史，每站有词语、观察任务、一道选择题和一个“想一想”，最后写一份反思。

A 3D Chinatown that runs in the browser. Students follow 19 stops on temples, shophouses, Yip Yew Chong's murals and the Samsui women. Each stop has key words, things to look for, one quiz question and one open question, and the trail ends with a written reflection.

元鼎 · arkdein ｜ 语文 AI 实验室 Languages AI Lab

## 三种用法 Three modes

| 模式 Mode | 用在哪里 Where | 做什么 What it does |
|---|---|---|
| 俯瞰 Map | 课室，手提电脑 Class, laptop | 从空中看整个牛车水，点灯笼打开站点 See the whole area from above and tap a lantern to open a stop |
| 漫步 Walk | 课室，手提电脑或手机 Class, laptop or phone | 在街上走：WASD / 方向键，手机用摇杆 Walk the streets: WASD or arrow keys, or the joystick on a phone |
| 实地 On site | 学习之旅，手机 Learning journey, phone | 用定位显示每站的距离和方向，走近时提醒；也可以不开定位，手动打卡 Uses location to show how far and which way each stop is, with a nudge on arrival; works without location too |

“时光层”按钮会显示1820年代大致的海岸线（示意），说明直落亚逸街从前就在海边。

The 时光层 button shows the rough 1820s shoreline (schematic), so students see that Telok Ayer Street was once the waterfront.

## 隐私 Privacy

- 不用登录，不收集学生资料。No logins and no student data collected.
- 答案只存在学生自己的浏览器里（localStorage）。Answers stay in the student's own browser (localStorage).
- 定位只在手机上计算，不上传，离开“实地”模式就停止。Location is worked out on the phone, never uploaded, and stops when the student leaves On site mode.
- 反思可以复制或下载成 .txt，交到 Google Classroom。The reflection can be copied or downloaded as a .txt file to hand in on Google Classroom.

## 技术 Technical

- 静态网站，不需要编译。Static site with no build step: open `index.html` through any web server.
- three.js 0.170.0 已放在 `vendor/`（MIT 许可）。three.js 0.170.0 is vendored in `vendor/` (MIT licence).
- 标题字体：Noto Serif SC（SIL OFL 1.1），只放用到的字块，见 `fonts/`。Heading font: Noto Serif SC (SIL OFL 1.1), subset to the characters used, in `fonts/`.
- 可以离线使用（service worker）。Works offline after the first visit (service worker).
- 街道是示意图，不是测绘地图。The street layout is a schematic, not a survey map.

本地测试 Local test:

```
python3 -m http.server 8765
```

然后打开 then open http://localhost:8765/

## 文件 Files

- `js/data.js`：站点内容和资料来源 stop content and sources
- `js/map.js`：坐标换算和街道 coordinates and streets
- `js/scene.js`：三维场景 3D scene
- `js/walk.js`：实地模式 on-site mode
- `js/app.js`：界面 interface
- `SOURCES.md`：资料来源和未核实的地方 sources and what is unverified
- `TEACHER-NOTES.md`：教师说明 notes for teachers
