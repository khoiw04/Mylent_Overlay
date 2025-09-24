# 🎥 Overlay UI for Livestream

Một bộ giao diện nhẹ, đẹp mắt và dễ tùy chỉnh cho các overlay phổ biến trong livestream: **Donate**, **Livechat**, và **Superchat**. Phù hợp với OBS, Streamlabs, hoặc tích hợp trực tiếp vào web.

## 📁 Cấu trúc thư mục

```
README.md
src
├── donate.css
├── livechat.css
├── superchat.css
```

## ✨ Tính năng

- Thiết kế responsive, hiện đại
- Dễ tích hợp vào hệ thống livestream
- Tối ưu cho hiệu suất và hiển thị rõ ràng
- Hỗ trợ avatar, tên người dùng, tin nhắn và giá trị donate/superchat

---

## 💬 Livechat Overlay (`livechat.css`)

Hiển thị tin nhắn từ người xem với avatar, tên và nội dung.

**Cấu trúc HTML mẫu:**

```html
<div id="livechatContainer">
  <span id="livechatInfo">
    <div id="livechatAvatar">
      <span data-slot="avatar">KK</span>
      <span class="absolute">✔️</span>
    </div>
    <h2 id="livechatName">Test</h2>
  </span>
  <p id="livechatComment">Lorem ipsum dolor sit amet consectetur.</p>
</div>
```

---

## 🌟 Superchat Overlay (`superchat.css`)

Hiển thị Superchat với avatar, tên người dùng, số tiền và tin nhắn.

**Cấu trúc HTML mẫu:**

```html
<div id="superchatContainer">
  <div id="superchatInfoContainer">
    <span data-slot="avatar">KK</span>
    <div id="superchatInfo">
      <span>Test</span>
      <span>$100.00</span>
    </div>
  </div>
  <div>
    <p id="superchatComment">Lorem ipsum dolor sit amet consectetur.</p>
  </div>
</div>
```

---

## 🎁 Donate Overlay (`donate.css`)

Hiển thị donate với emoji, tên người donate và lời nhắn.

**Cấu trúc HTML mẫu:**

```html
<div id="donateContainer">
  <div id="donateEmoij">🎉</div>
  <div id="donateName">Test</div>
  <div id="donateMessage">Lorem ipsum dolor sit amet consectetur.</div>
</div>
```

---

Chắc chắn rồi! Dưới đây là phiên bản viết lại bằng Markdown, rõ ràng và chuyên nghiệp hơn để đưa vào phần hướng dẫn trong file `README.md`:

---

## 🛠️ Hướng dẫn sử dụng

Để sử dụng các overlay trong OBS hoặc phần mềm livestream khác:

1. **Tuỳ chỉnh giao diện theo ý muốn**  
   Bạn có thể chỉnh sửa màu sắc, font chữ, hiệu ứng chuyển động (animation), kích thước hoặc bố cục trong các file CSS:  
   - `donate.css`  
   - `livechat.css`  
   - `superchat.css`

2. **Tích hợp vào OBS**  
   - Mở OBS Studio  
   - Thêm một nguồn mới: **Browser Source**  
   - Dán đường dẫn HTML của overlay bạn đang sử dụng  
   - Trong phần **CSS tùy chỉnh**, dán đoạn mã CSS đã chỉnh sửa từ các file trên  
   - Nhấn OK để áp dụng