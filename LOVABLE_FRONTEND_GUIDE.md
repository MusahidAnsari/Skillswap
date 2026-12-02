# 🎨 SkillSwap - Complete Frontend Feature Documentation

## 📱 All Pages & Components

### 1. **Landing Page** (`/`)
**Purpose**: Hero page to attract new users

**Features**:
- Animated hero section with gradient background
- Call-to-action buttons: "Start Learning Today" & "Explore Skills"
- Feature cards showcasing platform benefits
- Statistics display (10,000+ learners)
- Responsive design with mobile menu

**Buttons**:
- "Start Learning Today" → Navigate to `/register`
- "Explore Skills" → Navigate to `/skills`
- "Get Started Free" → Navigate to `/register`

**Animations**: Framer Motion fade-in effects, hover animations

---

### 2. **Register Page** (`/register`)
**Purpose**: New user signup

**Form Fields**:
- Name (text input, required)
- Email (email input, required)
- Password (password input, required)

**Buttons**:
- "Register" → Submit form, create account
- "Login" link → Navigate to `/login`

**Features**:
- Form validation
- Error message display
- Loading state during submission
- Auto-redirect to `/dashboard` on success

---

### 3. **Login Page** (`/login`)
**Purpose**: User authentication

**Form Fields**:
- Email (email input, required)
- Password (password input, required)

**Buttons**:
- "Login" → Submit form, authenticate
- "Register" link → Navigate to `/register`

**Features**:
- Form validation
- Error message display
- Loading state
- Token stored in localStorage
- Auto-redirect to `/dashboard` on success

---

### 4. **Dashboard Page** (`/dashboard`) 🔒 Protected
**Purpose**: User home page with overview

**Sections**:

**A. Profile Header**:
- Profile image or avatar (first letter of name)
- User name
- Bio text
- Action buttons

**B. Stats Cards** (3 cards):
1. **Credits Card** (Blue background)
   - Shows current credit balance
   - Icon: 💰

2. **Rating Card** (Green background)
   - Shows average rating (0.0-5.0)
   - Star icon ⭐
   - Total ratings count

3. **Sessions Card** (Purple background)
   - Shows total completed sessions
   - Icon: 📚

**C. Skills Offered Section**:
- List of skills user can teach
- Each skill shows: title, category, level
- Blue left border
- Empty state with "Add your first skill" link

**D. Skills Wanted Section**:
- List of skills user wants to learn
- Each skill shows: title, category, level
- Green left border
- Empty state with "Add skills you want to learn" link

**Buttons**:
- "Browse Skills" → Navigate to `/skills`
- "Edit Profile" → Navigate to `/profile`

---

### 5. **Skills Marketplace** (`/skills`) 🔒 Protected
**Purpose**: Browse, search, and manage skills

**Top Section**:
- Page title: "Skills Marketplace"
- "Add Skill" button (toggles form)

**Search & Filters Bar**:
- **Search Input**: Text search for skills
- **Category Dropdown**: All Categories, Programming, Design, Music, Language, Business
- **Level Dropdown**: All Levels, Beginner, Intermediate, Advanced

**Add/Edit Skill Form** (Conditional):
- Title input (required)
- Category input (required)
- Description textarea (required)
- **AI Assistant** button (helps write description)
- Level dropdown (Beginner/Intermediate/Advanced)
- Type dropdown (I Can Teach / I Want to Learn)
- Submit button: "Add Skill" or "Update Skill"

**Skill Cards Grid** (3 columns):
Each card shows:
- Skill title
- Category
- Description
- Level badge (blue)
- Creator name

**Conditional Buttons**:
- **If Own Skill**:
  - "Edit" button (yellow) → Opens edit form
  - "Delete" button (red) → Confirms and deletes

- **If Other's Skill**:
  - "Book Session" button (green) → Opens booking modal

**Empty State**: "No skills found" message

---

### 6. **Sessions Page** (`/sessions`) 🔒 Protected
**Purpose**: Manage all booked sessions

**Session Cards**:
Each session displays:
- Skill title
- Teacher name
- Learner name
- Scheduled time
- Duration (minutes)
- Credit cost
- Status badge (color-coded)
- Role indicator ("You are teaching" / "You are learning")

**Status Badges**:
- **Pending** → Yellow badge
- **Accepted** → Blue badge
- **Completed** → Green badge
- **Rejected** → Red badge
- **Cancelled** → Gray badge

**Action Buttons** (Conditional based on role & status):

