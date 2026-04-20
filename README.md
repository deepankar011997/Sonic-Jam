# Sound UX Workshop - Interactive Presentation

An interactive web-based presentation for conducting Sound UX workshops. This application serves as both a presentation tool and an interactive workshop platform.

## Features

- **6 Workshop Sections**: Complete agenda with all workshop activities
- **Embedded Audio Players**: Play sounds directly in the presentation
- **Interactive Timers**: Built-in timers for group activities
- **Keyboard Navigation**: Use arrow keys to navigate between sections
- **Dark Mode Support**: Toggle between light and dark themes
- **Responsive Design**: Works on different screen sizes

## Workshop Agenda

1. **Icebreaker: Sound Association** (10 min) - Play sounds and discuss emotional responses
2. **Fundamentals: Why Sound Matters** (15 min) - Core principles presentation
3. **Main Event: Sonic Audit** (30 min) - Group activity to audit app sounds
4. **Creative Challenge: Design a Sound** (20 min) - Design new sounds using descriptive language
5. **Share-Back & Wrap Up** (10 min) - Present findings and key takeaways
6. **Q&A and Resources** (5 min) - Additional learning resources

## Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Add audio files to `public/sounds/`:
   - See `public/sounds/README.md` for required files
   - Use MP3 or WAV format
   - Keep files short (1-3 seconds)

### Running the Presentation

Start the development server:
```bash
npm run dev
```

Open your browser to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Navigation

- **Previous/Next buttons**: Click at the bottom of the screen
- **Keyboard shortcuts**: Use ← (left arrow) and → (right arrow) keys
- **Progress bar**: Shows current section at the top

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **TypeScript** - Type safety
- **TailwindCSS** - Styling
- **Lucide React** - Icons

## Customization

### Modifying Content
Edit the section components in `src/components/`:
- `Section1_Icebreaker.tsx`
- `Section2_Fundamentals.tsx`
- `Section3_SonicAudit.tsx`
- `Section4_CreativeChallenge.tsx`
- `Section5_ShareBack.tsx`
- `Section6_Resources.tsx`

### Changing Colors
Modify the Tailwind config in `tailwind.config.js` or update color classes in components.

### Adding More Sounds
1. Add audio files to `public/sounds/`
2. Reference them in the appropriate section component

## Tips for Workshop Facilitators

- Test all audio files before the workshop
- Ensure good sound system or speakers
- Have a backup plan if audio fails
- Project on a large screen for visibility
- Use keyboard shortcuts for smooth navigation
- Keep the presentation mode in full screen (F11)

## License

MIT
