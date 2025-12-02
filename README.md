# Mindful-Space

A comprehensive mental wellness platform with multi-language support (English, Hindi, Marathi), interactive games, wellness tracking, tele-medication services, and educational content.

## Features

- 🌐 **Multi-language Support**: English, Hindi (हिंदी), and Marathi (मराठी)
- 🎮 **Interactive Games**: Mental wellness games with progress tracking
- 📊 **Wellness Score**: Track your mental health journey
- 🏥 **Tele-Medication**: Video consultations with government and private doctors
- 📚 **EduTech**: Educational content for mental wellness
- 💬 **AI Chatbot**: Integrated Botpress chat support

## Tech Stack

- **Framework**: Next.js 15.1.0
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/vanshaggarwal07/Mindful-Space.git
cd Mindful-Space
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.


## Project Structure

```
├── app/                    # Next.js app directory
│   ├── page.tsx            # Homepage
│   ├── tele-medication/    # Tele-medication page
│   ├── games/              # Interactive games
│   ├── wellness-score/     # Wellness tracking
│   └── edutech/            # Educational content
├── components/             # React components
│   ├── ui/                 # UI components
│   └── LanguageSwitcher.tsx
├── contexts/              # React contexts
│   └── LanguageContext.tsx
├── translations/           # Translation files
│   ├── en.json            # English
│   ├── hi.json            # Hindi
│   └── mr.json            # Marathi
└── public/                 # Static assets
```

## License

This project is private and proprietary.

## Contact

For questions or support, please open an issue on GitHub.