**For Teachers**:
- **Pending Status**:
  - "Accept" button (green)
  - "Reject" button (red)
- **Accepted Status**:
  - "Mark as Completed" button (blue)

**For Both**:
- **Pending/Accepted Status**:
  - "Cancel" button (gray)
- **Accepted/Completed Status**:
  - "📹 Video Call" button (green) → Navigate to `/video/:sessionId`
  - "💬 Chat" button (purple) → Navigate to `/chat/:sessionId`

**For Learners**:
- **Completed & Not Rated**:
  - "⭐ Rate Now" button (yellow) → Opens rating modal

**Rating Display**:
- Shows star rating and feedback if already rated

**Empty State**: "No sessions yet" with link to Skills Marketplace

---

### 7. **Profile Page** (`/profile`) 🔒 Protected
**Purpose**: View and edit user profile

**View Mode**:

**Profile Header**:
- Profile image (20x20) or avatar
- User name
- Email
- "Edit Profile" button

**Stats Cards** (3 cards):
- Credits (blue)
- Rating with review count (green)
- Total sessions (purple)

**Achievements Section**:
- 🏆 Achievements title
- Badge display component
- Shows earned badges

**Skills Sections**:
- Skills I Offer (with count)
- Skills I Want (with count)
- Each skill: title, category

**Reviews Section**:
- ⭐ Reviews title
- ReviewsSection component
- Shows all received ratings

**Edit Mode**:

**Form Fields**:
- **Profile Image Upload**:
  - File input (accepts images)
  - Upload progress indicator
  - "Uploading..." text during upload

- **Bio Section**:
  - AI Assistant button (helps write bio)
  - Textarea for bio text
  - Placeholder: "Tell us about yourself..."

- **Profile Image URL**:
  - Text input for direct URL
  - Placeholder: "https://example.com/image.jpg"

**Buttons**:
- "Save Changes" (green) → Submit form
- "Cancel" → Exit edit mode

---

### 8. **Leaderboard Page** (`/leaderboard`)
**Purpose**: Show top-performing users

**Features**:
- Page title: "🏆 Leaderboard"
- Subtitle: "Top performers in the SkillSwap community"

**User Cards**:
Each card shows:
- Rank indicator:
  - 🥇 for #1
  - 🥈 for #2
  - 🥉 for #3
  - #4, #5, etc. for others
- Profile image or avatar
- User name
- Rating (⭐ X.X with review count)
- Total sessions (📚 X sessions)
- Achievement badges

**Interaction**:
- Click card → Navigate to `/profile/:userId`

---

### 9. **Chat Page** (`/chat/:sessionId`) 🔒 Protected
**Purpose**: Real-time messaging between session participants

**Header**:
- Blue background
- Shows: "Chat with [Other User Name]"
- Shows skill title

**Message Area**:
- Scrollable message list
- Messages aligned:
  - Own messages: Right side (blue background)
  - Other's messages: Left side (gray background)
- Each message shows:
  - Sender name
  - Message text
  - Timestamp
- Typing indicator: "typing..." (gray bubble)
- Auto-scroll to bottom

**Input Area**:
- Text input: "Type a message..."
- "Send" button (blue)

**Features**:
- Real-time messaging via Socket.IO
- Typing indicators
- Message history
- Auto-scroll

---

### 10. **Video Call Page** (`/video/:sessionId`) 🔒 Protected
**Purpose**: WebRTC video calling

**Layout**:
- **Remote Video**: Full screen background
- **Local Video**: Picture-in-picture (top-right corner, 256x192px)

**Control Buttons** (Bottom center):

**Before Call**:
- "📞 Start Call" button (green)

**During Call Setup**:
- "Calling..." indicator (gray)
- "Cancel" button (red)

**Incoming Call**:
- "📞 Incoming call..." indicator (blue)
- "✅ Accept" button (green)
- "❌ Reject" button (red)

**Active Call**:
- "🎤" Microphone toggle (gray/red)
- "📹" Camera toggle (gray/red)
- "📞" End call button (red)

**Features**:
- WebRTC peer-to-peer connection
- STUN server for NAT traversal
- Mic mute/unmute
- Camera on/off
- Full-screen video
- Picture-in-picture local video

---

## 🧩 Reusable Components

### 1. **Navbar Component**
**Appears on**: All pages

**Desktop View**:
- Logo (left): "S" icon + "SkillSwap" text
- Navigation links (center):
  - Dashboard
  - Skills
  - Sessions
  - Leaderboard
