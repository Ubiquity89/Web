# Birthday Celebration Website - Customization Guide

## Quick Start

To personalize this luxury birthday celebration website, edit the configuration file located at `lib/config.ts`.

## Page Flow

1. **Hero Section** → Click "Open Your Surprise" button
2. **Birthday Letter** → Personal message from loved ones
3. **Reasons Why You Are Amazing** → Customizable carousel with "Explore More Surprise" button
4. **Special Message** → Extended heartfelt message (revealed via button)
5. **Make a Wish** → Interactive cake to blow out candle
6. **Cut the Cake** → Animated knife cutting with cake particles
7. **Footer** → Credits

## Configuration Options

### Main Settings

```typescript
birthdayName: 'Sarah'
```
Change this to the birthday person's name. This appears in the hero section.

### Hero Section

```typescript
birthdayMessage: 'Here's to celebrating YOU!'
```
This is the subtitle message below the main greeting.

### Birthday Letter

```typescript
letterTitle: 'A Special Message'
letterContent: 'Your custom letter text here...'
```

Customize the title and the entire message. The content supports multi-paragraph text (separated by blank lines).

### Reasons Why They Are Amazing

```typescript
reasons: [
  {
    id: 1,
    title: 'Your Kindness',
    emoji: '💝',
    description: 'You have the most beautiful heart and make everyone feel valued'
  },
  // ... more reasons
]
```

Edit the reasons array to customize with qualities about the birthday person:
- `id`: Unique identifier (1-6)
- `title`: The reason/quality name
- `emoji`: An emoji representing this quality
- `description`: Brief description of why they're amazing

You can customize all 6 reasons with any text you want.

### Special Message

```typescript
specialMessageTitle: 'A Special Message'
specialMessageContent: `Your extended custom message here...`
```

This message appears in a separate section after clicking "Explore More Surprise" button.

### Music

```typescript
musicUrl: 'https://your-music-url.mp3'
```

Optional: Replace with a birthday song or music URL. The audio will play when the candle is blown out.

### Theme Colors

```typescript
primaryColor: '#8B6F47'   // Golden brown
accentColor: '#D4AF37'    // Gold
```

Customize the color scheme to match your preferences.

## Component Structure

The website consists of:

- **Hero Section** (`components/hero-section.tsx`) - Animated greeting with typewriter effect
- **Birthday Letter** (`components/birthday-letter.tsx`) - Personalized message card
- **Gift Carousel** (`components/gift-carousel.tsx`) - Scrollable gift wish list
- **Birthday Cake** (`components/birthday-cake.tsx`) - Interactive cake with confetti/fireworks
- **Footer** (`components/footer.tsx`) - Footer information

## Interactive Features

### Open Your Surprise Button
- Located in the hero section
- Scrolls down smoothly to "Reasons Why You Are Amazing" section
- No setup needed - fully automated

### Explore More Surprise Button
- Located in the reasons section below the carousel
- Scrolls down to reveal "A Special Message" section
- Fully automated with smooth scrolling

### Cake Interaction (Blow Out Candle)

Click the birthday cake to:
- Extinguish the candle flame
- Trigger 50+ confetti particles
- Launch 30 fireworks particles
- Shake the screen
- Play celebration sound (if audio URL is configured)
- Show "Your wish has been made!" message

### Cake Cutting Animation

After blowing out the candle, click "Cut the Cake 🔪" button to:
- Show animated knife cutting across the cake
- Create 20+ cake slice particles flying outward
- Beautiful visual celebration effect

Click "Try Again" to reset and replay either animation.

## Deployment

To deploy this website to Vercel:

1. Push your changes to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically detect the Next.js app and deploy it
4. Share the link with the birthday person!

## Mobile Responsive

The site is fully responsive and works beautifully on:
- Desktop (1920px and above)
- Tablet (768px to 1919px)
- Mobile (375px to 767px)

## Customization Tips

1. **Change the theme colors** in the design tokens (globals.css) to match a specific color scheme
2. **Add more gifts** by duplicating a gift object in the gifts array
3. **Update the letter** to include personal memories and well-wishes
4. **Add background music** by providing an MP3 URL
5. **Adjust animations** by modifying the transition and animation values in component files

## Questions?

All customizable text is centralized in `lib/config.ts` for easy editing. Most styling uses Tailwind CSS with semantic color tokens defined in `globals.css`.
