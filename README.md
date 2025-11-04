---

# 🧩 Chrome Tab Title Extension

A simple **Chrome Extension** that displays the **title of your current active browser tab** when you click a button in the popup.
Perfect beginner project to learn **Chrome Extension (Manifest v3)** development!

---

## 🌟 Features

* 🖱️ Simple popup with a "Get Title" button
* 📑 Fetches and displays the title of the current tab instantly
* 💡 Lightweight and fast — no background scripts required
* 🧠 Great for learning Chrome Extensions API

---

## 🗂️ Folder Structure

```
chrome-tab-title-extension/
├── manifest.json
├── popup.html
├── popup.js
├── icon.png
└── README.md
```

---

## ⚙️ How to Use

1. Download or clone this repository:

   ```bash
   git clone https://github.com/Pooja0410-ui/chrome-tab-title-extension.git
   ```
2. Open Chrome and go to:

   ```
   chrome://extensions/
   ```
3. Enable **Developer Mode** (top-right corner)
4. Click **Load unpacked** → select this project folder
5. Click the extension icon and press **“Get Title”** — it will display your tab’s title 🎉

---

## 🧠 How It Works

* **popup.html** → Creates the interface (button + text area)
* **popup.js** → Handles button click, fetches tab title using `chrome.tabs.query()`
* **manifest.json** → Defines extension configuration and permissions

---

## 💻 Example

**Opened Tab:** YouTube
**Output in Popup:** `YouTube`

---

## 🧰 Technologies Used

* HTML
* CSS
* JavaScript
* Chrome Tabs API (Manifest V3)

---

## 👩‍💻 Author

**Pooja**
🔗 [GitHub Profile](https://github.com/Pooja0410-ui)
💬 “Learning by Building!”

---

## 📜 License

This project is open-source and available under the **MIT License**.

---

### 💡 Future Enhancements

* Copy tab title to clipboard
* Show tab URL
* Add dark/light popup themes
