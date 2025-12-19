# Berry Casino Admin Panel

A modern, responsive casino admin panel built with React, TypeScript, and Tailwind CSS. Features a beautiful berry/purple theme with neon accents and glass morphism effects.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:8080`

## 🔐 Demo Credentials

| Role | Username | Password |
|------|----------|----------|
| Superadmin | superadmin | super123 |
| Admin | admin | admin123 |
| Subadmin | subadmin | sub123 |

### Role Permissions

- **Superadmin**: Full access to all modules + user management
- **Admin**: Access to all 3 modules, cannot manage users
- **Subadmin**: Access to all 3 modules, cannot manage users

## 📱 Features

### Module 1 - Digit List
- Grid of digits 0-9 with per-digit value tracking
- Add positive or negative values to any digit
- Real-time total calculations
- Highest total → blinking red border
- Lowest total → pulsing green border
- Save snapshots for historical tracking

### Module 2 - 220 Cards
- 220 three-digit cards displayed in a scalable grid
- Auto-fit to screen with zoom controls
- Add prices to individual cards
- Highest priced → red glow
- Lowest priced → green pulse
- Favorites system
- Filter by priced/favorites

### Module 3 - Families
- Create families with 8 members each
- Broadcast amounts to all members at once
- Individual member balance tracking
- Bulk actions across multiple families
- Historical broadcast tracking

### Settings
- 🌙 Light/Dark theme toggle
- 🎨 4 berry color presets
- 📝 3 font family options
- 📏 Font size (small/normal/large)
- ✨ Animation toggle
- 💾 Export/Import JSON data
- 🗑️ Clear all data

## 💾 Data Persistence

All data is stored in localStorage with automatic saving:

- `berry_users` - User accounts and credentials
- `berry_module1` - Digit data and snapshots
- `berry_module2` - Card data and snapshots
- `berry_module3` - Family data and snapshots
- `berry_theme` - Theme settings
- `berry_auth` - Current session

### Autosave Behavior
- Changes are automatically saved after 500ms of inactivity
- Manual "Save Snapshot" creates a named checkpoint
- All snapshots are preserved and can be loaded later

## ⚠️ Security Notice

**This is a demo application.** Passwords are stored in plain text in localStorage for demonstration purposes only. In a production environment:

- Never store passwords in plain text
- Use proper authentication (JWT, OAuth, etc.)
- Implement server-side validation
- Use HTTPS and secure cookies

## 🧪 Test Plan

### Login Flow
1. Navigate to `/login`
2. Login as `superadmin` / `super123`
3. Verify redirect to dashboard
4. Check sidebar shows "User Management" option

### Module 1 Testing
1. Navigate to "Digit List"
2. Click digit "5" → panel opens
3. Add value "100" → verify total shows "+100"
4. Add value "-50" → verify total shows "+50"
5. Check digit tile shows badge with "+50"
6. Click "Save Snapshot"
7. Navigate to "Saved Records" → verify snapshot exists

### Module 2 Testing
1. Navigate to "220 Cards"
2. Verify all cards visible (zoom slider)
3. Click card "123" → add price "500"
4. Verify card shows "₹500"
5. Toggle "Priced Only" filter
6. Mark card as favorite → verify star icon

### Module 3 Testing
1. Navigate to "Families"
2. Click "Add Family" → create "Test Family"
3. Open family detail
4. Add amount "100" → verify all 8 members get ₹100
5. Verify family total shows ₹800
6. Toggle "Broadcast to All" off
7. Select member → add ₹50 to individual

### Settings Testing
1. Toggle dark/light mode → verify theme changes
2. Change color preset → verify UI colors update
3. Change font family → verify text updates
4. Export data → download JSON
5. Clear data → verify reset

## 📁 Project Structure

```
src/
├── components/
│   ├── auth/           # Login, protected routes
│   ├── layout/         # Sidebar, bottom nav, header
│   └── ui/             # Shadcn UI components
├── contexts/           # Auth and theme context
├── hooks/              # Custom hooks (autosave)
├── pages/
│   ├── Module1/        # Digit list module
│   ├── Module2/        # 220 cards module
│   ├── Module3/        # Families module
│   ├── Dashboard.tsx
│   ├── Settings.tsx
│   └── Users.tsx
├── types/              # TypeScript interfaces
└── utils/              # Seed data, helpers
```

## 🎨 Theme Customization

Colors are defined via CSS variables in `src/index.css`. The theme supports:

- Berry (default purple)
- Grape (deeper purple)
- Plum (magenta-purple)
- Cherry (red-pink)

## 📱 Mobile Experience

- Bottom navigation bar on mobile
- Touch-friendly large buttons
- Back button on internal pages
- Optimized for one-handed use

## 🔧 Technologies

- React 18 + TypeScript
- Tailwind CSS + Shadcn UI
- React Router v6
- TanStack Query
- Sonner (toasts)
- Lucide React (icons)

## 📄 License

Demo project for educational purposes.
