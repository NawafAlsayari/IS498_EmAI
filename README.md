# IS498_WajdAI

**An Emotionally Intelligent Chatbot with an Animated Avatar**

BY NAWAF ALSAYARI, BASEL ALRABIAH, ABDULMOHSEN ALSALAMAH

---

## Interactive Prototype

The prototype runs from `index.html` and needs no build step and no dependencies.

| File | Purpose |
| --- | --- |
| `index.html` | Markup for the four screens |
| `styles.css` | Design system, layout and avatar animation |
| `app.js` | Routing, bilingual copy, emotion detection, replies and demo data |

### Screens

| Screen | What it shows |
| --- | --- |
| Home | Landing page with the assistant introduction |
| Chat | Conversation view with the animated avatar and detected emotion |
| Dashboard | Operator view with mood distribution and recent conversations |
| Settings | Language, consent, avatar style, voice and data deletion |

Features: EN/AR switching with automatic RTL layout, six-emotion detection with confidence, avatar expression and lip-sync, browser speech synthesis, and local-only storage of conversations.

### Run locally

```bash
python -m http.server 8000
# then open http://localhost:8000/index.html
```

Opening `index.html` directly from the file system also works.

### Live demo

Enable **Settings → Pages → Deploy from branch → main / root** to publish the prototype at
`https://nawafalsayari.github.io/IS498_EmAI/`.
