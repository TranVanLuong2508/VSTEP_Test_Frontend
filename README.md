# VSTEP Exam - Online Test Platform

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](https://vstep-test-frontend.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-16.0-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38bdf8)](https://tailwindcss.com/)

> Nền tảng thi thử VSTEP trực tuyến với giao diện mô phỏng 100% thi chính thức

## 🌐 Live Demo

**[https://vstep-test-frontend.vercel.app/](https://vstep-test-frontend.vercel.app/)**

## ✨ Tính năng chính

### 🎯 Hệ thống thi VSTEP hoàn chỉnh
- **Listening** (47 câu, 3 parts) - Audio player với timeline
- **Reading** (60 câu, 4 parts) - Passages với multiple choice
- **Writing** (2 tasks) - Text editor với word counter
- **Speaking** (3 parts) - Audio recording và playback

### 🔐 Authentication System
- Đăng nhập / Đăng ký
- Social login (Google, Facebook)
- Password visibility toggle
- Form validation

### 📱 Exam Features
- ⏱️ Timer đếm ngược cho từng section
- 📊 Progress tracking (số câu đã trả lời)
- 🎥 Camera preview và mic test
- 🔊 Audio player cho Listening
- ✍️ Word counter cho Writing
- 🎤 Audio recorder cho Speaking
- ⚠️ Modal xác nhận khi chuyển section
- 📱 Responsive design

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm hoặc yarn

### Installation

```bash
# Clone repository
git clone https://github.com/TranVanLuong2508/VSTEP_Test_Frontend.git

# Di chuyển vào thư mục
cd test-vstep

# Cài đặt dependencies
npm install

# Chạy development server
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) để xem kết quả.

## 📁 Cấu trúc dự án

```
src/
├── app/
│   ├── exam/
│   │   ├── prepare/      # Trang chuẩn bị thi
│   │   ├── test/         # Trang thi chính
│   │   └── results/      # Trang kết quả
│   ├── login/            # Trang đăng nhập
│   ├── signup/           # Trang đăng ký
│   └── page.tsx          # Trang chủ
├── components/
│   ├── exam/             # Components cho thi
│   │   ├── ExamHeader.tsx
│   │   ├── ExamNavigation.tsx
│   │   ├── ListeningSection.tsx
│   │   ├── ReadingSection.tsx
│   │   ├── WritingSection.tsx
│   │   └── SpeakingSection.tsx
│   ├── header.tsx
│   ├── hero.tsx
│   └── footer.tsx
├── data/
│   └── exam-data.ts      # Data đề thi VSTEP
├── hooks/
│   └── useExamState.ts   # Custom hook quản lý state
├── types/
│   └── exam.ts           # TypeScript types
└── utils/
    └── exam-utils.ts     # Helper functions
```

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.1
- **Icons**: Lucide React
- **Deployment**: Vercel

## 📸 Screenshots

### Trang chuẩn bị thi
- Camera preview
- Mic test với recording
- Thông tin thí sinh

### Trang thi
- Navigation với sections và parts
- Timer và progress tracking
- Audio player cho Listening
- Text editor cho Writing
- Audio recorder cho Speaking

### Authentication
- Login page với social login
- Signup page với form validation

## 🎨 Features Highlights

### Exam Preparation
- ✅ Camera preview để kiểm tra
- ✅ Microphone test với ghi âm và nghe lại
- ✅ Hiển thị cấu trúc bài thi
- ✅ Thông tin thí sinh

### Exam Interface
- ✅ Header với timer và progress
- ✅ Navigation tabs cho sections
- ✅ Part buttons cho từng phần
- ✅ Modal xác nhận khi chuyển section
- ✅ Nút "Lưu bài" và "Tiếp tục"

### Section-specific Features
- **Listening**: Audio player với play/pause, timeline
- **Reading**: Passages scrollable với questions
- **Writing**: Textarea với real-time word counter
- **Speaking**: Audio recorder với playback

## 🔄 User Flow

1. **Trang chủ** → Click "Vào thi thử miễn phí"
2. **Preparation** → Camera check, Mic test → Click "NHẬN ĐỀ"
3. **Exam Test** → Làm bài theo sections → Click "Nộp bài"
4. **Results** → Xem kết quả

## 📝 Data Structure

Đề thi được tổ chức theo chuẩn VSTEP:
- **Listening**: 47 câu, 3 parts
- **Reading**: 60 câu, 4 parts  
- **Writing**: 2 tasks (120 words, 250 words)
- **Speaking**: 3 parts (12 phút)

## 🚧 Future Enhancements

- [ ] Backend API integration
- [ ] Real-time scoring
- [ ] User dashboard
- [ ] Exam history
- [ ] AI-powered feedback
- [ ] Mobile app

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Trần Văn Lương**
- GitHub: [@TranVanLuong2508](https://github.com/TranVanLuong2508)

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Vercel for hosting
- Lucide for beautiful icons
