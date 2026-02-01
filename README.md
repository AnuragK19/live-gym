# Live Gym Monitor 🏋️‍♂️

> **A Proof of Concept for Map-Based Asset Management**

This project demonstrates a modern approach to managing large-scale gym facilities. Instead of traditional table-based dashboards, **Live Gym Monitor** uses an interactive **Digital Twin** (2D Map) to visualize equipment status, location, and maintenance needs in real-time.

## 🎯 The Vision
For large gyms with hundreds of machines, list views are inefficient. Managers need spatial context:
- *"Where is the broken treadmill?"*
- *"Is the specialized equipment area overcrowded?"*
- *"Which zone has the most maintenance issues?"*

This POC solves these problems by projecting data onto the physical layout of the gym.

## ✨ Key Features

### 🗺️ Interactive Floor Plan
- **Pan & Zoom** canvas engine (powered by Konva.js)
- **Real-time Status Indicators**: Active (Green), Issue (Red/Pulse), Maintenance (Orange), Offline (Grey)
- **Zone Visualization**: Color-coded areas for Cardio, Free Weights, Strength, etc.

### 📱 Responsive & Modern UI
- **Mobile First**: Fully responsive design with bottom-sheet sidebar for mobile users.
- **Theme Support**: Default **Light Mode** (clean, professional) with Dark Mode toggle.
- **Glassmorphism**: Modern aesthetics with translucent panels and overlays.

### 🛠️ operational Tools
- **Context Menu**: Right-click (or tap) assets for quick actions:
  - *View Details*
  - *Maintenance History*
  - *Create Work Order*
  - *Update Status*
- **Toast Notifications**: Interactive feedback for all actions.
- **Facility Markers**: Clear labeling of entries, exits, and utilities.

## 🚀 Tech Stack
- **React 18** + **TypeScript**
- **Vite** (Build tool)
- **mcp-server-git** (Data layer simulation)
- **React Konva** (Canvas rendering)
- **Zustand** (State management)
- **Lucide React** (Icons)

## 📦 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

---
*Built as a demonstration of advanced frontend capabilities for Facility Management.*
