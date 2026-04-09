# NoteKeep - Modern Note-Taking Application

A beautiful, modern full-stack web application for taking and managing notes with a professional UI. Built with Node.js, Express, SQLite, and vanilla JavaScript.

## ✨ Features

- 📝 **Create, Read, Update, Delete** notes easily
- 🎨 **6 Beautiful color themes** for your notes
- 📌 **Pin important notes** to keep them on top
- 🏷️ **Categorize notes** (Work, Personal, Ideas, General)
- ⭐ **Priority levels** (Low, Medium, High)
- 🔍 **Search functionality** to find notes quickly
- 📱 **Responsive design** works on desktop and mobile
- 🌓 **Modern UI** with smooth animations and transitions
- 💾 **SQLite database** for persistent data storage
- ⚡ **Fast and lightweight** performance

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation

1. Navigate to the project directory:
   ```bash
   cd nodejsproject_
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```bash
   copy .env.example .env
   ```

4. Start the server:
   ```bash
   npm start
   ```

5. Open your browser and visit:
   ```
   http://localhost:2000
   ```

## 📁 Project Structure

```
nodejsproject_/
├── public/                 # Frontend files
│   ├── index.html         # Main HTML file
│   ├── css/
│   │   └── style.css      # Styling (beautiful UI)
│   └── js/
│       └── app.js         # Frontend logic
├── data/                   # Database storage
│   └── app.db             # SQLite database (auto-created)
├── server.js              # Express server & API routes
├── package.json           # Dependencies
└── README.md             # This file
```

## 🔌 API Endpoints

All API endpoints return JSON responses.

### Notes Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notes` | Get all notes |
| GET | `/api/notes/:id` | Get note by ID |
| POST | `/api/notes` | Create new note |
| PUT | `/api/notes/:id` | Update note |
| DELETE | `/api/notes/:id` | Delete note |
| PATCH | `/api/notes/:id/pin` | Toggle pin status |

### Search

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/search?q=keyword` | Search notes by title or content |

## 📝 Note Properties

Each note contains:

```json
{
  "id": "uuid",
  "title": "Note Title",
  "content": "Note content text...",
  "category": "work|personal|ideas|general",
  "priority": "low|medium|high",
  "color": "#FFFFFF",
  "isPinned": false,
  "createdAt": "2024-04-09T10:30:00Z",
  "updatedAt": "2024-04-09T10:30:00Z"
}
```

## 🎨 Features Explained

### Color Themes
Choose from 6 beautiful colors for your notes:
- White (Default)
- Yellow
- Red
- Green
- Blue
- Purple

### Priority Levels
- **Low** - Less important tasks
- **Medium** - Regular tasks
- **High** - Important tasks

### Categories
- **Work** - Professional notes
- **Personal** - Personal reminders
- **Ideas** - Brainstorming and thoughts
- **General** - Other notes

### Pin Notes
Pin your most important notes to keep them at the top of your note list.

### Search Notes
Use the search box in the sidebar to quickly find notes by title or content.

## 💻 Usage Examples

### Create a Note
1. Click the **"New Note"** button
2. Enter a title and content
3. Select a color, category, and priority
4. Click **"Save Note"**

### Edit a Note
1. Click on a note card or the edit icon
2. Modify the content
3. Click **"Save Note"**

### Delete a Note
1. Open a note (click edit)
2. Click the **"Delete"** button
3. Confirm deletion

### Search Notes
1. Type in the search box in the sidebar
2. Results update instantly

## 🎯 Development

### For development with auto-reload:
```bash
npm run dev
```

This uses nodemon to automatically restart the server when files change.

## 📊 Database Schema

### Notes Table
```sql
CREATE TABLE notes (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT,
  category TEXT,
  priority TEXT DEFAULT 'medium',
  color TEXT DEFAULT '#FFFFFF',
  isPinned INTEGER DEFAULT 0,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

## 🎭 UI Components

- **Sidebar** - Navigation and search
- **Main Content Area** - Note grid or list view
- **Note Cards** - Individual note display with color
- **Modal Dialog** - Note editor with full features
- **Toast Notifications** - Success/error messages

## 🎨 Design Features

- **Modern Gradient UI** - Beautiful color scheme
- **Smooth Animations** - Elegant transitions
- **Responsive Layout** - Mobile-friendly design
- **Visual Feedback** - Hover effects and state changes
- **Color Coded** - Priority and category visual indicators
- **Custom Scrollbars** - Styled for better appearance

## ⚙️ Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: SQLite3
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Additional Libraries**:
  - UUID (for unique IDs)
  - Body Parser (for request parsing)
  - CORS (for cross-origin requests)

## 🔄 API Response Format

All successful responses follow this format:
```json
{
  "success": true,
  "data": {...},
  "message": "Operation successful"
}
```

Error responses:
```json
{
  "success": false,
  "error": "Error message"
}
```

## 🌐 Environment Variables

Create a `.env` file based on `.env.example`:

```env
PORT=2000
NODE_ENV=development
```

## 📱 Responsive Design

The app is fully responsive and works great on:
- ✅ Desktop computers
- ✅ Tablets
- ✅ Mobile phones

## 🐛 Troubleshooting

### Port already in use
Change PORT in `.env` file to a different port (e.g., 3000)

### Database locked error
Ensure only one Node.js process is running

### Module errors
Reinstall dependencies:
```bash
rm -r node_modules package-lock.json
npm install
```

## 📈 Future Enhancements

- [ ] User authentication
- [ ] Cloud sync
- [ ] Share notes with others
- [ ] Tags support
- [ ] Rich text editor
- [ ] Export to PDF
- [ ] Dark mode
- [ ] Note reminders
- [ ] Collaborative editing

## 📄 License

ISC

## 👨‍💻 Contributing

Feel free to fork, modify, and improve this project!

## 📞 Support

For issues or questions, please check the troubleshooting section or create an issue.

---

**Made with ❤️ using Node.js**

Enjoy taking notes! 📝✨
