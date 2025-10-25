# 🎯 QuizRush

A modern, real-time quiz application built with **Angular 20** featuring cutting-edge technologies like **Zoneless Change Detection** and **Signals**.

![Angular](https://img.shields.io/badge/Angular-20.3.6-red?logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- 🎮 **Dual Mode**: Play as a Player or Host a Quiz
- ⚡ **Real-time Updates**: Cross-tab synchronization using localStorage events
- 🏆 **Live Leaderboard**: Track scores and rankings in real-time
- 🎨 **Beautiful UI**: Modern, responsive design with smooth animations
- 🚀 **Performance**: Built with Zoneless Change Detection and Signals
- 📱 **Responsive**: Works seamlessly on desktop and mobile devices
- 🔄 **State Management**: Using Angular Signals for reactive state

## 🛠️ Tech Stack

- **Framework**: Angular 20.3.6
- **Language**: TypeScript 5.7
- **State Management**: Angular Signals
- **Change Detection**: Zoneless (Zone.js-free)
- **Architecture**: Standalone Components, Feature-based modules
- **Routing**: Lazy-loaded routes
- **Storage**: localStorage with cross-tab sync
- **Styling**: SCSS with modern CSS features

## 🎯 Key Concepts & Features

### Modern Angular Features
- ✅ **Zoneless Change Detection** - Better performance, no Zone.js overhead
- ✅ **Signals** - Reactive state management (`signal()`, `computed()`, `effect()`)
- ✅ **Standalone Components** - No NgModules required
- ✅ **Modern DI** - Using `inject()` function
- ✅ **Control Flow Syntax** - `@if`, `@for`, `@else`
- ✅ **Lazy Loading** - Feature modules loaded on demand

### Application Features
- ✅ **Host Dashboard** - Create and activate quizzes
- ✅ **Player Mode** - Join quizzes with unique quiz IDs
- ✅ **Question System** - Multiple-choice questions with validation
- ✅ **Score Tracking** - Automatic scoring and leaderboard updates
- ✅ **Cross-tab Sync** - Real-time updates across browser tabs
- ✅ **Persistent State** - Data saved in localStorage

## 🚀 Getting Started

### Prerequisites

- Node.js v20.19+ or v22.12+
- npm (comes with Node.js)
- Angular CLI 20.3.6+

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/quizrush.git
   cd quizrush
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   ng serve
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200/`

## 📖 How to Use

### As a Player
1. Go to **Join as Player** from the home page
2. Enter your **Player ID**, **Name**, and **Quiz ID** (provided by host)
3. Click **Start Quiz** button once the host activates the quiz
4. Answer questions and submit to see your score
5. View your ranking on the leaderboard

### As a Host
1. Go to **Host a Quiz** from the home page
2. Click **Create Quiz** to generate a unique Quiz ID
3. Share the Quiz ID with players
4. Enter the Quiz ID and click **Activate** when ready
5. Monitor player progress on the leaderboard

## 📁 Project Structure

```
quizrush/
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── data/           # Static quiz questions
│   │   │   ├── models/         # TypeScript interfaces
│   │   │   └── services/       # Business logic services
│   │   ├── features/
│   │   │   ├── home/          # Landing page
│   │   │   ├── player/        # Player feature module
│   │   │   │   └── pages/
│   │   │   │       ├── welcome/
│   │   │   │       ├── quiz/
│   │   │   │       └── leaderboard/
│   │   │   └── host/          # Host feature module
│   │   │       └── pages/
│   │   │           └── create-quiz/
│   │   ├── shared/
│   │   │   └── components/    # Shared components (header)
│   │   ├── app.config.ts      # App configuration
│   │   ├── app.routes.ts      # Route definitions
│   │   └── app.ts             # Root component
│   └── styles.scss            # Global styles
└── angular.json               # Angular CLI config
```

## 🎨 Architecture Highlights

### Services

- **QuizManagementService**: Manages quiz creation, activation, and persistence
- **PlayerService**: Handles player registration and score updates
- **QuizService**: Manages quiz state and answer tracking

### State Management with Signals

```typescript
// Reactive state
quizzes = signal<QuizModel[]>([]);
currentPlayer = signal<Player | null>(null);

// Computed values
sortedPlayers = computed(() => 
  [...this.players()].sort((a, b) => b.score - a.score)
);

// Side effects
effect(() => {
  console.log('Quiz status changed:', this.isQuizActive());
});
```

### Cross-tab Synchronization

```typescript
window.addEventListener('storage', (event) => {
  if (event.key === 'quizzes') {
    this.syncFromStorage();
  }
});
```

## 🏗️ Building for Production

To build the project for production:

```bash
ng build --configuration production
```

Build artifacts will be stored in the `dist/` directory.

## 🧪 Running Tests

Execute unit tests:
```bash
ng test
```

## 🔧 Additional Commands

### Generate a new component
```bash
ng generate component component-name --skip-tests
```

### Generate a new service
```bash
ng generate service service-name --skip-tests
```

### Code scaffolding help
```bash
ng generate --help
```

## 📚 Learning Resources

- [Angular Documentation](https://angular.dev)
- [Angular Signals Guide](https://angular.dev/guide/signals)
- [Zoneless Change Detection](https://angular.dev/guide/experimental/zoneless)
- [Angular CLI Reference](https://angular.dev/tools/cli)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Built with ❤️ using Angular 20

---

## 🎯 Future Enhancements

- [ ] Add more question categories
- [ ] Implement timer for questions
- [ ] Add difficulty levels
- [ ] Multiple quiz sessions support
- [ ] Real-time multiplayer with WebSocket
- [ ] User authentication
- [ ] Quiz analytics dashboard
- [ ] Export/Import quiz questions

---

**Made with Angular 20 • Signals • Zoneless Change Detection**
