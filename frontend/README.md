# IoT Monitoring Dashboard

A modern, responsive IoT monitoring dashboard built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- 📊 Real-time sensor monitoring (Temperature, Humidity, Gas Level)
- 🚨 Panic state alert system
- 📈 Chart container ready for Recharts integration
- 🎨 Modern dark theme UI
- 📱 Fully responsive design
- ⚡ Fast development with Vite
- 🔷 Type-safe with TypeScript

## Project Structure

```
src/
├── components/
│   ├── SensorCard.tsx          # Reusable sensor display card
│   ├── GasIndicator.tsx        # Gas level indicator with status
│   ├── PanicBadge.tsx          # Panic state badge
│   ├── RealtimeChartContainer.tsx  # Chart placeholder container
│   └── Navbar.tsx              # Header navigation
├── pages/
│   └── Dashboard.tsx           # Main dashboard page
├── types/
│   └── index.ts                # TypeScript interfaces
├── App.tsx                     # Root component
├── main.tsx                    # Entry point
└── index.css                   # Global styles
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Integration with Backend

The UI is ready to connect to your existing backend. Update the `sensorData` state in `App.tsx`:

```tsx
// Replace mock data with real API calls
const [sensorData, setSensorData] = useState<SensorData>({
  temperature: 24.5,
  humidity: 62,
  gasLevel: 35,
  panicState: false,
});

// Add your API integration here
// Example: fetch('/api/sensors').then(data => setSensorData(data))
```

## Adding Charts

The `RealtimeChartContainer` component is a styled placeholder ready for Recharts integration:

1. Install Recharts:
   ```bash
   npm install recharts
   ```

2. Import and use Recharts components inside `RealtimeChartContainer.tsx`

## Customization

- **Colors**: Edit the theme in `src/index.css`
- **Layout**: Modify grid layouts in `Dashboard.tsx`
- **Components**: All components accept props for easy customization

## Technologies

- React 18
- TypeScript
- Vite
- Tailwind CSS 4
- Lucide React (icons)

## License

MIT
