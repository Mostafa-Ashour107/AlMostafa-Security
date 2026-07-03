# 😂 Joke Generator Application

A fun and interactive joke generator web application that fetches jokes from multiple external APIs and stores your favorites locally.

## Features

### 🎯 Core Features
- **Multiple API Integration**: Fetch jokes from 4 different APIs
  - Official Joke API
  - Dad Jokes API
  - I Can Has Dad Joke
  - Quotable (Inspirational Quotes)

### 🎨 User Interface
- Beautiful gradient design with animated blobs
- Responsive layout for all devices
- Smooth animations and transitions
- Loading spinner feedback
- Toast notifications

### 💾 Local Storage
- Save favorite jokes locally
- Persistent statistics (joke count)
- Remember user preferences
- No backend required

### 🎮 Interactive Features
- Get new jokes with one click
- Add/remove favorites
- Copy joke to clipboard
- Share jokes via social media
- Filter jokes by type (General, Knock-Knock, Programming)
- Sort/organize favorites

### 📊 Statistics
- Track total jokes viewed
- Count of favorite jokes
- View all saved favorites
- Manage joke history

## File Structure

```
joke-generator/
├── index.html          # Main HTML file
├── css/
│   └── style.css      # All styling and animations
├── js/
│   └── app.js         # Core JavaScript functionality
└── README.md          # This file
```

## API Endpoints

### 1. Official Joke API
- **URL**: `https://official-joke-api.appspot.com/jokes/{type}/random`
- **Types**: general, knock-knock, programming
- **Response**: Setup + Delivery format

### 2. Dad Jokes API
- **URL**: `https://api.api-ninjas.com/v1/dadjokes?limit=1`
- **Requires**: API Key (free tier available)
- **Response**: Plain text jokes

### 3. I Can Has Dad Joke
- **URL**: `https://icanhazdadjoke.com/slack`
- **Format**: Slack integration format
- **Response**: Random dad jokes

### 4. Quotable API
- **URL**: `https://api.quotable.io/random`
- **Response**: Inspirational quotes with authors

## How to Use

### Local Development
```bash
# Clone the repository
git clone https://github.com/Mostafa-Ashour107/AlMostafa-Security.git

# Navigate to joke-generator folder
cd AlMostafa-Security/joke-generator

# Open in browser
open index.html

# Or use a local server
python -m http.server 8000
# Then visit: http://localhost:8000/joke-generator/
```

### Features Guide

#### Getting Jokes
1. Click **"Get New Joke"** button
2. Or press **Spacebar** for quick access
3. Select joke type and API source first

#### Managing Favorites
1. Click **"Add to Favorites"** on any joke
2. View all favorites in the section below
3. Click trash icon to remove favorites
4. Favorites sync with stats automatically

#### Sharing
- **Copy**: Click copy icon to copy joke text
- **Share**: Click share icon to share via social media
- **Direct**: Use your device's share sheet

#### Customization
- Choose joke source from API buttons
- Filter by joke type
- Statistics update in real-time

## Local Storage Structure

```javascript
{
  "jokeCount": 42,
  "favorites": [
    {
      "text": "Why did the scarecrow win an award?",
      "type": "general",
      "category": "General"
    }
  ],
  "currentFilter": "any",
  "currentAPI": "official"
}
```

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Animations, gradients, responsive design
- **JavaScript (Vanilla)**: No dependencies, pure JS
- **Fetch API**: For API calls
- **LocalStorage**: For data persistence
- **Font Awesome**: Icons

## Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- IE 11: ⚠️ Partial support (no ES6)

## Performance Optimization

- Minimal DOM manipulation
- Efficient event delegation
- Optimized animations (GPU accelerated)
- Local caching of favorites
- No external dependencies

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| Space | Get new joke |
| Enter (in favorites) | Would copy/share |

## Accessibility

- Semantic HTML structure
- ARIA labels on buttons
- Keyboard navigation support
- High contrast colors
- Focus indicators
- Touch-friendly buttons

## Future Enhancements

- [ ] Search jokes by keyword
- [ ] Category filtering
- [ ] Joke history/timeline
- [ ] Dark/Light theme toggle
- [ ] Export favorites as PDF
- [ ] Share to social media with image
- [ ] Offline support (PWA)
- [ ] Multiple languages
- [ ] Custom joke submission
- [ ] Ratings system

## Known Issues & Limitations

- **API Limitations**: Rate limiting on some APIs
- **CORS**: Some APIs may have CORS restrictions
- **Dad Jokes API**: Requires API key for full access
- **Offline**: Requires internet connection

## Troubleshooting

### Jokes not loading?
- Check internet connection
- Try switching to another API source
- Check browser console for errors
- Clear browser cache

### Favorites not saving?
- Check if localStorage is enabled
- Clear browser storage and reload
- Try incognito/private mode

### Share not working?
- Use copy button instead
- Check if Web Share API is supported
- Try alternative sharing methods

## API Key Setup

For **Dad Jokes API**, get a free API key:
1. Visit [API Ninjas](https://api-ninjas.com)
2. Sign up for free account
3. Get your API key
4. Update `app.js` line 158 with your key

```javascript
headers['X-Api-Key'] = 'YOUR_API_KEY_HERE';
```

## Credits

- **Official Joke API**: [Source](https://official-joke-api.appspot.com/)
- **Dad Jokes**: [API Ninjas](https://api-ninjas.com/)
- **I Can Has Dad Joke**: [Source](https://icanhazdadjoke.com/)
- **Quotes**: [Quotable API](https://quotable.io/)

## License

MIT License - Feel free to use and modify!

## Support

For issues or suggestions:
- GitHub Issues: [Open an issue](https://github.com/Mostafa-Ashour107/AlMostafa-Security/issues)
- Email: rishaashour0@gmail.com

---

**Happy Laughing!** 😂

Version: 1.0.0  
Last Updated: July 2026