- User section (right):
  - Credits badge (purple/pink gradient)
  - Profile button
  - Logout button

**Mobile View**:
- Hamburger menu icon
- Collapsible menu
- All navigation items stacked

**States**:
- **Authenticated**: Shows all nav items + user info
- **Not Authenticated**: Shows Leaderboard, Login, Sign Up

---

### 2. **BookSessionModal Component**
**Triggered from**: Skills page "Book Session" button

**Modal Content**:
- Title: "Book Session"
- Close button (×)

**Skill Info Card** (gray background):
- Skill title
- Teacher name
- Category • Level

**Form Fields**:
- **Scheduled Time**: datetime-local input
- **Duration**: Dropdown (30/60/90/120 minutes)
- **Credit Cost**: Number input (min: 1)

**Buttons**:
- "Book Session" (blue) → Submit booking
- "Cancel" (gray) → Close modal

**Features**:
- Form validation
- Error message display
- Loading state
- Success callback

---

### 3. **RatingModal Component**
**Triggered from**: Sessions page "Rate Now" button

**Modal Content**:
- Title: "Rate Session"
- Session info display

**Form Fields**:
- **Rating**: Star selector (1-5 stars)
- **Feedback**: Textarea (optional)

**Buttons**:
- "Submit Rating" (yellow) → Submit review
- "Cancel" (gray) → Close modal

**Features**:
- Star rating UI
- Optional feedback
- Updates teacher rating
- Marks session as rated

---

### 4. **AIAssistant Component**
**Appears in**: Skills form, Profile bio

**Features**:
- Text input for AI prompt
- "Get AI Suggestion" button
- Loading state
- Suggestion display
- "Use This" button → Fills parent form field

**Use Cases**:
- Help write skill descriptions
- Help write profile bio
- Context-aware suggestions

---

### 5. **BadgeDisplay Component**
**Appears in**: Profile page, Leaderboard

**Features**:
- Displays achievement badges
- Badge icons with tooltips
- Grid layout
- Empty state if no badges

**Badge Types**:
- 🎓 First Session
- 🌟 5-Star Teacher
- 🔥 10 Sessions
- 💯 50 Sessions
- 👑 Top Rated

---

### 6. **ReviewsSection Component**
**Appears in**: Profile page

**Features**:
- Lists all reviews received
- Each review shows:
  - Reviewer name
  - Star rating
  - Feedback text
  - Date
- Pagination (if many reviews)
- Empty state: "No reviews yet"

---

### 7. **ProtectedRoute Component**
**Wraps**: Dashboard, Skills, Sessions, Profile, Chat, Video

**Function**:
- Checks if user is authenticated
- If not → Redirect to `/login`
- If yes → Render child component

---

### 8. **GlobalAIAssistant Component**
**Appears**: Floating button (bottom-right corner)

**Features**:
- Always visible chat bubble
- Click to open AI chat
- Context-aware help
- Skill recommendations
- Platform guidance

---

## 🎨 Design System - Human-Centered & Theme Support

### 🌓 Theme System (Light & Dark Mode)

**Implementation**: Use CSS variables and Tailwind's dark mode

