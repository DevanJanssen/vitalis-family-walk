# Vitalis · Family walk

Prototype for the Fontys HCD Industry Project with Vitalis WoonZorg Groep.

Family members walk through a resident's day (bedroom, bathroom, kitchen, living room, front door, night) and discover Vitalis care innovations in the room where they help. Each aid shows what it does, a step-by-step "how it works", who it could fit, and a short request to try it together with her.

Live: https://vitalis-family-walk.vercel.app

## Run locally

```bash
python3 -m http.server 5173
```

Plain HTML, CSS and JavaScript, no build step. Content lives in `data.js`; illustrations in `scenes.js`.

Test links: `?scene=4` opens a moment, `?aid=tessa` opens an aid.

Aid descriptions are prototype content and still need to be checked by Vitalis staff. Not medical advice.
