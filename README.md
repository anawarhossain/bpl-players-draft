# 🏏 BPL Players Draft

A React-based interactive web application where users can build their ultimate Dream cricket team by selecting players within a coin budget.

---

## 📸 Features

- 🏟️ Browse all available cricket players with stats
- 💰 Coin-based budget system (starting with 50,000,000 coins)
- 🗑️ Remove selected players and get coins refunded
- 📋 Toggle between Available Players and Selected Players tabs
- 🔔 Toast notifications for all actions
- ⚡ Fast data loading with React's `use()` hook

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| React 19 | UI Framework |
| Vite | Build Tool |
| Tailwind CSS | Styling |
| DaisyUI | UI Components |
| Lucide React | Icons |
| React Toastify | Notifications |

---

## 📁 Project Structure

```
src/
├── assets/                   # Images and static files
│   ├── logo.png
│   ├── dollar.png
│   ├── banner-main.png
│   └── bg-shadow.png
├── components/
│   ├── ui/                   # Layout components
│   │   ├── Navbar.jsx        # Navigation with coin display
│   │   ├── Banner.jsx        # Hero banner section
│   │   └── Footer.jsx        # Page footer
│   └── players/              # Player-related components
│       ├── Players.jsx       # Player grid container
│       ├── PlayersCart.jsx   # Individual player card
│       └── SelectPlayers.jsx # Selected team view
├── App.jsx                   # Root component with state management
├── App.css                   # Global styles
└── main.jsx                  # App entry point

public/
└── data.json                 # Player data source
```

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js v18 or higher
- npm or yarn

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/anawarhossain/bpl-players-draft

# 2. Navigate to the project directory
cd bpl-players-draft

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev

# 5. Open in browser
# http://localhost:5173
```

---

## 📦 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## 🎮 How to Use

1. **Start with 50,000,000 coins** shown in the Navbar
2. **Browse players** in the "Available" tab
3. **Click "Choose Player"** to add a player to your team
   - You must have enough coins for the player's price
   - You cannot add the same player twice
4. **Switch to "Selected" tab** to view your chosen team
5. **Remove players** by clicking the trash icon — coins will be refunded
6. **Click "Add More Player"** to go back to the available players list

---

## 📊 Player Data Format (`data.json`)

```json
[
  {
    "playerName": "Player Name",
    "playerImg": "image-url",
    "playerCountry": "Country",
    "playerType": "Batsman / Bowler / All-rounder / Wicket-keeper",
    "rating": 95,
    "battingStyle": "Right-hand bat",
    "bowlingStyle": "Right-arm fast",
    "price": 2000000
  }
]
```

---

## 🧠 State Management

All state is managed in `App.jsx` and passed down via props:

| State | Type | Description |
|---|---|---|
| `coin` | `number` | Current available coins |
| `playerSelect` | `array` | List of selected players |
| `activeTab` | `string` | `"Available"` or `"Selected"` |

---

## 🚀 Future Improvements

- [ ] Add TypeScript for better type safety
- [ ] Add `useTeam()` custom hook to simplify state logic
- [ ] Add player position filtering (Batsman, Bowler, etc.)
- [ ] Add team validation before finalizing squad
- [ ] Add localStorage to persist team between sessions
- [ ] Add player comparison feature
- [ ] Make it fully responsive on mobile

---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

# 👨‍💻 Author
**Md Anawar Hossain**
- **GitHub:** [@anawarhossain](https://github.com/anawarhossain)
- **Facebook:** [Anawar Hossain](https://web.facebook.com/AnawarHossain55)
- **LinkeIn:** [Anawar Hossain](https://www.linkedin.com/in/anawarhossain/)
- **X(Twitter):** [Anawar Hossain](https://x.com/MDANAWAR22)
- **WhatsApp:** [Anawar Hossain](https://wa.me/+8801701020694)
- **Role:** Junior Developer

> Built as part of a daily React project showcase series 🚀