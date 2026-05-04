# DJ Buben – Website

## Project Structure

```
buben-sound/
├── index.html          # Main site (all sections)
├── css/style.css       # All styles
├── js/main.js          # Interactivity (audio, video, nav, form)
├── api/book.js         # Vercel serverless function (Resend email)
├── vercel.json         # Vercel deploy config
├── package.json
└── public/
    ├── video/
    │   └── promo.mp4           ← Add your promo video here
    ├── audio/
    │   ├── track1.mp3          ← Add your 4 track MP3s here
    │   ├── track2.mp3
    │   ├── track3.mp3
    │   └── track4.mp3
    └── images/
        ├── headshot.jpg        ← Landing page DJ photo
        ├── about-photo.jpg     ← About section photo
        ├── track1-art.jpg      ← Artwork for each track
        ├── track2-art.jpg
        ├── track3-art.jpg
        ├── track4-art.jpg
        ├── promo-poster.jpg    ← Video fallback poster
        ├── bandcamp-logo.svg   ← Platform logos
        ├── soundcloud-logo.svg
        └── spotify-logo.svg
```

## Setup Checklist

### 1. Replace Placeholder Content in `index.html`

Search for these strings and update them:

| Placeholder | What to replace with |
|---|---|
| `CALENDAR_EMBED_ID` | Your Google Calendar embed ID (from calendar.google.com → Settings → Integrate calendar) |
| `VIDEO_ID` | Your YouTube video ID (the part after `?v=`) |
| `TRACK_1`, `TRACK_2`, `TRACK_3` | Your SoundCloud track URL slugs |
| `djbuben` | Your actual SoundCloud username |
| `SPOTIFY_ARTIST_ID` | Your Spotify artist ID |
| `djbuben.bandcamp.com` | Your Bandcamp URL |
| `INSTAGRAM_HANDLE` | Your Instagram handle |
| `YOUR_EMAIL@example.com` | Your contact email |
| Track title text | Your actual track titles |
| Bio placeholder text | Your actual bio |

### 2. Add Your Media Files

Drop files into `/public/` following the structure above.

**Platform logos (SVG):** Download from:
- Bandcamp: https://bandcamp.com/buttons/type/3 (or search "Bandcamp SVG logo")
- SoundCloud: https://developers.soundcloud.com/docs/api/buttons-and-logos
- Spotify: https://developer.spotify.com/documentation/design

### 3. Set Up Booking Emails (Resend)

1. Create account at https://resend.com
2. Verify your domain
3. Get your API key
4. In Vercel dashboard → Project → Settings → Environment Variables, add:
   - `RESEND_API_KEY` = `re_xxxx...`
   - `CONTACT_EMAIL` = your email where bookings land
   - `FROM_EMAIL` = `noreply@yourdomain.com`

### 4. Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# From project root
vercel

# Follow prompts, then push to GitHub and connect repo in Vercel dashboard
```

## Google Calendar Embed

1. Go to calendar.google.com
2. Settings → Settings for your calendar → Integrate calendar
3. Copy the embed code — grab just the `src` URL's `src=` value
4. Paste it as the `src` in the `<iframe>` in the Book section

## Notes

- The promo video autoplays **muted** (browser requirement). There's an unmute button bottom-right of the video.
- Playing any track or YouTube video automatically pauses the promo video.
- The booking form posts to `/api/book` (Vercel serverless). Until you add your Resend key, submissions log server-side but don't email.
- All placeholder hints (`public/audio/`, `public/images/`) are styled in grey and won't appear once real files are added.
