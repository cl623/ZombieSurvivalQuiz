# Zombie Survival Quiz

A survival skill quiz that scores decision-making and personality type, then tells you how long you’d last.

- **Design:** [Guide.md](./Guide.md)
- **Prototype scope & decisions:** [PROTOTYPE-SCOPE.md](./PROTOTYPE-SCOPE.md)
- **Data model (questions, scoring):** [docs/data-model.md](./docs/data-model.md)

## Project layout

```
SideProjectSites/
├── Guide.md              # Vision and game design
├── PROTOTYPE-SCOPE.md    # Prototype decisions and scope
├── README.md             # This file
├── index.html            # Single-page quiz app
├── styles.css            # Mobile-first styles
├── app.js                # Quiz logic, scoring, results
├── data/
│   ├── questions.json    # Quiz questions and answer effects
│   └── config.json       # Phases, stats, longevity bands
└── docs/
    └── data-model.md     # Schema for questions and scoring
```

### Running the quiz

Open the project in a **local web server** (browsers block `fetch()` on `file://`). From the project folder:

```bash
# Python
python -m http.server 8080

# Node (npx)
npx serve -p 8080
```

Then visit `http://localhost:8080`.

## Stages

| Stage     | Focus |
|----------|--------|
| Prototype | Core flow, minimal questions, one result + survival outcome |
| Alpha     | Full hidden stats, early exit / Darwin Award, more questions |
| Beta      | Balanced profiles, reality-check questions, polish |
| Final     | Full narrative, UI/UX, any extras |
