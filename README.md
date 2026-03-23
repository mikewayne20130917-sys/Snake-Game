# Classic Snake

Small zero-dependency Snake game built with plain HTML, CSS, and JavaScript.

## Run

From `D:\Snake Game`:

```bash
npm start
```

Then open [http://localhost:8000/](http://localhost:8000/).

## Tests

```bash
npm test
```

## Go Live

### GitHub Pages

This repo now includes a GitHub Pages workflow at `.github/workflows/deploy-pages.yml`.

1. Create a GitHub repository and push this folder to its `main` branch.
2. In GitHub, open `Settings` -> `Pages`.
3. Under `Build and deployment`, set `Source` to `GitHub Actions`.
4. Push again if needed, then wait for the `Deploy Snake to GitHub Pages` workflow to finish.
5. Your site will be live at:
   - `https://<your-user>.github.io/<repo-name>/` for a project repo
   - `https://<your-user>.github.io/` if the repo is named `<your-user>.github.io`

### Fastest no-git option

If you just want a public URL quickly, Netlify can publish a folder of static files directly. This project is already deployable as-is, so you can upload the repo folder contents without building.

## Manual Check

- Confirm the page loads and shows a 20x20 board.
- Use arrow keys or `WASD` to steer.
- Use the on-screen controls on a narrow/mobile viewport.
- Confirm the snake wraps at every edge.
- Confirm eating food increases the score and length.
- Confirm `P` or the Pause button pauses and resumes the game.
- Confirm self-collision ends the run.
- Confirm Restart resets the score, snake, and food.