**Light Mode Colors**:
- **Background**: White (#FFFFFF), Light Gray (#F9FAFB)
- **Text**: Dark Gray (#111827), Medium Gray (#6B7280)
- **Cards**: White with subtle shadows
- **Borders**: Light Gray (#E5E7EB)
- **Primary**: Blue (#3B82F6)
- **Success**: Green (#10B981)
- **Warning**: Orange (#F59E0B)
- **Danger**: Red (#EF4444)

**Dark Mode Colors**:
- **Background**: Dark Gray (#111827), Darker Gray (#1F2937)
- **Text**: White (#F9FAFB), Light Gray (#D1D5DB)
- **Cards**: Dark Gray (#1F2937) with subtle borders
- **Borders**: Gray (#374151)
- **Primary**: Light Blue (#60A5FA)
- **Success**: Light Green (#34D399)
- **Warning**: Light Orange (#FBBF24)
- **Danger**: Light Red (#F87171)

### 🎨 Natural, Human-Made Design Principles:

**1. Subtle, Not Flashy**:
- Minimal gradients (only for primary buttons)
- Solid colors for most elements
- Natural shadows (not too dramatic)
- Smooth transitions (200-300ms, not instant)

**2. Comfortable Spacing**:
- Generous whitespace
- Breathing room between elements
- Not cramped, not too sparse
- Natural reading flow

**3. Typography**:
- **Headings**: 600 weight (semibold), not 700
- **Body**: 400 weight (normal)
- **Small text**: 0.875rem (14px)
- Line height: 1.5 for readability
- Letter spacing: Normal (not tight)

**4. Buttons**:
- Solid colors, not gradients (except primary CTA)
- Rounded corners: 8px (not too round)
- Padding: 12px 24px (comfortable)
- Hover: Slight darkening, not scale
- Active: Slight press effect

**5. Cards**:
- Subtle shadows: `shadow-sm` or `shadow-md`
- Border: 1px solid (in dark mode)
- Rounded: 12px
- Padding: 24px
- Hover: Slight shadow increase

**6. Forms**:
- Clear labels above inputs
- Border: 1px solid
- Focus: Blue ring (not too bright)
- Placeholder: Medium gray
- Error: Red border + text below

**7. Animations** (Minimal):
- Fade in: 300ms
- Slide: 200ms
- No bounce, no elastic
- Smooth easing: ease-in-out
- Only animate on user action

### Color Palette (Revised):

**Light Mode**:
- **Primary**: Blue (#3B82F6)
- **Secondary**: Indigo (#6366F1)
- **Success**: Green (#10B981)
- **Warning**: Orange (#F59E0B)
- **Danger**: Red (#EF4444)
- **Info**: Cyan (#06B6D4)
- **Gray Scale**:
  - 50: #F9FAFB
  - 100: #F3F4F6
  - 200: #E5E7EB
  - 300: #D1D5DB
  - 400: #9CA3AF
  - 500: #6B7280
  - 600: #4B5563
  - 700: #374151
  - 800: #1F2937
  - 900: #111827

**Dark Mode**:
- **Primary**: Light Blue (#60A5FA)
- **Secondary**: Light Indigo (#818CF8)
- **Success**: Light Green (#34D399)
- **Warning**: Light Orange (#FBBF24)
- **Danger**: Light Red (#F87171)
- **Info**: Light Cyan (#22D3EE)
- **Backgrounds**:
  - Main: #111827
  - Card: #1F2937
  - Hover: #374151
- **Text**:
  - Primary: #F9FAFB
  - Secondary: #D1D5DB
  - Muted: #9CA3AF

### Spacing (Natural):
- **xs**: 4px
- **sm**: 8px
- **md**: 16px
- **lg**: 24px
- **xl**: 32px
- **2xl**: 48px

### Shadows (Subtle):
- **sm**: `0 1px 2px rgba(0,0,0,0.05)`
- **md**: `0 4px 6px rgba(0,0,0,0.07)`
- **lg**: `0 10px 15px rgba(0,0,0,0.1)`
- **Dark mode**: Lighter shadows with less opacity

### Borders:
- **Width**: 1px (standard)
- **Radius**:
  - Small: 6px
  - Medium: 8px
  - Large: 12px
  - Full: 9999px (pills)
- **Color**: Gray-200 (light), Gray-700 (dark)

### Transitions:
- **Duration**: 200ms (fast), 300ms (normal)
- **Easing**: ease-in-out
- **Properties**: color, background-color, border-color, opacity, transform

---

## 🌓 Dark Mode Implementation

### Tailwind Config:
```javascript
// tailwind.config.js
module.exports = {
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {
      colors: {
        // Custom colors if needed
      }
    }
  }
}
```

### Theme Toggle Component:
```jsx
// ThemeToggle.jsx
import { Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';

const ThemeToggle = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const isDark = localStorage.getItem('theme') === 'dark';
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
    setDarkMode(!darkMode);
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
      aria-label="Toggle theme"
    >
      {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </button>
  );
};
```

### Example Component with Dark Mode:
```jsx
// Card component
<div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm">
  <h3 className="text-gray-900 dark:text-gray-100 font-semibold mb-2">
    Card Title
  </h3>
  <p className="text-gray-600 dark:text-gray-400">
    Card description text
  </p>
  <button className="mt-4 px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors">
    Action Button
  </button>
</div>
```

---

## 🎨 Revised Design Principles

### What to AVOID (Too AI-like):
- ❌ Heavy gradients everywhere
- ❌ Excessive animations
- ❌ Overly rounded corners (50%)
- ❌ Neon colors
- ❌ Glassmorphism effects
- ❌ Floating elements
- ❌ Parallax scrolling
- ❌ 3D transforms

### What to USE (Human-Made Feel):
- ✅ Solid colors with subtle accents
- ✅ Minimal, purposeful animations
- ✅ Comfortable rounded corners (8-12px)
- ✅ Natural color palette
- ✅ Clear hierarchy
- ✅ Grounded layouts
- ✅ Simple transitions
- ✅ Flat design with depth through shadows

### Button Styles (Revised):

**Primary Button**:
```jsx
<button className="px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors shadow-sm">
  Primary Action
</button>
```

**Secondary Button**:
```jsx
<button className="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
  Secondary Action
</button>
```

**Danger Button**:
```jsx
<button className="px-6 py-3 bg-red-600 dark:bg-red-500 text-white rounded-lg hover:bg-red-700 dark:hover:bg-red-600 transition-colors">
  Delete
</button>
```

### Card Styles (Revised):
```jsx
<div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
  {/* Card content */}
</div>
```

### Input Styles (Revised):
```jsx
<input
  type="text"
  className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 transition-colors"
  placeholder="Enter text..."
/>
```

### Navigation (Revised):
```jsx
<nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
  <div className="max-w-7xl mx-auto px-4">
    <div className="flex items-center justify-between h-16">
      {/* Nav content */}
    </div>
  </div>
</nav>
```

---

## 📊 State Management

### Zustand Stores:

**1. authStore**:
- `user`: Current user object
- `token`: JWT token
- `isAuthenticated`: Boolean
- `login(userData)`: Store user & token
- `logout()`: Clear user & token
- `setUser(userData)`: Update user

**2. skillStore**:
- `skills`: Array of skills
- `loading`: Boolean
- `filters`: { search, category, level }
- `fetchSkills()`: Load skills from API
- `setFilters(filters)`: Update filters
- `addSkill(data)`: Create skill
- `updateSkill(id, data)`: Update skill
- `deleteSkill(id)`: Delete skill

---

## 🔌 API Integration

### Base URL: `http://localhost:5000/api`

### Endpoints Used:

**Auth**:
- POST `/auth/register`
- POST `/auth/login`
- GET `/auth/profile`

**Users**:
- GET `/users/me`
- PUT `/users/me`
- POST `/users/upload`
- GET `/users/:id`
- GET `/users/leaderboard/top`

**Skills**:
- POST `/skills`
- GET `/skills`
- GET `/skills/:id`
- PUT `/skills/:id`
- DELETE `/skills/:id`

**Sessions**:
- POST `/sessions`
- GET `/sessions`
- GET `/sessions/:id`
- PUT `/sessions/:id/accept`
- PUT `/sessions/:id/reject`
- PUT `/sessions/:id/cancel`
- PUT `/sessions/:id/complete`
- PUT `/sessions/:id/rate`

**Chat**:
- GET `/chat/session/:sessionId`
- POST `/chat` (via Socket.IO)

**AI**:
- POST `/ai/suggest`

---

## 🎯 User Flows

### 1. **New User Registration**:
1. Land on `/` → Click "Start Learning Today"
2. Fill registration form
3. Auto-redirect to `/dashboard`
4. See welcome message with 5 starting credits

### 2. **Booking a Session**:
1. Navigate to `/skills`
2. Browse or search for skill
3. Click "Book Session" on desired skill
4. Fill booking modal (date, time, duration, credits)
5. Submit → Session created with "pending" status
6. Navigate to `/sessions` to see booking

### 3. **Teaching Flow**:
1. Receive session request (pending)
2. Go to `/sessions`
3. See pending session
4. Click "Accept" → Credits deducted from learner
5. Session status → "accepted"
6. Click "📹 Video Call" or "💬 Chat"
7. Conduct session
8. Click "Mark as Completed"
9. Credits transferred to teacher
10. Wait for learner rating

### 4. **Learning Flow**:
1. Book session (see flow #2)
2. Wait for teacher acceptance
3. Once accepted → Join video call or chat
4. Complete session
5. Click "⭐ Rate Now"
6. Submit rating and feedback
7. Teacher's rating updated

### 5. **Profile Management**:
1. Navigate to `/profile`
2. Click "Edit Profile"
3. Upload profile image
4. Use AI to write bio
5. Save changes
6. View achievements and reviews

---

## 📱 Responsive Design

### Breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Mobile Adaptations:
- Hamburger menu in navbar
- Single column layouts
- Stacked buttons
- Smaller text sizes
- Touch-friendly button sizes (min 44x44px)

---

## ✨ Special Features

### 1. **Real-time Features**:
- Socket.IO for chat
- WebRTC for video calls
- Typing indicators
- Live message updates

### 2. **AI Integration**:
- Skill description suggestions
- Profile bio writing
- Context-aware help
- Floating AI assistant

### 3. **Gamification**:
- Achievement badges
- Leaderboard rankings
- Credit system
- Rating system

### 4. **Image Upload**:
- Cloudinary integration
- Progress indicators
- Preview before upload
- URL fallback option

---

## 🎨 For Lovable Implementation

### Key Points:
1. **Use Tailwind CSS** with dark mode support (`dark:` prefix)
2. **Minimal animations** - Only fade and slide, no scale/bounce
3. **Lucide React** for icons (simple, clean)
4. **React Router** for navigation
5. **Zustand** for state management
6. **Axios** for API calls
7. **Socket.IO Client** for real-time features
8. **WebRTC** for video calls

### Component Structure:
- Keep components modular and simple
- Use conditional rendering
- Implement loading states (spinner, not skeleton)
- Handle errors gracefully (toast notifications)
- Add empty states (simple text + icon)
- Make responsive (mobile-first)

### Design Principles (Human-Made):
- **Clean, minimal UI** - No clutter
- **Solid colors** - Minimal gradients
- **Subtle animations** - 200-300ms transitions
- **Clear hierarchy** - Size and weight, not color
- **Intuitive navigation** - Standard patterns
- **Accessible design** - WCAG AA compliant
- **Dark mode support** - Comfortable for eyes
- **Natural spacing** - Not too tight, not too loose

### Theme Toggle:
- Add theme toggle button in navbar (top-right)
- Sun icon for light mode
- Moon icon for dark mode
- Persist preference in localStorage
- Apply `dark` class to `<html>` element

### Color Usage Guidelines:

**Light Mode**:
- Background: White or very light gray
- Text: Dark gray (not pure black)
- Cards: White with subtle shadow
- Buttons: Solid colors
- Borders: Light gray

**Dark Mode**:
- Background: Dark gray (not pure black)
- Text: Off-white (not pure white)
- Cards: Slightly lighter gray with border
- Buttons: Slightly lighter versions
- Borders: Medium gray

### Animation Guidelines:
- **Page transitions**: Simple fade (300ms)
- **Button hover**: Color change only
- **Card hover**: Shadow increase
- **Modal open**: Fade + slight slide up
- **Loading**: Simple spinner
- **NO**: Bounce, elastic, scale, rotate

### Typography Guidelines:
- **Font**: System font stack (not custom fonts)
- **Headings**: Semibold (600), not bold
- **Body**: Normal (400)
- **Line height**: 1.5 for readability
- **Letter spacing**: Normal

### Spacing Guidelines:
- **Padding**: 16px, 24px (comfortable)
- **Margin**: 16px, 24px, 32px
- **Gap**: 8px, 16px
- **Consistent**: Use same values throughout

### Shadow Guidelines:
- **Light mode**: Subtle gray shadows
- **Dark mode**: Very subtle, almost invisible
- **Hover**: Slightly increase
- **NO**: Colored shadows, heavy shadows

### Border Guidelines:
- **Width**: 1px standard
- **Radius**: 8px (medium), 12px (large)
- **Color**: Gray-200 (light), Gray-700 (dark)
- **NO**: Thick borders, neon borders

---

## 📝 Example Page Structure

### Dashboard (Light & Dark Mode):

```jsx
<div className="min-h-screen bg-gray-50 dark:bg-gray-900">
  <div className="max-w-7xl mx-auto px-4 py-8">
    {/* Header */}
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 mb-6">
      <div className="flex items-center gap-4">
        <img className="w-16 h-16 rounded-full" />
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
            Welcome, User!
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Your bio here</p>
        </div>
      </div>
    </div>

    {/* Stats Cards */}
    <div className="grid md:grid-cols-3 gap-6 mb-6">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <p className="text-sm text-gray-600 dark:text-gray-400">Credits</p>
        <p className="text-3xl font-semibold text-blue-600 dark:text-blue-400">10</p>
      </div>
      {/* More cards... */}
    </div>

    {/* Skills Section */}
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Skills I Offer
        </h2>
        {/* Skills list... */}
      </div>
    </div>
  </div>
</div>
```

---

**This creates a clean, professional, human-made design with full dark mode support!** 🌓✨
